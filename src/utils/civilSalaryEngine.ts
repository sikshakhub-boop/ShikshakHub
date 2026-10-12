// =============================================================================
// NEPAL GOVERNMENT CIVIL SERVANT SALARY CALCULATION ENGINE 2083
// Centralized, deterministic, pure calculation engine & salary data
// =============================================================================

export const CIVIL_CATEGORIES = [
  'राजपत्राङ्कित',
  'राजपत्र अनंकित',
  'हेभी सवारी चालक',
  'हलुका सवारी चालक',
  'हल्कारा',
  'हुलाकी',
  'कार्यालय सहयोगी'
] as const;

export type CivilCategory = typeof CIVIL_CATEGORIES[number];

export interface CivilPosition2083 {
  id: string;
  cat: CivilCategory;
  label: string;
  base: number;
  gmax: number;
  grate: number;
}

// All 37 Official Positions exactly as specified
export const CIVIL_2083_POSITIONS: CivilPosition2083[] = [
  // A. राजपत्राङ्कित and राजपत्र अनंकित
  { id: 'p01', cat: 'राजपत्राङ्कित', label: 'मुख्य सचिव', base: 84932, gmax: 2, grate: 2831 },
  { id: 'p02', cat: 'राजपत्राङ्कित', label: 'रा.प. विशिष्ट', base: 79290, gmax: 2, grate: 2643 },
  { id: 'p03', cat: 'राजपत्राङ्कित', label: 'अ.सचिव (पेन्सन प्रयोजन)', base: 66539, gmax: 0, grate: 0 },
  { id: 'p04', cat: 'राजपत्राङ्कित', label: 'रा.प. प्रथम', base: 62466, gmax: 7, grate: 2082 },
  { id: 'p05', cat: 'राजपत्राङ्कित', label: 'रा.प. द्वितीय', base: 53611, gmax: 8, grate: 1787 },
  { id: 'p06', cat: 'राजपत्राङ्कित', label: 'रा.प. तृतीय', base: 48058, gmax: 8, grate: 1602 },
  { id: 'p07', cat: 'राजपत्र अनंकित', label: 'प्रथम (अ.मा. पेन्सन प्रयोजन)', base: 41517, gmax: 0, grate: 0 },
  { id: 'p08', cat: 'राजपत्र अनंकित', label: 'प्रथम (नायब सुब्बा)', base: 38203, gmax: 10, grate: 1273 },
  { id: 'p09', cat: 'राजपत्र अनंकित', label: 'द्वितीय (अ.मा. पेन्सन प्रयोजन)', base: 37407, gmax: 0, grate: 0 },
  { id: 'p10', cat: 'राजपत्र अनंकित', label: 'द्वितीय (खरिदार)', base: 36192, gmax: 10, grate: 1206 },
  { id: 'p11', cat: 'राजपत्र अनंकित', label: 'तृतीय (मुखिया)', base: 30363, gmax: 7, grate: 1012 },
  { id: 'p12', cat: 'राजपत्र अनंकित', label: 'चतुर्थ (बहीदार)', base: 28690, gmax: 6, grate: 956 },

  // B. Driver positions
  { id: 'p13', cat: 'हेभी सवारी चालक', label: 'हेभी चालक — पाँचौं', base: 45717, gmax: 4, grate: 1524 },
  { id: 'p14', cat: 'हेभी सवारी चालक', label: 'हेभी चालक — चतुर्थ', base: 43674, gmax: 2, grate: 1460 },
  { id: 'p15', cat: 'हेभी सवारी चालक', label: 'हेभी चालक — तृतीय', base: 41891, gmax: 2, grate: 1330 },
  { id: 'p16', cat: 'हेभी सवारी चालक', label: 'हेभी चालक — द्वितीय', base: 36673, gmax: 2, grate: 1222 },
  { id: 'p17', cat: 'हेभी सवारी चालक', label: 'हेभी चालक — प्रथम', base: 32701, gmax: 2, grate: 1075 },
  { id: 'p18', cat: 'हलुका सवारी चालक', label: 'हलुका चालक — पाँचौं', base: 43784, gmax: 4, grate: 1460 },
  { id: 'p19', cat: 'हलुका सवारी चालक', label: 'हलुका चालक — चतुर्थ', base: 41291, gmax: 2, grate: 1425 },
  { id: 'p20', cat: 'हलुका सवारी चालक', label: 'हलुका चालक — तृतीय', base: 36673, gmax: 2, grate: 1222 },
  { id: 'p21', cat: 'हलुका सवारी चालक', label: 'हलुका चालक — द्वितीय', base: 32701, gmax: 2, grate: 1090 },
  { id: 'p22', cat: 'हलुका सवारी चालक', label: 'हलुका चालक — प्रथम', base: 30373, gmax: 2, grate: 1012 },

  // C. Postal and office support positions
  { id: 'p23', cat: 'हल्कारा', label: 'हल्कारा — पाँचौं', base: 37267, gmax: 4, grate: 1242 },
  { id: 'p24', cat: 'हल्कारा', label: 'हल्कारा — चतुर्थ', base: 33959, gmax: 2, grate: 1126 },
  { id: 'p25', cat: 'हल्कारा', label: 'हल्कारा — तृतीय', base: 31891, gmax: 2, grate: 1063 },
  { id: 'p26', cat: 'हल्कारा', label: 'हल्कारा — द्वितीय', base: 30146, gmax: 2, grate: 1005 },
  { id: 'p27', cat: 'हल्कारा', label: 'हल्कारा — प्रथम', base: 28690, gmax: 2, grate: 946 },
  { id: 'p28', cat: 'हुलाकी', label: 'हुलाकी — पाँचौं', base: 36445, gmax: 4, grate: 1215 },
  { id: 'p29', cat: 'हुलाकी', label: 'हुलाकी — चतुर्थ', base: 32966, gmax: 2, grate: 1099 },
  { id: 'p30', cat: 'हुलाकी', label: 'हुलाकी — तृतीय', base: 30652, gmax: 2, grate: 1022 },
  { id: 'p31', cat: 'हुलाकी', label: 'हुलाकी — द्वितीय', base: 28918, gmax: 2, grate: 964 },
  { id: 'p32', cat: 'हुलाकी', label: 'हुलाकी — प्रथम', base: 27704, gmax: 2, grate: 923 },
  { id: 'p33', cat: 'कार्यालय सहयोगी', label: 'कार्यालय सहयोगी — पाँचौं', base: 36142, gmax: 4, grate: 1205 },
  { id: 'p34', cat: 'कार्यालय सहयोगी', label: 'कार्यालय सहयोगी — चतुर्थ', base: 32701, gmax: 2, grate: 1090 },
  { id: 'p35', cat: 'कार्यालय सहयोगी', label: 'कार्यालय सहयोगी — तृतीय', base: 30373, gmax: 2, grate: 1012 },
  { id: 'p36', cat: 'कार्यालय सहयोगी', label: 'कार्यालय सहयोगी — द्वितीय', base: 28690, gmax: 2, grate: 956 },
  { id: 'p37', cat: 'कार्यालय सहयोगी', label: 'कार्यालय सहयोगी — प्रथम', base: 27172, gmax: 2, grate: 906 },
];

