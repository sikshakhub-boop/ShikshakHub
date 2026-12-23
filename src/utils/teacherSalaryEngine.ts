// =============================================================================
// NEPAL TEACHER SERVICE (नेपाल शिक्षक सेवा) SALARY CALCULATION ENGINE 2083/2084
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

export const TEACHER_CATEGORIES = [
  'माध्यमिक तह (Secondary Level 9-12)',
  'निम्न माध्यमिक तह (Lower Secondary Level 6-8)',
  'प्राथमिक तह (Primary Level 1-5)',
  'विद्यालय कर्मचारी तथा सहयोगी (School Staff & Helper)'
] as const;

export type TeacherCategory = typeof TEACHER_CATEGORIES[number];

export interface TeacherPosition {
  id: string;
  cat: TeacherCategory;
  label: string;
  labelEn: string;
  base: number;
  gmax: number;
  grate: number;
  headteacherRate: number; // Monthly headmaster allowance rate
  welfareDeduction: number; // Monthly Teacher Welfare / Mutual Fund
  insuranceDeduction: number; // Monthly Term Life Insurance
}

export const TEACHER_POSITIONS: TeacherPosition[] = [
  // 1. Secondary Level (माध्यमिक तह)
  {
    id: 't01',
    cat: 'माध्यमिक तह (Secondary Level 9-12)',
    label: 'माध्यमिक तह प्रथम श्रेणी (Mavi 1st - सहसचिव सरह)',
    labelEn: 'Secondary 1st Class (Joint Sec Eq.)',
    base: 49380,
    gmax: 5,
    grate: 1646,
    headteacherRate: 1000,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },
  {
    id: 't02',
    cat: 'माध्यमिक तह (Secondary Level 9-12)',
    label: 'माध्यमिक तह द्वितीय श्रेणी (Mavi 2nd - उपसचिव सरह)',
    labelEn: 'Secondary 2nd Class (Under Sec Eq.)',
    base: 42380,
    gmax: 7,
    grate: 1413,
    headteacherRate: 800,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },
  {
    id: 't03',
    cat: 'माध्यमिक तह (Secondary Level 9-12)',
    label: 'माध्यमिक तह तृतीय श्रेणी (Mavi 3rd - शाखा अधिकृत सरह)',
    labelEn: 'Secondary 3rd Class (Officer Eq.)',
    base: 43688,
    gmax: 8,
    grate: 1456,
    headteacherRate: 700,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },

  // 2. Lower Secondary Level (निम्न माध्यमिक तह)
  {
    id: 't04',
    cat: 'निम्न माध्यमिक तह (Lower Secondary Level 6-8)',
    label: 'निम्न माध्यमिक प्रथम श्रेणी (Nimavi 1st - शाखा अधिकृत सरह)',
    labelEn: 'Lower Secondary 1st Class (Officer Eq.)',
    base: 43688,
    gmax: 8,
    grate: 1456,
    headteacherRate: 700,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },
  {
    id: 't05',
    cat: 'निम्न माध्यमिक तह (Lower Secondary Level 6-8)',
    label: 'निम्न माध्यमिक द्वितीय श्रेणी (Nimavi 2nd)',
    labelEn: 'Lower Secondary 2nd Class',
    base: 36500,
    gmax: 8,
    grate: 1217,
    headteacherRate: 600,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },
  {
    id: 't06',
    cat: 'निम्न माध्यमिक तह (Lower Secondary Level 6-8)',
    label: 'निम्न माध्यमिक तृतीय श्रेणी (Nimavi 3rd - नासु सरह)',
    labelEn: 'Lower Secondary 3rd Class (Subba Eq.)',
    base: 34730,
    gmax: 10,
    grate: 1158,
    headteacherRate: 500,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },

  // 3. Primary Level (प्राथमिक तह)
  {
    id: 't07',
    cat: 'प्राथमिक तह (Primary Level 1-5)',
    label: 'प्राथमिक तह प्रथम श्रेणी (Pravi 1st - नासु सरह)',
    labelEn: 'Primary 1st Class (Subba Eq.)',
    base: 34730,
    gmax: 10,
    grate: 1158,
    headteacherRate: 500,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },
  {
    id: 't08',
    cat: 'प्राथमिक तह (Primary Level 1-5)',
    label: 'प्राथमिक तह द्वितीय श्रेणी (Pravi 2nd)',
    labelEn: 'Primary 2nd Class',
    base: 33500,
    gmax: 10,
    grate: 1117,
    headteacherRate: 500,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },
  {
    id: 't09',
    cat: 'प्राथमिक तह (Primary Level 1-5)',
    label: 'प्राथमिक तह तृतीय श्रेणी (Pravi 3rd - खरिदार सरह)',
    labelEn: 'Primary 3rd Class (Kharidar Eq.)',
    base: 32902,
    gmax: 10,
    grate: 1097,
    headteacherRate: 500,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },

  // 4. Staff & Helper (विद्यालय कर्मचारी)
  {
    id: 't10',
    cat: 'विद्यालय कर्मचारी तथा सहयोगी (School Staff & Helper)',
    label: 'विद्यालय कर्मचारी / लेखापाल (School Accountant / Assistant)',
    labelEn: 'School Accountant / Assistant',
    base: 30200,
    gmax: 10,
    grate: 1007,
    headteacherRate: 0,
    welfareDeduction: 150,
    insuranceDeduction: 400
  },
  {
    id: 't11',
    cat: 'विद्यालय कर्मचारी तथा सहयोगी (School Staff & Helper)',
    label: 'विद्यालय सहयोगी / कार्यालय सहयोगी (School Office Helper / Peon)',
    labelEn: 'School Office Helper',
    base: 22680,
    gmax: 8,
    grate: 756,
    headteacherRate: 0,
    welfareDeduction: 100,
    insuranceDeduction: 400
  }
];

