// =============================================================================
// NEPAL ARMY (नेपाली सेना) SALARY CALCULATION ENGINE 2083/2084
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

export const ARMY_CATEGORIES = [
  'अधिकृत (Commissioned Officers)',
  'पदक / पदिक (Junior Commissioned Officers)',
  'अन्य दर्जा (Other Ranks / NCOs & Soldiers)',
  'फलोअर्स तथा सहयोगी (Followers & Recruits)'
] as const;

export type ArmyCategory = typeof ARMY_CATEGORIES[number];

export interface ArmyPosition {
  id: string;
  cat: ArmyCategory;
  label: string;
  labelEn: string;
  base: number;
  gmax: number;
  grate: number;
  rationCashRate: number; // Monthly ration cash allowance
  welfareDeduction: number; // Monthly Army Welfare Fund deduction
  insuranceDeduction: number; // Monthly Term Life Insurance
}

export const ARMY_POSITIONS: ArmyPosition[] = [
  // 1. Commissioned Officers (अधिकृत)
  {
    id: 'a01',
    cat: 'अधिकृत (Commissioned Officers)',
    label: 'प्रधानसेनापति / महारथी (Chief of Army Staff)',
    labelEn: 'General (COAS)',
    base: 72082,
    gmax: 2,
    grate: 2403,
    rationCashRate: 8500,
    welfareDeduction: 1000,
    insuranceDeduction: 400
  },
  {
    id: 'a02',
    cat: 'अधिकृत (Commissioned Officers)',
    label: 'रथी (Lieutenant General)',
    labelEn: 'Lieutenant General',
    base: 65160,
    gmax: 2,
    grate: 2172,
    rationCashRate: 8500,
    welfareDeduction: 900,
    insuranceDeduction: 400
  },
  {
    id: 'a03',
    cat: 'अधिकृत (Commissioned Officers)',
    label: 'उपरथी (Major General)',
    labelEn: 'Major General',
    base: 60680,
    gmax: 2,
    grate: 2023,
    rationCashRate: 8500,
    welfareDeduction: 800,
    insuranceDeduction: 400
  },
  {
    id: 'a04',
    cat: 'अधिकृत (Commissioned Officers)',
    label: 'सहायक रथी (Brigadier General)',
    labelEn: 'Brigadier General',
    base: 53030,
    gmax: 4,
    grate: 1768,
    rationCashRate: 8500,
    welfareDeduction: 700,
    insuranceDeduction: 400
  },
  {
    id: 'a05',
    cat: 'अधिकृत (Commissioned Officers)',
    label: 'महासेनानी (Colonel)',
    labelEn: 'Colonel',
    base: 49380,
    gmax: 5,
    grate: 1646,
    rationCashRate: 8500,
    welfareDeduction: 600,
    insuranceDeduction: 400
  },
  {
    id: 'a06',
    cat: 'अधिकृत (Commissioned Officers)',
    label: 'प्रमुख सेनानी (Lieutenant Colonel)',
    labelEn: 'Lieutenant Colonel',
    base: 44380,
    gmax: 6,
    grate: 1479,
    rationCashRate: 8500,
    welfareDeduction: 550,
    insuranceDeduction: 400
  },
  {
    id: 'a07',
    cat: 'अधिकृत (Commissioned Officers)',
    label: 'सेनानी (Major)',
    labelEn: 'Major',
    base: 41380,
    gmax: 7,
    grate: 1379,
    rationCashRate: 8500,
    welfareDeduction: 500,
    insuranceDeduction: 400
  },
  {
    id: 'a08',
    cat: 'अधिकृत (Commissioned Officers)',
    label: 'सहसेनानी (Captain)',
    labelEn: 'Captain',
    base: 37730,
    gmax: 8,
    grate: 1258,
    rationCashRate: 8500,
    welfareDeduction: 450,
    insuranceDeduction: 400
  },
  {
    id: 'a09',
    cat: 'अधिकृत (Commissioned Officers)',
    label: 'उपसेनानी (Lieutenant)',
    labelEn: 'Lieutenant',
    base: 35500,
    gmax: 8,
    grate: 1183,
    rationCashRate: 8500,
    welfareDeduction: 400,
    insuranceDeduction: 400
  },
  {
    id: 'a10',
    cat: 'अधिकृत (Commissioned Officers)',
    label: 'सहायक सेनानी (Second Lieutenant)',
    labelEn: 'Second Lieutenant',
    base: 33200,
    gmax: 8,
    grate: 1107,
    rationCashRate: 8500,
    welfareDeduction: 350,
    insuranceDeduction: 400
  },

  // 2. Junior Commissioned Officers (पदक / पदिक)
  {
    id: 'a11',
    cat: 'पदक / पदिक (Junior Commissioned Officers)',
    label: 'प्रमुख सुवेदार (Subedar Major)',
    labelEn: 'Subedar Major',
    base: 31200,
    gmax: 10,
    grate: 1040,
    rationCashRate: 8500,
    welfareDeduction: 300,
    insuranceDeduction: 400
  },
  {
    id: 'a12',
    cat: 'पदक / पदिक (Junior Commissioned Officers)',
    label: 'सुवेदार (Subedar)',
    labelEn: 'Subedar',
    base: 30200,
    gmax: 10,
    grate: 1007,
    rationCashRate: 8500,
    welfareDeduction: 300,
    insuranceDeduction: 400
  },
  {
    id: 'a13',
    cat: 'पदक / पदिक (Junior Commissioned Officers)',
    label: 'जमदार (Jamdar)',
    labelEn: 'Jamdar',
    base: 26080,
    gmax: 10,
    grate: 869,
    rationCashRate: 8500,
    welfareDeduction: 250,
    insuranceDeduction: 400
  },

  // 3. Other Ranks (अन्य दर्जा)
  {
    id: 'a14',
    cat: 'अन्य दर्जा (Other Ranks / NCOs & Soldiers)',
    label: 'हुद्दा (Sergeant / Hudda)',
    labelEn: 'Sergeant',
    base: 25600,
    gmax: 8,
    grate: 853,
    rationCashRate: 8500,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },
  {
    id: 'a15',
    cat: 'अन्य दर्जा (Other Ranks / NCOs & Soldiers)',
    label: 'अमलदार (Corporal / Amaldar)',
    labelEn: 'Corporal',
    base: 25100,
    gmax: 8,
    grate: 837,
    rationCashRate: 8500,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },
  {
    id: 'a16',
    cat: 'अन्य दर्जा (Other Ranks / NCOs & Soldiers)',
    label: 'प्युठ (Lance Corporal / Pyuth)',
    labelEn: 'Lance Corporal',
    base: 24900,
    gmax: 8,
    grate: 830,
    rationCashRate: 8500,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },
  {
    id: 'a17',
    cat: 'अन्य दर्जा (Other Ranks / NCOs & Soldiers)',
    label: 'सिपाही (Soldier / Private)',
    labelEn: 'Soldier',
    base: 24700,
    gmax: 8,
    grate: 823,
    rationCashRate: 8500,
    welfareDeduction: 200,
    insuranceDeduction: 400
  },

  // 4. Followers (फलोअर्स)
  {
    id: 'a18',
    cat: 'फलोअर्स तथा सहयोगी (Followers & Recruits)',
    label: 'फलोअर्स (Army Follower / Helper)',
    labelEn: 'Follower',
    base: 22680,
    gmax: 8,
    grate: 756,
    rationCashRate: 8500,
    welfareDeduction: 150,
    insuranceDeduction: 400
  }
];

