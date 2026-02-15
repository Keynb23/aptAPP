import { useState } from "react";
import { useAtom } from "jotai";
import { useNavigate } from "@tanstack/react-router";
import { formAtom } from "../store/formAtom";
import { step1Schema } from "../schemas/form";
import { Button } from "../components/ui/Button";
import { Checkbox } from "../components/ui/Checkbox";
import { z } from "zod";

export function Step1() {
  const [formData, setFormData] = useAtom(formAtom);
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleNext = () => {
    try {
      step1Schema.parse(formData);
      setErrors({});
      navigate({ to: "/step2" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(newErrors);
      }
    }
  };

  return (
    <div className="space-y-6 flex flex-col w-full">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Rental Application Policies
        </h2>
        <p className="mt-1 text-gray-500">
          Please review and agree to the following terms before proceeding.
        </p>
      </div>

      <div className="space-y-4">
        <section className="p-4 bg-gray-50 rounded-md border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-2">
            Fair Housing Policy
          </h3>
          <p className="text-sm text-gray-600">
            Falcon Falls Apartments adheres to the Fair Housing Act, prohibiting
            discrimination on the basis of race, color, religion, sex, handicap,
            familial status, or national origin.
          </p>
        </section>

        <section className="p-4 bg-gray-50 rounded-md border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-2">Pet Policy</h3>
          <p className="text-sm text-gray-600">
            All pets are subject to approval.{" "}
            <strong>
              Pit bulls and aggressive breeds are strictly prohibited.
            </strong>
          </p>
        </section>

        <section className="p-4 bg-gray-50 rounded-md border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-2">Application Fee</h3>
          <p className="text-sm text-gray-600">
            A <strong>non-refundable application fee of $45.00</strong> will be
            charged upon submission of this application.
          </p>
        </section>
      </div>

      <div className="pt-4">
        <Checkbox
          isSelected={formData.agreedToTerms}
          onChange={(isSelected) =>
            setFormData((prev) => ({ ...prev, agreedToTerms: isSelected }))
          }
          label="I have read and agree to the Application Agreement."
        />
        {errors.agreedToTerms && (
          <p className="text-sm text-red-600 mt-1">{errors.agreedToTerms}</p>
        )}
      </div>

      <div className="flex justify-end pt-4">
        <Button onPress={handleNext} className="w-full sm:w-auto">
          Agree & Continue
        </Button>
      </div>
    </div>
  );
}
