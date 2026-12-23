// =============================================================================
// NEPAL HEALTH SERVICE (नेपाल स्वास्थ्य सेवा) SALARY CALCULATION ENGINE 2083/2084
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

export const HEALTH_CATEGORIES = [
  'अधिकृत स्तर - उच्च (Specialist & Director - 11th & 12th Level)',
  'अधिकृत स्तर (Officers & Doctors - 7th to 10th Level)',
  'सहायक स्तर (Paramedics, Nurses & Staff - 4th to 6th Level)',
  'स्वास्थ्य सहयोगी तथा ड्रेसर (Support Staff)'
] as const;

export type HealthCategory = typeof HEALTH_CATEGORIES[number];

export interface HealthPosition {
  id: string;
  cat: HealthCategory;
  label: string;
  labelEn: string;
  base: number;
  gmax: number;
  grate: number;
  npaRate: number; // Non-practicing allowance ratio (e.g. 0.2 to 0.5)
  riskRate: number; // Base risk allowance in NPR
  welfareDeduction: number; // Monthly Health Welfare Fund
  insuranceDeduction: number; // Monthly Term Life Insurance
}

export const HEALTH_POSITIONS: HealthPosition[] = [
  // 1. High-level Specialists (११ औं र १२ औं तह)
  {
    id: 'h01',
    cat: 'अधिकृत स्तर - उच्च (Specialist & Director - 11th & 12th Level)',
    label: 'बाह्रौं तह (महानिर्देशक / प्रमुख विशेषज्ञ)',
    labelEn: '12th Level (DG / Chief Specialist)',
    base: 62680,
    gmax: 2,
    grate: 2089,
    npaRate: 0.5,
    riskRate: 5000,
    welfareDeduction: 500,
    insuranceDeduction: 400
  },
  {
    id: 'h02',
    cat: 'अधिकृत स्तर - उच्च (Specialist & Director - 11th & 12th Level)',
    label: 'एघारौं तह (प्रमुख कन्सल्टेन्ट / निर्देशक)',
    labelEn: '11th Level (Chief Consultant / Director)',
    base: 49380,
    gmax: 5,
    grate: 1646,
    npaRate: 0.5,
    riskRate: 4000,
    welfareDeduction: 400,
    insuranceDeduction: 400
  },

  // 2. Officers & Doctors (७ औं देखि १० औं तह)
  {
    id: 'h03',
    cat: 'अधिकृत स्तर (Officers & Doctors - 7th to 10th Level)',
    label: 'दशौं तह (सिनियर कन्सल्टेन्ट डाक्टर / उपनिर्देशक)',
    labelEn: '10th Level (Senior Consultant Doctor)',
    base: 45380,
    gmax: 6,
    grate: 1513,
    npaRate: 0.5,
    riskRate: 3500,
    welfareDeduction: 350,
    insuranceDeduction: 400
  },
  {
    id: 'h04',
    cat: 'अधिकृत स्तर (Officers & Doctors - 7th to 10th Level)',
    label: 'नवौं तह (कन्सल्टेन्ट मेडिकल अधिकृत)',
    labelEn: '9th Level (Consultant Medical Officer)',
    base: 42380,
    gmax: 7,
    grate: 1413,
    npaRate: 0.5,
    riskRate: 3000,
    welfareDeduction: 300,
    insuranceDeduction: 400
  },
  {
    id: 'h05',
    cat: 'अधिकृत स्तर (Officers & Doctors - 7th to 10th Level)',
    label: 'आठौं तह (मेडिकल अधिकृत / एमबीबीएस डाक्टर)',
    labelEn: '8th Level (Medical Officer / MBBS Doctor)',
    base: 43688,
    gmax: 8,
    grate: 1456,
    npaRate: 0.35,
    riskRate: 2500,
    welfareDeduction: 250,
    insuranceDeduction: 400
  },
  {
    id: 'h06',
    cat: 'अधिकृत स्तर (Officers & Doctors - 7th to 10th Level)',
    label: 'सातौं तह (सिनियर स्टाफ नर्स / जनस्वास्थ्य अधिकृत)',
    labelEn: '7th Level (Senior Staff Nurse / Public Health Officer)',
    base: 40380,
    gmax: 8,
    grate: 1346,
    npaRate: 0,
    riskRate: 2000,
    welfareDeduction: 250,
    insuranceDeduction: 400
  },

  // 3. Assistants (४ औं देखि ६ औं तह)
  {
    id: 'h07',
    cat: 'सहायक स्तर (Paramedics, Nurses & Staff - 4th to 6th Level)',
    label: 'छैटौं तह (हेल्थ असिस्टेन्ट सिनियर / नर्सिङ अधिकृत)',
    labelEn: '6th Level (Senior HA / Nursing Officer)',
    base: 36500,
    gmax: 8,
    grate: 1217,
    npaRate: 0,
    riskRate: 1800,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },
  {
    id: 'h08',
    cat: 'सहायक स्तर (Paramedics, Nurses & Staff - 4th to 6th Level)',
    label: 'पाँचौं तह (हेल्थ असिस्टेन्ट HA / स्टाफ नर्स / ल्याब टेक्निसियन)',
    labelEn: '5th Level (Health Assistant HA / Staff Nurse)',
    base: 34730,
    gmax: 10,
    grate: 1158,
    npaRate: 0,
    riskRate: 1500,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },
  {
    id: 'h09',
    cat: 'सहायक स्तर (Paramedics, Nurses & Staff - 4th to 6th Level)',
    label: 'चौथो तह (अहेब AHW / अनमी ANM / ल्याब असिस्टेन्ट)',
    labelEn: '4th Level (AHW / ANM / Lab Assistant)',
    base: 32902,
    gmax: 10,
    grate: 1097,
    npaRate: 0,
    riskRate: 1200,
    welfareDeduction: 150,
    insuranceDeduction: 400
  },

  // 4. Support Staff
  {
    id: 'h10',
    cat: 'स्वास्थ्य सहयोगी तथा ड्रेसर (Support Staff)',
    label: 'स्वास्थ्य सहयोगी / ड्रेसर (Health Support Staff / Peon)',
    labelEn: 'Health Support Staff / Peon',
    base: 22680,
    gmax: 8,
    grate: 756,
    npaRate: 0,
    riskRate: 1000,
    welfareDeduction: 100,
    insuranceDeduction: 400
  }
];

