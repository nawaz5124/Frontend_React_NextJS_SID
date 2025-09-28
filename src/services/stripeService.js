import apiClient from "@services/apiClient";
import { loadStripe } from "@stripe/stripe-js";
import { CardElement } from "@stripe/react-stripe-js";  // Make sure CardElement is imported



// Load Stripe once and cache
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

/**
 * Creates a Stripe Payment Intent
 * @param {number} amount - Amount in pence (e.g., 1000 = £10)
 * @param {string} currency - Currency (default GBP)
 * @returns {object} clientSecret, paymentIntentId, and sessionId
 */
  export const createPaymentIntent = async (amount, currency = "GBP") => {
    try {
      console.log("📡 [STRIPE] Creating Payment Intent...");

      // Include session_id if available for continuity
      const sessionId = sessionStorage.getItem("donation_session_id") || null;

      const response = await apiClient.post("/stripe/payment-intent/", {
        amount,
        currency,
        session_id: sessionId,
      });

      if (response.data.client_secret && response.data.payment_intent_id && response.data.session_id) {
        console.log(" [STRIPE] Payment Intent Created:", response.data.payment_intent_id);

        //  Store session_id for future reuse
        sessionStorage.setItem("donation_session_id", response.data.session_id);

        return {
          clientSecret: response.data.client_secret,
          paymentIntentId: response.data.payment_intent_id,
          sessionId: response.data.session_id,
        };
      } else {
        throw new Error(" Invalid response from Stripe API.");
      }
    } catch (error) {
      console.error(" [STRIPE] Payment Intent Error:", error.response?.data || error.message);
      return null;
    }
  };

/**
 *  Retrieves an existing PaymentIntent using sessionId.
 * @param {string} sessionId - Session ID used for this payment flow.
 * @returns {object|null} PaymentIntent details or null if not found.
 */
export const retrievePaymentIntent = async (sessionId) => {
  try {
    console.log(` [STRIPE] Retrieving Payment Intent for session: ${sessionId}`);

    const response = await apiClient.get(`/stripe/payment-intent/${sessionId}/`);

    if (response.data.client_secret && response.data.payment_intent_id) {
      console.log(` [STRIPE] Payment Intent Retrieved: ${response.data.payment_intent_id}`);

      return {
        clientSecret: response.data.client_secret,
        paymentIntentId: response.data.payment_intent_id,
      };
    } else {
      console.warn(" [STRIPE] PaymentIntent retrieval failed or returned incomplete data.");
      return null;
    }
  } catch (error) {
    console.error(" [STRIPE] Failed to retrieve Payment Intent:", error.response?.data || error.message);
    return null;
  }
};

/**
 * Confirms a Card Payment using Stripe's `confirmCardPayment`
 * @param {string} clientSecret - The client secret returned from Payment Intent
 * @param {object} elements - Stripe Elements instance
 * @param {object} billingDetails - Customer billing details (name, email, address)
 * @returns {object} success status and paymentIntentId or error
 */
export const confirmPayment = async (clientSecret, elements, billingDetails) => {
  const stripe = await stripePromise;

  if (!stripe) {
    console.error(" [STRIPE] Stripe instance failed to load.");
    return { error: "Stripe failed to initialize." };
  }

  try {
    console.log(" [STRIPE] Confirming Payment...");

    const cardElement = elements.getElement(CardElement);  //  Ensure this works with Stripe Elements

    if (!cardElement) {
      console.error(" [STRIPE] Card Element not found.");
      return { error: "Card Element not found." };
    }

    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement,
        billing_details: billingDetails,
      },
      setup_future_usage: "off_session", // Add this line
    });

    if (result.error) {
      console.error(" [STRIPE] Payment Failed:", result.error.message);
      return { error: result.error.message };
    }

    console.log(" [STRIPE] Payment Confirmed:", result.paymentIntent.id);
    return { success: true, paymentIntentId: result.paymentIntent.id };
  } catch (error) {
    console.error(" [STRIPE] Payment Confirmation Error:", error.message);
    return { error: error.message };
  }
};

/*
export const createSubscriptionIntent = async (payload) => {
  try {
    
    console.log(" [STRIPE] Creating Subscription Intent...");
    console.log(" [STRIPE] Payload:", payload);

    const response = await apiClient.post("/stripe/subscription-intent/", payload);

    if (response.data.client_secret && response.data.subscription_id) {
      console.log(" [STRIPE-createSubscriptionIntent] Subscription Intent Created:", response.data.subscription_id);
      console.log(" [STRIPE-createSubscriptionIntent] Customer ID:", response.data.customer_id); //  ADD: Debug log

      sessionStorage.setItem("subscription_session_id", response.data.session_id);

      return {
        clientSecret: response.data.client_secret,
        subscriptionId: response.data.subscription_id,
        sessionId: response.data.session_id,
        invoiceUrl: response.data.invoice_url,
        customerId: response.data.customer_id,  // FIX: Add customer_id
      };
    } else {
      throw new Error(" Invalid response from Stripe API.");
    }
  } catch (error) {
    console.error(" [STRIPE] Subscription Intent Error:", error.response?.data || error.message);
    return null;
  }
};

export const retrieveSubscriptionIntent = async (sessionId) => {
  try {
    console.log(` [STRIPE] Retrieving Subscription Intent for session: ${sessionId}`);

    const response = await apiClient.get(`/stripe/subscription-intent/${sessionId}/`);

    if (response.data.client_secret && response.data.subscription_id) {
      console.log(` [STRIPE-retrieveSubscriptionIntent] Subscription Intent Retrieved: ${response.data.subscription_id}`);
      console.log(" [STRIPE-retrieveSubscriptionIntent] Customer ID:", response.data.customer_id); //  ADD: Debug log


      return {
        clientSecret: response.data.client_secret,
        subscriptionId: response.data.subscription_id,
        invoiceUrl: response.data.invoice_url,
        customerId: response.data.customer_id,  // FIX: Add customer_id
      };
    } else {
      console.warn(" [STRIPE] SubscriptionIntent retrieval failed or returned incomplete data.");
      return null;
    }
  } catch (error) {
    console.error(" [STRIPE] Failed to retrieve Subscription Intent:", error.response?.data || error.message);
    return null;
  }
};

*/