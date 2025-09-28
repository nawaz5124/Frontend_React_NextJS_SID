export default function AddressDropdown({ addressList, selectedAddress, setSelectedAddress }) {
    if (!Array.isArray(addressList)) {
      console.error("Address list is not an array:", addressList);
      return null; // Or display a fallback message
    }
  
    return (
      <select
        className="border px-4 py-2 rounded w-full"
        value={selectedAddress}
        onChange={(e) => setSelectedAddress(e.target.value)}
      >
        <option value="">Select an Address</option>
        {addressList.map((address, index) => (
          <option key={index} value={address.summaryline}>
            {address.summaryline}
          </option>
        ))}
      </select>
    );
  }