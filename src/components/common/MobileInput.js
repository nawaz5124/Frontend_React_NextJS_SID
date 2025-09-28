import React, { useState } from "react";

const MobileInput = ({ value, onChange }) => {
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const input = e.target.value.replace(/\s/g, "");
    onChange(input);

    // Only allow if it starts with 0 or +44 or is blank
    const isAllowedStart = input === "" || input.startsWith("0") || input.startsWith("+44");

    if (!isAllowedStart) {
      setError("Mobile must start with 0 or +44");
    } else {
      setError(""); // all good
    }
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
        onChange={handleChange}
      />
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default MobileInput;