export interface CivilPresetItem {
  id: string;
  labelNp: string;
  labelEn: string;
  cat: string;
  posId: string;
  grades: number;
}

export const CIVIL_2083_PRESETS: CivilPresetItem[] = [
  { id: 'chief-sec', labelNp: 'मुख्य सचिव', labelEn: 'Chief Secretary', cat: 'राजपत्राङ्कित', posId: 'p01', grades: 0 },
  { id: 'sec', labelNp: 'रा.प. विशिष्ट', labelEn: 'Secretary', cat: 'राजपत्राङ्कित', posId: 'p02', grades: 0 },
  { id: 'joint-sec', labelNp: 'रा.प. प्रथम (सहसचिव)', labelEn: 'Joint Secretary', cat: 'राजपत्राङ्कित', posId: 'p04', grades: 0 },
  { id: 'under-sec', labelNp: 'रा.प. द्वितीय (उपसचिव)', labelEn: 'Under Secretary', cat: 'राजपत्राङ्कित', posId: 'p05', grades: 0 },
  { id: 'officer-entry', labelNp: 'रा.प. तृतीय (अधिकृत सुरु)', labelEn: 'Section Officer - Entry', cat: 'राजपत्राङ्कित', posId: 'p06', grades: 0 },
  { id: 'officer-3g', labelNp: 'रा.प. तृतीय (३ ग्रेड)', labelEn: 'Section Officer - 3 Grades', cat: 'राजपत्राङ्कित', posId: 'p06', grades: 3 },
  { id: 'subba', labelNp: 'नायब सुब्बा', labelEn: 'Nayab Subba', cat: 'राजपत्र अनंकित', posId: 'p08', grades: 0 },
  { id: 'kharidar', labelNp: 'खरिदार', labelEn: 'Kharidar', cat: 'राजपत्र अनंकित', posId: 'p10', grades: 0 },
  { id: 'driver-5', labelNp: 'हलुका चालक (पाँचौं)', labelEn: 'Light Driver 5th', cat: 'हलुका सवारी चालक', posId: 'p18', grades: 0 },
  { id: 'assistant', labelNp: 'कार्यालय सहयोगी (प्रथम)', labelEn: 'Office Helper', cat: 'कार्यालय सहयोगी', posId: 'p37', grades: 0 },
];

