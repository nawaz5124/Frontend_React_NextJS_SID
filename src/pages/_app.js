import "slick-carousel/slick/slick.css"; //  Import slick-carousel default styles
import "slick-carousel/slick/slick-theme.css"; //  Import slick-carousel theme styles
import "../styles/globals.css"; //  Import global CSS styles

import { useEffect } from "react"; //  Needed for DevTools prevention
import { DonationProvider } from "@context/DonationContext"; //  Manages Donation State
import { PaymentProvider } from "@context/PaymentContext"; //  Manages Payment State
import { Elements } from "@stripe/react-stripe-js"; //  Stripe Elements for payments
import { loadStripe } from "@stripe/stripe-js"; //  Load Stripe.js API
//import { frontendLogger } from "@/utils/logger";

import '@utils/logger'; //  Automatically applies global logging

//  Import Toastify for notifications
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

//  Initialize Stripe with Public Key
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

//  Toggle Security Features based on ENV Variable
const IS_PRODUCTION = process.env.NEXT_PUBLIC_IS_PRODUCTION === "true";

//  Detect Mobile Device
const isMobileDevice = () => /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);



export default function App({ Component, pageProps }) {
  useEffect(() => {
    if (IS_PRODUCTION && !isMobileDevice()) {
      console.log("🔒 Production Mode: Security Features Enabled");

      //  Disable Right Click (Prevent Inspect Element)
      const disableRightClick = (event) => event.preventDefault();
      document.addEventListener("contextmenu", disableRightClick);

      //  Block DevTools Shortcuts
      const blockShortcuts = (event) => {
        if (
          event.keyCode === 123 || // F12
          (event.ctrlKey && event.shiftKey && event.keyCode === 73) || // Ctrl + Shift + I
          (event.ctrlKey && event.shiftKey && event.keyCode === 74) || // Ctrl + Shift + J
          (event.ctrlKey && event.keyCode === 85) // Ctrl + U (View Source)
        ) {
          event.preventDefault();
          return false;
        }
      };
      document.addEventListener("keydown", blockShortcuts);


      //  Auto-close DevTools When Opened (Desktop Only)
      const detectDevTools = () => {
        if (window.outerWidth - window.innerWidth > 200 || window.outerHeight - window.innerHeight > 200) {
          console.warn("⚠️ DevTools Detected! This action is restricted.");
          window.location.reload(); // Reload instead of closing for better UX
        }
      };
      window.addEventListener("resize", detectDevTools);
      window.addEventListener("load", detectDevTools);

      //  Cleanup event listeners on component unmount
      return () => {
        document.removeEventListener("contextmenu", disableRightClick);
        document.removeEventListener("keydown", blockShortcuts);
        window.removeEventListener("resize", detectDevTools);
        window.removeEventListener("load", detectDevTools);
      };
    } else {
      console.log("🛠 Development Mode or Mobile: DevTools Prevention Disabled");
    }
  }, []);

  return (
    <DonationProvider> {/*  Wraps entire app with Donation Context */}
      <PaymentProvider> {/*  Payment Context for secure payments */}
        <Elements stripe={stripePromise}> {/* 🔗 Stripe Elements Wrapper */}
          <>
            <Component {...pageProps} />
            <ToastContainer /> {/* Added Toast Notifications */}
          </>
        </Elements>
      </PaymentProvider>
    </DonationProvider>
  );
}