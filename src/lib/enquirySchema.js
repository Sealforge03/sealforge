import { z } from "zod";

export const ENQUIRY_TYPES = [
  "Mechanical Seals (SF Series)",
  "Industrial Pumps (Metallic / Polymer)",
  "Cutlass Bearings (Water-Lubricated)",
  "Grundfos Pump Seal Replacement",
  "Application Engineering / Custom",
  "General Commercial Enquiry",
];

export const NATURE_OPTIONS = [
  "New Project / Equipment Sizing",
  "Direct Replacement / Cross-Reference",
  "Frequent Failure Troubleshooting",
  "Bulk OEM Supply / Annual Contract",
];

export const EQUIPMENT_FIELDS = [
  { name: "equipmentMake", label: "Equipment make", placeholder: "e.g. Grundfos, Kirloskar, Sulzer" },
  { name: "equipmentModel", label: "Model / Type", placeholder: "e.g. CRN 32, ISO 5199" },
  { name: "equipmentType", label: "Equipment type", placeholder: "e.g. Centrifugal Pump, Agitator" },
  { name: "tagNo", label: "Tag No.", placeholder: "e.g. P-101A" },
  { name: "equipmentMoc", label: "Equipment M.O.C.", placeholder: "e.g. SS316, Cast Iron, PVDF" },
  { name: "shaftDiameter", label: "Shaft diameter (mm)", placeholder: "e.g. 45" },
];

export const EXISTING_SEAL_FIELDS = [
  { name: "sealMake", label: "Existing seal make", placeholder: "e.g. John Crane, Burgmann, OEM" },
  { name: "sealType", label: "Seal type / Code", placeholder: "e.g. Type 21, MG1, SF-B" },
  {
    name: "sealArrangement",
    label: "Arrangement",
    type: "select",
    options: ["Not Specified", "Single Acting", "Double / Tandem", "Cartridge", "Component"],
  },
  { name: "sealMoc", label: "Seal M.O.C.", placeholder: "e.g. SiC vs Carbon, Viton, SS316" },
  { name: "apiPlan", label: "API Plan / Flush", placeholder: "e.g. Plan 11, Plan 52, Plan 53A" },
  { name: "existingSealSize", label: "Existing seal size", placeholder: "e.g. 45 mm / 1.75 in" },
  { name: "existingDrawingRef", label: "Existing drawing ref.", placeholder: "e.g. DWG-4410-B" },
  { name: "existingSealCondition", label: "Existing seal condition", placeholder: "e.g. Face wear, leaking, elastomer swollen" },
];

export const FLUID_FIELDS = [
  { name: "fluidName", label: "Fluid name / Medium", placeholder: "e.g. Boiler feed water, H2SO4" },
  { name: "temperature", label: "Temperature (°C)", placeholder: "e.g. 85" },
  { name: "pressure", label: "Pressure (bar)", placeholder: "e.g. 12" },
  { name: "shaftSpeed", label: "Speed (RPM)", placeholder: "e.g. 3600" },
  {
    name: "rotationDirection",
    label: "Direction of rotation",
    type: "select",
    options: ["Not Specified", "Clockwise (CW)", "Counter-Clockwise (CCW)", "Bi-Directional"],
  },
  {
    name: "cyclingDuty",
    label: "Start / Stop / Cycling duty",
    type: "select",
    options: ["Not Specified", "Continuous Duty", "Intermittent / Frequent Start-Stop", "Batch / Cyclic"],
  },
  { name: "concentration", label: "Fluid concentration (%)", placeholder: "e.g. 20%" },
  { name: "solidsContent", label: "Solids (TDS / TSS)", placeholder: "e.g. 5% suspended solids" },
  { name: "solidsSize", label: "Solids particle size", placeholder: "e.g. Under 100 microns" },
  { name: "specificGravity", label: "Specific gravity", placeholder: "e.g. 1.05" },
];

export const OTHER_FIELDS = [
  { name: "vaporPressure", label: "Vapor pressure", placeholder: "e.g. 0.58 bar @ 85 °C" },
  { name: "referenceDrawingNo", label: "Reference drawing No.", placeholder: "e.g. GA-2041" },
  { name: "barrierFluid", label: "Barrier / Buffer fluid", placeholder: "e.g. DM Water, Thermal Oil, N2" },
  { name: "applicableStandard", label: "Applicable standard", placeholder: "e.g. EN 12756, ISO 5199, ANSI B73.1" },
];

export const SPECIAL_FEATURES = [
  ["hazardousToxic", "Hazardous / Toxic fluid"],
  ["supportSystemRequired", "Seal support system required"],
  ["coolingHeating", "Seal cooling / heating required"],
  ["hardFaces", "Hard faces (SiC or tungsten carbide)"],
  ["chemicalPtfeFfkm", "PTFE bellows or FFKM elastomer"],
  ["flangedShell", "Flanged cutlass bearing shell"],
];

