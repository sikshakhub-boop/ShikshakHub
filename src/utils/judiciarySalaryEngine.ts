// =============================================================================
// NEPAL JUDICIAL SERVICE (नेपाल न्याय सेवा तथा अदालत) SALARY ENGINE 2083/2084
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

export const JUDICIARY_CATEGORIES = [
  'संवैधानिक तथा उच्च न्यायपीठ (Judges & Justices)',
  'राजपत्राङ्कित अधिकृत (Judicial Officers & Registrar)',
  'राजपत्र अनङ्कित सहायक (Court Officers, Dittha & Subba)',
  'अदालत सहयोगी (Court Support Staff)'
] as const;

export type JudiciaryCategory = typeof JUDICIARY_CATEGORIES[number];

export interface JudiciaryPosition {
  id: string;
  cat: JudiciaryCategory;
  label: string;
  labelEn: string;
  base: number;
  gmax: number;
  grate: number;
  benchIncentiveRate: number; // Judicial incentive (50% of basic salary)
  courtAllowance: number; // Monthly court session allowance
  welfareDeduction: number; // Monthly Bar/Court Welfare Fund
  insuranceDeduction: number; // Monthly Term Life Insurance
}

export const JUDICIARY_POSITIONS: JudiciaryPosition[] = [
  // 1. Constitutional & Judges (न्यायाधीशहरू)
  {
    id: 'j01',
    cat: 'संवैधानिक तथा उच्च न्यायपीठ (Judges & Justices)',
    label: 'प्रधानन्यायाधीश (Chief Justice of Nepal)',
    labelEn: 'Chief Justice of Nepal',
    base: 97320,
    gmax: 2,
    grate: 3244,
    benchIncentiveRate: 0.5,
    courtAllowance: 10000,
    welfareDeduction: 1000,
    insuranceDeduction: 400
  },
  {
    id: 'j02',
    cat: 'संवैधानिक तथा उच्च न्यायपीठ (Judges & Justices)',
    label: 'सर्वोच्च अदालत न्यायाधीश (Supreme Court Justice)',
    labelEn: 'Supreme Court Justice',
    base: 77280,
    gmax: 2,
    grate: 2576,
    benchIncentiveRate: 0.5,
    courtAllowance: 8000,
    welfareDeduction: 800,
    insuranceDeduction: 400
  },
  {
    id: 'j03',
    cat: 'संवैधानिक तथा उच्च न्यायपीठ (Judges & Justices)',
    label: 'उच्च अदालत मुख्य न्यायाधीश (High Court Chief Judge)',
    labelEn: 'High Court Chief Judge',
    base: 66070,
    gmax: 2,
    grate: 2202,
    benchIncentiveRate: 0.5,
    courtAllowance: 6000,
    welfareDeduction: 600,
    insuranceDeduction: 400
  },
  {
    id: 'j04',
    cat: 'संवैधानिक तथा उच्च न्यायपीठ (Judges & Justices)',
    label: 'उच्च अदालत न्यायाधीश (High Court Judge)',
    labelEn: 'High Court Judge',
    base: 60680,
    gmax: 2,
    grate: 2023,
    benchIncentiveRate: 0.5,
    courtAllowance: 5000,
    welfareDeduction: 500,
    insuranceDeduction: 400
  },
  {
    id: 'j05',
    cat: 'संवैधानिक तथा उच्च न्यायपीठ (Judges & Justices)',
    label: 'जिल्ला न्यायाधीश (District Court Judge - सहसचिव सरह)',
    labelEn: 'District Court Judge (Joint Sec Eq.)',
    base: 49380,
    gmax: 5,
    grate: 1646,
    benchIncentiveRate: 0.5,
    courtAllowance: 4000,
    welfareDeduction: 400,
    insuranceDeduction: 400
  },

  // 2. Gazetted Officers (राजपत्राङ्कित अधिकृत)
  {
    id: 'j06',
    cat: 'राजपत्राङ्कित अधिकृत (Judicial Officers & Registrar)',
    label: 'स्रेस्तेदार / रजिस्ट्रार / उपसचिव (Court Registrar / Under Sec)',
    labelEn: 'Court Registrar / Under Secretary',
    base: 42380,
    gmax: 7,
    grate: 1413,
    benchIncentiveRate: 0.5,
    courtAllowance: 3000,
    welfareDeduction: 350,
    insuranceDeduction: 400
  },
  {
    id: 'j07',
    cat: 'राजपत्राङ्कित अधिकृत (Judicial Officers & Registrar)',
    label: 'इजलास अधिकृत / शाखा अधिकृत / सरकारी वकिल (Bench Officer)',
    labelEn: 'Bench Officer / Section Officer',
    base: 43688,
    gmax: 8,
    grate: 1456,
    benchIncentiveRate: 0.5,
    courtAllowance: 2500,
    welfareDeduction: 300,
    insuranceDeduction: 400
  },

  // 3. Non-Gazetted Assistants (सहायक स्तर)
  {
    id: 'j08',
    cat: 'राजपत्र अनङ्कित सहायक (Court Officers, Dittha & Subba)',
    label: 'डिट्ठा / नायब सुब्बा (Judicial Dittha / Nayab Subba)',
    labelEn: 'Judicial Dittha / Subba',
    base: 34730,
    gmax: 10,
    grate: 1158,
    benchIncentiveRate: 0.5,
    courtAllowance: 2000,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },
  {
    id: 'j09',
    cat: 'राजपत्र अनङ्कित सहायक (Court Officers, Dittha & Subba)',
    label: 'तामेलदार / खरिदार (Court Process Server / Kharidar)',
    labelEn: 'Tameldar / Kharidar',
    base: 32902,
    gmax: 10,
    grate: 1097,
    benchIncentiveRate: 0.5,
    courtAllowance: 1500,
    welfareDeduction: 150,
    insuranceDeduction: 400
  },

  // 4. Support Staff
  {
    id: 'j10',
    cat: 'अदालत सहयोगी (Court Support Staff)',
    label: 'बहदार / अदालत सहयोगी (Court Helper / Peon)',
    labelEn: 'Court Helper / Peon',
    base: 22680,
    gmax: 8,
    grate: 756,
    benchIncentiveRate: 0.5,
    courtAllowance: 1000,
    welfareDeduction: 100,
    insuranceDeduction: 400
  }
];

