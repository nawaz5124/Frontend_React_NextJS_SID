export default function DonationOptions({ title, options, type, selected, onSelect, disabled }) {
    return (
      <div className="mb-6">
        <h2 className="text-2xl text-white font-bold mb-4">{title}</h2>
        <div className={`grid grid-cols-${options.length} gap-4`}>
          {options.map((option) => (
            <button
              key={option}
              className={`px-4 py-2 rounded transition ${
                selected === option
                  ? "bg-blue-500 text-white"
                  : disabled
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
              onClick={() => !disabled && onSelect(type, option)}
            >
              {typeof option === "number" ? `£${option}` : option}
            </button>
          ))}
        </div>
      </div>
    );
  }