// =============================================================================
// NEPAL POLICE (नेपाल प्रहरी तथा सशस्त्र प्रहरी बल) SALARY CALCULATION ENGINE 2083/2084
// Centralized calculation engine matching exact Nizamati master template structure
// =============================================================================

import {
  RemoteCategory,
  REMOTE_CATEGORY_RATES,
  CIVIL_DISTRICT_REMOTE_MAP,
  getCleanDistrictName,
  getDistrictRemoteInfo,
  computeProgressiveTax,
  safeParseAmount,
  DisplayPeriod,
  getPeriodMultiplier,
  EmploymentType,
  RemoteInfo
} from './civilSalaryEngine';

export const POLICE_CATEGORIES = [
  'राजपत्राङ्कित (Gazetted Officers)',
  'राजपत्र अनङ्कित (Non-Gazetted Officers)',
  'हवल्दार तथा जवान (Constables & Head Constables)',
  'कार्यालय सहयोगी तथा फलोअर्स (Helpers & Followers)'
] as const;

export type PoliceCategory = typeof POLICE_CATEGORIES[number];

export interface PolicePosition {
  id: string;
  cat: PoliceCategory;
  label: string;
  labelEn: string;
  base: number;
  gmax: number;
  grate: number;
  rationCashRate: number; // Monthly ration cash allowance
  welfareDeduction: number; // Monthly Police Welfare Fund deduction
  insuranceDeduction: number; // Monthly Term Life Insurance
}