export interface JudiciaryPresetItem {
  id: string;
  labelNp: string;
  labelEn: string;
  posId: string;
  grades: number;
}

export const JUDICIARY_PRESETS: JudiciaryPresetItem[] = [
  { id: 'tameldar-entry', labelNp: 'तामेलदार (सुरु)', labelEn: 'Tameldar (Entry)', posId: 'j09', grades: 0 },
  { id: 'dittha-entry', labelNp: 'डिट्ठा (सुरु)', labelEn: 'Dittha (Entry)', posId: 'j08', grades: 0 },
  { id: 'dittha-3g', labelNp: 'डिट्ठा (३ ग्रेड)', labelEn: 'Dittha (3 Grades)', posId: 'j08', grades: 3 },
  { id: 'bench-entry', labelNp: 'इजलास अधिकृत (सुरु)', labelEn: 'Bench Officer (Entry)', posId: 'j07', grades: 0 },
  { id: 'bench-3g', labelNp: 'इजलास अधिकृत (३ ग्रेड)', labelEn: 'Bench Officer (3 Grades)', posId: 'j07', grades: 3 },
  { id: 'registrar', labelNp: 'स्रेस्तेदार (उपसचिव)', labelEn: 'Registrar (Under Sec)', posId: 'j06', grades: 2 },
  { id: 'district-judge', labelNp: 'जिल्ला न्यायाधीश', labelEn: 'District Judge', posId: 'j05', grades: 2 },
  { id: 'high-court-judge', labelNp: 'उच्च अदालत न्यायाधीश', labelEn: 'High Court Judge', posId: 'j04', grades: 1 },
  { id: 'chief-justice', labelNp: 'प्रधानन्यायाधीश', labelEn: 'Chief Justice', posId: 'j01', grades: 0 }
];