export interface ArmyPresetItem {
  id: string;
  labelNp: string;
  labelEn: string;
  posId: string;
  grades: number;
}

export const ARMY_PRESETS: ArmyPresetItem[] = [
  { id: 'sipahi-entry', labelNp: 'सिपाही (सुरु)', labelEn: 'Soldier (Entry)', posId: 'a17', grades: 0 },
  { id: 'sipahi-3g', labelNp: 'सिपाही (३ ग्रेड)', labelEn: 'Soldier (3 Grades)', posId: 'a17', grades: 3 },
  { id: 'amaldar', labelNp: 'अमलदार', labelEn: 'Amaldar', posId: 'a15', grades: 2 },
  { id: 'jamdar', labelNp: 'जमदार', labelEn: 'Jamdar', posId: 'a13', grades: 2 },
  { id: 'subedar', labelNp: 'सुवेदार', labelEn: 'Subedar', posId: 'a12', grades: 3 },
  { id: 'captain', labelNp: 'सहसेनानी (क्याप्टेन)', labelEn: 'Captain', posId: 'a08', grades: 2 },
  { id: 'major', labelNp: 'सेनानी (मेजर)', labelEn: 'Major', posId: 'a07', grades: 3 },
  { id: 'colonel', labelNp: 'महासेनानी (कर्नल)', labelEn: 'Colonel', posId: 'a05', grades: 2 },
  { id: 'coas', labelNp: 'प्रधानसेनापति (महारथी)', labelEn: 'Chief of Army Staff', posId: 'a01', grades: 0 }
];

