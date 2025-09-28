export default function ToggleManual({ isManual, setIsManual }) {
  return (
    <div className="mb-6 flex justify-center">
      <div className="inline-flex">
        <button
          onClick={() => setIsManual(false)}
          className={`px-4 py-2 rounded-l-lg ${
            !isManual ? "bg-green-500 text-white" : "bg-gray-300 text-black"
          }`}
        >
          Find Address
        </button>
        <button
          onClick={() => setIsManual(true)}
          className={`px-4 py-2 rounded-r-lg ${
            isManual ? "bg-green-500 text-white" : "bg-gray-300 text-black"
          }`}
        >
          Enter Manually
        </button>
      </div>
    </div>
  );
}