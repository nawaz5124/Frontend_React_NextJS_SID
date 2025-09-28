/**
 * Prepares the full donation payload before sending it to `/donations/create/`
 * @param {object} donationState - State from DonationContext
 * @param {string} paymentIntentId - Stripe Payment Intent ID
 * @param {string} paymentMode - Payment method (Card, Bank Transfer, etc.)
 * @returns {object} - Complete donation payload
 */
export const prepareDonationPayload = (donationState, paymentIntentId, paymentMode) => {
    return {
      paymentPlanDetails: {
        donationFrequency: donationState.paymentPlanDetails?.donationFrequency || "One-Off",
      },
      personalDetails: {
        title: donationState.personalDetails?.title || "Not specified",
        firstName: donationState.personalDetails?.firstName || "Not specified",
        lastName: donationState.personalDetails?.lastName || "Not specified",
        orgName: donationState.personalDetails?.orgName || "",
        email: donationState.personalDetails?.email || "Not specified",
        mobile: donationState.personalDetails?.mobile || "Not specified",
        stripeCustomerId: donationState.personalDetails?.stripeCustomerId || "",
      },
      addressDetails: {
        firstLine: donationState.addressDetails?.number || "Not specified",
        street: donationState.addressDetails?.street || "Not specified",
        city: donationState.addressDetails?.posttown || "Not specified",
        county: donationState.addressDetails?.county || "Not specified",
        postcode: donationState.addressDetails?.postcode || "Not specified",
      },
      donationDetails: {
        fund: donationState.donationDetails?.fund || "Not specified",
        cause: donationState.donationDetails?.cause || "Not specified",
        amount: parseFloat(donationState.donationDetails?.amount || 0).toFixed(2),
        gdprConsent: donationState.donationDetails?.gdprConsent || false,
        cftFundConsent: donationState.donationDetails?.cftFundConsent || false,
        giftAidConsent: donationState.donationDetails?.giftAidConsent || false,
      },
      paymentDetails: {
        paymentMode: paymentMode,
        currency: "GBP",
        paymentReference: paymentIntentId, //  Assign intent ID
        transactionId: "", //  Webhook will update this later
      },
    };
  };


