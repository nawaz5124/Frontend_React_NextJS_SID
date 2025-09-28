import apiClient from "@services/apiClient";

/**
 * Creates a Monthly Stripe Subscription Intent
 * @param {object} payload - Full payload passed from subscriptionDetails.js
 * @returns {object|null} Subscription response including clientSecret, subscriptionId, etc.
 */
export const createSubscriptionIntent = async (payload) => {
  try {
    console.log(" [STRIPE] Creating Subscription Intent...");
    console.log(" Subscribing with payload:", payload);
    console.log(" Base URL:", process.env.NEXT_PUBLIC_API_BASE_URL);
    console.log(" Payload:", payload);

    const response = await apiClient.post("/stripe/subscription-intent/", payload);

    if (response.data.client_secret && response.data.subscription_id && response.data.session_id) {
      console.log(" [STRIPE] Subscription Intent CreatedD:", response.data.subscription_id);
      console.log(" [STRIPE] Customer ID:", response.data.customer_id); //  ADD: Debug log

      // Save session for future retrieval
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

/**
 * Retrieves an existing Subscription Intent
 * @param {string} sessionId - ID stored in sessionStorage
 * @returns {object|null}
 */
export const retrieveSubscriptionIntent = async (sessionId) => {
  try {
    console.log(` [STRIPE] Retrieving Subscription Intent for session: ${sessionId}`);

    const response = await apiClient.get(`/stripe/subscription-intent/${sessionId}/`);

    if (response.data.client_secret && response.data.subscription_id) {
      console.log(` [STRIPE] Subscription Intent Retrieved: ${response.data.subscription_id}`);
      console.log(" [STRIPE] Customer ID:", response.data.customer_id); //  ADD: Debug log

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