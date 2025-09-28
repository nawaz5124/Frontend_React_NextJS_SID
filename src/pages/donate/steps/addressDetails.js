import { useEffect } from "react"; // Import useEffect for state monitoring
import { useAddressDetails } from "@hooks/useAddressDetails"; // Custom hook for Step 3 logic
import { useDonationContext } from "@/context/DonationContext"; // Access global context
import AddressSearch from "@components/donate/AddressSearch"; // Component for postcode search
import ManualAddressForm from "@components/donate/ManualAddressForm"; // Component for manual address entry
import ToggleManual from "@components/donate/ToggleManual"; // Toggle between manual and automatic modes
import { searchPostcode } from "@utils/addressHandlers"; // Utility for API call to search addresses
import { useRouter } from "next/router"; // Import for navigation
import Layout from "@components/layout/Layout"; //  Clean & safe
import StepArrowBar from "@/components/ui/StepArrowBar"; // Import reusable component


export default function Step3() {
  const router = useRouter(); // Router instance for navigation
  const { state, dispatch } = useDonationContext(); // Access global state and dispatch
  const {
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
  } = useAddressDetails();

  // Monitor state updates
  useEffect(() => {
    console.log("Global State Updated:", state);
  }, [state]); // Log whenever the state updates

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission
    const finalAddress = isManual ? manualAddress : selectedAddress;

    // Validate manual address
    if (isManual) {
      if (
        !manualAddress.houseNumber ||
        !manualAddress.street ||
        !manualAddress.city ||
        !manualAddress.postcode
      ) {
        setError("Please fill in all the fields for manual address.");
        console.log("Validation failed: Missing manual address fields");
        return;
      }
    } else if (!selectedAddress.summaryline) {
      // Validate selected address
      setError("Please select an address from the list.");
      console.log("Validation failed: No address selected");
      return;
    }

    // Log the final validated address
    console.log("Dispatching Address Details:", finalAddress);

    // Dispatch validated address to the global context
    dispatch({
      type: "SET_ADDRESS_DETAILS",
      payload: {
        firstLine: finalAddress.houseNumber || selectedAddress.number || "",
        street: finalAddress.street,
        city: finalAddress.city || selectedAddress.posttown || "",
        county: finalAddress.county || selectedAddress.county || "",
        postcode: finalAddress.postcode,
      },
    });

        // Log the updated global state


    // Navigate to the Gift Aid Options page
    router
      .push("/donate/gift-aid")
      .then(() =>
        console.log(
          `Navigation to giftAidDetails successful at ${new Date().toISOString()}`
        )
      )
      .catch((error) => {
        console.error("Navigation failed:", error);
        alert("Failed to navigate. Please try again.");
      });
  };

  return (
    <Layout>
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
      {/* Header */}
      {/* Header <h1 className="text-4xl text-white font-bold mb-4">Your Address Details</h1> */}

        {/* Reusable   Bar */}
        <StepArrowBar
          currentStep={4}
          steps={["Start", "Step1", "Step2", "Step3", "Step4", "End"]}
        />

      <div className="bg-white p-6 rounded-lg shadow-lg space-y-6 w-full max-w-sm sm:max-w-md md:max-w-lg">
        <h1 className="text-4xl text-black text-center font-bold mb-4">Address Details</h1>
     {/* <p className="text-black mb-6">Donation Type: {type}</p> */}

      {/* Manual/Automatic Toggle */}
      <ToggleManual isManual={isManual} setIsManual={setIsManual} />

      <form className="space-y-6 w-full max-w-md" onSubmit={handleSubmit}>
        {/* Address Search */}
        {!isManual && (
          <>
            <AddressSearch
              postcode={postcode}
              setPostcode={setPostcode}
              onSearch={() =>
                searchPostcode(postcode, setAddressList, setError)
              }
              error={error}
            />
          </>
        )}

        {/* Address Dropdown */}
        {addressList.length > 0 && (
          <select
            className={`border px-4 py-2 rounded w-full ${
              selectedAddress.summaryline ? "border-green-500" : "border-gray-300"
            }`}
            value={selectedAddress.summaryline || ""}
            onChange={(e) => {
              const selected = addressList.find(
                (addr) => addr.summaryline === e.target.value
              );
              setSelectedAddress(selected);
              setManualAddress({
                houseNumber: selected?.number || "",
                street: selected?.street || "",
                city: selected?.posttown || "",
                postcode: selected?.postcode || "",
              });
            }}
          >
            <option value="">Select an Address</option>
            {addressList.map((address, index) => (
              <option key={index} value={address.summaryline}>
                {address.summaryline}
              </option>
            ))}
          </select>
        )}

        {/* Manual Address Form */}
        {isManual && (
          <ManualAddressForm
            manualAddress={manualAddress}
            setManualAddress={setManualAddress}
          />
        )}

        {/* Error Message */}
        {error && <p className="text-red-500">{error}</p>}

        {/* Navigation Buttons onClick={() => router.push("/donate/steps/personalDetails")} */}
        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => router.push("/donate/personal")}
            className="bg-gray-500 text-white px-6 py-3 rounded hover:bg-gray-600 transition"
          >
            Back
          </button>
          <button
            type="submit"
            className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600 transition"
          >
            Next
          </button>
        </div>
      </form>
    </div>
    </div>
    </Layout>
  );
}