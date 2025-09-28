import { useState } from "react";
import { useRouter } from "next/router";

export const useAddressDetails = () => {
  const router = useRouter();
  const { type } = router.query;

  const [isManual, setIsManual] = useState(false);
  const [postcode, setPostcode] = useState("");
  const [addressList, setAddressList] = useState([]);
  const [manualAddress, setManualAddress] = useState({
    houseNumber: "",
    street: "",
    city: "",
    postcode: "",
  });
  const [selectedAddress, setSelectedAddress] = useState({
    summaryline: "",
    number: "",
    street: "",
    posttown: "",
    postcode: "",
  });
  const [error, setError] = useState("");

  const validateAddress = () => {
    if (isManual) {
      if (!manualAddress.houseNumber || !manualAddress.street || !manualAddress.city || !manualAddress.postcode) {
        setError("Please fill in all the fields for manual address.");
        console.log("Validation failed: Missing manual address fields");
        return false;
      }
    } else if (!selectedAddress.summaryline) {
      setError("Please select an address from the list.");
      console.log("Validation failed: No address selected");
      return false;
    }
    setError(""); // Clear error if validation passes
    return true;
  };

  const navigateToGiftAidDetails = (finalAddress) => {
    console.log("Selected Address:", finalAddress);
    router.push({
      pathname: "/donate/steps/giftAidDetails",
      query: { type },
    });
  };

  return {
    type,
    isManual,
    setIsManual,
    postcode,
    setPostcode,
    addressList,
    setAddressList,
    manualAddress,
    setManualAddress,
    selectedAddress,
    setSelectedAddress,
    error,
    setError,
    validateAddress,
    navigateToGiftAidDetails,
  };
};