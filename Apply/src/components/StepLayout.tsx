import { Outlet, useLocation } from "@tanstack/react-router";

const steps = [
  { path: "/step1", label: "Agreements" },
  { path: "/step2", label: "Occupancy" },
  { path: "/step3", label: "History" },
  { path: "/step4", label: "Questionnaire" },
  { path: "/step5", label: "Financials" },
];

export function StepLayout() {
  const { pathname } = useLocation();

  // Calculate progress percentage
  const currentStepIndex = steps.findIndex((step) =>
    pathname.includes(step.path),
  );
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-end mb-2">
          <span className="text-sm font-medium text-falcon-brown">
            Step {currentStepIndex + 1} of {steps.length}
          </span>
          <span className="text-xs text-gray-500">
            {currentStepIndex >= 0 ? steps[currentStepIndex].label : ""}
          </span>
        </div>

        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-falcon-brown transition-all duration-500 ease-in-out"
            style={{ width: `${Math.max(progress, 5)}%` }}
          />
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 md:p-8">
        <Outlet />
      </div>
    </div>
  );
}
