
import { createContext, useContext, useReducer } from "react";

const DonationContext = createContext();

const initialState = {
  paymentPlanDetails: {
    donationFrequency: "", // Example: "One-Off"
  },
  personalDetails: {
    title: "", // Example: "Mr."
    firstName: "", // Example: "Nawaz"
    lastName: "", // Example: "Mohammed"
    orgName: "", // Example: "Charity Foundation"
    email: "", // Example: "nawaz.mohammed@tesose.com"
    mobile: "", // Example: "07879921917"
    stripeCustomerId: "", // Example: "cus_ABC001"
  },
  addressDetails: {
    firstLine: "", // Example: "160"
    street: "", // Example: "Masons Way"
    city: "", // Example: "Solihull"
    county: "", // Example: "Birmingham"
    postcode: "", // Example: "B92 7JF"
  },
  donationDetails: {
    cause: "", // Example: "sponsoring_child"
    amount: 0.0, // Example: 100.00
    payment_intent_id: "", // Payment Intent Id
    gdprConsent: false, // Example: false
    cftFundConsent: false, // Example: true
    giftAidConsent: false, // Example: false
  },
  paymentDetails: {
    paymentMode: "", // Example: "Card"
    currency: "GBP", // Default: "GBP"
    paymentReference: "", // Example: "11081499009"
    transactionId: "", // Example: "N1N119"
  },
};

const donationReducer = (state, action) => {
  switch (action.type) {
    case "SET_PAYMENT_PLAN":
      return { ...state, paymentPlanDetails: action.payload };
    case "SET_PERSONAL_DETAILS":
      return { ...state, personalDetails: action.payload };
    case "SET_ADDRESS_DETAILS":
      return { ...state, addressDetails: action.payload };
    case "SET_DONATION_DETAILS":
      return { ...state, donationDetails: action.payload };
    case "SET_PAYMENT_DETAILS":
      return { ...state, paymentDetails: action.payload };
    case "RESET_DONATION_CONTEXT": // Optional for resetting state
      return { ...initialState };
    default:
      return state;
  }
};

export const DonationProvider = ({ children }) => {
  const [state, dispatch] = useReducer(donationReducer, initialState);

  return (
    <DonationContext.Provider value={{ state, dispatch }}>
      {children}
    </DonationContext.Provider>
  );
};

export const useDonationContext = () => useContext(DonationContext);