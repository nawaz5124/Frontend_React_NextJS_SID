import apiClient from "@services/apiClient"; 


export const fetchAddresses = async (postcode) => {
  if (!postcode) {
    console.error(" [ADDRESS] No postcode provided!");
    return { addresses: [], error: "No postcode provided" };
  }

  try {
    console.log(`📡 [ADDRESS] Fetching addresses for postcode: ${postcode}`);

    const response = await apiClient.post("/address/lookup/", { postcode });

    if (!response || !response.data) {
      throw new Error(" [ADDRESS] Invalid API response");
    }

    const { data } = response;

    if (data.success && Array.isArray(data.data)) {
      return { addresses: data.data, error: null };
    } else {
      return { addresses: [], error: "Unexpected response from server" };
    }
  } catch (err) {
    return { addresses: [], error: err.message };
  }
};