export function getSelectedJudiciaryPosition(posId: string): JudiciaryPosition {
  return JUDICIARY_POSITIONS.find((p) => p.id === posId) || JUDICIARY_POSITIONS[6]; // Default Bench Officer (j07)
}

// Slugs mapping
export const JUDICIARY_SLUG_MAP: Record<string, string> = {
  j01: 'chief-justice',
  j02: 'sc-justice',
  j03: 'high-court-chief',
  j04: 'high-court-judge',
  j05: 'district-judge',
  j06: 'court-registrar',
  j07: 'bench-officer',
  j08: 'dittha-subba',
  j09: 'tameldar-kharidar',
  j10: 'court-helper'
};

export const JUDICIARY_REVERSE_SLUG_MAP: Record<string, string> = {
  'chief-justice': 'j01',
  'pradhan-nyayadhis': 'j01',
  'sc-justice': 'j02',
  'supreme-court-judge': 'j02',
  'high-court-chief': 'j03',
  'high-court-judge': 'j04',
  'district-judge': 'j05',
  'jilla-nyayadhis': 'j05',
  'court-registrar': 'j06',
  'srestedar': 'j06',
  'bench-officer': 'j07',
  'ejlas-adhikrit': 'j07',
  'dittha-subba': 'j08',
  'dittha': 'j08',
  'tameldar-kharidar': 'j09',
  'tameldar': 'j09',
  'court-helper': 'j10',
  'bahaddar': 'j10'
};

export function getJudiciaryPositionSlug(posId: string): string {
  return JUDICIARY_SLUG_MAP[posId] || 'bench-officer';
}