export interface HealthPresetItem {
  id: string;
  labelNp: string;
  labelEn: string;
  posId: string;
  grades: number;
}

export const HEALTH_PRESETS: HealthPresetItem[] = [
  { id: 'ahw-entry', labelNp: 'अहेब/अनमी (सुरु)', labelEn: 'AHW/ANM (Entry)', posId: 'h09', grades: 0 },
  { id: 'ahw-3g', labelNp: 'अहेब/अनमी (३ ग्रेड)', labelEn: 'AHW/ANM (3 Grades)', posId: 'h09', grades: 3 },
  { id: 'ha-entry', labelNp: 'HA / स्टाफ नर्स (सुरु)', labelEn: 'HA / Staff Nurse (Entry)', posId: 'h08', grades: 0 },
  { id: 'ha-3g', labelNp: 'HA / स्टाफ नर्स (३ ग्रेड)', labelEn: 'HA / Staff Nurse (3 Grades)', posId: 'h08', grades: 3 },
  { id: 'doctor-entry', labelNp: 'एमबीबीएस डाक्टर (सुरु)', labelEn: 'Medical Officer (Entry)', posId: 'h05', grades: 0 },
  { id: 'doctor-3g', labelNp: 'एमबीबीएस डाक्टर (३ ग्रेड)', labelEn: 'Medical Officer (3 Grades)', posId: 'h05', grades: 3 },
  { id: 'consultant', labelNp: 'कन्सल्टेन्ट (९ औं तह)', labelEn: 'Consultant (9th Level)', posId: 'h04', grades: 2 },
  { id: 'director', labelNp: 'प्रमुख कन्सल्टेन्ट (११ औं)', labelEn: 'Director (11th Level)', posId: 'h02', grades: 2 },
  { id: 'specialist-dg', labelNp: 'महानिर्देशक (१२ औं तह)', labelEn: 'DG (12th Level)', posId: 'h01', grades: 1 }
];

export function getSelectedHealthPosition(posId: string): HealthPosition {
  return HEALTH_POSITIONS.find((p) => p.id === posId) || HEALTH_POSITIONS[4]; // Default 8th Level Doctor (h05)
}

// Slugs mapping
export const HEALTH_SLUG_MAP: Record<string, string> = {
  h01: '12th-level',
  h02: '11th-level',
  h03: '10th-level',
  h04: '9th-level',
  h05: '8th-level-doctor',
  h06: '7th-level-nurse',
  h07: '6th-level-officer',
  h08: '5th-level-ha-nurse',
  h09: '4th-level-ahw-anm',
  h10: 'health-helper'
};

