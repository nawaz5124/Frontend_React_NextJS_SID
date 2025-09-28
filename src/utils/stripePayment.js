import axiosInstance from "@services/config"; // Reuse the existing Axios instance

export const createPaymentIntent = async (amount, currency) => {
  try {
    const response = await axiosInstance.post("/stripe/payment-intent/", {
      amount,
      currency,
    });

    const { data } = response;

    if (data.client_secret && data.payment_intent_id) {
      return {
        clientSecret: data.client_secret,
        paymentIntentId: data.payment_intent_id,
        error: null,
      };
    } else {
      console.error("Invalid API response:", data);
      return { clientSecret: null, paymentIntentId: null, error: "Invalid response from the server" };
    }
  } catch (err) {
    console.error("Error creating payment intent:", err.message);
    return { clientSecret: null, paymentIntentId: null, error: err.message };
  }
};