export const POLICE_POSITIONS: PolicePosition[] = [
  // 1. Gazetted Officers (राजपत्राङ्कित)
  {
    id: 'pol01',
    cat: 'राजपत्राङ्कित (Gazetted Officers)',
    label: 'प्रहरी महानिरीक्षक / आईजिपी (Inspector General - IGP)',
    labelEn: 'Inspector General of Police (IGP)',
    base: 72082,
    gmax: 2,
    grate: 2403,
    rationCashRate: 8500,
    welfareDeduction: 1000,
    insuranceDeduction: 400
  },
  {
    id: 'pol02',
    cat: 'राजपत्राङ्कित (Gazetted Officers)',
    label: 'प्रहरी अतिरिक्त महानिरीक्षक (Additional IGP - AIG)',
    labelEn: 'Additional IGP',
    base: 60680,
    gmax: 2,
    grate: 2023,
    rationCashRate: 8500,
    welfareDeduction: 900,
    insuranceDeduction: 400
  },
  {
    id: 'pol03',
    cat: 'राजपत्राङ्कित (Gazetted Officers)',
    label: 'प्रहरी नायब महानिरीक्षक (Deputy IGP - DIG)',
    labelEn: 'Deputy IGP',
    base: 53030,
    gmax: 4,
    grate: 1768,
    rationCashRate: 8500,
    welfareDeduction: 800,
    insuranceDeduction: 400
  },
  {
    id: 'pol04',
    cat: 'राजपत्राङ्कित (Gazetted Officers)',
    label: 'प्रहरी वरिष्ठ उपरीक्षक (Senior Superintendent - SSP)',
    labelEn: 'Senior Superintendent of Police (SSP)',
    base: 49380,
    gmax: 5,
    grate: 1646,
    rationCashRate: 8500,
    welfareDeduction: 700,
    insuranceDeduction: 400
  },
  {
    id: 'pol05',
    cat: 'राजपत्राङ्कित (Gazetted Officers)',
    label: 'प्रहरी उपरीक्षक (Superintendent of Police - SP)',
    labelEn: 'Superintendent of Police (SP)',
    base: 44380,
    gmax: 6,
    grate: 1479,
    rationCashRate: 8500,
    welfareDeduction: 600,
    insuranceDeduction: 400
  },
  {
    id: 'pol06',
    cat: 'राजपत्राङ्कित (Gazetted Officers)',
    label: 'प्रहरी नायब उपरीक्षक (Deputy Superintendent - DSP)',
    labelEn: 'Deputy Superintendent of Police (DSP)',
    base: 41380,
    gmax: 7,
    grate: 1379,
    rationCashRate: 8500,
    welfareDeduction: 500,
    insuranceDeduction: 400
  },
  {
    id: 'pol07',
    cat: 'राजपत्राङ्कित (Gazetted Officers)',
    label: 'प्रहरी निरीक्षक / इन्स्पेक्टर (Police Inspector)',
    labelEn: 'Police Inspector',
    base: 37730,
    gmax: 8,
    grate: 1258,
    rationCashRate: 8500,
    welfareDeduction: 450,
    insuranceDeduction: 400
  },

  // 2. Non-Gazetted (राजपत्र अनङ्कित)
  {
    id: 'pol08',
    cat: 'राजपत्र अनङ्कित (Non-Gazetted Officers)',
    label: 'वरिष्ठ प्रहरी नायब निरीक्षक (Senior Sub-Inspector)',
    labelEn: 'Senior Sub-Inspector',
    base: 32500,
    gmax: 10,
    grate: 1083,
    rationCashRate: 8500,
    welfareDeduction: 350,
    insuranceDeduction: 400
  },
  {
    id: 'pol09',
    cat: 'राजपत्र अनङ्कित (Non-Gazetted Officers)',
    label: 'प्रहरी नायब निरीक्षक / सई (Sub-Inspector - SI)',
    labelEn: 'Sub-Inspector of Police',
    base: 30200,
    gmax: 10,
    grate: 1007,
    rationCashRate: 8500,
    welfareDeduction: 300,
    insuranceDeduction: 400
  },
  {
    id: 'pol10',
    cat: 'राजपत्र अनङ्कित (Non-Gazetted Officers)',
    label: 'प्रहरी सहायक निरीक्षक / असई (Assistant Sub-Inspector - ASI)',
    labelEn: 'Assistant Sub-Inspector',
    base: 26080,
    gmax: 10,
    grate: 869,
    rationCashRate: 8500,
    welfareDeduction: 250,
    insuranceDeduction: 400
  },

  // 3. Constables & Head Constables (हवल्दार तथा जवान)
  {
    id: 'pol11',
    cat: 'हवल्दार तथा जवान (Constables & Head Constables)',
    label: 'वरिष्ठ प्रहरी हवल्दार (Senior Head Constable)',
    labelEn: 'Senior Head Constable',
    base: 25600,
    gmax: 8,
    grate: 853,
    rationCashRate: 8500,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },
  {
    id: 'pol12',
    cat: 'हवल्दार तथा जवान (Constables & Head Constables)',
    label: 'प्रहरी हवल्दार (Head Constable)',
    labelEn: 'Head Constable',
    base: 25100,
    gmax: 8,
    grate: 837,
    rationCashRate: 8500,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },
  {
    id: 'pol13',
    cat: 'हवल्दार तथा जवान (Constables & Head Constables)',
    label: 'सहायक प्रहरी हवल्दार (Assistant Head Constable)',
    labelEn: 'Assistant Head Constable',
    base: 24900,
    gmax: 8,
    grate: 830,
    rationCashRate: 8500,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },
  {
    id: 'pol14',
    cat: 'हवल्दार तथा जवान (Constables & Head Constables)',
    label: 'प्रहरी जवान (Police Constable / Jawan)',
    labelEn: 'Police Constable',
    base: 24700,
    gmax: 8,
    grate: 823,
    rationCashRate: 8500,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },

  // 4. Followers (फलोअर्स)
  {
    id: 'pol15',
    cat: 'कार्यालय सहयोगी तथा फलोअर्स (Helpers & Followers)',
    label: 'प्रहरी कार्यालय सहयोगी / फलोअर्स (Police Follower)',
    labelEn: 'Police Follower',
    base: 22680,
    gmax: 8,
    grate: 756,
    rationCashRate: 8500,
    welfareDeduction: 150,
    insuranceDeduction: 400
  }
];

export interface PolicePresetItem {
  id: string;
  labelNp: string;
  labelEn: string;
  posId: string;
  grades: number;
}

