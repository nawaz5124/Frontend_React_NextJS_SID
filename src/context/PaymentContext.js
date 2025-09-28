


import { createContext, useContext, useReducer } from "react";

// Create Context
const PaymentContext = createContext();

// Initial State (Only for Payment Data)
const initialState = {
  paymentDetails: {}, // Stores transaction ID, payment mode, etc.
};

// Reducer Function
const paymentReducer = (state, action) => 
{
  switch (action.type) 
  {
    case "SET_PAYMENT_DETAILS":
      return { ...state, paymentDetails: action.payload };
    default:
      return state;
  }
};

// Context Provider Component
export const PaymentProvider = ({ children }) => {
  const [state, dispatch] = useReducer(paymentReducer, initialState);

  return (
    <PaymentContext.Provider value={{ state, dispatch }}>
      {children}
    </PaymentContext.Provider>
  );
};

// Custom Hook to Access Payment Context
export const usePaymentContext = () => {
  const context = useContext(PaymentContext);
  if (!context) {
    throw new Error("usePaymentContext must be used within a PaymentProvider");
  }
  return context;
};