const optionalTrimmedString = (max = 500) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .default("");

const optionalFlag = z.boolean().optional().default(false);

export const enquirySubmissionSchema = z.object({
  // Step 01: Enquiry & application overview
  enquiryType: z.enum(ENQUIRY_TYPES),
  nature: z.enum(NATURE_OPTIONS).optional().default("Direct Replacement / Cross-Reference"),
  enquiryNo: optionalTrimmedString(120),
  endUser: optionalTrimmedString(200),
  message: z.string().trim().min(1, "Please describe your application or requirement.").max(5000),

  // Step 02: Equipment
  equipmentMake: optionalTrimmedString(160),
  equipmentModel: optionalTrimmedString(160),
  equipmentType: optionalTrimmedString(160),
  tagNo: optionalTrimmedString(120),
  equipmentMoc: optionalTrimmedString(160),
  shaftDiameter: optionalTrimmedString(80),

  // Step 02: Existing Seal
  sealMake: optionalTrimmedString(160),
  sealType: optionalTrimmedString(160),
  sealArrangement: optionalTrimmedString(80),
  sealMoc: optionalTrimmedString(160),
  apiPlan: optionalTrimmedString(120),
  existingSealSize: optionalTrimmedString(80),
  existingDrawingRef: optionalTrimmedString(120),
  existingSealCondition: optionalTrimmedString(240),

  // Step 02: Fluid & Duty
  fluidName: optionalTrimmedString(160),
  temperature: optionalTrimmedString(80),
  pressure: optionalTrimmedString(80),
  shaftSpeed: optionalTrimmedString(80),
  rotationDirection: optionalTrimmedString(80),
  cyclingDuty: optionalTrimmedString(80),
  concentration: optionalTrimmedString(80),
  solidsContent: optionalTrimmedString(120),
  solidsSize: optionalTrimmedString(120),
  specificGravity: optionalTrimmedString(80),

  // Step 02: Other & Features
  vaporPressure: optionalTrimmedString(120),
  referenceDrawingNo: optionalTrimmedString(120),
  barrierFluid: optionalTrimmedString(160),
  applicableStandard: optionalTrimmedString(160),
  installationConstraints: optionalTrimmedString(500),
  hazardousToxic: optionalFlag,
  supportSystemRequired: optionalFlag,
  coolingHeating: optionalFlag,
  hardFaces: optionalFlag,
  chemicalPtfeFfkm: optionalFlag,
  flangedShell: optionalFlag,

  // Step 03: Purchaser & Contact Details
  fullName: z.string().trim().min(1, "Full name is required.").max(160),
  companyName: z.string().trim().min(1, "Company name is required.").max(200),
  workEmail: z.string().trim().email("Please enter a valid work email address.").max(200),
  phoneNumber: z.string().trim().min(4, "Phone or WhatsApp number is required.").max(60),
  location: optionalTrimmedString(240),
});

function isPopulatedValue(value) {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed !== "Not Specified";
}

function mapFields(fields, data) {
  return fields
    .map((field) => {
      const value = data[field.name];
      if (!isPopulatedValue(value)) return null;
      return { label: field.label, value: value.trim() };
    })
    .filter(Boolean);
}

/**
 * Returns only populated datasheet sections and strips blank values,
 * "Not Specified" placeholders, and unchecked feature flags.
 */
export function buildDatasheetSections(data) {
  const sections = [];

  const equipmentRows = mapFields(EQUIPMENT_FIELDS, data);
  if (equipmentRows.length > 0) {
    sections.push({ title: "Equipment", rows: equipmentRows, flags: [] });
  }

  const sealRows = mapFields(EXISTING_SEAL_FIELDS, data);
  if (sealRows.length > 0) {
    sections.push({ title: "Existing Seal", rows: sealRows, flags: [] });
  }

  const fluidRows = mapFields(FLUID_FIELDS, data);
  if (fluidRows.length > 0) {
    sections.push({ title: "Fluid & Duty", rows: fluidRows, flags: [] });
  }

  const otherRows = mapFields(OTHER_FIELDS, data);
  if (isPopulatedValue(data.installationConstraints)) {
    otherRows.push({
      label: "Special installation constraints",
      value: data.installationConstraints.trim(),
    });
  }
  const checkedFlags = SPECIAL_FEATURES.filter(([key]) => Boolean(data[key])).map(
    ([, label]) => label,
  );

  if (otherRows.length > 0 || checkedFlags.length > 0) {
    sections.push({
      title: "Other & Features",
      rows: otherRows,
      flags: checkedFlags,
    });
  }

  return sections;
}
