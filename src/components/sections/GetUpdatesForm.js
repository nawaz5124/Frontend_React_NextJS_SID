import { useState } from "react";

export default function GetUpdatesForm() {
  //  State to track form inputs
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    postalAddress: "",
    consent: false,
  });

  //  State to track submission status
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  //  Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  //  Handle form submission (simulating real-time feedback)
  const handleSubmit = (e) => {
    e.preventDefault();
    
    //  Validate Required Fields
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.mobile || !formData.postalAddress) {
      setError("Please fill in all the fields.");
      return;
    }

    //  Ensure GDPR Consent is checked
    if (!formData.consent) {
      setError("You must agree to receive updates.");
      return;
    }

    //  Simulate API delay
    setTimeout(() => {
      setSubmitted(true);
      setError(""); // Reset errors
    }, 1000);
  };

  return (
    <section className="py-16 bg-gray-900 text-white px-6">
      <div className="container mx-auto max-w-2xl">
        
        {/*  FORM TITLE */}
        <h2 className="text-3xl font-bold">Get Updates</h2>

        {/*  SUCCESS MESSAGE */}
        {submitted && (
          <p className="text-green-400 mt-4">🎉 Thank you! You are now subscribed to our updates.</p>
        )}

        {/*  ERROR MESSAGE */}
        {error && <p className="text-red-400 mt-2">{error}</p>}

        {/*  FORM FIELDS */}
        <form className="mt-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* First Name */}
            <div>
              <label className="block text-sm font-bold">First Name</label>
              <input
                type="text"
                name="firstName"
                placeholder="Enter"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full p-3 bg-gray-800 text-white rounded-md"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-bold">Last Name</label>
              <input
                type="text"
                name="lastName"
                placeholder="Enter"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full p-3 bg-gray-800 text-white rounded-md"
              />
            </div>
          </div>

          {/* Email Address */}
          <div className="mt-4">
            <label className="block text-sm font-bold">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 bg-gray-800 text-white rounded-md"
            />
          </div>

          {/* Mobile Number & Postal Address */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-bold">Mobile Number</label>
              <input
                type="text"
                name="mobile"
                placeholder="Enter"
                value={formData.mobile}
                onChange={handleChange}
                className="w-full p-3 bg-gray-800 text-white rounded-md"
              />
            </div>

            <div>
              <label className="block text-sm font-bold">Postal Address</label>
              <input
                type="text"
                name="postalAddress"
                placeholder="Write"
                value={formData.postalAddress}
                onChange={handleChange}
                className="w-full p-3 bg-gray-800 text-white rounded-md"
              />
            </div>
          </div>

          {/* GDPR Consent */}
          <div className="mt-4 flex items-center">
            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
              className="w-5 h-5 bg-gray-800 text-green-500"
            />
            <label className="ml-2 text-sm">
              I am happy to receive updates from Camel Foundation by email (including social media), SMS, and post.
            </label>
          </div>

          {/* SUBMIT BUTTON */}
          <button 
            type="submit"
            className="mt-6 px-6 py-2 bg-green-500 text-white font-bold rounded-md hover:bg-green-600 transition"
          >
            SUBMIT
          </button>
        </form>

        {/*  PRIVACY POLICY NOTICE */}
        <p className="text-xs text-gray-400 mt-4">
          We will always treat your personal information with the utmost care and will keep it private. 
          You can opt out at any time by emailing us at 
          <a href="mailto:info@camelfoundation.org" className="text-blue-400 hover:underline"> info@camelfoundation.org</a> 
          or clicking the unsubscribe button in one of our emails.
        </p>
      </div>
    </section>
  );
}