// District categories & remote allowance rates
export type RemoteCategory = 'ka' | 'kha' | 'ga' | 'gha' | 'nga' | 'none';

export interface RemoteInfo {
  cat: RemoteCategory;
  rate: number;
  exemptCap: number;
  labelNp: string;
  labelEn: string;
}

export const REMOTE_CATEGORY_RATES: Record<'ka' | 'kha' | 'ga' | 'gha' | 'nga', { rate: number; exemptCap: number; labelNp: string; labelEn: string }> = {
  ka: { rate: 10000, exemptCap: 50000, labelNp: 'क वर्ग (रु १०,०००)', labelEn: 'Category Ka (Rs. 10,000)' },
  kha: { rate: 8080, exemptCap: 40000, labelNp: 'ख वर्ग (रु ८,०८०)', labelEn: 'Category Kha (Rs. 8,080)' },
  ga: { rate: 6000, exemptCap: 30000, labelNp: 'ग वर्ग (रु ६,०००)', labelEn: 'Category Ga (Rs. 6,000)' },
  gha: { rate: 4000, exemptCap: 20000, labelNp: 'घ वर्ग (रु ४,०००)', labelEn: 'Category Gha (Rs. 4,000)' },
  nga: { rate: 2000, exemptCap: 10000, labelNp: 'ङ वर्ग (रु २,०००)', labelEn: 'Category Nga (Rs. 2,000)' },
};

export const CIVIL_DISTRICT_REMOTE_MAP: Record<string, RemoteCategory> = {
  'मनाङ': 'ka', 'कालिकोट': 'ka', 'मुगु': 'ka', 'डोल्पा': 'ka', 'हुम्ला': 'ka', 'बाजुरा': 'ka',
  'बझाङ': 'kha', 'दार्चुला': 'kha', 'जुम्ला': 'kha', 'मुस्ताङ': 'kha', 'ताप्लेजुङ': 'kha', 'सोलुखुम्बु': 'kha', 'संखुवासभा': 'kha', 'सङ्खुवासभा': 'kha', 'रसुवा': 'kha',
  'अछाम': 'ga', 'दैलेख': 'ga', 'जाजरकोट': 'ga', 'रुकुम पूर्व': 'ga', 'पूर्वी रुकुम': 'ga', 'रुकुम पश्चिम': 'ga', 'पश्चिम रुकुम': 'ga', 'रोल्पा': 'ga', 'सल्यान': 'ga', 'प्युठान': 'ga', 'खोटाङ': 'ga', 'भोजपुर': 'ga', 'ओखलढुंगा': 'ga',
  'धनकुटा': 'gha', 'तेह्रथुम': 'gha', 'पाँचथर': 'gha', 'रामेछाप': 'gha', 'लमजुङ': 'gha', 'पर्वत': 'gha', 'गुल्मी': 'gha', 'अर्घाखाँची': 'gha', 'बागलुङ': 'gha', 'बैतडी': 'gha', 'डडेलधुरा': 'gha',
  'धादिङ': 'nga', 'सिन्धुपाल्चोक': 'nga', 'काभ्रेपलाञ्चोक': 'nga', 'काभ्रे': 'nga', 'नुवाकोट': 'nga', 'गोरखा': 'nga', 'तनहुँ': 'nga'
};

