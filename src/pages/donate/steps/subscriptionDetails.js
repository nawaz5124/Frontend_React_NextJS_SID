import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import {
  createSubscriptionIntent,
  retrieveSubscriptionIntent,
} from "../../../services/stripeSubscriptionService";
import { useDonationContext } from "@/context/DonationContext";
import { usePaymentContext } from "@/context/PaymentContext";
import StripePaymentForm from "@/components/donate/StripePaymentForm";
import { toast } from "react-toastify";
import { createDonation } from "@/services/donationService";
import StepArrowBar from "@/components/ui/StepArrowBar";
import Layout from "@components/layout/Layout";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

export default function SubscriptionDetails() {
  const router = useRouter();
  const { state: donationState, dispatch: donationDispatch } = useDonationContext();
  const { state: paymentState, dispatch: paymentDispatch } = usePaymentContext();

  const [clientSecret, setClientSecret] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    console.log("🧾 [CONTEXT] DonationContext BEFORE Subscription Init:\n", JSON.stringify(donationState, null, 2));
    initializeSubscription();
  }, []);

  async function initializeSubscription() {
    if (sessionStorage.getItem("subscription_initialized")) {
      console.warn("⚠️ Subscription already initializing... skipping.");
      return;
    }

    sessionStorage.setItem("subscription_initialized", "true");
    setIsLoading(true);

    try {
      const { donationDetails, personalDetails, addressDetails } = donationState;

      // Log each section of the state
      console.log("👤 Personal Details:", personalDetails);
      console.log("🏠 Address Details:", addressDetails);
      console.log("💰 Donation Details:", donationDetails);

      if (!donationDetails?.amount) throw new Error("💸 Subscription amount is missing!");

      let existingSessionId =
        paymentState.paymentDetails?.sessionId || sessionStorage.getItem("subscription_session_id");

      if (existingSessionId) {
        console.log("🔁 Existing session found. Attempting to resume:", existingSessionId);
        const retrieveResponse = await retrieveSubscriptionIntent(existingSessionId);

        if (retrieveResponse?.clientSecret) {
          console.log("✅ Resumed subscription intent:", retrieveResponse.subscriptionId);
          console.log("🔍 [DEBUG] Retrieved customerId:", retrieveResponse.customerId); // 🔧 ADD: Debug log

          const resumedDetails = {
            sessionId: existingSessionId,
            paymentReference: retrieveResponse.subscriptionId,
            customerId: retrieveResponse.customerId,  // 🔑 FIX #1: Use correct field name (camelCase)
            paymentMode: "Card",
            currency: "GBP",
            transactionId: "",
          };

          console.log("🔍 [DEBUG] Resume - Setting payment details:", resumedDetails); // 🔧 ADD: Debug log

          paymentDispatch({ type: "SET_PAYMENT_DETAILS", payload: resumedDetails });
          donationDispatch({ type: "SET_PAYMENT_DETAILS", payload: resumedDetails });

          setClientSecret(retrieveResponse.clientSecret);
          return;
        } else {
          console.warn("❌ Session resume failed. Clearing session...");
          sessionStorage.removeItem("subscription_session_id");
        }
      }

      console.log("📋 donationFrequency from context:", donationState?.paymentPlanDetails?.donationFrequency);

      // Construct new payload
      const payload = {
        donationFrequency: donationState?.paymentPlanDetails?.donationFrequency || "Monthly",
        firstName: personalDetails?.firstName || "",
        lastName: personalDetails?.lastName || "",
        email: personalDetails?.email || "",
        phone: personalDetails?.mobile || personalDetails?.phone || "",
        amount: donationDetails?.amount || 0,
        cause: donationDetails?.cause || donationDetails?.donationCause || "",
      };

      console.log("📤 Final Payload to Subscription API:", payload);

      const paymentResponse = await createSubscriptionIntent(payload);

      if (!paymentResponse?.clientSecret || !paymentResponse?.sessionId) {
        throw new Error("❌ Subscription Intent creation failed.");
      }

      console.log("✅ Stripe Response:", paymentResponse);
      console.log("🔍 [DEBUG] Created customerId:", paymentResponse.customerId); // 🔧 ADD: Debug log

      sessionStorage.setItem("subscription_session_id", paymentResponse.sessionId);

      const newDetails = {
        sessionId: paymentResponse.sessionId,
        paymentReference: paymentResponse.subscriptionId,
        customerId: paymentResponse.customerId,  // 🔑 FIX #2: Use correct field name (camelCase)
        paymentMode: "Card",
        currency: "GBP",
        transactionId: "",
      };
      
      console.log("🔍 [DEBUG] Create - Setting payment details:", newDetails); // 🔧 ADD: Debug log
      
      paymentDispatch({ type: "SET_PAYMENT_DETAILS", payload: newDetails });
      donationDispatch({ type: "SET_PAYMENT_DETAILS", payload: newDetails });

      const fullPayload = {
        ...donationState,
        paymentDetails: newDetails,
      };

      console.log("💾 Submitting donation to backend:", fullPayload);

      try {
        const response = await createDonation(fullPayload);
        console.log("✅ Donation saved to backend:", response);
      } catch (apiError) {
        console.error("❌ Failed to save donation:", apiError.message);
        toast.error("Failed to save donation: " + apiError.message);
      }

      setClientSecret(paymentResponse.clientSecret);
    } catch (error) {
      console.error("❌ Subscription Init Failed:", error.message);
      setError(error.message);
      toast.error("Subscription init failed: " + error.message);
    } finally {
      setIsLoading(false);
      sessionStorage.removeItem("subscription_initialized");
    }
  }

  // 🔧 ADD: Debug log before rendering
  console.log("🔍 [DEBUG] About to render - customerId from context:", paymentState.paymentDetails?.customerId);

  return (
    <Layout>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 p-4">
        <StepArrowBar
          currentStep={5}
          steps={["Start", "Step1", "Step2", "Step3", "Step4", "End"]}
        />
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">💳 Monthly Subscription</h1>
          {error ? (
            <p className="text-red-500 text-center">{error}</p>
          ) : isLoading ? (
            <p className="text-center text-gray-700 font-bold text-lg">🔄 Initializing Subscription...</p>
          ) : clientSecret ? (
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <StripePaymentForm 
                clientSecret={clientSecret} 
                donationState={donationState}
                customerId={paymentState.paymentDetails?.customerId}  // 🔑 This should now work!
              />
            </Elements>
          ) : (
            <p className="text-center text-red-500">❌ Failed to initialize subscription.</p>
          )}
        </div>
      </div>
    </Layout>
  );
}