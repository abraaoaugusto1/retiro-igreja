import React from 'react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="mb-8">
      <div className="flex justify-between text-sm text-neutral-600 mb-2">
        <span>Progresso</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="w-full bg-neutral-200 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div className="flex justify-between mt-4">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div
            key={i + 1}
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
              i + 1 <= currentStep
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-neutral-200 text-neutral-500'
            }`}
          >
            {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;