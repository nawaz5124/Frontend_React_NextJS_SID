import { useRouter } from "next/router";
import { useDonationContext } from "@/context/DonationContext";
import StepArrowBar from "@/components/ui/StepArrowBar";
import Layout from "@components/layout/Layout";
import { useState } from "react";
import { sendDonationEmail } from "@/utils/emailSender";
import "react-toastify/dist/ReactToastify.css";

export default function Confirmation() {
  const router = useRouter();
  const { state } = useDonationContext();
  const [showMessage, setShowMessage] = useState(false);

  const handleConfirm = async () => {
    console.log(" Final Payload:", state);

    const token = sessionStorage.getItem("jwt_token");

    const emailPayload = {
      to_email: state?.personalDetails?.email,
      name: state?.personalDetails?.firstName,
      amount: state?.donationDetails?.amount,
      cause: state?.donationDetails?.cause,
      reference: state?.paymentDetails?.paymentReference,
      template: "donation_receipt",
      from_email: "TESTING CFT",
      from_name: "CFT Team",
      reply_to: "info@tesose.com",
      cc: ["nawaz5124@yahoo.com"],
      bcc: ["info@tesose.com"],
    };

    try {
      const { ok, error } = await sendDonationEmail({ token, payload: emailPayload });

      if (ok) {
        setShowMessage(true);
        sessionStorage.removeItem("payment_initialized");
        sessionStorage.removeItem("donation_session_id");

        setTimeout(() => {
          router.push("/"); // Redirect after toast
        }, 3000);
      } else {
        alert(error || " Failed to send email.");
      }
    } catch (err) {
      console.error(" Email Exception:", err);
      alert("Something went wrong while sending email.");
    }
  };

  return (
    <Layout>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500">
        <StepArrowBar currentStep={6} steps={["Start", "Step1", "Step2", "Step3", "Step4", "End"]} />
        <p className="text-white mb-6">Your generous contribution has been received and confirmed.!</p>

        <div className="bg-white p-6 rounded-lg shadow-lg space-y-4 w-full max-w-2xl">
          <h2 className="text-xl font-bold">Donation Type</h2>
          <p>{state.paymentPlanDetails?.donationFrequency || "Not specified"}</p>

          <h2 className="text-xl font-bold">Donation Details</h2>
          <ul>
            <li>Cause: {state.donationDetails?.cause || "Not specified"}</li>
            <li>Amount: {state.donationDetails?.amount || "Not specified"}</li>
            <li>Gift Aid Consent: {state.donationDetails?.giftAidConsent ? "Yes" : "No"}</li>
          </ul>

          <h2 className="text-xl font-bold">Payment Details</h2>
          <ul>
            <li>Payment Mode: {state.paymentDetails?.paymentMode || "Not specified"}</li>
            <li>Currency: {state.paymentDetails?.currency || "Not specified"}</li>
            <li>Payment Reference: {state.paymentDetails?.paymentReference || "Not specified"}</li>
          </ul>

          {showMessage && (
            <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30">
              <div className="bg-green-600 text-white px-6 py-3 rounded shadow-lg text-center text-lg animate-fade-in-up">
                ✅ Thank you! Your donation has been received and confirmed.
              </div>
            </div>
          )}

          <div className="flex justify-center mt-4">
            <button
              onClick={handleConfirm}
              className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600 transition"
            >
              Confirm/Close
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}