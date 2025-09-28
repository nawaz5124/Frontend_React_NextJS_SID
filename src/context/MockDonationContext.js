import React, { createContext, useContext, useReducer } from "react";

const MockDonationContext = createContext();

const mockInitialState = {
  donationDetails: {
    fund: null,
    cause: null,
    amount: null,
  },
  paymentPlan: "One-Off",
};

function mockDonationReducer(state, action) 
{
  switch (action.type) 
  {
    case "SET_DONATION_DETAILS":
      return {
        ...state,
        donationDetails: { ...state.donationDetails, ...action.payload },
      };
    case "SET_PAYMENT_PLAN":
      return { ...state, paymentPlan: action.payload };
    default:
      return state;
  }
}

export function MockDonationProvider({ children }) 
{
  const [state, dispatch] = useReducer(mockDonationReducer, mockInitialState);
  return (
    <MockDonationContext.Provider value={{ state, dispatch }}>
      {children}
    </MockDonationContext.Provider>
  );
}

export const useMockDonationContext = () => useContext(MockDonationContext);