export const DEFAULT_FALLBACK_REMOTE_CATEGORY: RemoteCategory = 'kha';

export function getCleanDistrictName(d: string): string {
  return (d || '').replace(/\s*\([^)]*\)$/, '').trim();
}

export function getDistrictRemoteInfo(districtName: string): RemoteInfo {
  const clean = getCleanDistrictName(districtName);
  const cat = CIVIL_DISTRICT_REMOTE_MAP[clean];
  if (cat && cat !== 'none' && cat in REMOTE_CATEGORY_RATES) {
    const info = REMOTE_CATEGORY_RATES[cat as keyof typeof REMOTE_CATEGORY_RATES];
    return { cat, rate: info.rate, exemptCap: info.exemptCap, labelNp: info.labelNp, labelEn: info.labelEn };
  }
  return {
    cat: 'none',
    rate: 0,
    exemptCap: 0,
    labelNp: 'साधारण (दुर्गम भत्ता नभएको)',
    labelEn: 'Standard (No Remote Allowance)'
  };
}

// -----------------------------------------------------------------------------
// Core Calculation Functions
// -----------------------------------------------------------------------------

export function getSelectedPosition(posId: string): CivilPosition2083 {
  return CIVIL_2083_POSITIONS.find((p) => p.id === posId) || CIVIL_2083_POSITIONS[5]; // Default Section Officer (p06)
}

export function calculateGradeAllowance(base: number, gradeRate: number, grades: number, maxGrades: number): {
  validGrades: number;
  gradeAllowance: number;
  salaryAfterGrades: number;
} {
  const gClamped = Math.max(0, Math.min(Math.floor(Number(grades) || 0), maxGrades));
  const gradeAllowance = gClamped * gradeRate;
  const salaryAfterGrades = base + gradeAllowance;
  return {
    validGrades: gClamped,
    gradeAllowance,
    salaryAfterGrades,
  };
}

export function safeParseAmount(val: number | string | undefined | null): number {
  if (val === undefined || val === null || val === '') return 0;
  const num = typeof val === 'number' ? val : Number(val);
  if (isNaN(num) || num < 0) return 0;
  return Math.round(num);
}

export interface MonthlyAllowancesInput {
  base: number;
  salaryAfterGrades: number;
  hasInflation: boolean;
  hasIncentive: boolean;
  hasRemote: boolean;
  remoteRate: number;
  localAllowance: number;
  transportAllowance: number;
  telephoneAllowance: number;
  housingAllowance: number;
  positionAllowance: number;
}

export interface MonthlyAllowancesResult {
  inflationAllowance: number;
  incentiveAllowance: number;
  remoteAllowance: number;
  localAllowance: number;
  transportAllowance: number;
  telephoneAllowance: number;
  housingAllowance: number;
  positionAllowance: number;
  monthlyAllowancesTotal: number;
  monthlyGrossBase: number;
}