export function getSelectedArmyPosition(posId: string): ArmyPosition {
  return ARMY_POSITIONS.find((p) => p.id === posId) || ARMY_POSITIONS[16]; // Default Sipahi (a17)
}

// Slugs mapping
export const ARMY_SLUG_MAP: Record<string, string> = {
  a01: 'coas',
  a02: 'lt-general',
  a03: 'major-general',
  a04: 'brigadier-general',
  a05: 'colonel',
  a06: 'lt-colonel',
  a07: 'major',
  a08: 'captain',
  a09: 'lieutenant',
  a10: 'second-lieutenant',
  a11: 'subedar-major',
  a12: 'subedar',
  a13: 'jamdar',
  a14: 'hudda',
  a15: 'amaldar',
  a16: 'pyuth',
  a17: 'sipahi',
  a18: 'follower'
};

export const ARMY_REVERSE_SLUG_MAP: Record<string, string> = {
  coas: 'a01',
  general: 'a01',
  'pradhan-senapati': 'a01',
  'chief-of-army-staff': 'a01',
  'lt-general': 'a02',
  rathi: 'a02',
  'major-general': 'a03',
  uparathi: 'a03',
  'brigadier-general': 'a04',
  sahayakrathi: 'a04',
  colonel: 'a05',
  mahasenani: 'a05',
  'lt-colonel': 'a06',
  'pramukh-senani': 'a06',
  major: 'a07',
  senani: 'a07',
  captain: 'a08',
  sahasenani: 'a08',
  lieutenant: 'a09',
  upasenaani: 'a09',
  'second-lieutenant': 'a10',
  'subedar-major': 'a11',
  'pramukh-subedar': 'a11',
  subedar: 'a12',
  jamdar: 'a13',
  hudda: 'a14',
  sergeant: 'a14',
  amaldar: 'a15',
  corporal: 'a15',
  pyuth: 'a16',
  'lance-corporal': 'a16',
  sipahi: 'a17',
  soldier: 'a17',
  sainik: 'a17',
  follower: 'a18'
};

export function getArmyPositionSlug(posId: string): string {
  return ARMY_SLUG_MAP[posId] || 'sipahi';
}

export function getArmyPositionBySlug(slug: string): ArmyPosition | undefined {
  const clean = slug.toLowerCase().trim();
  const directId = ARMY_REVERSE_SLUG_MAP[clean];
  if (directId) return getSelectedArmyPosition(directId);
  return ARMY_POSITIONS.find((p) => p.id === clean);
}

export interface ArmySalaryCalculationInput {
  posId: string;
  grades: number;
  employmentType: EmploymentType;
  district: string;
  hasInflation: boolean; // महँगी भत्ता (रु २,०००)
  hasRation: boolean; // रासन भत्ता (रु ८,५००)
  hasRemote: boolean; // दुर्गम भत्ता
  hasFestival: boolean; // १ महिनाको चाडपर्व खर्च (दशैं)
  hasDress: boolean; // पोशाक भत्ता (वार्षिक रु १०,०००)
  hasRisk?: boolean; // ब्यारेक तथा जोखिम भत्ता
  localAllowance?: number;
  transportAllowance?: number;
  telephoneAllowance?: number;
  housingAllowance?: number;
  positionAllowance?: number;
  period: DisplayPeriod;
}

