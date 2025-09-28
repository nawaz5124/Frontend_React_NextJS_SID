import Layout from "@components/layout/Layout"; //  Clean & safe
import { useRouter } from "next/router";
import { useDonationContext } from "@context/DonationContext"; // Access global state
import StepArrowBar from "@/components/ui/StepArrowBar"; //  Import reusable component

export default function DonationType() {
  console.log("Inside DonationType");
  const router = useRouter(); // Hook for navigation
  const { state, dispatch } = useDonationContext(); // Access global state and dispatch actions

  // Define hardcoded donation types
  const donationTypes = [
    { name: "One-Off", description: "Make a one-time donation to support our cause." },
    { name: "Monthly", description: "Set up a recurring monthly donation to support our cause." },
  ];

  // Handle donation type selection
  const handleDonationTypeSelection = (type) => {
    console.log("Inside DonationType - handleDonationTypeSelection");

    // Update global state with selected donation type
    dispatch({
      type: "SET_PAYMENT_PLAN",
      payload: { donationFrequency: type },
    });
    console.log(`Donation Frequency Set: ${type}`);
    

    // Log the updated global state
    console.log("Updated Global State (After Dispatch):", state);

    // Navigate to the next step
    router
      .push("/donate/type")
      .then(() =>
        console.log(`Navigation to donationOptions successful at ${new Date().toISOString()}`)
      )
      .catch((error) => {
        console.error("Navigation failed:", error);
        alert("Failed to navigate. Please try again.");
      });
  };

  return (
    <Layout>
    {/*  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-rose-300 via-orange-200 to-yellow-100 px-4">*/}
    {/*  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-rose-300 via-orange-200 to-yellow-100 px-4">*/}
    {/*  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-green-200 via-teal-100 to-blue-100 px-4"> */}
    {/*  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-white via-gray-100 to-white px-4"> */}
    {/*  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-yellow-100 via-rose-200 to-pink-100 px-4"> */}
    {/*  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-yellow-100 via-rose-200 to-pink-100 px-4"> */}
    {/*  <div className="min-h-screen flex flex-col items-center justify-center bg-[#FFD700] px-4"> */}
        
        {/*  <div className="min-h-screen flex flex-col items-center justify-center bg-[#E0F2FE] px-4"> */}
          
    {/*    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr  from-green-200 via-teal-100 to-blue-100 px-4"> */}
     <div className="min-h-screen flex flex-col items-center justify-center gradient-bg px-4"> 
        {/* Header <h1 className="text-4xl text-white font-bold mb-6 text-center">Choose Donation Type</h1> */}

        {/* Reusable Step Bar */}
        <StepArrowBar
          currentStep={1} 
          steps={["Start", "Step1", "Step2", "Step3", "Step4", "End"]}
        />

        {/* Main Card */}
        <div className="bg-white p-6 rounded-lg shadow-lg space-y-6 w-full max-w-sm sm:max-w-md md:max-w-lg">
          <h1 className="text-4xl text-black font-bold mb-6 text-center">Donation Type</h1>
          <div className="grid grid-cols-1 gap-4">
            {donationTypes.map((type) => (
              <button
                key={type.name}
                className="bg-gray-300 text-black font-semibold py-3 px-4 rounded-lg shadow hover:bg-blue-300 transition duration-300 text-lg"
                onClick={() => handleDonationTypeSelection(type.name)}
                title={type.description}
              >
                {type.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}