export function calculateMonthlyAllowances(input: MonthlyAllowancesInput): MonthlyAllowancesResult {
  // Inflation Allowance = Rs. 5,000/month when selected
  const inflationAllowance = input.hasInflation ? 5000 : 0;
  // Incentive Allowance = 10% of basic salary B (not M)
  const incentiveAllowance = input.hasIncentive ? Math.round(input.base * 0.10) : 0;
  // Remote Allowance = rate assigned to selected district category when enabled
  const remoteAllowance = input.hasRemote ? safeParseAmount(input.remoteRate) : 0;

  const localAllowance = safeParseAmount(input.localAllowance);
  const transportAllowance = safeParseAmount(input.transportAllowance);
  const telephoneAllowance = safeParseAmount(input.telephoneAllowance);
  const housingAllowance = safeParseAmount(input.housingAllowance);
  const positionAllowance = safeParseAmount(input.positionAllowance);

  const monthlyAllowancesTotal =
    inflationAllowance +
    incentiveAllowance +
    remoteAllowance +
    localAllowance +
    transportAllowance +
    telephoneAllowance +
    housingAllowance +
    positionAllowance;

  const monthlyGrossBase = input.salaryAfterGrades + monthlyAllowancesTotal;

  return {
    inflationAllowance,
    incentiveAllowance,
    remoteAllowance,
    localAllowance,
    transportAllowance,
    telephoneAllowance,
    housingAllowance,
    positionAllowance,
    monthlyAllowancesTotal,
    monthlyGrossBase,
  };
}

export function calculateAnnualGross(
  monthlyGrossBase: number,
  festivalBonus: number,
  dressAllowance: number
): number {
  return (monthlyGrossBase * 12) + festivalBonus + dressAllowance;
}

export function calculateRemoteExemption(remoteMonthly: number, exemptCap: number): number {
  return Math.min(remoteMonthly * 12, exemptCap);
}

export function calculateAnnualTaxableIncome(
  annualGross: number,
  annualPF: number,
  annualInsurance: number,
  annualRemoteExemption: number
): number {
  return Math.max(0, annualGross - annualPF - annualInsurance - annualRemoteExemption);
}

// Progressive Income Tax Slabs from Specification:
// First 10,00,000: 1%
// Next 5,00,000 (10L - 15L): 10%
// Next 10,00,000 (15L - 25L): 20%
// Next 15,00,000 (25L - 40L): 27%
// Above 40,00,000: 29%
export function computeProgressiveTax(annualTaxableIncome: number): number {
  const taxable = Math.max(0, annualTaxableIncome);
  const slabs = [
    { upTo: 1000000, rate: 0.01 },
    { upTo: 1500000, rate: 0.10 },
    { upTo: 2500000, rate: 0.20 },
    { upTo: 4000000, rate: 0.27 },
    { upTo: Infinity, rate: 0.29 },
  ];

  let tax = 0;
  let prevCap = 0;
  for (let i = 0; i < slabs.length; i++) {
    if (taxable <= prevCap) break;
    const portion = Math.min(taxable, slabs[i].upTo) - prevCap;
    tax += portion * slabs[i].rate;
    prevCap = slabs[i].upTo;
  }
  return Math.round(tax);
}

export type DisplayPeriod = 'half-monthly' | 'monthly' | 'yearly';

export function getPeriodMultiplier(period: DisplayPeriod): number {
  switch (period) {
    case 'half-monthly':
      return 0.5;
    case 'monthly':
      return 1;
    case 'yearly':
      return 12;
    default:
      return 1;
  }
}

export function calculatePeriodGross(
  monthlyGrossBase: number,
  festivalBonus: number,
  dressAllowance: number,
  d: number
): number {
  // Period Gross = (Monthly Gross Base * d) + ((Festival Bonus + Dress Allowance) * d / 12)
  return Math.round((monthlyGrossBase * d) + (((festivalBonus + dressAllowance) * d) / 12));
}

