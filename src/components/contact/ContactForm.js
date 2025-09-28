import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    postcode: "",
    subject: "",
    message: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle changes in form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError(""); // Clear errors when user types
  };

  // Mock submit handler (saves to localStorage for now)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.firstName || !formData.email || !formData.message) {
      setError("First Name, Email, and Message are required.");
      return;
    }

    const savedSubmissions = JSON.parse(localStorage.getItem("contactSubmissions") || "[]");
    savedSubmissions.push(formData);
    localStorage.setItem("contactSubmissions", JSON.stringify(savedSubmissions));

    setSuccess(" Your enquiry has been submitted successfully!");

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      postcode: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Leave us your enquiries</h2>
      <p className="mb-8 text-gray-700">
        We are here to assist you with any questions, feedback, or support you may need.
        Please fill out the form below, and our team will get back to you as soon as possible.
      </p>

      {error && <p className="text-red-500 mb-4">{error}</p>}
      {success && <p className="text-green-600 mb-4">{success}</p>}

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name *" className="border border-gray-300 rounded px-4 py-2 w-full" />
          <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" className="border border-gray-300 rounded px-4 py-2 w-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address *" className="border border-gray-300 rounded px-4 py-2 w-full" />
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" className="border border-gray-300 rounded px-4 py-2 w-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="House Number and Street" className="border border-gray-300 rounded px-4 py-2 w-full" />
          <input type="text" name="postcode" value={formData.postcode} onChange={handleChange} placeholder="Post Code" className="border border-gray-300 rounded px-4 py-2 w-full" />
        </div>

        <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" className="border border-gray-300 rounded px-4 py-2 w-full" />

        <textarea rows="4" name="message" value={formData.message} onChange={handleChange} placeholder="Message *" className="border border-gray-300 rounded px-4 py-2 w-full"></textarea>

        <button type="submit" className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600 transition">Send</button>
      </form>
    </div>
  );
}