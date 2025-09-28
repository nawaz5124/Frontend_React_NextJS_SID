
// components/ui/StepArrowBar.js
import React from "react";

const StepArrowBar = ({ currentStep = 1, steps = [] }) => {
  return (
    <div className="w-full max-w-4xl mb-6">
      <div className="flex text-xs sm:text-sm md:text-base font-semibold text-white shadow rounded-lg overflow-hidden">
        {steps.map((label, idx) => {
          const stepIndex = idx + 1;
          const isFirst = idx === 0;
          const isLast = idx === steps.length - 1;
          const isActive = stepIndex === currentStep;
          const isCompleted = stepIndex < currentStep;

          let bgColor = "bg-white/10 text-white";
          if (isActive) bgColor = "bg-white text-blue-600";
          else if (isCompleted) bgColor = "bg-blue-400 text-white";

          let clipClass = "clip-middle-arrow";
          if (isFirst) clipClass = "clip-left-arrow";
          else if (isLast) clipClass = "clip-right-arrow";

          return (
            <div
              key={label}
              className={`flex-1 text-center py-2 px-2 ${bgColor} ${clipClass}`}
            >
              {label}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepArrowBar;
