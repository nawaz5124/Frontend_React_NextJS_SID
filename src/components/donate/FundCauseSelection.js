export default function FundCauseSelection({ options, onSelect }) {
    return (
      <div className="grid grid-cols-2 gap-4">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onSelect(option)}
            className="px-4 py-2 rounded bg-gray-200 hover:bg-blue-500 hover:text-white"
          >
            {option}
          </button>
        ))}
      </div>
    );
  }