export const POLICE_PRESETS: PolicePresetItem[] = [
  { id: 'jawan-entry', labelNp: 'प्रहरी जवान (सुरु)', labelEn: 'Constable (Entry)', posId: 'pol14', grades: 0 },
  { id: 'jawan-3g', labelNp: 'प्रहरी जवान (३ ग्रेड)', labelEn: 'Constable (3 Grades)', posId: 'pol14', grades: 3 },
  { id: 'havaldar', labelNp: 'प्रहरी हवल्दार', labelEn: 'Head Constable', posId: 'pol12', grades: 2 },
  { id: 'asi', labelNp: 'प्रहरी सहायक निरीक्षक (असई)', labelEn: 'ASI', posId: 'pol10', grades: 0 },
  { id: 'si', labelNp: 'प्रहरी नायब निरीक्षक (सई)', labelEn: 'Sub-Inspector', posId: 'pol09', grades: 2 },
  { id: 'inspector', labelNp: 'प्रहरी निरीक्षक (इन्स्पेक्टर)', labelEn: 'Police Inspector', posId: 'pol07', grades: 2 },
  { id: 'dsp', labelNp: 'प्रहरी नायब उपरीक्षक (डिएसपी)', labelEn: 'DSP', posId: 'pol06', grades: 3 },
  { id: 'sp', labelNp: 'प्रहरी उपरीक्षक (एसपी)', labelEn: 'SP', posId: 'pol05', grades: 2 },
  { id: 'igp', labelNp: 'प्रहरी महानिरीक्षक (आईजिपी)', labelEn: 'Inspector General (IGP)', posId: 'pol01', grades: 0 }
];

export function getSelectedPolicePosition(posId: string): PolicePosition {
  return POLICE_POSITIONS.find((p) => p.id === posId) || POLICE_POSITIONS[13]; // Default Jawan (pol14)
}

// Slugs mapping
export const POLICE_SLUG_MAP: Record<string, string> = {
  pol01: 'igp',
  pol02: 'aig',
  pol03: 'dig',
  pol04: 'ssp',
  pol05: 'sp',
  pol06: 'dsp',
  pol07: 'inspector',
  pol08: 'senior-si',
  pol09: 'si',
  pol10: 'asi',
  pol11: 'senior-head-constable',
  pol12: 'head-constable',
  pol13: 'assistant-head-constable',
  pol14: 'jawan',
  pol15: 'follower'
};

export const POLICE_REVERSE_SLUG_MAP: Record<string, string> = {
  igp: 'pol01',
  'inspector-general': 'pol01',
  aig: 'pol02',
  'additional-igp': 'pol02',
  dig: 'pol03',
  'deputy-igp': 'pol03',
  ssp: 'pol04',
  'senior-sp': 'pol04',
  sp: 'pol05',
  'superintendent-of-police': 'pol05',
  dsp: 'pol06',
  'deputy-sp': 'pol06',
  inspector: 'pol07',
  'police-inspector': 'pol07',
  'senior-si': 'pol08',
  'senior-sub-inspector': 'pol08',
  si: 'pol09',
  'sub-inspector': 'pol09',
  asi: 'pol10',
  'assistant-sub-inspector': 'pol10',
  'senior-head-constable': 'pol11',
  'head-constable': 'pol12',
  havaldar: 'pol12',
  'assistant-head-constable': 'pol13',
  jawan: 'pol14',
  constable: 'pol14',
  follower: 'pol15'
};

export function getPolicePositionSlug(posId: string): string {
  return POLICE_SLUG_MAP[posId] || 'jawan';
}

export function getPolicePositionBySlug(slug: string): PolicePosition | undefined {
  const clean = slug.toLowerCase().trim();
  const directId = POLICE_REVERSE_SLUG_MAP[clean];
  if (directId) return getSelectedPolicePosition(directId);
  return POLICE_POSITIONS.find((p) => p.id === clean);
}

