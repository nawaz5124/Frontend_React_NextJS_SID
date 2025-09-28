import { useRouter } from "next/router"; // For navigation
import { useState, useEffect } from "react";
import { Elements } from "@stripe/react-stripe-js"; // Stripe wrapper
import { loadStripe } from "@stripe/stripe-js"; // Load Stripe instance
import { createPaymentIntent, retrievePaymentIntent } from "../../../services/stripeService"; // Custom Stripe logic
import { useDonationContext } from "@/context/DonationContext"; // Global donation state
import { usePaymentContext } from "@/context/PaymentContext"; // Global payment state
import StripePaymentForm from "@/components/donate/StripePaymentForm"; // Stripe UI component
import { toast } from "react-toastify"; // Toast for error feedback
import { createDonation } from "@/services/donationService"; //  Correct service abstraction
import StepArrowBar from "@/components/ui/StepArrowBar"; //  Import reusable component
import Layout from "@components/layout/Layout"; // Layout component for consistent UI

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

export default function PaymentDetails() {
  const router = useRouter();

  const { state: donationState, dispatch: donationDispatch } = useDonationContext();
  const { state: paymentState, dispatch: paymentDispatch } = usePaymentContext();

  const [clientSecret, setClientSecret] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    console.log("🧾 [CONTEXT] DonationContext BEFORE Payment Init:", JSON.stringify(donationState, null, 2));
    initializePayment();
  }, []);

  async function initializePayment() {
    if (sessionStorage.getItem("payment_initialized")) {
      console.warn(" Payment already initializing... skipping.");
      return;
    }

    sessionStorage.setItem("payment_initialized", "true");
    setIsLoading(true);

    try {
      if (!donationState.donationDetails?.amount) {
        throw new Error(" Donation amount is missing!");
      }

      const amountInPence = donationState.donationDetails.amount * 100;
      let existingSessionId = paymentState.paymentDetails?.sessionId || sessionStorage.getItem("donation_session_id");

      if (existingSessionId) {
        const retrieveResponse = await retrievePaymentIntent(existingSessionId);
        console.log(" [STRIPE] Resumed PaymentIntent:", JSON.stringify(retrieveResponse, null, 2));

        if (retrieveResponse?.clientSecret) {
          const resumedDetails = {
            sessionId: existingSessionId,
            paymentReference: retrieveResponse.paymentIntentId,
          //  clientSecret: retrieveResponse.clientSecret,
            paymentMode: "Card",
            currency: "GBP",
            transactionId: "",
          };

          paymentDispatch({ type: "SET_PAYMENT_DETAILS", payload: resumedDetails });
          donationDispatch({ type: "SET_PAYMENT_DETAILS", payload: resumedDetails });

          console.log(" DonationContext updated (resumed):", JSON.stringify({
            ...donationState,
            paymentDetails: resumedDetails,
          }, null, 2));

          setClientSecret(retrieveResponse.clientSecret);
          return;
        } else {
          sessionStorage.removeItem("donation_session_id");
        }
      }

      const paymentResponse = await createPaymentIntent(amountInPence, "GBP");
      console.log(" [STRIPE] New PaymentIntent:", JSON.stringify(paymentResponse, null, 2));

      if (!paymentResponse?.clientSecret || !paymentResponse?.sessionId) {
        throw new Error(" Payment Intent creation failed. ");
      }

      sessionStorage.setItem("donation_session_id", paymentResponse.sessionId);

      const newDetails = {
        sessionId: paymentResponse.sessionId,
        paymentReference: paymentResponse.paymentIntentId,
       // clientSecret: paymentResponse.clientSecret,
        paymentMode: "Card",
        currency: "GBP",
        transactionId: "",
      };

      paymentDispatch({ type: "SET_PAYMENT_DETAILS", payload: newDetails });
      donationDispatch({ type: "SET_PAYMENT_DETAILS", payload: newDetails });

      console.log(" DonationContext updated (new intent): ", JSON.stringify({
        ...donationState,
        paymentDetails: newDetails,
      }, null, 2));

      // 🧾 Final payload before calling the backend
      const payload = {
        ...donationState,
        paymentDetails: newDetails,
      };
      console.log("🧾 [FINAL PAYLOAD TO BACKEND] =>", JSON.stringify(payload, null, 2));

      //  Make the API call to save the donation (status: Pending)
      try {
        const response = await createDonation(payload);
        console.log(" Donation saved to backend: ", response);
      } catch (apiError) {
        console.error(" Failed to save donation:", apiError.message);
        toast.error("Failed to save donation: " + apiError.message);
      }

      setClientSecret(paymentResponse.clientSecret);
    } catch (error) {
      console.error(" Payment Initialization Failed:", error.message);
      setError(error.message);
      toast.error("Payment initialization failed: " + error.message);
    } finally {
      setIsLoading(false);
      sessionStorage.removeItem("payment_initialized");
    }
  }

  return (
    <Layout>
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 p-4">
      

        {/*  Reusable Step Bar */}
        <StepArrowBar
          currentStep={5}
          steps={["Start", "Step1", "Step2", "Step3", "Step4", "End"]}
        />
      
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg">

        
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          💳 Secure Payment
        </h1>

        {error ? (
          <p className="text-red-500 text-center">{error}</p>
        ) : isLoading ? (
          <p className="text-center text-gray-700 font-bold text-lg">🔄 Initializing Payment... Please wait.</p>
        ) : clientSecret ? (
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <StripePaymentForm clientSecret={clientSecret} donationState={donationState} />
          </Elements>
        ) : (
          <p className="text-center text-red-500"> Failed to initialize payment.</p>
        )}
      </div>
    </div>
    </Layout>
  );
}