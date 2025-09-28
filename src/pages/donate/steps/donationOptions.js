import { useState } from "react"; //Stores temporary UI data like form inputs.
import { useRouter } from "next/router"; //Handles navigation and reading URL parameters.
import { useDonationContext } from "@/context/DonationContext"; //Stores global donation data across multiple pages.
import Layout from "@components/layout/Layout"; //  Clean & safe
import StepArrowBar from "@/components/ui/StepArrowBar"; //  Import reusable component
export default function DonationDetails() {
  const router = useRouter();
  const { state, dispatch } = useDonationContext(); // Access state and dispatch from global context

  // State for selected options
  const [selectedFund, setSelectedFund] = useState("");
  const [selectedCause, setSelectedCause] = useState("");
  const [selectedAmount, setSelectedAmount] = useState("");
  const [customAmount, setCustomAmount] = useState("");
  const [errors, setErrors] = useState({});

  // Predefined options - This is the place need to make changes
  const funds = ["sadaqah", "lillah", "other"];
  const causes = ["building_institutions", "sponsoring_child", "where_needed"];
  const amounts = ["100", "50", "20", "10"];

  // Validate the form before proceeding
  const validateForm = () => {
    const newErrors = {};

    // Check if Fund and Cause are selected
    if (!selectedFund) { newErrors.fund = "Please select a Fund."; }
    if (!selectedCause) { newErrors.cause = "Please select a Cause.";}
    // Check if a donation amount or custom amount is provided
    if (!selectedAmount && !customAmount) { newErrors.amount = "Please select a donation amount or enter a custom amount.";}

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle navigation to the next step
  const handleNext = () => {
    console.log("Validating Donation Details...");

    if (!validateForm()) {
      console.log("Validation failed:", errors);
      return;
    }

    // Update global state
    dispatch({
      type: "SET_DONATION_DETAILS",
      payload: {
        fund: selectedFund,
        cause: selectedCause,
        amount: selectedAmount || customAmount,
      },
    });

    // Log updated global context state
    console.log("Updated Global State (Donation Details):", state);

    // Navigate to the next page .push("/donate/steps/personalDetails")
    router
      .push("/donate/personal")
      .then(() =>
        console.log(
          `Navigation to personalDetails successful at ${new Date().toISOString()}`
        )
      )
      .catch((error) => {
        console.error("Navigation failed:", error);
        alert("Failed to navigate. Please try again.");
      });
  };

  return (
    <Layout>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 pt-20">      
        {/* Header <h1 className="text-2xl sm:text-3xl md:text-4xl text-white font-bold mb-6 text-center px-4">Select Donation</h1> */}
      
        {/* Reusable Step Bar */}
        <StepArrowBar
          currentStep={2}
          steps={["Start", "Step1", "Step2", "Step3", "Step4", "End"]}
        />


      <div className="bg-white p-4 sm:p-6 rounded-lg shadow-lg space-y-6 w-full max-w-xl mx-auto">
        <h1 className="text-2xl sm:text-3xl md:text-4xl text-black font-bold mb-6 text-center px-4">Select Donation</h1>
        {/* Fund Selection */}
        <div>
          <h2 className="text-xl font-bold mb-2">Select Funds</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {funds.map((fund) => (
              <button
                key={fund}
                className={`py-2 px-4 rounded ${
                  selectedFund === fund ? "bg-blue-500 text-white" : "bg-gray-300 hover:bg-blue-300"
                }`}
                onClick={() => {
                  setSelectedFund(fund);
                  setErrors((prev) => ({ ...prev, fund: "" })); // Clear fund errors
                }}
              >
                {fund}
              </button>
            ))}
          </div>
          {errors.fund && <p className="text-red-500 mt-2">{errors.fund}</p>}
        </div>

        {/* Cause Selection */}
        <div>
          <h2 className="text-xl font-bold mb-2">Select Cause</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {causes.map((cause) => (
              <button
                key={cause}
                className={`py-2 px-4 rounded ${
                  selectedCause === cause ? "bg-blue-500 text-white" : "bg-gray-300 hover:bg-blue-300"
                }`}
                onClick={() => {
                  setSelectedCause(cause);
                  setErrors((prev) => ({ ...prev, cause: "" })); // Clear cause errors
                }}
              >
                {cause}
              </button>
            ))}
          </div>
          {errors.cause && <p className="text-red-500 mt-2">{errors.cause}</p>}
        </div>

        {/* Donation Amount */}
        <div>
          <h2 className="text-xl font-bold mb-2">Select Amount</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {amounts.map((amount) => (
              <button
                key={amount}
                className={`py-2 px-4 rounded ${
                  selectedAmount === amount ? "bg-blue-500 text-white" : "bg-gray-300 hover:bg-blue-300"
                }`}
                onClick={() => {
                  setSelectedAmount(amount);
                  setCustomAmount(""); // Clear custom amount
                  setErrors((prev) => ({ ...prev, amount: "" })); // Clear amount errors
                }}
              >
                {amount}
              </button>
            ))}
          </div>
          <div className="mt-4">
            <label className="block mb-2">Other Amount:</label>
            <input
              type="number"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setSelectedAmount(""); // Clear preset amounts
                setErrors((prev) => ({ ...prev, amount: "" })); // Clear amount errors
              }}
              className="border px-4 py-2 rounded w-full"
            />
          </div>
          {errors.amount && <p className="text-red-500 mt-2">{errors.amount}</p>}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <button
            onClick={() => router.push("/donate")}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Back
          </button>
          <button
            onClick={handleNext}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Next
          </button>
        </div>
      </div>
    </div>
    </Layout>
  );
}