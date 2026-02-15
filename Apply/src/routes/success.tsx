import { useState } from "react";
import { useAtomValue } from "jotai";
import { formAtom } from "../store/formAtom";
import { Button } from "../components/ui/Button";

export function SuccessRoute() {
  const formData = useAtomValue(formAtom);
  const [appId] = useState(
    () =>
      `RAPP-${Math.floor(1000 + Math.random() * 9000)}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`,
  );

  const maskSSN = (ssn: string) => {
    if (!ssn) return "";
    return `XXX-XX-${ssn.slice(-4)}`;
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8 text-center space-y-6">
        <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-8 h-8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
            />
          </svg>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Application Submitted!
          </h2>
          <p className="mt-2 text-gray-600">
            Thank you for completing a rental application for Falcon Falls
            Apartments.
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-md p-6 max-w-md mx-auto text-left space-y-3">
          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-500">Application ID</span>
            <span className="font-mono font-medium text-gray-900">{appId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Applicant</span>
            <span className="font-medium text-gray-900">
              {formData.firstName} {formData.lastName}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Email</span>
            <span className="font-medium text-gray-900">{formData.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">SSN</span>
            <span className="font-medium text-gray-900">
              {maskSSN(formData.ssn)}
            </span>
          </div>
        </div>

        <div className="pt-4">
          <Button
            size="lg"
            className="w-full sm:w-auto bg-falcon-brown text-white"
          >
            Pay Application Fee ($45.00)
          </Button>
          <p className="mt-3 text-xs text-gray-400">
            You will be redirected to our secure payment processor.
          </p>
        </div>
      </div>
    </div>
  );
}