export interface PoliceSalaryCalculationInput {
  posId: string;
  grades: number;
  employmentType: EmploymentType;
  district: string;
  hasInflation: boolean; // महँगी भत्ता (रु २,०००)
  hasRation: boolean; // रासन भत्ता (रु ८,५००)
  hasRemote: boolean; // दुर्गम भत्ता
  hasFestival: boolean; // १ महिनाको चाडपर्व खर्च (दशैं)
  hasDress: boolean; // पोशाक भत्ता (वार्षिक रु १०,०००)
  hasRisk?: boolean; // जोखिम तथा सुरक्षा भत्ता
  localAllowance?: number;
  transportAllowance?: number;
  telephoneAllowance?: number;
  housingAllowance?: number;
  positionAllowance?: number;
  period: DisplayPeriod;
}

export interface PoliceSalaryCalculationOutput {
  position: PolicePosition;
  baseSalary: number;
  grades: number;
  maxGrades: number;
  gradeRate: number;
  gradeAllowance: number;
  salaryAfterGrades: number;

  inflationAllowance: number;
  rationAllowance: number;
  remoteAllowance: number;
  riskAllowance: number;
  localAllowance: number;
  transportAllowance: number;
  telephoneAllowance: number;
  housingAllowance: number;
  positionAllowance: number;
  monthlyAllowancesTotal: number;
  monthlyGrossBase: number;

  festivalBonus: number;
  dressAllowance: number;
  annualGross: number;

  monthlyPF: number;
  annualPF: number;
  monthlyInsurance: number;
  annualInsurance: number;
  monthlyWelfare: number;
  annualWelfare: number;
  annualRemoteExemption: number;
  annualTaxableIncome: number;
  annualTax: number;

  period: DisplayPeriod;
  multiplier: number;
  periodGross: number;
  periodPF: number;
  periodInsurance: number;
  periodWelfare: number;
  periodTax: number;
  periodTotalDeductions: number;
  netSalary: number;

  govtPF: number;
  govtInsurance: number;
  totalGovtContribution: number;
  governmentPackage: number;

  remoteInfo: RemoteInfo;
}

