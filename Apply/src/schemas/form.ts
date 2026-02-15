import { z } from "zod";

// --- Step 1: Agreements ---
export const step1Schema = z.object({
  agreedToTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the Application Agreement to proceed.",
  }),
});

// --- Step 2: Occupancy & Identity ---
export const step2Schema = z.object({
  selectedPropertyId: z.string().min(1, "Please select a property"),
  propertyAddress: z.string().min(1, "Property Address is required").optional(), // Made optional as user selects property
  moveInDate: z.string().min(1, "Move-in Date is required"),
  referralSource: z.string().optional(),

  firstName: z.string().min(1, "First Name is required"),
  middleName: z.string().optional(),
  lastName: z.string().min(1, "Last Name is required"),
  dob: z.string().min(1, "Date of Birth is required"),
  ssn: z
    .string()
    .regex(/^\d{3}-\d{2}-\d{4}$/, "SSN must be in format XXX-XX-XXXX"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  driversLicense: z.string().min(1, "Driver's License is required"),
  dlState: z.string().min(2, "State is required"),
  dlExpiry: z.string().min(1, "Expiration Date is required"),
});

// --- Step 3: Residential & Employment History ---
export const step3Schema = z.object({
  currentAddress: z.string().min(1, "Current Address is required"),
  currentCity: z.string().min(1, "City is required"),
  currentState: z.string().min(2, "State is required"),
  currentZip: z.string().min(5, "Zip Code is required"),
  residencyType: z.enum(["Rent", "Own"]),
  yearsAtAddress: z.string().min(1, "Years at address is required"),

  employmentStatus: z.enum([
    "Employed",
    "Self-Employed",
    "Retired",
    "Unemployed",
  ]),
  employerName: z.string().optional(), // Required if employed/self-employed, handled in refine or UI logic
  jobTitle: z.string().optional(),
  monthlyIncome: z.number().min(0, "Income must be a positive number"),
  supervisorName: z.string().optional(),
  supervisorPhone: z.string().optional(),
  employmentStartDate: z.string().optional(),
});

// --- Step 4: Questionnaire & Occupants ---
export const householdMemberSchema = z.object({
  name: z.string().min(1, "Name is required"),
  relationship: z.string().min(1, "Relationship is required"),
  dob: z.string().min(1, "Date of Birth is required"),
});

export const petSchema = z.object({
  type: z.string().min(1, "Pet type is required"),
  breed: z
    .string()
    .min(1, "Breed is required")
    .refine(
      (val) =>
        !val.toLowerCase().includes("pitbull") &&
        !val.toLowerCase().includes("pit bull"),
      {
        message: "Pit bulls are restricted per policy.",
      },
    ),
  weight: z.number().min(0),
  name: z.string().min(1, "Pet name is required"),
});

export const step4Schema = z.object({
  hasEvictions: z.boolean(),
  evictionDetails: z.string().optional(),
  hasFelonies: z.boolean(),
  felonyDetails: z.string().optional(),
  hasBankruptcy: z.boolean(),
  bankruptcyDetails: z.string().optional(),

  householdMembers: z
    .array(householdMemberSchema)
    .max(6, "Maximum of 6 household members allowed"),
  pets: z.array(petSchema).default([]),
});

// --- Step 5: Financials & Digital Signature ---
export const step5Schema = z.object({
  bankName: z.string().min(1, "Bank Name is required"),
  accountType: z.enum(["Checking", "Savings"]),
  otherIncomeSource: z.string().optional(),
  otherIncomeAmount: z.number().optional(),

  signatureName: z.string().min(1, "Digital Signature (Full Name) is required"),
  signatureDate: z.string().min(1, "Date is required"), // Usually auto-filled
  agreedToFee: z.boolean().refine((val) => val === true, {
    message: "You must agree to the non-refundable application fee.",
  }),
});

// --- Combined Schema ---
export const applicationFormSchema = step1Schema
  .merge(step2Schema)
  .merge(step3Schema)
  .merge(step4Schema)
  .merge(step5Schema);

export type ApplicationFormData = z.infer<typeof applicationFormSchema>;
