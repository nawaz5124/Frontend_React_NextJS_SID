import { useState } from "react";

export default function AddressSearch({ postcode, setPostcode, onSearch, error }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Enter Postcode"
        className="border px-4 py-2 rounded w-full"
        value={postcode}
        onChange={(e) => setPostcode(e.target.value)}
      /><br></br>
      <button
        type="button"
        onClick={onSearch}
        className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition"
      >
        Search
      </button>
      {error && <p className="text-indigo-50">{error}</p>}
    </div>
  );
}