export function computePoliceSalary(input: PoliceSalaryCalculationInput): PoliceSalaryCalculationOutput {
  const position = getSelectedPolicePosition(input.posId);
  const baseSalary = position.base;
  const gradeRate = position.grate;

  const validGrades = Math.max(0, Math.min(Math.floor(Number(input.grades) || 0), position.gmax));
  const gradeAllowance = validGrades * gradeRate;
  const salaryAfterGrades = baseSalary + gradeAllowance;

  // Monthly Allowances
  const inflationAllowance = input.hasInflation ? 2000 : 0;
  const rationAllowance = input.hasRation ? position.rationCashRate : 0;

  const remoteInfo = getDistrictRemoteInfo(input.district);
  const remoteAllowance = input.hasRemote ? remoteInfo.rate : 0;

  const riskAllowance = input.hasRisk ? 2000 : 0;
  const localAllowance = safeParseAmount(input.localAllowance);
  const transportAllowance = safeParseAmount(input.transportAllowance);
  const telephoneAllowance = safeParseAmount(input.telephoneAllowance);
  const housingAllowance = safeParseAmount(input.housingAllowance);
  const positionAllowance = safeParseAmount(input.positionAllowance);

  const monthlyAllowancesTotal =
    inflationAllowance +
    rationAllowance +
    remoteAllowance +
    riskAllowance +
    localAllowance +
    transportAllowance +
    telephoneAllowance +
    housingAllowance +
    positionAllowance;

  const monthlyGrossBase = salaryAfterGrades + monthlyAllowancesTotal;

  // Annual components
  const festivalBonus = input.hasFestival ? salaryAfterGrades : 0;
  const dressAllowance = input.hasDress ? 10000 : 0;
  const annualGross = monthlyGrossBase * 12 + festivalBonus + dressAllowance;

  // Deductions
  const isPermanent = input.employmentType === 'permanent';
  const monthlyPF = isPermanent ? Math.round(salaryAfterGrades * 0.1) : 0;
  const annualPF = monthlyPF * 12;

  const monthlyInsurance = isPermanent ? position.insuranceDeduction : 0;
  const annualInsurance = monthlyInsurance * 12;

  const monthlyWelfare = position.welfareDeduction;
  const annualWelfare = monthlyWelfare * 12;

  const annualRemoteExemption = Math.min(remoteAllowance * 12, remoteInfo.exemptCap);
  const annualTaxableIncome = Math.max(
    0,
    annualGross - annualPF - annualInsurance - annualRemoteExemption
  );
  const annualTax = computeProgressiveTax(annualTaxableIncome);

  // Period multiplier
  const multiplier = getPeriodMultiplier(input.period);
  const periodGross = Math.round(monthlyGrossBase * multiplier + ((festivalBonus + dressAllowance) * multiplier) / 12);
  const periodPF = Math.round(monthlyPF * multiplier);
  const periodInsurance = Math.round(monthlyInsurance * multiplier);
  const periodWelfare = Math.round(monthlyWelfare * multiplier);
  const periodTax = Math.round((annualTax / 12) * multiplier);
  const periodTotalDeductions = periodPF + periodInsurance + periodWelfare + periodTax;
  const netSalary = Math.max(0, periodGross - periodTotalDeductions);

  // Government contributions
  const govtPF = isPermanent ? monthlyPF : 0;
  const govtInsurance = isPermanent ? monthlyInsurance : 0;
  const totalGovtContribution = Math.round((govtPF + govtInsurance) * multiplier);
  const governmentPackage = periodGross + totalGovtContribution;

  return {
    position,
    baseSalary,
    grades: validGrades,
    maxGrades: position.gmax,
    gradeRate,
    gradeAllowance,
    salaryAfterGrades,
    inflationAllowance,
    rationAllowance,
    remoteAllowance,
    riskAllowance,
    localAllowance,
    transportAllowance,
    telephoneAllowance,
    housingAllowance,
    positionAllowance,
    monthlyAllowancesTotal,
    monthlyGrossBase,
    festivalBonus,
    dressAllowance,
    annualGross,
    monthlyPF,
    annualPF,
    monthlyInsurance,
    annualInsurance,
    monthlyWelfare,
    annualWelfare,
    annualRemoteExemption,
    annualTaxableIncome,
    annualTax,
    period: input.period,
    multiplier,
    periodGross,
    periodPF,
    periodInsurance,
    periodWelfare,
    periodTax,
    periodTotalDeductions,
    netSalary,
    govtPF,
    govtInsurance,
    totalGovtContribution,
    governmentPackage,
    remoteInfo
  };
}

export interface PolicePositionSeoMeta {
  posId: string;
  slug: string;
  h1: string;
  heroDesc: string;
  title: string;
  metaDesc: string;
}

