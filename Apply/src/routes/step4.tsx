import { useState } from "react";
import { useAtom } from "jotai";
import { useNavigate } from "@tanstack/react-router";
import { formAtom } from "../store/formAtom";
import { step4Schema } from "../schemas/form";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Checkbox } from "../components/ui/Checkbox";
import { z } from "zod";

export function Step4() {
  const [formData, setFormData] = useAtom(formAtom);
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateAndNext = () => {
    try {
      step4Schema.parse(formData);
      setErrors({});
      navigate({ to: "/step5" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            // Handle array errors simply for now or map them
            newErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(newErrors);
      }
    }
  };

  const updateField = (field: keyof typeof formData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const addHouseholdMember = () => {
    if (formData.householdMembers.length < 6) {
      setFormData((prev) => ({
        ...prev,
        householdMembers: [
          ...prev.householdMembers,
          { name: "", relationship: "", dob: "" },
        ],
      }));
    }
  };

  const removeHouseholdMember = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      householdMembers: prev.householdMembers.filter((_, i) => i !== index),
    }));
  };

  const updateHouseholdMember = (
    index: number,
    field: string,
    value: string,
  ) => {
    setFormData((prev) => ({
      ...prev,
      householdMembers: prev.householdMembers.map((member, i) =>
        i === index ? { ...member, [field]: value } : member,
      ),
    }));
  };

  const addPet = () => {
    setFormData((prev) => ({
      ...prev,
      pets: [...prev.pets, { type: "", breed: "", weight: 0, name: "" }],
    }));
  };

  const removePet = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      pets: prev.pets.filter((_, i) => i !== index),
    }));
  };

  const updatePet = (index: number, field: string, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      pets: prev.pets.map((pet, i) =>
        i === index ? { ...pet, [field]: value } : pet,
      ),
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Questionnaire & Occupants
        </h2>
        <p className="mt-1 text-gray-500">
          Please answer the following legal questions and list all occupants.
        </p>
      </div>

      <div className="space-y-6">
        {/* Legal Questions */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
            Legal History
          </h3>

          <div className="space-y-3">
            <Checkbox
              isSelected={formData.hasEvictions}
              onChange={(isSelected) => updateField("hasEvictions", isSelected)}
              label="Have you ever been evicted?"
            />
            {formData.hasEvictions && (
              <Input
                label="Please explain"
                value={formData.evictionDetails}
                onChange={(e) => updateField("evictionDetails", e.target.value)}
              />
            )}

            <Checkbox
              isSelected={formData.hasFelonies}
              onChange={(isSelected) => updateField("hasFelonies", isSelected)}
              label="Have you ever been convicted of a felony?"
            />
            {formData.hasFelonies && (
              <Input
                label="Please explain"
                value={formData.felonyDetails}
                onChange={(e) => updateField("felonyDetails", e.target.value)}
              />
            )}

            <Checkbox
              isSelected={formData.hasBankruptcy}
              onChange={(isSelected) =>
                updateField("hasBankruptcy", isSelected)
              }
              label="Have you ever declared bankruptcy?"
            />
            {formData.hasBankruptcy && (
              <Input
                label="Please explain"
                value={formData.bankruptcyDetails}
                onChange={(e) =>
                  updateField("bankruptcyDetails", e.target.value)
                }
              />
            )}
          </div>
        </div>

        {/* Household Members */}
        <div className="space-y-4 pt-4">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="text-lg font-semibold text-gray-900">
              Household Members (Under 18)
            </h3>
            <Button
              onPress={addHouseholdMember}
              size="sm"
              variant="outline"
              isDisabled={formData.householdMembers.length >= 6}
            >
              + Add Member
            </Button>
          </div>

          {formData.householdMembers.length === 0 && (
            <p className="text-sm text-gray-500 italic">
              No household members listed.
            </p>
          )}

          {formData.householdMembers.map((member, index) => (
            <div
              key={index}
              className="grid gap-4 md:grid-cols-4 items-end p-4 bg-gray-50 rounded-md border border-gray-200"
            >
              <Input
                label="Name"
                value={member.name}
                onChange={(e) =>
                  updateHouseholdMember(index, "name", e.target.value)
                }
              />
              <Input
                label="Relationship"
                value={member.relationship}
                onChange={(e) =>
                  updateHouseholdMember(index, "relationship", e.target.value)
                }
              />
              <Input
                label="Date of Birth"
                type="date"
                value={member.dob}
                onChange={(e) =>
                  updateHouseholdMember(index, "dob", e.target.value)
                }
              />
              <Button
                onPress={() => removeHouseholdMember(index)}
                size="sm"
                variant="ghost"
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                Remove
              </Button>
            </div>
          ))}
          {errors.householdMembers && (
            <p className="text-sm text-red-600">
              {errors.householdMembers as string}
            </p>
          )}
        </div>

        {/* Pets */}
        <div className="space-y-4 pt-4">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="text-lg font-semibold text-gray-900">Pets</h3>
            <Button onPress={addPet} size="sm" variant="outline">
              + Add Pet
            </Button>
          </div>

          {formData.pets.length === 0 && (
            <p className="text-sm text-gray-500 italic">No pets listed.</p>
          )}

          {formData.pets.map((pet, index) => (
            <div
              key={index}
              className="grid gap-4 md:grid-cols-5 items-end p-4 bg-gray-50 rounded-md border border-gray-200"
            >
              <Input
                label="Type (e.g. Dog)"
                value={pet.type}
                onChange={(e) => updatePet(index, "type", e.target.value)}
              />
              <Input
                label="Breed"
                value={pet.breed}
                onChange={(e) => updatePet(index, "breed", e.target.value)}
              />
              <Input
                label="Name"
                value={pet.name}
                onChange={(e) => updatePet(index, "name", e.target.value)}
              />
              <Input
                label="Weight (lbs)"
                type="number"
                value={String(pet.weight)}
                onChange={(e) =>
                  updatePet(index, "weight", Number(e.target.value))
                }
              />
              <Button
                onPress={() => removePet(index)}
                size="sm"
                variant="ghost"
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                Remove
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <Button variant="outline" onPress={() => navigate({ to: "/step3" })}>
          Back
        </Button>
        <Button onPress={validateAndNext}>Next Step</Button>
      </div>
    </div>
  );
}
