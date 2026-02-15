# Project Specification: Falcon Falls Modernization

## 1. Technical Stack & File Migration
- **Language:** TypeScript (Convert all .jsx to .tsx during implementation).
- **Routing:** Tanstack Router (File-based or code-based).
- **State/Data:** Tanstack Query, Jotai (Atoms), and Zod (Validation).
- **UI:** Tailwind CSS, React Aria, CVA (Class Variance Authority).

## 2. Architecture Guidelines
- **main.tsx:** This is the "Provider Shell." Initialize the QueryClient, Router, and Global State providers here.
- **App.tsx:** The root component. Define the main layout shell, navigation headers (Falcon Falls logo), and the `<Outlet />`.
- **Form Patterns:** Use a "Controlled Step" approach. Store form data in a central Jotai atom so data persists as the user moves between route-based steps.
- **Constraint:** Use NO apostrophes in hardcoded labels or strings (database compatibility).

## 3. The Application Flow
### Step 1: Agreements & Policies
- Fair Housing disclosure, Pet restrictions (No Pit-bulls), and the $45.00 non-refundable fee notice.
- Required checkbox: "I have read and agree to the Application Agreement."

### Step 2: Occupancy & Identity
- Property Address, Move-in Date, Referral Source.
- Full Personal details: Name, DOB, SSN, Contact info, and Driver's License + Expiry.

### Step 3: Residential & Employment History
- Current/Previous address (2 years). Rent vs Own toggle.
- Employment status (Retired/Self-Employed toggles). 
- Income fields, Supervisor contact, and Start/End dates.

### Step 4: Questionnaire & Occupants
- Legal/Credit questions (Evictions, Felonies, Bankruptcy).
- List of household members under 18 (Max 6).
- Pet details (if applicable).

### Step 5: Financials & Digital Signature
- Bank/Credit references and additional income sources (Social Security, AFDC, etc.).
- Digital Signature field (Full Name).

## 4. Post-Submission (Success View)
After the Zod-validated submission:
- Show "Thank you for completing a rental application."
- Display **Application Identifier**: `RAPP-[RANDOM]-Key`.
- Display a summary of the **Applicant's Info** (Name, Email, masked SSN).
- **Primary CTA:** "Pay Application Fee ($45.00)" button linked to a mock payment modal.

## 5. Styling Specs
- **Colors:** White background, Brown accents (Primary: #8B5E3C or similar light "Falcon" brown).
- **Components:** High-contrast text, large touch targets, and clear progress steppers.