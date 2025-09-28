import apiClient from "@services/apiClient";

/**
 * Creates a Stripe Payment Intent
 * @param {number} amount - Amount in pence (e.g., 1000 = £10)
 * @param {string} currency - Currency (e.g., GBP)
 */
export const createPaymentIntent = async (amount, currency = "GBP") => {
  try {
    console.log(" [STRIPE] Creating Payment Intent...");

    const response = await apiClient.post("/stripe/payment-intent/", { amount, currency });

    if (response.data.client_secret && response.data.payment_intent_id) {
      console.log(" [STRIPE] Payment Intent Created:", response.data.payment_intent_id);
      return {
        clientSecret: response.data.client_secret,
        paymentIntentId: response.data.payment_intent_id,
      };
    } else {
      throw new Error("Invalid response from Stripe API.");
    }
  } catch (error) {
    console.error(" [STRIPE] Payment Intent Error:", error.response?.data || error.message);
    return null;
  }
};

/**
 *  Confirms a Card Payment using Stripe's `confirmPayment`
 * @param {object} stripe - Stripe instance passed from `StripePaymentForm.js`
 * @param {object} elements - Elements instance passed from `StripePaymentForm.js`
 * @param {string} clientSecret - Stripe Client Secret for the payment
 * @param {object} billingDetails - Customer billing details
 */
export const confirmPayment = async (stripe, elements, clientSecret, billingDetails) => {
  if (!stripe || !elements) {
    console.error(" [STRIPE] Stripe or Elements is not available.");
    return { error: "Stripe or Elements is not available." };
  }

  try {
    console.log(" [STRIPE] Confirming Payment...");
    const cardElement = elements.getElement("card");
    if (!cardElement) {
      console.error(" [STRIPE] Card Element not found.");
      return { error: "Card Element not found." };
    }

    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement,
        billing_details: billingDetails,
      },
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