export interface TeacherPresetItem {
  id: string;
  labelNp: string;
  labelEn: string;
  posId: string;
  grades: number;
}

export const TEACHER_PRESETS: TeacherPresetItem[] = [
  { id: 'pravi-entry', labelNp: 'प्रावि तृतीय (सुरु)', labelEn: 'Primary 3rd (Entry)', posId: 't09', grades: 0 },
  { id: 'pravi-3g', labelNp: 'प्रावि तृतीय (३ ग्रेड)', labelEn: 'Primary 3rd (3 Grades)', posId: 't09', grades: 3 },
  { id: 'nimavi-entry', labelNp: 'निमावि तृतीय (सुरु)', labelEn: 'Nimavi 3rd (Entry)', posId: 't06', grades: 0 },
  { id: 'nimavi-3g', labelNp: 'निमावि तृतीय (३ ग्रेड)', labelEn: 'Nimavi 3rd (3 Grades)', posId: 't06', grades: 3 },
  { id: 'mavi-entry', labelNp: 'मावि तृतीय (अधिकृत सरह)', labelEn: 'Mavi 3rd (Officer Eq.)', posId: 't03', grades: 0 },
  { id: 'mavi-3g', labelNp: 'मावि तृतीय (३ ग्रेड)', labelEn: 'Mavi 3rd (3 Grades)', posId: 't03', grades: 3 },
  { id: 'mavi-2nd', labelNp: 'मावि द्वितीय (उपसचिव सरह)', labelEn: 'Mavi 2nd (Under Sec Eq.)', posId: 't02', grades: 2 },
  { id: 'mavi-1st', labelNp: 'मावि प्रथम (सहसचिव सरह)', labelEn: 'Mavi 1st (Joint Sec Eq.)', posId: 't01', grades: 2 },
  { id: 'school-staff', labelNp: 'विद्यालय लेखापाल', labelEn: 'School Accountant', posId: 't10', grades: 2 }
];

export function getSelectedTeacherPosition(posId: string): TeacherPosition {
  return TEACHER_POSITIONS.find((p) => p.id === posId) || TEACHER_POSITIONS[5]; // Default Nimavi 3rd (t06)
}

