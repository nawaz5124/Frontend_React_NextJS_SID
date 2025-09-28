import { useRouter } from "next/router"; // Import useRouter

export default function SelectionStep({ title, options, onSelect, nextRoute }) {
    const router = useRouter(); // Use the useRouter hook
  
    return (
      <div className="selection-step">
        <h2>{title}</h2>
        <ul>
          {options.map((option) => (
            <li key={option}>
              <button onClick={() => {
                onSelect(option);
                router.push(nextRoute); // Navigate to the next route
              }}>
                {option}
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }