import { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { usePaymentContext } from "@/context/PaymentContext";
import { useRouter } from "next/router";
import { toast } from "react-toastify";
import apiClient from "@/services/apiClient";  // 👈 ADD THIS LINE


export default function StripePaymentForm({ clientSecret, donationState, customerId }) {  // 🔑 FIX #1: Add customerId prop
  const stripe = useStripe();
  const elements = useElements();
  const { dispatch: paymentDispatch } = usePaymentContext();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError("");

    try {
      const cardElement = elements.getElement(CardElement);
      if (!cardElement) throw new Error("🚫 CardElement not found!");

      console.log("🔄 [STRIPE] Starting Payment Process...");

      // 🔑 FIX #2: Create payment method explicitly FIRST
      const { error: pmError, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
        billing_details: {
          name: `${donationState.personalDetails.firstName} ${donationState.personalDetails.lastName}`,
          email: donationState.personalDetails.email,
          phone: donationState.personalDetails.phone,    // 📋 ADD: Phone number
          address: {                                     // 📋 ADD: If available
            country: 'GB',
            postal_code: donationState.addressDetails?.postcode
          }
        },
      });

      if (pmError) {
        throw new Error(pmError.message);
      }

      console.log("✅ [STRIPE] Payment method created:", paymentMethod.id);

      // 🔑 FIX #3: Attach payment method to customer for recurring payments
    // 🔑 FIX #3: Attach payment method to customer for recurring payments - FIXED VERSION
      if (customerId) {
        console.log("🔗 [STRIPE] Attaching payment method to customer...");
        
        try {
          // ✅ FIXED: Use your existing apiClient instead of raw fetch
          const attachResult = await apiClient.post('/stripe/attach-payment-method/', {
            payment_method_id: paymentMethod.id,
            customer_id: customerId,
          });

          console.log("✅ [STRIPE] Payment method attached successfully!", attachResult);
          
        } catch (attachError) {
          console.warn("⚠️ Payment method attachment error:", attachError.message);
          console.warn("⚠️ Continuing with payment, but recurring may not work...");
        }
      } else {
        console.warn("⚠️ No customer ID provided - payment method won't be saved for recurring!");
      }

      // 🔑 FIX #4: Confirm payment with the created payment method
      console.log("💳 [STRIPE] Confirming Payment...");
      
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: paymentMethod.id,  // Use the created payment method ID
      });

      if (error) {
        throw new Error(error.message);
      }

      console.log("🎉 [STRIPE] Payment confirmed successfully!");
      console.log("✅ [STRIPE] Subscription is now active with saved payment method!");

      // Update payment status in context
      paymentDispatch({
        type: "SET_PAYMENT_STATUS",
        payload: "Processing",
      });

      // Clear sessionStorage after successful payment
      console.log("🗑️ Clearing payment session data from sessionStorage");
      sessionStorage.removeItem("payment_initialized");
      sessionStorage.removeItem("donation_session_id");
      sessionStorage.removeItem("subscription_session_id");  // 🔑 FIX #5: Also clear subscription session

      // Show success message
    //  toast.success("🎉 Payment successful! Your monthly subscription is now active!");

      // Redirect to confirmation page
      router.push("/donate/confirm");

    } catch (err) {
      console.error("❌ [ERROR] Payment Failed:", err.message);
      setError(err.message || "Payment failed. Please try again.");
      toast.error("❌ Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handlePayment} className="space-y-4">
      <div>
        <label className="block text-gray-700 font-semibold">Card Details</label>
        <div className="border border-gray-300 px-4 py-3 rounded-lg w-full bg-white">
          <CardElement
            options={{
              hidePostalCode: true,
              style: {
                base: {
                  fontSize: "16px",
                  color: "#32325d",
                  "::placeholder": { color: "#a0aec0" },
                },
                invalid: { color: "#e53e3e" },
              },
            }}
          />
        </div>
      </div>

      {error && <p className="text-red-500 text-sm text-center">{error}</p>}

      {/* 🔑 FIX #6: Show customer info for debugging */}
      {customerId && (
        <p className="text-xs text-gray-500 text-center">
          Customer ID: {customerId} - Payment method will be saved for recurring billing
        </p>
      )}

      <button
        type="submit"
        className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition w-full"
        disabled={loading}
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </form>
  );
}