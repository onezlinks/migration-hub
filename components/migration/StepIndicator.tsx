import React from 'react';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const steps = [
    "Select Source",
    "Import Mode",
    "Entities & Files",
    "Field Mapping",
    "Validation",
    "Review & Run"
];

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {steps.map((stepName, stepIdx) => (
          <li key={stepName} className={`relative ${stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20' : ''}`}>
            {stepIdx < currentStep - 1 ? (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-brand-primary" />
                </div>
                <div className="relative flex h-8 w-8 items-center justify-center bg-brand-primary rounded-full">
                  <CheckCircleIcon className="h-5 w-5 text-white" aria-hidden="true" />
                </div>
                <span className="absolute top-10 -left-2 w-20 text-center text-xs text-text-primary">{stepName}</span>
              </>
            ) : stepIdx === currentStep - 1 ? (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-background-lighter" />
                </div>
                <div className="relative flex h-8 w-8 items-center justify-center bg-background-light border-2 border-brand-primary rounded-full" aria-current="step">
                  <span className="h-2.5 w-2.5 bg-brand-primary rounded-full" aria-hidden="true" />
                </div>
                <span className="absolute top-10 -left-2 w-20 text-center text-xs font-semibold text-brand-primary">{stepName}</span>
              </>
            ) : (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-background-lighter" />
                </div>
                <div className="group relative flex h-8 w-8 items-center justify-center bg-background-light border-2 border-background-lighter rounded-full">
                  <span className="h-2.5 w-2.5 bg-transparent rounded-full" aria-hidden="true" />
                </div>
                 <span className="absolute top-10 -left-2 w-20 text-center text-xs text-text-muted">{stepName}</span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};


const CheckCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);


export default StepIndicator;
