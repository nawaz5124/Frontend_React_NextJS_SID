/*

import SelectionStep from "@/components/donate/SelectionStep";

export default function TestPage() {
  return (
    <SelectionStep
      title="Test Selection Step"
      options={["Option 1", "Option 2", "Option 3"]}
      onSelect={(option) => console.log("Selected Option:", option)}
      nextRoute="/donate" // Example route
    />
  );
}

*/

import GiftAidOptions from "@/pages/donate/steps/giftAidDetails";
import { DonationProvider } from "@/context/DonationContext";

export default function GiftAidOptionsTest() {
  const mockState = {
    paymentPlanDetails: { donationFrequency: "One-Off" },
    personalDetails: {},
    addressDetails: {},
    donationDetails: {},
    paymentDetails: {},
  };

  const mockDispatch = (action) => {
    console.log("Mock Dispatch Triggered:", action);
  };

  return (
    <DonationProvider value={{ state: mockState, dispatch: mockDispatch }}>
      <GiftAidOptions />
    </DonationProvider>
  );
}