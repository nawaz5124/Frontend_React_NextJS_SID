// src/utils/mobileInput.js
import React, { useState, useEffect } from "react";

const MobileInput = ({ value, onChange }) => {
  const [error, setError] = useState("");

  const validateMobile = (input) => {
    const cleaned = input.replace(/\s/g, "");
    const pattern = /^(?:0|\+44)[0-9]{10}$/;

    if (cleaned && !pattern.test(cleaned)) {
      setError("Please enter a valid UK mobile number (e.g. 07879921917 or +447879921917)");
    } else {
      setError("");
    }

    onChange(cleaned); // Always return cleaned value
  };

  return (
    <div className="w-full">
      <input
        type="tel"
        placeholder="Mobile No*"
        className={`border px-4 py-2 rounded w-full ${
          error ? "border-red-500" : "border-gray-300"
        }`}
        value={value}
        onChange={(e) => validateMobile(e.target.value)}
      />
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default MobileInput;