// Slugs mapping
export const TEACHER_SLUG_MAP: Record<string, string> = {
  t01: 'mavi-1st',
  t02: 'mavi-2nd',
  t03: 'mavi-3rd',
  t04: 'nimavi-1st',
  t05: 'nimavi-2nd',
  t06: 'nimavi-3rd',
  t07: 'pravi-1st',
  t08: 'pravi-2nd',
  t09: 'pravi-3rd',
  t10: 'school-accountant',
  t11: 'school-helper'
};

export const TEACHER_REVERSE_SLUG_MAP: Record<string, string> = {
  'mavi-1st': 't01',
  'mavi-pratham': 't01',
  'secondary-1st': 't01',
  'mavi-2nd': 't02',
  'mavi-dwitiya': 't02',
  'secondary-2nd': 't02',
  'mavi-3rd': 't03',
  'mavi-tritiya': 't03',
  'secondary-3rd': 't03',
  'nimavi-1st': 't04',
  'nimavi-pratham': 't04',
  'lower-secondary-1st': 't04',
  'nimavi-2nd': 't05',
  'nimavi-dwitiya': 't05',
  'lower-secondary-2nd': 't05',
  'nimavi-3rd': 't06',
  'nimavi-tritiya': 't06',
  'lower-secondary-3rd': 't06',
  'pravi-1st': 't07',
  'pravi-pratham': 't07',
  'primary-1st': 't07',
  'pravi-2nd': 't08',
  'pravi-dwitiya': 't08',
  'primary-2nd': 't08',
  'pravi-3rd': 't09',
  'pravi-tritiya': 't09',
  'primary-3rd': 't09',
  'school-accountant': 't10',
  'lekhapal': 't10',
  'school-helper': 't11',
  'vidyalaya-sahayogi': 't11'
};

export function getTeacherPositionSlug(posId: string): string {
  return TEACHER_SLUG_MAP[posId] || 'nimavi-3rd';
}

