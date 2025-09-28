export default function DonationAmountSelection({ options, onSelect }) {
    return (
      <div className="grid grid-cols-4 gap-4">
        {options.map((amount) => (
          <button
            key={amount}
            onClick={() => onSelect(amount)}
            className="px-4 py-2 rounded bg-gray-200 hover:bg-blue-500 hover:text-white"
          >
            £{amount}
          </button>
        ))}
      </div>
    );
  }