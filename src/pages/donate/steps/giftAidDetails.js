import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import { useDonationContext } from "@/context/DonationContext";
import StepArrowBar from "@/components/ui/StepArrowBar";
import Layout from "@components/layout/Layout";

export default function DonationConsents() {
  const router = useRouter();
  console.log(" giftAidDetails.js mounted");

  const { state, dispatch } = useDonationContext();

  // Extract key sections from global donation context
  const donationDetails = state?.donationDetails || {};
  const personalDetails = state?.personalDetails || {};
  const addressDetails = state?.addressDetails || {};
  const paymentDetails = state?.paymentDetails || {};
  const donationFrequency = state?.paymentPlanDetails?.donationFrequency || "One-Off";
  const amount = parseFloat(donationDetails.amount || 0);
  const boostedAmount = (amount * 1.25).toFixed(2);

  console.log(" Before donationFrequency:", donationFrequency);

  //  UI State
  const [giftAidConsent, setGiftAidConsent] = useState(null);
  const [gdprConsent, setGdprConsent] = useState(false);
  const [cftConsent, setCftConsent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    console.log(" useEffect → Printing DonationContext state values");

    console.log(" donationDetails:", donationDetails);
    console.log(" personalDetails:", personalDetails);
    console.log(" addressDetails:", addressDetails);
    console.log(" paymentDetails:", paymentDetails);
    console.log(" donationAmount:", amount);
    console.log(" boostedAmount (w/ GiftAid):", boostedAmount);
    console.log(" donationFrequency:", donationFrequency);
  }, [state]);

  const handleNext = () => {
    console.log(" handleNext() clicked");

    if (giftAidConsent === null) {
      setError("Please select your Gift Aid preference.");
      return;
    }
    if (!gdprConsent) {
      setError("Please consent to GDPR terms.");
      return;
    }
    if (!cftConsent) {
      setError("Please consent to be contacted about CFT fund updates.");
      return;
    }

    setError("");

    //  Update donation context with consents
    const updatedDonationDetails = {
      ...donationDetails,
      giftAidConsent,
      gdprConsent,
      cftFundConsent: cftConsent,
    };

    console.log(" Dispatching updated donationDetails:", updatedDonationDetails);
    dispatch({
      type: "SET_DONATION_DETAILS",
      payload: updatedDonationDetails,
    });

    //  Routing based on frequency
    if (donationFrequency === "Monthly") {
      console.log(" Monthly donation selected, navigating to /donate/subscription");
      router.push("/donate/subscription");
    } else {
      console.log(" One-Off donation selected, navigating to /donate/payment");
      router.push("/donate/payment");
    }
  };

  return (
    <Layout>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
        <StepArrowBar
          currentStep={5}
          steps={["Start", "Step1", "Step2", "Step3", "Step4", "End"]}
        />

        <div className="bg-white p-6 rounded-lg shadow-lg space-y-6 w-full max-w-lg">
          <h1 className="text-4xl text-black font-bold mb-8">Donation Consents</h1>

          {/* Gift Aid Section */}
          <div>
            <h2 className="text-xl font-bold">Boost Your Donation</h2>
            <p>
              If you're a UK taxpayer, you can boost your donation by 25p for every £1
              you donate.
            </p>

            <div className="flex space-x-4 mt-4">
              <button
                className={`flex-1 px-6 py-3 rounded ${
                  giftAidConsent === true
                    ? "bg-green-500 text-white"
                    : "bg-gray-300 hover:bg-green-300"
                }`}
                onClick={() => setGiftAidConsent(true)}
              >
                Yes, I am a UK taxpayer
              </button>
              <button
                className={`flex-1 px-6 py-3 rounded ${
                  giftAidConsent === false
                    ? "bg-red-500 text-white"
                    : "bg-gray-300 hover:bg-red-300"
                }`}
                onClick={() => setGiftAidConsent(false)}
              >
                No, I am not a UK taxpayer
              </button>
            </div>
          </div>

          {/* Boosted Donation Display */}
          {giftAidConsent === true && amount > 0 && (
            <div className="text-center text-lg font-semibold mt-4">
              <span className="text-gray-700">£{amount.toFixed(2)}</span>
              <span className="mx-2 text-xl">→</span>
              <span className="text-blue-600 font-bold text-xl">£{boostedAmount}</span>
            </div>
          )}

          {/* GDPR + CFT */}
          <div>
            <h2 className="text-xl font-bold">Your Privacy Preferences</h2>
            <label className="flex items-center space-x-3 mt-4">
              <input
                type="checkbox"
                className="form-checkbox h-5 w-5 text-green-500"
                checked={gdprConsent}
                onChange={(e) => setGdprConsent(e.target.checked)}
              />
              <span className="text-gray-700">I consent to GDPR terms and conditions.</span>
            </label>
            <label className="flex items-center space-x-3 mt-4">
              <input
                type="checkbox"
                className="form-checkbox h-5 w-5 text-green-500"
                checked={cftConsent}
                onChange={(e) => setCftConsent(e.target.checked)}
              />
              <span className="text-gray-700">I consent to be contacted about CFT fund updates.</span>
            </label>
          </div>

          {error && <p className="text-red-500 text-center">{error}</p>}

          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <button
              onClick={() => router.push("/donate/address")}
              className="bg-gray-500 text-white px-6 py-3 rounded hover:bg-gray-600 transition"
            >
              Back
            </button>
            <button
              onClick={handleNext}
              className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600 transition"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}