export function calculatePeriodDeductions(
  monthlyPF: number,
  monthlyInsurance: number,
  annualTax: number,
  d: number
): {
  periodPF: number;
  periodInsurance: number;
  periodTax: number;
  periodTotalDeductions: number;
} {
  const periodPF = Math.round(monthlyPF * d);
  const periodInsurance = Math.round(monthlyInsurance * d);
  const periodTax = Math.round((annualTax * d) / 12);
  const periodTotalDeductions = periodPF + periodInsurance + periodTax;
  return {
    periodPF,
    periodInsurance,
    periodTax,
    periodTotalDeductions,
  };
}

export function calculateNetSalary(
  periodGross: number,
  periodPF: number,
  periodInsurance: number,
  periodTax: number
): number {
  return periodGross - periodPF - periodInsurance - periodTax;
}

export function calculateGovernmentPackage(
  periodGross: number,
  govtPF: number,
  govtInsurance: number
): number {
  return periodGross + govtPF + govtInsurance;
}

// -----------------------------------------------------------------------------
// Complete Engine Input & Output
// -----------------------------------------------------------------------------

export type EmploymentType = 'permanent' | 'contract';

export interface CivilSalaryCalculationInput {
  posId: string;
  grades: number;
  employmentType: EmploymentType;
  district: string;
  hasInflation: boolean;
  hasIncentive: boolean;
  hasRemote: boolean;
  hasFestival: boolean;
  hasDress: boolean;
  localAllowance?: number;
  transportAllowance?: number;
  telephoneAllowance?: number;
  housingAllowance?: number;
  positionAllowance?: number;
  period: DisplayPeriod;
}

export interface CivilSalaryCalculationOutput {
  position: CivilPosition2083;
  baseSalary: number;
  grades: number;
  maxGrades: number;
  gradeRate: number;
  gradeAllowance: number;
  salaryAfterGrades: number; // M

  // Monthly Allowances
  inflationAllowance: number;
  incentiveAllowance: number;
  remoteAllowance: number;
  localAllowance: number;
  transportAllowance: number;
  telephoneAllowance: number;
  housingAllowance: number;
  positionAllowance: number;
  monthlyAllowancesTotal: number;
  monthlyGrossBase: number;

  // Annual Bonuses
  festivalBonus: number;
  dressAllowance: number;
  annualGross: number;

  // Tax calculations
  monthlyPF: number;
  annualPF: number;
  monthlyInsurance: number;
  annualInsurance: number;
  annualRemoteExemption: number;
  annualTaxableIncome: number;
  annualTax: number;

  // Display Period specific
  period: DisplayPeriod;
  multiplier: number;
  periodGross: number;
  periodPF: number;
  periodInsurance: number;
  periodTax: number;
  periodTotalDeductions: number;
  netSalary: number;

  // Government contributions
  govtPF: number;
  govtInsurance: number;
  totalGovtContribution: number;
  governmentPackage: number;

  // Chart series (Section 9)
  chartData: {
    netSalary: number;
    grossSalary: number;
    governmentPackage: number;
    combinedPF: number;
    incomeTax: number;
    combinedInsurance: number;
  };

  remoteInfo: RemoteInfo;
}

