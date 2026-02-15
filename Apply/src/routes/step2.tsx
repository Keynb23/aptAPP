import { useState } from "react";
import { useAtom } from "jotai";
import { useNavigate } from "@tanstack/react-router";
import { formAtom } from "../store/formAtom";
import { step2Schema } from "../schemas/form";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { z } from "zod";
import { FALCON_FALLS_PROPERTIES } from "../data/properties";
import { PropertySelect } from "../components/ui/propertySelect";

export function Step2() {
  const [formData, setFormData] = useAtom(formAtom);
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateAndNext = () => {
    try {
      step2Schema.parse(formData);
      setErrors({});
      navigate({ to: "/step3" });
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

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const { [field]: _, ...rest } = prev;
        return rest;
      });
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Occupancy & Identity
        </h2>
        <p className="mt-1 text-gray-500">
          Please provide your personal details and the property you are applying
          for.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Property Info */}
        <div className="md:col-span-2 space-y-2">
          <div className="md:col-span-2">
            <PropertySelect
              label="Property Selection"
              items={FALCON_FALLS_PROPERTIES}
              selectedId={formData.selectedPropertyId}
              onSelectionChange={(id) => updateField("selectedPropertyId", id)}
              errorMessage={errors.selectedPropertyId}
            />
          </div>
        </div>

        {/* Personal Info */}
        <div className="md:col-span-2 space-y-4 pt-4">
          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
            Personal Details
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Input
              label="First Name"
              value={formData.firstName}
              onChange={(e) => updateField("firstName", e.target.value)}
              errorMessage={errors.firstName}
            />
            <Input
              label="Middle Name"
              value={formData.middleName}
              onChange={(e) => updateField("middleName", e.target.value)}
            />
            <Input
              label="Last Name"
              value={formData.lastName}
              onChange={(e) => updateField("lastName", e.target.value)}
              errorMessage={errors.lastName}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Date of Birth"
              type="date"
              value={formData.dob}
              onChange={(e) => updateField("dob", e.target.value)}
              errorMessage={errors.dob}
            />
            <Input
              label="SSN"
              value={formData.ssn}
              onChange={(e) => updateField("ssn", e.target.value)}
              errorMessage={errors.ssn}
              placeholder="XXX-XX-XXXX"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
              errorMessage={errors.email}
            />
            <Input
              label="Phone Number"
              type="tel"
              value={formData.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              errorMessage={errors.phone}
            />
          </div>
        </div>

        {/* Identification (No Apostrophes) */}
        <div className="md:col-span-2 space-y-4 pt-4">
          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
            Identification
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Input
              label="Drivers License Number"
              value={formData.driversLicense}
              onChange={(e) => updateField("driversLicense", e.target.value)}
              errorMessage={errors.driversLicense}
            />
            <Input
              label="Issuing State"
              value={formData.dlState}
              onChange={(e) => updateField("dlState", e.target.value)}
              errorMessage={errors.dlState}
              maxLength={2}
              placeholder="MO"
            />
            <Input
              label="Expiration Date"
              type="date"
              value={formData.dlExpiry}
              onChange={(e) => updateField("dlExpiry", e.target.value)}
              errorMessage={errors.dlExpiry}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-6 border-t">
        <Button variant="outline" onPress={() => navigate({ to: "/step1" })}>
          Back
        </Button>
        <Button
          className="bg-[#8B5E3C] hover:bg-[#704a2f] text-white"
          onPress={validateAndNext}
        >
          Next Step
        </Button>
      </div>
    </div>
  );
}
