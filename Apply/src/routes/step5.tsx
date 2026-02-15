import { useState } from "react";
import { useAtom } from "jotai";
import { useNavigate } from "@tanstack/react-router";
import { formAtom } from "../store/formAtom";
import { step5Schema } from "../schemas/form";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Checkbox } from "../components/ui/Checkbox";
import { Select, SelectItem } from "../components/ui/Select";
import { z } from "zod";

export function Step5() {
  const [formData, setFormData] = useAtom(formAtom);
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = () => {
    const dataToValidate = {
      ...formData,
      otherIncomeAmount: formData.otherIncomeAmount
        ? Number(formData.otherIncomeAmount)
        : undefined,
    };

    try {
      step5Schema.parse(dataToValidate);
      setErrors({});
      // Here you would typically submit to an API
      navigate({ to: "/success" });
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

  const updateField = (field: keyof typeof formData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Financials & Signature
        </h2>
        <p className="mt-1 text-gray-500">
          Please provide financial references and sign the application.
        </p>
      </div>

      <div className="space-y-6">
        {/* Financials */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
            Financial References
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Bank Name"
              value={formData.bankName}
              onChange={(e) => updateField("bankName", e.target.value)}
              errorMessage={errors.bankName}
            />
            <Select
              label="Account Type"
              selectedKey={formData.accountType}
              onSelectionChange={(key) => updateField("accountType", key)}
              errorMessage={errors.accountType}
            >
              <SelectItem id="Checking">Checking</SelectItem>
              <SelectItem id="Savings">Savings</SelectItem>
            </Select>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Other Income Source (Optional)"
              value={formData.otherIncomeSource}
              onChange={(e) => updateField("otherIncomeSource", e.target.value)}
              placeholder="e.g. Social Security"
            />
            <Input
              label="Amount (Optional)"
              type="number"
              value={
                formData.otherIncomeAmount
                  ? String(formData.otherIncomeAmount)
                  : ""
              }
              onChange={(e) => updateField("otherIncomeAmount", e.target.value)}
              startContent={<span className="text-gray-500">$</span>}
            />
          </div>
        </div>

        {/* Signature */}
        <div className="space-y-4 pt-4">
          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
            Digital Signature
          </h3>

          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md text-sm text-yellow-800">
            <p>
              By signing below, I certify that all information provided is true
              and correct. I authorize Falcon Falls Apartments to verify the
              information provided, including credit and background checks.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Full Name (Signature)"
              value={formData.signatureName}
              onChange={(e) => updateField("signatureName", e.target.value)}
              errorMessage={errors.signatureName}
              placeholder="Type your full name"
            />
            <Input
              label="Date"
              type="date"
              value={formData.signatureDate}
              onChange={(e) => updateField("signatureDate", e.target.value)}
              errorMessage={errors.signatureDate}
              readOnly
            />
          </div>

          <div className="pt-2">
            <Checkbox
              isSelected={formData.agreedToFee}
              onChange={(isSelected) => updateField("agreedToFee", isSelected)}
              label="I understand that a non-refundable $45.00 application fee is required to process this application."
            />
            {errors.agreedToFee && (
              <p className="text-sm text-red-600 mt-1">{errors.agreedToFee}</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <Button variant="outline" onPress={() => navigate({ to: "/step4" })}>
          Back
        </Button>
        <Button
          onPress={handleSubmit}
          className="bg-green-600 hover:bg-green-700"
        >
          Submit Application
        </Button>
      </div>
    </div>
  );
}