export const HEALTH_REVERSE_SLUG_MAP: Record<string, string> = {
  '12th-level': 'h01',
  'barhau-taha': 'h01',
  'director-general': 'h01',
  '11th-level': 'h02',
  'eghyara-taha': 'h02',
  '10th-level': 'h03',
  '9th-level': 'h04',
  '8th-level-doctor': 'h05',
  'medical-officer': 'h05',
  'mbbs-doctor': 'h05',
  'doctor': 'h05',
  '7th-level-nurse': 'h06',
  'staff-nurse-senior': 'h06',
  '6th-level-officer': 'h07',
  '5th-level-ha-nurse': 'h08',
  'ha': 'h08',
  'health-assistant': 'h08',
  'staff-nurse': 'h08',
  '4th-level-ahw-anm': 'h09',
  'ahw': 'h09',
  'anm': 'h09',
  'health-helper': 'h10'
};

export function getHealthPositionSlug(posId: string): string {
  return HEALTH_SLUG_MAP[posId] || '8th-level-doctor';
}

export function getHealthPositionBySlug(slug: string): HealthPosition | undefined {
  const cleanSlug = slug.toLowerCase().replace(/^(?:nepal-health|health|swasthya)\//, '');
  const posId = HEALTH_REVERSE_SLUG_MAP[cleanSlug];
  if (posId) return getSelectedHealthPosition(posId);
  return HEALTH_POSITIONS.find((p) => p.id === cleanSlug);
}

export interface HealthSalaryCalculationInput {
  posId: string;
  grades: number;
  employmentType: EmploymentType;
  district: string;
  hasDearness: boolean;
  hasRisk: boolean;
  hasNpa: boolean;
  hasRemote: boolean;
  hasFestival: boolean;
  hasDress: boolean;
  citAmount?: number;
  localAllowance?: number;
  transportAllowance?: number;
  telephoneAllowance?: number;
  housingAllowance?: number;
  positionAllowance?: number;
  period: DisplayPeriod;
}

export interface HealthSalaryCalculationOutput {
  position: HealthPosition;
  baseSalary: number;
  grades: number;
  maxGrades: number;
  gradeRate: number;
  gradeAllowance: number;
  salaryAfterGrades: number;

  dearnessAllowance: number;
  riskAllowance: number;
  npaAllowance: number;
  remoteAllowance: number;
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
  monthlyCIT: number;
  annualCIT: number;

  annualRemoteExemption: number;
  annualTaxableIncome: number;
  annualTax: number;

  period: DisplayPeriod;
  multiplier: number;
  periodGross: number;
  periodPF: number;
  periodInsurance: number;
  periodWelfare: number;
  periodCIT: number;
  periodTax: number;
  periodTotalDeductions: number;
  netSalary: number;

  govtPF: number;
  govtInsurance: number;
  totalGovtContribution: number;
  governmentPackage: number;

  remoteInfo: RemoteInfo;
}

export function computeHealthSalary(input: HealthSalaryCalculationInput): HealthSalaryCalculationOutput {
  const position = getSelectedHealthPosition(input.posId);
  const baseSalary = position.base;
  const gradeRate = position.grate;

  const validGrades = Math.max(0, Math.min(Math.floor(Number(input.grades) || 0), position.gmax));
  const gradeAllowance = validGrades * gradeRate;
  const salaryAfterGrades = baseSalary + gradeAllowance;

  // Monthly Allowances
  const dearnessAllowance = input.hasDearness ? 2000 : 0;
  const riskAllowance = input.hasRisk ? position.riskRate : 0;
  const npaAllowance = input.hasNpa ? Math.round(baseSalary * position.npaRate) : 0;

  const remoteInfo = getDistrictRemoteInfo(input.district);
  const remoteAllowance = input.hasRemote ? remoteInfo.rate : 0;

  const localAllowance = safeParseAmount(input.localAllowance);
  const transportAllowance = safeParseAmount(input.transportAllowance);
  const telephoneAllowance = safeParseAmount(input.telephoneAllowance);
  const housingAllowance = safeParseAmount(input.housingAllowance);
  const positionAllowance = safeParseAmount(input.positionAllowance);

  const monthlyAllowancesTotal =
    dearnessAllowance +
    riskAllowance +
    npaAllowance +
    remoteAllowance +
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

  const monthlyCIT = safeParseAmount(input.citAmount);
  const annualCIT = monthlyCIT * 12;

  const annualRemoteExemption = Math.min(remoteAllowance * 12, remoteInfo.exemptCap);
  const annualTaxableIncome = Math.max(
    0,
    annualGross - annualPF - annualInsurance - annualCIT - annualRemoteExemption
  );
  const annualTax = computeProgressiveTax(annualTaxableIncome);

  // Period multiplier
  const multiplier = getPeriodMultiplier(input.period);
  const periodGross = Math.round(monthlyGrossBase * multiplier + ((festivalBonus + dressAllowance) * multiplier) / 12);
  const periodPF = Math.round(monthlyPF * multiplier);
  const periodInsurance = Math.round(monthlyInsurance * multiplier);
  const periodWelfare = Math.round(monthlyWelfare * multiplier);
  const periodCIT = Math.round(monthlyCIT * multiplier);
  const periodTax = Math.round((annualTax / 12) * multiplier);
  const periodTotalDeductions = periodPF + periodInsurance + periodWelfare + periodCIT + periodTax;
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
    dearnessAllowance,
    riskAllowance,
    npaAllowance,
    remoteAllowance,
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
    monthlyCIT,
    annualCIT,
    annualRemoteExemption,
    annualTaxableIncome,
    annualTax,
    period: input.period,
    multiplier,
    periodGross,
    periodPF,
    periodInsurance,
    periodWelfare,
    periodCIT,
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

export interface HealthPositionSeoMeta {
  posId: string;
  slug: string;
  h1: string;
  heroDesc: string;
  title: string;
  metaDesc: string;
}

export function getHealthPositionSeoMeta(posId: string, isNp: boolean): HealthPositionSeoMeta {
  const pos = getSelectedHealthPosition(posId);
  const slug = getHealthPositionSlug(posId);
  const maxBasic = pos.base + pos.gmax * pos.grate;

  if (isNp) {
    return {
      posId,
      slug,
      h1: `${pos.label} तलब तथा सेवा सुविधा क्यालकुलेटर २०८३/२०८४`,
      heroDesc: `नेपाल स्वास्थ्य सेवा ऐन तथा आधिकारिक तलबमान २०८३ अनुसार सुरु तलब स्केल रु ${pos.base.toLocaleString('ne-NP')}, अधिकतम तलब रु ${maxBasic.toLocaleString('ne-NP')}, स्वास्थ्य जोखिम भत्ता, नन-प्राक्टिसिङ भत्ता (NPA), र खुद तलबको सम्पूर्ण विवरण।`,
      title: `${pos.label} नयाँ तलब स्केल २०८३ | स्वास्थ्य सेवा तलब क्यालकुलेटर`,
      metaDesc: `नेपाल सरकारको राजपत्र अनुसार ${pos.label} को सुरु तलब रु ${pos.base.toLocaleString('ne-NP')}, ग्रेड दर रु ${pos.grate.toLocaleString('ne-NP')} र मासिक खुद तलबको यथार्थ हिसाब तुरुन्त निकाल्नुहोस्।`
    };
  }

  return {
    posId,
    slug,
    h1: `${pos.labelEn} Salary & Benefits Calculator Nepal 2083/2084`,
    heroDesc: `Official Government of Nepal Health Service pay scale: Base salary NPR ${pos.base.toLocaleString('en-US')}, maximum NPR ${maxBasic.toLocaleString('en-US')}, medical hazard allowances, NPA, and net take-home pay.`,
    title: `${pos.labelEn} Salary in Nepal 2083 | Health Service Pay Scale`,
    metaDesc: `Calculate exact net monthly salary for ${pos.labelEn} in Nepal Health Service. Base salary NPR ${pos.base.toLocaleString('en-US')} with updated dearness and allowance rates.`
  };
}

export interface HealthFaqItem {
  id: string;
  category: 'grades' | 'allowance' | 'deduction' | 'pension';
  qNp: string;
  qEn: string;
  aNp: string;
  aEn: string;
  highlightNp: string;
  highlightEn: string;
}

export const HEALTH_FAQS: HealthFaqItem[] = [
  {
    id: 'hf-1',
    category: 'allowance',
    qNp: 'स्वास्थ्य सेवामा जोखिम भत्ता (Risk Allowance) कसरी निर्धारण हुन्छ?',
    qEn: 'How is health risk allowance determined in Nepal Health Service?',
    aNp: 'अस्पताल, आकस्मिक कक्ष, ल्याब, शल्यक्रिया कक्ष तथा स्वास्थ्य चौकीहरूमा प्रत्यक्ष बिरामी उपचारमा खटिने स्वास्थ्यकर्मीलाई तह अनुसार मासिक रु १,००० देखि ५,००० सम्म स्वास्थ्य जोखिम भत्ता प्रदान गरिन्छ।',
    aEn: 'Frontline healthcare professionals in hospitals, ERs, and labs receive monthly health hazard/risk allowances ranging from NPR 1,000 to 5,000 depending on their level.',
    highlightNp: 'मासिक रु १,००० देखि ५,००० सम्म जोखिम भत्ता',
    highlightEn: 'NPR 1,000 - 5,000 monthly risk allowance'
  },
  {
    id: 'hf-2',
    category: 'allowance',
    qNp: 'नन-प्राक्टिसिङ भत्ता (NPA) के हो र कसले पाउँछन्?',
    qEn: 'What is Non-Practicing Allowance (NPA) and who is eligible?',
    aNp: 'सरकारी अस्पताल वा प्रतिष्ठानमा पूर्णकालीन सेवा दिने र बाहिर निजी क्लिनिकमा अभ्यास नगर्ने प्रतिबद्धता जनाएका सरकारी चिकित्सक (एमबीबीएस, विशेषज्ञ, निर्देशक आदि) ले आधारभूत तलबको २०% देखि ५०% सम्म NPA भत्ता पाउँछन्।',
    aEn: 'Government doctors and specialists who commit to full-time public practice without private clinic practice receive 20% to 50% of base salary as Non-Practicing Allowance.',
    highlightNp: 'आधारभूत तलबको २०% देखि ५०% सम्म NPA',
    highlightEn: '20% to 50% base salary NPA'
  },
  {
    id: 'hf-3',
    category: 'grades',
    qNp: 'स्वास्थ्य सेवामा तहगत स्तरवृद्धि र ग्रेड गणना कसरी हुन्छ?',
    qEn: 'How are level upgrades and grade increments calculated in Nepal Health Service?',
    aNp: 'स्वास्थ्य सेवा ऐन अनुसार तहगत प्रणाली (चौथो तह देखि बाह्रौं तहसम्म) लागू छ। प्रत्येक वर्ष १ ग्रेड थप हुन्छ भने तोकिएको सेवा अवधि र कार्यसम्पादन मूल्याङ्कन पूरा गरेपछि तह वृद्धि (Promotion) हुने कानुनी व्यवस्था छ।',
    aEn: 'Nepal Health Service operates on a level system (4th to 12th level). One grade is added annually, with level upgrades following minimum service tenure and performance appraisals.',
    highlightNp: 'वार्षिक १ ग्रेड र तहगत स्तरवृद्धि प्रणाली',
    highlightEn: 'Annual 1 grade increment & level upgrades'
  },
  {
    id: 'hf-4',
    category: 'deduction',
    qNp: 'स्वास्थ्यकर्मीको तलबबाट अनिवार्य कट्टी हुने रकमहरू कुन-कुन हुन्?',
    qEn: 'What mandatory deductions are subtracted from health personnel salary?',
    aNp: 'कर्मचारी सञ्चय कोष (१०%), सावधिक जीवन बीमा (रु ४००), स्वास्थ्य सेवा कल्याणकारी कोष, ऐच्छिक नागरिक लगानी कोष, र स्ल्याब बमोजिमको प्रगतिशील आयकर कट्टी हुन्छ।',
    aEn: 'Mandatory deductions include EPF (10%), Term Life Insurance (NPR 400), Health Welfare Fund, optional CIT, and progressive income tax brackets.',
    highlightNp: 'सञ्चय कोष १०%, बीमा रु ४००, कल्याण कोष र आयकर',
    highlightEn: '10% EPF, NPR 400 Insurance & Income Tax'
  },
  {
    id: 'hf-5',
    category: 'allowance',
    qNp: 'दुर्गम अस्पतालमा खटिने स्वास्थ्यकर्मीले थप के कस्ता सुविधा पाउँछन्?',
    qEn: 'What extra benefits are given to health workers serving in remote areas?',
    aNp: 'दुर्गम जिल्लामा खटिने स्वास्थ्यकर्मीले भौगोलिक वर्गीकरण अनुसार मासिक रु ८,०८० सम्म दुर्गम भत्ता, प्राथमिकताका आधारमा अध्ययन विदा र एमडी/एमएस छात्रवृत्तिमा अतिरिक्त अंक प्राप्त गर्दछन्।',
    aEn: 'Healthcare workers in remote districts receive up to NPR 8,080 monthly remote allowance along with bonus credits for postgraduate medical scholarships.',
    highlightNp: 'मासिक रु ८,०८० सम्म दुर्गम भत्ता र अध्ययन प्राथमिकता',
    highlightEn: 'Up to NPR 8,080 remote allowance + PG study credits'
  }
];