export function computeCivilSalary(input: CivilSalaryCalculationInput): CivilSalaryCalculationOutput {
  const position = getSelectedPosition(input.posId);
  const baseSalary = position.base;
  const gradeRate = position.grate;

  // Grade calculation
  const { validGrades, gradeAllowance, salaryAfterGrades } = calculateGradeAllowance(
    baseSalary,
    gradeRate,
    input.grades,
    position.gmax
  );

  // District lookup
  const remoteInfo = getDistrictRemoteInfo(input.district);
  const effectiveRemoteRate = remoteInfo.rate;

  // Monthly allowances
  const monthlyAllowances = calculateMonthlyAllowances({
    base: baseSalary,
    salaryAfterGrades,
    hasInflation: input.hasInflation,
    hasIncentive: input.hasIncentive,
    hasRemote: input.hasRemote,
    remoteRate: effectiveRemoteRate,
    localAllowance: input.localAllowance || 0,
    transportAllowance: input.transportAllowance || 0,
    telephoneAllowance: input.telephoneAllowance || 0,
    housingAllowance: input.housingAllowance || 0,
    positionAllowance: input.positionAllowance || 0,
  });

  // Annual bonuses
  const festivalBonus = input.hasFestival ? salaryAfterGrades : 0;
  const dressAllowance = input.hasDress ? 10000 : 0;

  // Annual Gross
  const annualGross = calculateAnnualGross(
    monthlyAllowances.monthlyGrossBase,
    festivalBonus,
    dressAllowance
  );

  // Deductions based on Permanent vs Contract
  const isPermanent = input.employmentType === 'permanent';
  const monthlyPF = isPermanent ? Math.round(salaryAfterGrades * 0.10) : 0;
  const monthlyInsurance = isPermanent ? 400 : 0;

  const annualPF = monthlyPF * 12;
  const annualInsurance = monthlyInsurance * 12;

  // Annual Remote Exemption
  const annualRemoteExemption = input.hasRemote
    ? calculateRemoteExemption(monthlyAllowances.remoteAllowance, remoteInfo.exemptCap)
    : 0;

  // Annual Taxable Income & Progressive Tax
  const annualTaxableIncome = calculateAnnualTaxableIncome(
    annualGross,
    annualPF,
    annualInsurance,
    annualRemoteExemption
  );
  const annualTax = computeProgressiveTax(annualTaxableIncome);

  // Display Period Conversion
  const multiplier = getPeriodMultiplier(input.period);
  const periodGross = calculatePeriodGross(
    monthlyAllowances.monthlyGrossBase,
    festivalBonus,
    dressAllowance,
    multiplier
  );

  const { periodPF, periodInsurance, periodTax, periodTotalDeductions } = calculatePeriodDeductions(
    monthlyPF,
    monthlyInsurance,
    annualTax,
    multiplier
  );

  const netSalary = calculateNetSalary(periodGross, periodPF, periodInsurance, periodTax);

  // Government contributions
  const govtPF = isPermanent ? periodPF : 0;
  const govtInsurance = isPermanent ? Math.round(400 * multiplier) : 0;
  const totalGovtContribution = govtPF + govtInsurance;
  const governmentPackage = calculateGovernmentPackage(periodGross, govtPF, govtInsurance);

  // Chart data (Section 9)
  const combinedPF = periodPF + govtPF;
  const combinedInsurance = periodInsurance + govtInsurance;
  const chartData = {
    netSalary,
    grossSalary: periodGross,
    governmentPackage,
    combinedPF,
    incomeTax: periodTax,
    combinedInsurance,
  };

  return {
    position,
    baseSalary,
    grades: validGrades,
    maxGrades: position.gmax,
    gradeRate,
    gradeAllowance,
    salaryAfterGrades,

    inflationAllowance: monthlyAllowances.inflationAllowance,
    incentiveAllowance: monthlyAllowances.incentiveAllowance,
    remoteAllowance: monthlyAllowances.remoteAllowance,
    localAllowance: monthlyAllowances.localAllowance,
    transportAllowance: monthlyAllowances.transportAllowance,
    telephoneAllowance: monthlyAllowances.telephoneAllowance,
    housingAllowance: monthlyAllowances.housingAllowance,
    positionAllowance: monthlyAllowances.positionAllowance,
    monthlyAllowancesTotal: monthlyAllowances.monthlyAllowancesTotal,
    monthlyGrossBase: monthlyAllowances.monthlyGrossBase,

    festivalBonus,
    dressAllowance,
    annualGross,

    monthlyPF,
    annualPF,
    monthlyInsurance,
    annualInsurance,
    annualRemoteExemption,
    annualTaxableIncome,
    annualTax,

    period: input.period,
    multiplier,
    periodGross,
    periodPF,
    periodInsurance,
    periodTax,
    periodTotalDeductions,
    netSalary,

    govtPF,
    govtInsurance,
    totalGovtContribution,
    governmentPackage,

    chartData,
    remoteInfo,
  };
}
