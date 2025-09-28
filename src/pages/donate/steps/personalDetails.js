import { useRouter } from "next/router";
import { useState } from "react";
import { useDonationContext } from "@/context/DonationContext"; // Import the global context
import Layout from "@components/layout/Layout"; //  Clean & safe
import StepArrowBar from "@/components/ui/StepArrowBar"; // ✅ Import reusable component
import { handleNameInput } from "@/utils/formValidators";
import { isValidUKMobile } from "@/utils/validators";

import MobileInput from "@/components/common/MobileInput";



export default function PersonalDetails() {
  const router = useRouter(); // Hook for navigation
  const { type } = router.query; // Retrieve the donation type from the query parameters
  const { state, dispatch } = useDonationContext(); // Access global context
  

  // State to manage personal details form
  const [formData, setFormData] = useState({
    title: "",
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    isOrganization: false, // Track if donation is on behalf of an organization
    orgName: "", // Organization name
  });

  // Handle the "Next" button click
  const handleNext = (e) => {
    e.preventDefault(); // Prevent the form from refreshing the page

    // Validate required fields
  const errors = [];

  // Validate required fields
  const namePattern = /^[a-zA-Z\s'-]{2,30}$/;

  if (!formData.title.trim()) {
      errors.push("Please select a Title.");
    }

  if (!formData.firstName.trim()) {
    errors.push("First Name is required.");
  } else if (!namePattern.test(formData.firstName.trim())) {
    errors.push("First Name should only contain letters and be 2–30 characters.");
  }


  if (!formData.lastName.trim()) {
    errors.push("Last Name is required.");
  } else if (!namePattern.test(formData.lastName.trim())) {
    errors.push("Last Name should only contain letters and be 2–30 characters.");
  }

  // Basic email pattern check
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!formData.email.trim() || !emailPattern.test(formData.email))
    errors.push("A valid Email ID is required.");


  if (!isValidUKMobile(formData.mobile.trim())) {
    errors.push("Enter a valid UK Mobile No (e.g. 07879921917 or +447879921917)");
  }
  // If organization selected, validate name
  if (formData.isOrganization && !formData.orgName.trim()) {
    errors.push("Organization Name is required.");
  }

  // If there are errors, show alert and return
  if (errors.length > 0) {
    alert(errors.join("\n")); // <-- no need to double escape here
    return;
  }

    // Dispatch the form data to the global context
    dispatch({
      type: "SET_PERSONAL_DETAILS",
      payload: { ...formData },
    });

    // Log the updated global state
    console.log("Updated Global Context (Personal Details):", {
      ...state,
      personalDetails: { ...formData },
    });

    // Navigate to the Address Details step
    //router.push(`/donate/steps/addressDetails?type=${type}`);  router.push(`/donate/steps/addressDetails`);
    router.push(`/donate/address`);
  };


  return (
    <Layout>
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-4">
      {/* Header */}
      {/* <h1 className="text-4xl text-white font-bold mb-8">Your Personal Details</h1> */}

        {/* ✅ Reusable Step Bar */}
        <StepArrowBar
          currentStep={3}
          steps={["Start", "Step1", "Step2", "Step3", "Step4", "End"]}
        />

      <div className="bg-white p-6 rounded-lg shadow-lg space-y-6 w-full max-w-sm sm:max-w-md md:max-w-lg">
        <h1 className="text-4xl text-black text-center font-bold mb-8">Personal Details</h1>
      {/* <p className="text-black mb-6">Donation Type: {type}</p> */}
      {/* Form */}
      <form className="space-y-4 w-full max-w-md" onSubmit={handleNext}>
        {/* Title */}
        <div className="relative">
           {/* Title <label htmlFor="title" className="block text-gray-700 mb-2"> Select Title </label> */}
          <select
            id="title"
            className="border px-4 py-2 rounded w-full bg-white text-black focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          >
            <option value="">Select Title</option>
            <option value="Mr.">Mr.</option>
            <option value="Ms.">Ms.</option>
            <option value="Mrs.">Mrs.</option>
            <option value="Dr.">Dr.</option>
          </select>
        </div>


        <input
          type="text"
          placeholder="First Name*"
          className="border px-4 py-2 rounded w-full"
          value={formData.firstName}
          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
          onKeyDown={handleNameInput}
        />


        <input
          type="text"
          placeholder="Last Name*"
          className="border px-4 py-2 rounded w-full"
          value={formData.lastName}
          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
          onKeyDown={handleNameInput}
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email ID*"
          className="border px-4 py-2 rounded w-full"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value.toLowerCase().trimStart() })}
        />


        {/* Mobile */}
        <MobileInput
          value={formData.mobile}
          onChange={(val) => setFormData({ ...formData, mobile: val })}
        />
        {/* Organization Checkbox */}
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="isOrganization"
            checked={formData.isOrganization}
            onChange={(e) =>
              setFormData({ ...formData, isOrganization: e.target.checked })
            }
          />
          <label htmlFor="isOrganization" className="text-gray-700">
            I am paying on behalf of an organization
          </label>
        </div>

        {/* Organization Name */}
        {formData.isOrganization && (
          <input
            type="text"
            placeholder="Name of Org*"
            className="border px-4 py-2 rounded w-full"
            value={formData.orgName}
            onChange={(e) =>
              setFormData({ ...formData, orgName: e.target.value })
            }
          />
        )}

        {/* Navigation Buttons  onClick={() => router.push("/donate/steps/donationOptions")} */}
        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => router.push("/donate/type")}
            className="bg-gray-500 text-white px-6 py-3 rounded hover:bg-gray-600 transition"
          >
            Back
          </button>
          <button
            type="submit"
            className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600 transition"
          >
            Next
          </button>
        </div>
      </form>
    </div>
    </div>
    </Layout>
  );
}