export function getTeacherPositionBySlug(slug: string): TeacherPosition | undefined {
  const cleanSlug = slug.toLowerCase().replace(/^(?:nepal-teacher|teacher|shikshak)\//, '');
  const posId = TEACHER_REVERSE_SLUG_MAP[cleanSlug];
  if (posId) return getSelectedTeacherPosition(posId);
  return TEACHER_POSITIONS.find((p) => p.id === cleanSlug);
}

export interface TeacherSalaryCalculationInput {
  posId: string;
  grades: number;
  employmentType: EmploymentType;
  district: string;
  hasDearness: boolean;
  hasHeadteacher: boolean;
  hasRemote: boolean;
  hasFestival: boolean;
  hasDress: boolean;
  hasIncentive: boolean;
  citAmount?: number;
  localAllowance?: number;
  transportAllowance?: number;
  telephoneAllowance?: number;
  housingAllowance?: number;
  positionAllowance?: number;
  period: DisplayPeriod;
}

export interface TeacherSalaryCalculationOutput {
  position: TeacherPosition;
  baseSalary: number;
  grades: number;
  maxGrades: number;
  gradeRate: number;
  gradeAllowance: number;
  salaryAfterGrades: number;

  dearnessAllowance: number;
  headteacherAllowance: number;
  remoteAllowance: number;
  incentiveAllowance: number;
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

export function computeTeacherSalary(input: TeacherSalaryCalculationInput): TeacherSalaryCalculationOutput {
  const position = getSelectedTeacherPosition(input.posId);
  const baseSalary = position.base;
  const gradeRate = position.grate;

  const validGrades = Math.max(0, Math.min(Math.floor(Number(input.grades) || 0), position.gmax));
  const gradeAllowance = validGrades * gradeRate;
  const salaryAfterGrades = baseSalary + gradeAllowance;

  // Monthly Allowances
  const dearnessAllowance = input.hasDearness ? 2000 : 0;
  const headteacherAllowance = input.hasHeadteacher ? position.headteacherRate : 0;

  const remoteInfo = getDistrictRemoteInfo(input.district);
  const remoteAllowance = input.hasRemote ? remoteInfo.rate : 0;

  const incentiveAllowance = input.hasIncentive ? Math.round(baseSalary * 0.1) : 0;
  const localAllowance = safeParseAmount(input.localAllowance);
  const transportAllowance = safeParseAmount(input.transportAllowance);
  const telephoneAllowance = safeParseAmount(input.telephoneAllowance);
  const housingAllowance = safeParseAmount(input.housingAllowance);
  const positionAllowance = safeParseAmount(input.positionAllowance);

  const monthlyAllowancesTotal =
    dearnessAllowance +
    headteacherAllowance +
    remoteAllowance +
    incentiveAllowance +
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
    headteacherAllowance,
    remoteAllowance,
    incentiveAllowance,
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

export interface TeacherPositionSeoMeta {
  posId: string;
  slug: string;
  h1: string;
  heroDesc: string;
  title: string;
  metaDesc: string;
}

export function getTeacherPositionSeoMeta(posId: string, isNp: boolean): TeacherPositionSeoMeta {
  const pos = getSelectedTeacherPosition(posId);
  const slug = getTeacherPositionSlug(posId);
  const maxBasic = pos.base + pos.gmax * pos.grate;

  if (isNp) {
    return {
      posId,
      slug,
      h1: `${pos.label} तलब तथा सेवा सुविधा क्यालकुलेटर २०८३/२०८४`,
      heroDesc: `नेपाल सरकारको आधिकारिक शिक्षक सेवा तलबमान २०८३ अनुसार सुरु स्केल रु ${pos.base.toLocaleString('ne-NP')}, अधिकतम तलब रु ${maxBasic.toLocaleString('ne-NP')}, प्रधानाध्यापक भत्ता, दुर्गम भत्ता, पोशाक र सञ्चय कोष कट्टीको आधिकारिक हिसाब।`,
      title: `${pos.label} नयाँ तलब स्केल २०८३ | शिक्षक तलब क्यालकुलेटर`,
      metaDesc: `नेपाल सरकारको राजपत्र अनुसार ${pos.label} को सुरु तलबमान रु ${pos.base.toLocaleString('ne-NP')}, ग्रेड दर रु ${pos.grate.toLocaleString('ne-NP')} र मासिक खुद तलबको यथार्थ हिसाब तुरुन्त निकाल्नुहोस्।`
    };
  }

  return {
    posId,
    slug,
    h1: `${pos.labelEn} Salary & Benefits Calculator Nepal 2083/2084`,
    heroDesc: `Official Government of Nepal Teacher Service pay scale: Base salary NPR ${pos.base.toLocaleString('en-US')}, maximum NPR ${maxBasic.toLocaleString('en-US')}, headteacher allowances, remote category perks, and net take-home pay.`,
    title: `${pos.labelEn} Salary in Nepal 2083 | Teacher Pay Scale Calculator`,
    metaDesc: `Calculate exact net monthly salary for ${pos.labelEn} in Nepal Teacher Service. Base salary NPR ${pos.base.toLocaleString('en-US')} with updated dearness and allowance rates.`
  };
}

export interface TeacherFaqItem {
  id: string;
  category: 'grades' | 'allowance' | 'deduction' | 'pension';
  qNp: string;
  qEn: string;
  aNp: string;
  aEn: string;
  highlightNp: string;
  highlightEn: string;
}

export const TEACHER_FAQS: TeacherFaqItem[] = [
  {
    id: 'tf-1',
    category: 'grades',
    qNp: 'शिक्षकहरूको ग्रेड वृद्धि कसरी र कति समयमा थपिन्छ?',
    qEn: 'How and when are teacher salary grades added in Nepal?',
    aNp: 'शिक्षकहरूले स्थायी नियुक्ति भएको १ वर्ष सन्तोषजनक सेवा पूरा गरेपछि वार्षिक १ ग्रेड स्वतः पाउँछन्। तह अनुसार मावि प्रथममा ५ ग्रेड, मावि द्वितीयमा ७ ग्रेड, मावि तृतीयमा ८ ग्रेड, र प्रावि/निमाविमा १० वटासम्म ग्रेड थप हुन सक्छ।',
    aEn: 'Permanent teachers receive one grade increment annually upon completing one year of satisfactory service, up to rank limits (5 for Mavi 1st, 7 for Mavi 2nd, 8 for Mavi 3rd, 10 for Primary/Nimavi).',
    highlightNp: 'वार्षिक १ ग्रेड थप (१ दिनको तलब बराबर दर)',
    highlightEn: '1 annual grade increment rate'
  },
  {
    id: 'tf-2',
    category: 'allowance',
    qNp: 'प्रधानाध्यापक (Headteacher) भत्ता कति पाइन्छ?',
    qEn: 'What is the monthly Headteacher Allowance in Nepal government schools?',
    aNp: 'सामुदायिक विद्यालयका प्रधानाध्यापकलाई विद्यालयको तह अनुसार मासिक भत्ता तोकिएको छ: मावि तहमा रु ७०० देखि १,००० सम्म, निमाविमा रु ५०० देखि ७०० सम्म, र प्राथमिक विद्यालयमा रु ५०० मासिक प्रशासनिक भत्ता प्रदान गरिन्छ।',
    aEn: 'Headteachers receive monthly allowances depending on school level: NPR 700 to 1,000 for Secondary, NPR 500 to 700 for Lower Secondary, and NPR 500 for Primary schools.',
    highlightNp: 'मासिक रु ५०० देखि १,००० प्रधानाध्यापक भत्ता',
    highlightEn: 'NPR 500 - 1,000 monthly allowance'
  },
  {
    id: 'tf-3',
    category: 'allowance',
    qNp: 'शिक्षकहरूले पोशाक भत्ता र चाडपर्व खर्च कहिले र कति पाउँछन्?',
    qEn: 'When and how much do teachers receive for dress and festival allowances?',
    aNp: 'सबै तहका शिक्षकहरूले आर्थिक वर्षको सुरुमा एकमुष्ट रु १०,००० पोशाक भत्ता र बडादशैंको समयमा १ महिनाको सुरु आधारभूत तलब बराबर चाडपर्व खर्च पाउँछन्।',
    aEn: 'Teachers receive NPR 10,000 annual dress allowance and 1 month basic salary as Dashain/Festival allowance.',
    highlightNp: 'पोशाक रु १०,००० र १ महिनाको चाडपर्व खर्च',
    highlightEn: 'NPR 10,000 dress + 1 month festival pay'
  },
  {
    id: 'tf-4',
    category: 'deduction',
    qNp: 'शिक्षकको तलबबाट के के कट्टी हुन्छ?',
    qEn: 'What mandatory deductions are made from a teacher’s monthly salary?',
    aNp: 'मूलतः कर्मचारी सञ्चय कोष (१०%), सावधिक जीवन बीमा (रु ४००), शिक्षक कल्याण कोष (रु २००), नागरिक लगानी कोष (ऐच्छिक), र आयकर ऐन अनुसार प्रगतिशील आयकर कट्टी हुन्छ।',
    aEn: 'Mandatory deductions include Provident Fund (10%), Term Life Insurance (NPR 400), Teacher Welfare Fund (NPR 200), optional CIT, and progressive Income Tax.',
    highlightNp: 'सञ्चय कोष १०% + बीमा रु ४०० + कल्याण कोष',
    highlightEn: '10% EPF + NPR 400 Insurance + Welfare'
  },
  {
    id: 'tf-5',
    category: 'pension',
    qNp: 'शिक्षक सेवामा पेन्सन (निवृत्तभरण) पाउने मापदण्ड के हो?',
    qEn: 'What are the pension eligibility requirements for teachers in Nepal?',
    aNp: '२०७५ चैत भन्दा अगाडि स्थायी भएका शिक्षकहरूले २० वर्ष सेवा पूरा गरेपछि आजीवन पेन्सन पाउँछन्। २०७५ चैत पछि सेवा प्रवेश गरेका शिक्षकहरूको लागि योगदानमा आधारित (Contributory) सामाजिक सुरक्षा/निवृत्तिभरण प्रणाली लागू गरिएको छ।',
    aEn: 'Teachers appointed permanently before Chaitra 2075 qualify for lifetime pension after 20 years of service; newer entrants are under the Contributory Pension Scheme.',
    highlightNp: '२० वर्ष स्थायी सेवा पूरा गरेपछि पेन्सन हक',
    highlightEn: 'Pension after 20 years of permanent service'
  }
];
