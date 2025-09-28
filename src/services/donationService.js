import apiClient from "@services/apiClient";

/**
 *  Sends donation details to backend
 * @param {object} donationData - Full donation payload
 */
export const createDonation = async (donationData) => {
  try 
  {
    console.log(" [API] Sending Donation Data to `/donations/create/`");
    const response = await apiClient.post("/donations/create/", donationData);

    console.log(" [API] Donation saved successfully:", response.data);
    return response.data;
  } catch (error) {
    console.error(" [API] Donation Error:", error.response?.data || error.message);
    return { error: error.message };
  }
};

