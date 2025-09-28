
import { fetchAddresses } from "@utils/addressLookup";

export const searchPostcode = async (postcode, setAddressList, setError) => {
  setError("");
  try {
    console.log(`🔍 Searching for addresses with postcode: ${postcode}`);

    const { addresses, error } = await fetchAddresses(postcode);

    if (addresses.length > 0) {
      console.log(" Addresses retrieved successfully:", addresses);
      setAddressList(addresses);
    } else {
      console.warn(" No addresses found.");
      setAddressList([]);
    }

    setError(error);
  } catch (err) {
    console.error(" Failed to fetch addresses:", err);
    setError("Failed to fetch addresses. Please try again.");
  }
};