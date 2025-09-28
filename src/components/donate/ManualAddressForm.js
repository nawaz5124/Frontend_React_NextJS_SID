export default function ManualAddressForm({ manualAddress, setManualAddress }) {
    return (
      <>
        <input
          type="text"
          placeholder="House Number/Name"
          className="border px-4 py-2 rounded w-full"
          value={manualAddress.houseNumber}
          onChange={(e) =>
            setManualAddress({ ...manualAddress, houseNumber: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Street"
          className="border px-4 py-2 rounded w-full"
          value={manualAddress.street}
          onChange={(e) =>
            setManualAddress({ ...manualAddress, street: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="City"
          className="border px-4 py-2 rounded w-full"
          value={manualAddress.city}
          onChange={(e) =>
            setManualAddress({ ...manualAddress, city: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Postcode"
          className="border px-4 py-2 rounded w-full"
          value={manualAddress.postcode}
          onChange={(e) =>
            setManualAddress({ ...manualAddress, postcode: e.target.value })
          }
        />
      </>
    );
  }