export function getPolicePositionSeoMeta(posId: string, isNp: boolean): PolicePositionSeoMeta {
  const pos = getSelectedPolicePosition(posId);
  const slug = getPolicePositionSlug(posId);
  const maxBasic = pos.base + pos.gmax * pos.grate;

  if (pos.id === 'pol14') {
    return {
      posId: pos.id,
      slug,
      h1: isNp
        ? 'नेपाल प्रहरी जवान तलबमान तथा सेवा सुविधा २०८३/२०८४ (Nepal Police Constable Salary)'
        : 'Nepal Police Constable (Jawan) Salary in Nepal 2083/2084',
      heroDesc: isNp
        ? 'नेपाल सरकारको आधिकारिक तलबमान बमोजिम नेपाल प्रहरीका जवान (Police Constable) को सुरु आधारभूत तलब रु २४,७००, अधिकतम ८ ग्रेड वृद्धि (प्रति ग्रेड रु ८२३), मासिक रासन भत्ता, पोसाक तथा जोखिम भत्ता, र खुद बुझ्ने तलबको आधिकारिक हिसाब।'
        : 'Official Nepal Police pay scale for Police Constable (Jawan): starting base salary NPR 24,700, up to 8 grades (NPR 823/grade), monthly ration cash allowance, risk benefits, and take-home salary calculator.',
      title: isNp
        ? 'नेपाल प्रहरी जवान तलबमान तथा सेवा सुविधा २०८३/२०८४ | Police Constable Salary - SikshakHub'
        : 'Nepal Police Constable (Jawan) Salary in Nepal 2083/2084 - SikshakHub',
      metaDesc: isNp
        ? 'नेपाल प्रहरी जवानको सुरु तलब रु २४,७००, ८ ग्रेड सहित अधिकतम तलब रु ३१,२८४, रासन भत्ता, कल्याण कोष कट्टी र खुद तलबको विवरण।'
        : 'Nepal Police Constable salary 2083/2084: basic pay NPR 24,700 to NPR 31,284, ration allowance, welfare fund, and take-home calculator.'
    };
  }

  if (pos.id === 'pol10') {
    return {
      posId: pos.id,
      slug,
      h1: isNp
        ? 'प्रहरी सहायक निरीक्षक (असई) तलबमान तथा सेवा सुविधा २०८३/२०८४ (Police ASI Salary)'
        : 'Nepal Police Assistant Sub-Inspector (ASI) Salary 2083/2084',
      heroDesc: isNp
        ? 'नेपाल प्रहरीका प्रहरी सहायक निरीक्षक (असई - ASI) को सुरु आधारभूत तलब रु २६,०८०, अधिकतम १० ग्रेड वृद्धि (प्रति ग्रेड रु ८६९), रासन भत्ता, पोशाक तथा हतियार सुविधा, र खुद तलबको आधिकारिक विवरण।'
        : 'Official pay scale for Assistant Sub-Inspector (ASI) in Nepal Police: starting base salary NPR 26,080, up to 10 grades (NPR 869/grade), allowances, and net take-home salary.',
      title: isNp
        ? 'प्रहरी असई तलबमान तथा सुविधा २०८३/२०८४ | Nepal Police ASI Salary - SikshakHub'
        : 'Nepal Police ASI Salary 2083/2084 - SikshakHub',
      metaDesc: isNp
        ? 'नेपाल प्रहरी असईको सुरु तलब रु २६,०८०, १० ग्रेड सहित अधिकतम तलब रु ३४,७७०, रासन भत्ता र खुद तलब हिसाब।'
        : 'Nepal Police ASI salary: basic pay NPR 26,080 to NPR 34,770 with 10 grades, allowances, and take-home salary.'
    };
  }

  if (pos.id === 'pol07') {
    return {
      posId: pos.id,
      slug,
      h1: isNp
        ? 'प्रहरी निरीक्षक (इन्स्पेक्टर) तलबमान तथा सेवा सुविधा २०८३/२०८४ (Police Inspector Salary)'
        : 'Nepal Police Inspector Salary & Facilities in Nepal 2083/2084',
      heroDesc: isNp
        ? 'नेपाल प्रहरीका प्रहरी निरीक्षक (राजपत्राङ्कित तृतीय श्रेणी - इन्स्पेक्टर) को सुरु आधारभूत तलब रु ३७,७३०, अधिकतम ८ ग्रेड (प्रति ग्रेड रु १,२५८), थाना/प्रभाग इन्चार्ज कमाण्ड सुविधा, रासन कोटा, युएन मिसन अवसर र खुद तलब विवरण।'
        : 'Official pay scale for Police Inspector (Gazetted 3rd Class) in Nepal Police: basic salary NPR 37,730, 8 grades (NPR 1,258/grade), station command perks, and take-home pay.',
      title: isNp
        ? 'प्रहरी इन्स्पेक्टर तलबमान तथा सुविधा २०८३/२०८४ | Police Inspector Salary - SikshakHub'
        : 'Nepal Police Inspector Salary 2083/2084 - SikshakHub',
      metaDesc: isNp
        ? 'नेपाल प्रहरी निरीक्षक (इन्स्पेक्टर) को सुरु तलब रु ३७,७३०, ८ ग्रेड सहित अधिकतम तलब रु ४७,७९४, भत्ता र खुद तलब विवरण।'
        : 'Nepal Police Inspector salary: basic pay NPR 37,730 to NPR 47,794, allowances, and net pay.'
    };
  }

  return {
    posId: pos.id,
    slug,
    h1: isNp
      ? `${pos.label}को तलबमान तथा सेवा सुविधा २०८३/२०८४`
      : `Nepal Police ${pos.labelEn} Salary in Nepal 2083/2084`,
    heroDesc: isNp
      ? `नेपाल प्रहरीका ${pos.label}को सुरु आधारभूत तलब रु ${pos.base.toLocaleString('ne-NP')}, अधिकतम ${pos.gmax} ग्रेड (प्रति ग्रेड रु ${pos.grate.toLocaleString('ne-NP')}), रासन भत्ता, कल्याणकारी कोष र खुद तलब विवरण।`
      : `Official Nepal Police pay scale for ${pos.labelEn}: basic salary NPR ${pos.base.toLocaleString()}, ${pos.gmax} grades, ration allowance, and net pay.`,
    title: isNp
      ? `${pos.label} तलबमान तथा सुविधा २०८३/२०८४ | Nepal Police Salary - SikshakHub`
      : `${pos.labelEn} Salary in Nepal Police 2083/2084 - SikshakHub`,
    metaDesc: isNp
      ? `नेपाल प्रहरी ${pos.label}को सुरु तलब रु ${pos.base.toLocaleString('ne-NP')}, अधिकतम तलब रु ${maxBasic.toLocaleString('ne-NP')}, भत्ता र खुद तलब हिसाब।`
      : `Official ${pos.labelEn} salary in Nepal Police: basic pay NPR ${pos.base.toLocaleString()} to NPR ${maxBasic.toLocaleString()}, allowances, and net pay.`
  };
}

