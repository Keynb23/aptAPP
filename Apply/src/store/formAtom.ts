import { atom } from "jotai";
import { type ApplicationFormData } from "../schemas/form";

// Initial state for the form
const initialFormData: ApplicationFormData = {
  // Step 1
  agreedToTerms: false,

  // Step 2
  selectedPropertyId: "",
  propertyAddress: "",
  moveInDate: "",
  referralSource: "",
  firstName: "",
  middleName: "",
  lastName: "",
  dob: "",
  ssn: "",
  email: "",
  phone: "",
  driversLicense: "",
  dlState: "",
  dlExpiry: "",

  // Step 3
  currentAddress: "",
  currentCity: "",
  currentState: "",
  currentZip: "",
  residencyType: "Rent",
  yearsAtAddress: "",
  employmentStatus: "Employed",
  employerName: "",
  jobTitle: "",
  monthlyIncome: 0,
  supervisorName: "",
  supervisorPhone: "",
  employmentStartDate: "",

  // Step 4
  hasEvictions: false,
  evictionDetails: "",
  hasFelonies: false,
  felonyDetails: "",
  hasBankruptcy: false,
  bankruptcyDetails: "",
  householdMembers: [],
  pets: [],

  // Step 5
  bankName: "",
  accountType: "Checking",
  otherIncomeSource: "",
  otherIncomeAmount: 0,
  signatureName: "",
  signatureDate: new Date().toISOString().split("T")[0],
  agreedToFee: false,
};

// Global atom for form data
export const formAtom = atom<ApplicationFormData>(initialFormData);

// Derived atoms for specific steps (optional, but helpful for selectors)
export const step1Atom = atom((get) => {
  const data = get(formAtom);
  return { agreedToTerms: data.agreedToTerms };
});
// We can access the full atom directly in components,
// using merged schemas to validate subsets of data.