export function getJudiciaryPositionBySlug(slug: string): JudiciaryPosition | undefined {
  const cleanSlug = slug.toLowerCase().replace(/^(?:nepal-judiciary|judiciary|nyaya|court)\//, '');
  const posId = JUDICIARY_REVERSE_SLUG_MAP[cleanSlug];
  if (posId) return getSelectedJudiciaryPosition(posId);
  return JUDICIARY_POSITIONS.find((p) => p.id === cleanSlug);
}

export interface JudiciarySalaryCalculationInput {
  posId: string;
  grades: number;
  employmentType: EmploymentType;
  district: string;
  hasDearness: boolean;
  hasJudicialIncentive: boolean; // 50% Incentive allowance
  hasCourtSession: boolean; // Overtime / bench session allowance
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

export interface JudiciarySalaryCalculationOutput {
  position: JudiciaryPosition;
  baseSalary: number;
  grades: number;
  maxGrades: number;
  gradeRate: number;
  gradeAllowance: number;
  salaryAfterGrades: number;

  dearnessAllowance: number;
  judicialIncentiveAllowance: number;
  courtSessionAllowance: number;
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

export function computeJudiciarySalary(input: JudiciarySalaryCalculationInput): JudiciarySalaryCalculationOutput {
  const position = getSelectedJudiciaryPosition(input.posId);
  const baseSalary = position.base;
  const gradeRate = position.grate;

  const validGrades = Math.max(0, Math.min(Math.floor(Number(input.grades) || 0), position.gmax));
  const gradeAllowance = validGrades * gradeRate;
  const salaryAfterGrades = baseSalary + gradeAllowance;

  // Monthly Allowances
  const dearnessAllowance = input.hasDearness ? 2000 : 0;
  const judicialIncentiveAllowance = input.hasJudicialIncentive ? Math.round(salaryAfterGrades * position.benchIncentiveRate) : 0;
  const courtSessionAllowance = input.hasCourtSession ? position.courtAllowance : 0;

  const remoteInfo = getDistrictRemoteInfo(input.district);
  const remoteAllowance = input.hasRemote ? remoteInfo.rate : 0;

  const localAllowance = safeParseAmount(input.localAllowance);
  const transportAllowance = safeParseAmount(input.transportAllowance);
  const telephoneAllowance = safeParseAmount(input.telephoneAllowance);
  const housingAllowance = safeParseAmount(input.housingAllowance);
  const positionAllowance = safeParseAmount(input.positionAllowance);

  const monthlyAllowancesTotal =
    dearnessAllowance +
    judicialIncentiveAllowance +
    courtSessionAllowance +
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
    judicialIncentiveAllowance,
    courtSessionAllowance,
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

export interface JudiciaryPositionSeoMeta {
  posId: string;
  slug: string;
  h1: string;
  heroDesc: string;
  title: string;
  metaDesc: string;
}

export function getJudiciaryPositionSeoMeta(posId: string, isNp: boolean): JudiciaryPositionSeoMeta {
  const pos = getSelectedJudiciaryPosition(posId);
  const slug = getJudiciaryPositionSlug(posId);
  const maxBasic = pos.base + pos.gmax * pos.grate;

  if (isNp) {
    return {
      posId,
      slug,
      h1: `${pos.label} तलब तथा सेवा सुविधा क्यालकुलेटर २०८३/२०८४`,
      heroDesc: `नेपाल न्याय सेवा तथा अदालत आधिकारिक तलबमान २०८३ अनुसार सुरु तलब स्केल रु ${pos.base.toLocaleString('ne-NP')}, अधिकतम तलब रु ${maxBasic.toLocaleString('ne-NP')}, न्यायिक प्रोत्साहन भत्ता (५०%), इजलास सुविधा र खुद तलबको सम्पूर्ण हिसाब।`,
      title: `${pos.label} नयाँ तलब स्केल २०८३ | न्याय सेवा तलब क्यालकुलेटर`,
      metaDesc: `नेपाल सरकारको राजपत्र अनुसार ${pos.label} को सुरु तलब रु ${pos.base.toLocaleString('ne-NP')}, ५०% न्यायिक प्रोत्साहन भत्ता र मासिक खुद तलबको यथार्थ हिसाब तुरुन्त निकाल्नुहोस्।`
    };
  }

  return {
    posId,
    slug,
    h1: `${pos.labelEn} Salary & Benefits Calculator Nepal 2083/2084`,
    heroDesc: `Official Government of Nepal Judicial Service pay scale: Base salary NPR ${pos.base.toLocaleString('en-US')}, maximum NPR ${maxBasic.toLocaleString('en-US')}, 50% judicial incentive allowance, and court perks.`,
    title: `${pos.labelEn} Salary in Nepal 2083 | Nepal Judicial Service Pay Scale`,
    metaDesc: `Calculate exact net monthly salary for ${pos.labelEn} in Nepal Judicial Service. Base salary NPR ${pos.base.toLocaleString('en-US')} with updated judicial perks.`
  };
}

export interface JudiciaryFaqItem {
  id: string;
  category: 'grades' | 'allowance' | 'deduction' | 'pension';
  qNp: string;
  qEn: string;
  aNp: string;
  aEn: string;
  highlightNp: string;
  highlightEn: string;
}

export const JUDICIARY_FAQS: JudiciaryFaqItem[] = [
  {
    id: 'jf-1',
    category: 'allowance',
    qNp: 'न्यायिक प्रोत्साहन भत्ता (५०%) के हो र कसले पाउँछन्?',
    qEn: 'What is the 50% Judicial Incentive Allowance and who is entitled to it?',
    aNp: 'सर्वोच्च अदालत, उच्च अदालत र जिल्ला अदालतमा कार्यरत न्यायाधीश, अधिकृत, इजलास अधिकृत, डिट्ठा, तामेलदार लगायतका सबै तहका कर्मचारीहरूले न्यायिक स्वच्छता र समय अतिरिक्त कार्यसम्पादन बापत आधारभूत तलबको ५०% प्रोत्साहन भत्ता पाउँछन्।',
    aEn: 'Judges, court officers, bench officers, and administrative staff working across all court tiers receive a 50% base salary judicial incentive allowance for judicial integrity and overtime duties.',
    highlightNp: 'आधारभूत तलबको ५०% न्यायिक प्रोत्साहन भत्ता',
    highlightEn: '50% base salary judicial incentive'
  },
  {
    id: 'jf-2',
    category: 'allowance',
    qNp: 'न्यायाधीशहरूको पारिश्रमिक र सुविधा कुन कानुन अनुसार तोकिन्छ?',
    qEn: 'Under which law are the remuneration and benefits of judges governed?',
    aNp: 'प्रधानन्यायाधीश र सर्वोच्च अदालतका न्यायाधीशहरूको पारिश्रमिक सम्बन्धी ऐन, तथा उच्च र जिल्ला अदालतका न्यायाधीशहरूको पारिश्रमिक तथा सेवा शर्त ऐन अनुसार संघीय संसदबाट निर्धारित हुन्छ।',
    aEn: 'Judicial remuneration is governed by specialized Acts passed by Federal Parliament for Supreme Court, High Court, and District Court judges.',
    highlightNp: 'न्यायाधीशहरूको पारिश्रमिक सम्बन्धी विशेष संघीय ऐन',
    highlightEn: 'Special Federal Acts governing judges remuneration'
  },
  {
    id: 'jf-3',
    category: 'grades',
    qNp: 'न्याय सेवाका कर्मचारीहरूको ग्रेड वृद्धि दर कति हुन्छ?',
    qEn: 'What is the grade increment rate for Nepal Judicial Service personnel?',
    aNp: 'निजामती सेवा सरह न्याय सेवाका अधिकृत र सहायक कर्मचारीहरूको १ दिनको आधारभूत तलब बराबर वार्षिक १ ग्रेड थप हुन्छ (जिल्ला न्यायाधीशमा ५ ग्रेड, शाखा अधिकृतमा ८ ग्रेड, नासुमा १० ग्रेडसम्म)।',
    aEn: 'Equivalent to Civil Service, one day’s basic salary is added annually as a grade (up to 5 for District Judge, 8 for Officer, 10 for Subba).',
    highlightNp: 'वार्षिक १ ग्रेड (१ दिनको तलब बराबर)',
    highlightEn: 'Annual 1 grade increment rate'
  },
  {
    id: 'jf-4',
    category: 'deduction',
    qNp: 'अदालतका कर्मचारीको तलबबाट के कस्ता कट्टीहरू हुन्छन्?',
    qEn: 'What deductions are subtracted from court staff salary slips?',
    aNp: 'कर्मचारी सञ्चय कोष (१०%), सावधिक जीवन बीमा (रु ४००), अदालत/बार कल्याणकारी कोष, नागरिक लगानी कोष र नेपाल सरकारको आयकर ऐन अनुसार प्रगतिशील आयकर कट्टी हुन्छ।',
    aEn: 'Deductions include EPF (10%), Term Life Insurance (NPR 400), Court/Bar Welfare Fund, CIT, and standard progressive income tax.',
    highlightNp: 'सञ्चय कोष १०%, बीमा रु ४००, कल्याण कोष र आयकर',
    highlightEn: '10% EPF, NPR 400 Insurance & Income Tax'
  },
  {
    id: 'jf-5',
    category: 'allowance',
    qNp: 'इजलास समय थप (Overtime) र भ्रमण सुविधा के कस्ता छन्?',
    qEn: 'What are court session overtime allowances and inspection facilities?',
    aNp: 'समय सीमाभन्दा बढी इजलास सञ्चालन हुँदा वा म्याद तामेली फिल्डमा खटिँदा तामेलदार र कर्मचारीहरूलाई दैनिक भ्रमण भत्ता तथा इजलास खाजा/समय थप भत्ता उपलब्ध हुन्छ।',
    aEn: 'When court sessions extend beyond normal hours or process servers serve notices in the field, staff receive daily travel allowances and overtime tea/session perks.',
    highlightNp: 'दैनिक भ्रमण भत्ता र इजलास समय थप सुविधा',
    highlightEn: 'Daily travel allowance & session overtime perks'
  }
];