export interface PoliceFaqItem {
  id: string;
  category: 'allowance' | 'deduction' | 'pension' | 'grades';
  qNp: string;
  qEn: string;
  aNp: string;
  aEn: string;
  highlightNp: string;
  highlightEn: string;
}

export const POLICE_FAQS: PoliceFaqItem[] = [
  {
    id: 'ration-allowance',
    category: 'allowance',
    qNp: 'नेपाल प्रहरीमा रासन भत्ता (Ration Allowance) कति र कसरी पाइन्छ?',
    qEn: 'How much is the ration allowance provided in Nepal Police and how is it paid?',
    aNp: 'नेपाल प्रहरी तथा सशस्त्र प्रहरी बलमा कार्यरत सम्पूर्ण प्रहरी कर्मचारीलाई सम्बन्धित जिल्लाको भौगोलिक दररेट अनुसार मासिक करिब रु ६,५०० देखि रु ९,००० सम्म नगद रासन भत्ता वा मेसमार्फत खाद्यान्न उपलब्ध गराइन्छ। यो रकम प्रत्येक महिनाको तलबसँगै सिधै बैंक खातामा जम्मा हुन्छ।',
    aEn: 'All police personnel receive a monthly cash ration allowance (approx. NPR 6,500 to NPR 9,000 depending on district rates) directly credited along with monthly salary.',
    highlightNp: 'जिल्ला दररेट अनुसार मासिक रु ६,५०० देखि ९,००० सम्म नगद रासन',
    highlightEn: 'Monthly cash ration NPR 6,500 - 9,000 based on district'
  },
  {
    id: 'pension-period',
    category: 'pension',
    qNp: 'नेपाल प्रहरीमा पेन्सन (निवृत्तभरण) पाउन कति वर्ष सेवा अवधि पूरा गर्नुपर्छ?',
    qEn: 'What is the required length of service for police pension eligibility in Nepal?',
    aNp: 'नेपाल प्रहरी नियमावली अनुसार प्रहरी जवान र हवल्दार तहका लागि १६ वर्ष, प्रहरी सहायक निरीक्षक (असई) र प्रहरी नायब निरीक्षक (सई) का लागि १८ वर्ष तथा प्रहरी निरीक्षक (इन्स्पेक्टर) र सोभन्दा माथिल्ला अधिकृत तहका लागि २० वर्ष नोकरी सेवा पूरा भएपछि आजीवन पेन्सनको हकदार भइन्छ।',
    aEn: 'Pension eligibility is 16 years for Constables/Head Constables, 18 years for ASI/SI, and 20 years for Inspectors and above.',
    highlightNp: 'जवान/हवल्दार १६ वर्ष, असई/सई १८ वर्ष र अधिकृत २० वर्ष',
    highlightEn: 'Constable 16 yrs, ASI/SI 18 yrs, Officers 20 yrs'
  },
  {
    id: 'welfare-fund',
    category: 'deduction',
    qNp: 'नेपाल प्रहरी कल्याणकारी कोष (Police Welfare Fund) बाट के के सुविधा उपलब्ध हुन्छ?',
    qEn: 'What benefits are provided by the Nepal Police Welfare Fund?',
    aNp: 'प्रहरी कल्याणकारी कोषबाट नेपाल प्रहरी अस्पताल महाराजगन्ज लगायत प्रदेश प्रहरी अस्पतालहरूमा प्रहरी तथा तिनका आश्रित परिवारलाई निःशुल्क स्वास्थ्य उपचार, नेपाल पुलिस स्कुलहरूमा सहुलियतपूर्ण अध्ययन, र सहुलियत कर्जा प्रदान गरिन्छ।',
    aEn: 'The Police Welfare Fund offers free specialized medical care at Police Hospitals, subsidized education at Nepal Police Schools, and low-interest personal loans.',
    highlightNp: 'प्रहरी अस्पताल निःशुल्क उपचार, पुलिस स्कुल सहुलियत र सहुलियत कर्जा',
    highlightEn: 'Free Police Hospital care, schooling, and welfare loans'
  },
  {
    id: 'un-fpu-mission',
    category: 'allowance',
    qNp: 'नेपाल प्रहरीमा एफपीयू (FPU) तथा युएन मिसनमा जाने अवसर कसरी पाइन्छ?',
    qEn: 'How are UN Peacekeeping (FPU / UNPOL) mission opportunities provided in Nepal Police?',
    aNp: 'नेपाल प्रहरीका जवानदेखि वरिष्ठ अधिकृतसम्मलाई संयुक्त राष्ट्रसंघको शान्ति स्थापक मिसनमा परीक्षा र प्रतिस्पर्धाका आधारमा पठाइन्छ। १ वर्षे मिसन पूरा गर्दा औसतमा १५ देखि २० लाख रुपैयाँ बचत हुने गर्दछ।',
    aEn: 'Police personnel qualify for UN Peacekeeping missions through competitive exams, saving approximately NPR 1.5 to 2.0 million per mission.',
    highlightNp: 'प्रति मिसन करिब १५ देखि २० लाख रुपैयाँ बचत',
    highlightEn: 'Approx. NPR 1.5 - 2.0 million savings per mission'
  },
  {
    id: 'grade-increment',
    category: 'grades',
    qNp: 'नेपाल प्रहरीमा वार्षिक ग्रेड र दशैं खर्च कति प्राप्त हुन्छ?',
    qEn: 'What is the annual salary grade increment and Dashain bonus in Nepal Police?',
    aNp: 'प्रत्येक वर्ष १ वर्ष सन्तोषजनक सेवा पूरा भएपछि सम्बन्धित दर्जाको १ दिनको आधारभूत तलब बराबर ग्रेड रकम थपिन्छ। साथै बडादशैंमा १ महिनाको खाइपाइ आएको आधारभूत तलब बराबर चाडपर्व खर्च भुक्तानी हुन्छ।',
    aEn: 'Each year of satisfactory service adds one grade equal to one day base pay, plus one full month of basic pay is granted as Dashain festival bonus annually.',
    highlightNp: 'वार्षिक १ ग्रेड वृद्धि र दशैंमा १ महिनाको तलब',
    highlightEn: 'Annual 1 grade increment + 1 full month Dashain bonus'
  }
];