export interface ArmySalaryCalculationOutput {
  position: ArmyPosition;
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

export function computeArmySalary(input: ArmySalaryCalculationInput): ArmySalaryCalculationOutput {
  const position = getSelectedArmyPosition(input.posId);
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

export interface ArmyPositionSeoMeta {
  posId: string;
  slug: string;
  h1: string;
  heroDesc: string;
  title: string;
  metaDesc: string;
}

export function getArmyPositionSeoMeta(posId: string, isNp: boolean): ArmyPositionSeoMeta {
  const pos = getSelectedArmyPosition(posId);
  const slug = getArmyPositionSlug(posId);
  const maxBasic = pos.base + pos.gmax * pos.grate;

  if (pos.id === 'a17') {
    return {
      posId: pos.id,
      slug,
      h1: isNp
        ? 'नेपाली सेना सिपाही (सैन्य) तलबमान तथा सेवा सुविधा २०८३/२०८४ (Nepal Army Soldier Salary)'
        : 'Nepal Army Soldier (Sipahi) Salary in Nepal 2083/2084',
      heroDesc: isNp
        ? 'नेपाल सरकारको आधिकारिक राजपत्र बमोजिम नेपाली सेनाका सिपाही (सैन्य) को सुरु आधारभूत तलब रु २४,७००, अधिकतम ८ ग्रेड वृद्धि (प्रति ग्रेड रु ८२३), दैनिक रासन कोटा वा मासिक रासन भत्ता, ब्यारेक आवास, शान्ति सेना (UN Mission) सुविधा र १६ वर्ष सेवापछि पेन्सन अधिकारको आधिकारिक हिसाब।'
        : 'Official Nepal Army pay scale for Soldier (Private/Sipahi): base salary NPR 24,700 up to 8 grades (NPR 823/grade), free daily ration mess, UN peacekeeping deployment perks, and net take-home salary calculator.',
      title: isNp
        ? 'नेपाली सेना सिपाही तलबमान तथा सेवा सुविधा २०८३/२०८४ | Nepal Army Soldier Salary - SikshakHub'
        : 'Nepal Army Soldier Salary in Nepal 2083/2084 - SikshakHub',
      metaDesc: isNp
        ? 'नेपाली सेना सिपाहीको सुरु तलब रु २४,७००, ८ ग्रेड सहित अधिकतम तलब रु ३१,२८४, रासन भत्ता, कल्याणकारी कोष कट्टी र खुद तलबको आधिकारिक क्याल्कुलेटर।'
        : 'Official Nepal Army Soldier salary: starting base NPR 24,700, max base NPR 31,284 with 8 grades, ration allowance, army welfare deductions, and take-home calculator.'
    };
  }

  if (pos.id === 'a12') {
    return {
      posId: pos.id,
      slug,
      h1: isNp
        ? 'नेपाली सेना सुवेदार दर्जा तलबमान तथा सेवा सुविधा २०८३/२०८४ (Subedar Salary in Nepal Army)'
        : 'Nepal Army Subedar Salary & Pay Scale 2083/2084',
      heroDesc: isNp
        ? 'नेपाली सेनाका सुवेदार (Warrant Officer 2) को सुरु आधारभूत तलब रु ३०,२००, अधिकतम १० ग्रेड वृद्धि (प्रति ग्रेड रु १,००७), रासन सुविधा, शान्ति सेना कोटा, कल्याणकारी कोष र खुद तलब विवरण।'
        : 'Official pay scale for Subedar in Nepal Army: starting base salary NPR 30,200, up to 10 grades (NPR 1,007/grade), ration allowance, UN mission perks, and take-home pay.',
      title: isNp
        ? 'सुवेदार तलबमान तथा सुविधा २०८३/२०८४ | Nepal Army Subedar Salary - SikshakHub'
        : 'Subedar Salary in Nepal Army 2083/2084 - SikshakHub',
      metaDesc: isNp
        ? 'नेपाली सेना सुवेदारको सुरु तलब रु ३०,२००, १० ग्रेड सहित अधिकतम तलब रु ४०,२७०, रासन भत्ता, सञ्चय कोष र खुद तलब हिसाब।'
        : 'Nepal Army Subedar salary: basic pay NPR 30,200 to NPR 40,270 with 10 grades, allowances, and take-home salary.'
    };
  }

  if (pos.id === 'a08') {
    return {
      posId: pos.id,
      slug,
      h1: isNp
        ? 'सहसेनानी (क्याप्टेन) तलबमान तथा सेवा सुविधा २०८३/२०८४ (Captain Salary in Nepal Army)'
        : 'Nepal Army Captain (Sahasenani) Salary in Nepal 2083/2084',
      heroDesc: isNp
        ? 'नेपाली सेनाका सहसेनानी (Captain) को सुरु आधारभूत तलब रु ३७,७३०, अधिकतम ८ ग्रेड वृद्धि (प्रति ग्रेड रु १,२५८), अफिसर मेस र रासन सुविधा, यूएन शान्ति सेना अवसर र खुद तलब विवरण।'
        : 'Official pay scale for Captain (Sahasenani) in Nepal Army: basic salary NPR 37,730, 8 grades (NPR 1,258/grade), allowances, and net pay.',
      title: isNp
        ? 'सहसेनानी (क्याप्टेन) तलबमान तथा सुविधा २०८३/२०८४ | Army Captain Salary - SikshakHub'
        : 'Nepal Army Captain Salary 2083/2084 - SikshakHub',
      metaDesc: isNp
        ? 'नेपाली सेना सहसेनानी (क्याप्टेन) को सुरु तलब रु ३७,७३०, ८ ग्रेड सहित अधिकतम तलब रु ४७,७९४, भत्ता र खुद तलब हिसाब।'
        : 'Nepal Army Captain salary: basic pay NPR 37,730 to NPR 47,794, ration, mission perks, and take-home salary.'
    };
  }

  return {
    posId: pos.id,
    slug,
    h1: isNp
      ? `${pos.label}को तलबमान तथा सेवा सुविधा २०८३/२०८४`
      : `Nepal Army ${pos.labelEn} Salary in Nepal 2083/2084`,
    heroDesc: isNp
      ? `नेपाली सेनाका ${pos.label}को सुरु आधारभूत तलब रु ${pos.base.toLocaleString('ne-NP')}, अधिकतम ${pos.gmax} ग्रेड (प्रति ग्रेड रु ${pos.grate.toLocaleString('ne-NP')}), रासन भत्ता, कल्याणकारी कोष कट्टी र खुद तलब हिसाब।`
      : `Official Nepal Army pay scale for ${pos.labelEn}: basic salary NPR ${pos.base.toLocaleString()}, ${pos.gmax} grades, ration allowance, deductions, and net pay.`,
    title: isNp
      ? `${pos.label} तलबमान तथा सुविधा २०८३/२०८४ | Nepal Army Salary - SikshakHub`
      : `${pos.labelEn} Salary in Nepal Army 2083/2084 - SikshakHub`,
    metaDesc: isNp
      ? `नेपाली सेना ${pos.label}को सुरु तलब रु ${pos.base.toLocaleString('ne-NP')}, अधिकतम तलब रु ${maxBasic.toLocaleString('ne-NP')}, भत्ता र खुद तलब विवरण।`
      : `Official ${pos.labelEn} salary in Nepal Army: basic pay NPR ${pos.base.toLocaleString()} to NPR ${maxBasic.toLocaleString()}, allowances, and net pay.`
  };
}

export interface ArmyFaqItem {
  id: string;
  category: 'allowance' | 'deduction' | 'pension' | 'grades';
  qNp: string;
  qEn: string;
  aNp: string;
  aEn: string;
  highlightNp: string;
  highlightEn: string;
}

export const ARMY_FAQS: ArmyFaqItem[] = [
  {
    id: 'ration-facility',
    category: 'allowance',
    qNp: 'नेपाली सेनामा रासन सुविधा (Ration Allowance / Mess) कसरी उपलब्ध हुन्छ?',
    qEn: 'How is the ration allowance and mess facility provided in the Nepal Army?',
    aNp: 'नेपाली सेनाका सम्पूर्ण अधिकृत तथा अन्य दर्जाका सिपाहीलाई सरकारले दैनिक पौष्टिक मापदण्ड अनुसार निःशुल्क रासन स्केल ब्यारेक मेसमार्फत उपलब्ध गराउँछ। मेसमा खान नपाउने अवस्थामा मासिक करिब रु ८,५०० नगद रासन भत्ता बैंक खातामा भुक्तानी हुन्छ।',
    aEn: 'All personnel in the Nepal Army receive free standard daily nutritional rations through barracks messes or approx. NPR 8,500/month cash ration credited to their bank accounts.',
    highlightNp: 'दैनिक निःशुल्क ब्यारेक मेस वा मासिक नगद रासन भत्ता',
    highlightEn: 'Free barracks mess or monthly cash allowance'
  },
  {
    id: 'un-peacekeeping',
    category: 'allowance',
    qNp: 'संयुक्त राष्ट्रसंघ शान्ति सेना (UN Peacekeeping Mission) मा जाँदा कति आम्दानी हुन्छ?',
    qEn: 'What is the earnings from UN Peacekeeping deployments for Nepal Army personnel?',
    aNp: 'नेपाली सेनाका सिपाहीदेखि अधिकृतसम्म संयुक्त राष्ट्रसंघबाट तोकिएको डलर भत्ता प्राप्त गर्दछन्। १ वर्षको मिसन सम्पन्न गर्दा औसतमा १५ लाख देखि २५ लाख रुपैयाँसम्म बचत हुने गर्दछ।',
    aEn: 'During a 1-year UN deployment, personnel receive official UN allowances, yielding personal savings between NPR 1.5 to 2.5 million per mission.',
    highlightNp: 'प्रति मिसन करिब १५ देखि २५ लाख रुपैयाँ बचत',
    highlightEn: 'Approx. NPR 1.5 - 2.5 million savings per mission'
  },
  {
    id: 'pension-period',
    category: 'pension',
    qNp: 'नेपाली सेनामा पेन्सन (निवृत्तभरण) पाउन कति वर्ष सेवा अवधि पूरा गर्नुपर्छ?',
    qEn: 'How many years of service are required for pension eligibility in the Nepal Army?',
    aNp: 'सैनिक ऐन तथा नियमावली अनुसार फलोअर्स तथा सिपाही तहका लागि १६ वर्ष, अमलदार र हुद्दाका लागि १७ वर्ष, जमदारका लागि १८ वर्ष, सुवेदारका लागि १९ वर्ष तथा अधिकृत स्तरका लागि २० वर्ष नोकरी अवधि पूरा गरेपछि आजीवन मासिक पेन्सनको अधिकार प्राप्त हुन्छ।',
    aEn: 'Pension eligibility is 16 years for Soldiers/Followers, 17 years for Lance Corporals/Sergeants, 18 years for Jamdars, 19 years for Subedars, and 20 years for Commissioned Officers.',
    highlightNp: 'सिपाही १६ वर्ष, पदिक १८-१९ वर्ष र अधिकृत २० वर्ष',
    highlightEn: 'Soldier 16 yrs, JCOs 18-19 yrs, Officers 20 yrs'
  },
  {
    id: 'welfare-fund',
    category: 'deduction',
    qNp: 'सैनिक कल्याणकारी कोष (Nepal Army Welfare Fund) बाट के के सुविधा प्राप्त हुन्छ?',
    qEn: 'What benefits are provided by the Nepal Army Welfare Fund?',
    aNp: 'सैनिक कल्याणकारी कोषबाट बहालवाला तथा अवकाशप्राप्त सैनिक र उनीहरूका परिवारलाई वीरेन्द्र सैनिक अस्पताल छाउनीमा निःशुल्क स्वास्थ्य उपचार, सैनिक आवासीय महाविद्यालयहरूमा सहुलियतपूर्ण शिक्षा, र सहुलियत कर्जा प्रदान गरिन्छ।',
    aEn: 'The Army Welfare Fund provides free healthcare at Birendra Hospital, subsidized schooling at Army residential colleges, and low-interest loans.',
    highlightNp: 'निःशुल्क सैनिक अस्पताल उपचार, छात्रवृत्ति र सहुलियत कर्जा',
    highlightEn: 'Free healthcare, education subsidies & low-interest loans'
  },
  {
    id: 'grade-calculation',
    category: 'grades',
    qNp: 'नेपाली सेनामा तलब ग्रेड वृद्धि दर र दशैं खर्च कसरी गणना हुन्छ?',
    qEn: 'How are salary grade increments and Dashain bonus calculated in the Nepal Army?',
    aNp: 'प्रत्येक वर्ष सन्तोषजनक सेवा पूरा गरेपछि सम्बन्धित दर्जाको १ दिनको आधारभूत तलब बराबरको दरले अधिकतम सिमासम्म ग्रेड थप हुन्छ। साथै बडादशैंमा १ महिनाको खाइपाइ आएको आधारभूत तलब बराबर चाडपर्व खर्च उपलब्ध गराइन्छ।',
    aEn: 'One seniority grade (one day base pay) is added annually up to the maximum limit, plus one full month of basic pay is granted as Dashain bonus.',
    highlightNp: 'वार्षिक १ ग्रेड वृद्धि र दशैंमा १ महिनाको पूरा तलब',
    highlightEn: 'Annual 1 grade increment + 1 full month Dashain bonus'
  }
];
