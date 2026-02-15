import { useState } from "react";
import { useAtom } from "jotai";
import { useNavigate } from "@tanstack/react-router";
import { formAtom } from "../store/formAtom";
import { step3Schema } from "../schemas/form";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Select, SelectItem } from "../components/ui/Select";
import { z } from "zod";

export function Step3() {
  const [formData, setFormData] = useAtom(formAtom);
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateAndNext = () => {
    // Basic validation for numbers to prevent NaN
    const dataToValidate = {
      ...formData,
      monthlyIncome: Number(formData.monthlyIncome),
    };

    try {
      step3Schema.parse(dataToValidate);
      setErrors({});
      navigate({ to: "/step4" });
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
          Residential & Employment
        </h2>
        <p className="mt-1 text-gray-500">
          Please provide your history for the last 2 years.
        </p>
      </div>

      <div className="space-y-6">
        {/* Residential History */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
            Current Residence
          </h3>
          <Input
            label="Current Address"
            value={formData.currentAddress}
            onChange={(e) => updateField("currentAddress", e.target.value)}
            errorMessage={errors.currentAddress}
          />
          <div className="grid gap-4 md:grid-cols-3">
            <Input
              label="City"
              value={formData.currentCity}
              onChange={(e) => updateField("currentCity", e.target.value)}
              errorMessage={errors.currentCity}
            />
            <Input
              label="State"
              value={formData.currentState}
              onChange={(e) => updateField("currentState", e.target.value)}
              errorMessage={errors.currentState}
            />
            <Input
              label="Zip Code"
              value={formData.currentZip}
              onChange={(e) => updateField("currentZip", e.target.value)}
              errorMessage={errors.currentZip}
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Select
              label="Residency Type"
              selectedKey={formData.residencyType}
              onSelectionChange={(key) => updateField("residencyType", key)}
              errorMessage={errors.residencyType}
            >
              <SelectItem id="Rent">Rent</SelectItem>
              <SelectItem id="Own">Own</SelectItem>
            </Select>
            <Input
              label="Time at Address"
              placeholder="e.g. 2 years"
              value={formData.yearsAtAddress}
              onChange={(e) => updateField("yearsAtAddress", e.target.value)}
              errorMessage={errors.yearsAtAddress}
            />
          </div>
        </div>

        {/* Employment History */}
        <div className="space-y-4 pt-4">
          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
            Employment Information
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <Select
              label="Employment Status"
              selectedKey={formData.employmentStatus}
              onSelectionChange={(key) => updateField("employmentStatus", key)}
              errorMessage={errors.employmentStatus}
            >
              <SelectItem id="Employed">Employed</SelectItem>
              <SelectItem id="Self-Employed">Self-Employed</SelectItem>
              <SelectItem id="Retired">Retired</SelectItem>
              <SelectItem id="Unemployed">Unemployed</SelectItem>
            </Select>
            <Input
              label="Monthly Income"
              type="number"
              value={String(formData.monthlyIncome)}
              onChange={(e) =>
                updateField("monthlyIncome", Number(e.target.value))
              }
              errorMessage={errors.monthlyIncome}
              startContent={<span className="text-gray-500">$</span>}
            />
          </div>

          {(formData.employmentStatus === "Employed" ||
            formData.employmentStatus === "Self-Employed") && (
            <>
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  label="Employer Name"
                  value={formData.employerName}
                  onChange={(e) => updateField("employerName", e.target.value)}
                  errorMessage={errors.employerName}
                />
                <Input
                  label="Job Title"
                  value={formData.jobTitle}
                  onChange={(e) => updateField("jobTitle", e.target.value)}
                  errorMessage={errors.jobTitle}
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  label="Supervisor Name"
                  value={formData.supervisorName}
                  onChange={(e) =>
                    updateField("supervisorName", e.target.value)
                  }
                />
                <Input
                  label="Supervisor Phone"
                  value={formData.supervisorPhone}
                  onChange={(e) =>
                    updateField("supervisorPhone", e.target.value)
                  }
                />
              </div>
              <Input
                label="Start Date"
                type="date"
                value={formData.employmentStartDate}
                onChange={(e) =>
                  updateField("employmentStartDate", e.target.value)
                }
                errorMessage={errors.employmentStartDate}
              />
            </>
          )}
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <Button variant="outline" onPress={() => navigate({ to: "/step2" })}>
          Back
        </Button>
        <Button onPress={validateAndNext}>Next Step</Button>
      </div>
    </div>
  );
}
