// Automated Test Suite for Nepal Government Civil Servant Salary Calculator 2083
import {
  CIVIL_2083_POSITIONS,
  CIVIL_CATEGORIES,
  CIVIL_2083_PRESETS,
  REMOTE_CATEGORY_RATES,
  CIVIL_DISTRICT_REMOTE_MAP,
  getSelectedPosition,
  calculateGradeAllowance,
  calculateMonthlyAllowances,
  calculateAnnualGross,
  calculateRemoteExemption,
  calculateAnnualTaxableIncome,
  computeProgressiveTax,
  safeParseAmount,
  computeCivilSalary,
} from '../src/utils/civilSalaryEngine.js';

interface TestResult {
  name: string;
  passed: boolean;
  message?: string;
}

const results: TestResult[] = [];

function assert(cond: boolean, name: string, detail?: string) {
  if (cond) {
    results.push({ name, passed: true });
  } else {
    results.push({ name, passed: false, message: detail || 'Assertion failed' });
    console.error(`FAIL: ${name} - ${detail || ''}`);
  }
}

console.log('--- Starting Civil Servant Salary Engine Tests ---');

// =============================================================================
// 1. SALARY DATA TESTS
// =============================================================================

// 1.1 Confirm all 37 position records exist
assert(CIVIL_2083_POSITIONS.length === 37, '1.1 All 37 positions exist', `Count: ${CIVIL_2083_POSITIONS.length}`);

// 1.2 Confirm all seven categories remain available
assert(CIVIL_CATEGORIES.length === 7, '1.2 All 7 categories available', `Count: ${CIVIL_CATEGORIES.length}`);
const expectedCategories = [
  'राजपत्राङ्कित',
  'राजपत्र अनंकित',
  'हेभी सवारी चालक',
  'हलुका सवारी चालक',
  'हल्कारा',
  'हुलाकी',
  'कार्यालय सहयोगी'
];
expectedCategories.forEach((cat) => {
  assert(CIVIL_CATEGORIES.includes(cat as any), `1.2 Category present: ${cat}`);
});

// 1.3 Verify every position ID, base salary, maximum grade, and grade rate against specification
const expectedPositions = [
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

expectedPositions.forEach((exp) => {
  const actual = getSelectedPosition(exp.id);
  assert(
    actual.id === exp.id &&
    actual.base === exp.base &&
    actual.gmax === exp.gmax &&
    actual.grate === exp.grate &&
    actual.cat === exp.cat,
    `1.3 Position Record ${exp.id}: ${exp.label} matches exactly`,
    `Expected: base=${exp.base}, gmax=${exp.gmax}, grate=${exp.grate} | Actual: base=${actual.base}, gmax=${actual.gmax}, grate=${actual.grate}`
  );
});

// 1.4 Pension purpose positions with zero grades
['p03', 'p07', 'p09'].forEach((pId) => {
  const pos = getSelectedPosition(pId);
  const res = calculateGradeAllowance(pos.base, pos.grate, 5, pos.gmax);
  assert(res.validGrades === 0 && res.gradeAllowance === 0 && res.salaryAfterGrades === pos.base,
    `1.4 Pension purpose position ${pId} forbids positive grades (remains 0)`
  );
});

// 1.5 Position presets select intended IDs
CIVIL_2083_PRESETS.forEach((preset) => {
  const pos = getSelectedPosition(preset.posId);
  assert(pos.id === preset.posId, `1.5 Preset ${preset.id} selects valid position ${preset.posId}`);
});

// =============================================================================
// 2. FORMULA TESTS (16 Scenarios from Specification)
// =============================================================================

// 2.1 Basic salary only (Section Officer p06: base 48,058, 0 grades)
{
  const r = calculateGradeAllowance(48058, 1602, 0, 8);
  assert(r.salaryAfterGrades === 48058 && r.gradeAllowance === 0, '2.1 Basic salary only');
}

// 2.2 Basic salary plus one grade
{
  const r = calculateGradeAllowance(48058, 1602, 1, 8);
  assert(r.gradeAllowance === 1602 && r.salaryAfterGrades === 48058 + 1602, '2.2 Basic plus one grade');
}

// 2.3 Maximum permitted grades (3 grades example from spec: 3 * 1602 = 4,806 => 52,864)
{
  const r = calculateGradeAllowance(48058, 1602, 3, 8);
  assert(r.gradeAllowance === 4806 && r.salaryAfterGrades === 52864, '2.3 Example from spec: 3 grades = 52,864');
  const maxR = calculateGradeAllowance(48058, 1602, 8, 8);
  assert(maxR.validGrades === 8 && maxR.gradeAllowance === 8 * 1602, '2.3 Maximum grades clamped at 8');
  const clampedR = calculateGradeAllowance(48058, 1602, 100, 8);
  assert(clampedR.validGrades === 8, '2.3 Excessive grade clamped at max');
}

// 2.4 Mahangi allowance enabled (Rs. 5,000) and disabled (0)
{
  const enabled = calculateMonthlyAllowances({
    base: 48058,
    salaryAfterGrades: 48058,
    hasInflation: true,
    hasIncentive: false,
    hasRemote: false,
    remoteRate: 0,
    localAllowance: 0,
    transportAllowance: 0,
    telephoneAllowance: 0,
    housingAllowance: 0,
    positionAllowance: 0,
  });
  assert(enabled.inflationAllowance === 5000, '2.4 Mahangi allowance enabled = 5000');

  const disabled = calculateMonthlyAllowances({
    base: 48058,
    salaryAfterGrades: 48058,
    hasInflation: false,
    hasIncentive: false,
    hasRemote: false,
    remoteRate: 0,
    localAllowance: 0,
    transportAllowance: 0,
    telephoneAllowance: 0,
    housingAllowance: 0,
    positionAllowance: 0,
  });
  assert(disabled.inflationAllowance === 0, '2.4 Mahangi allowance disabled = 0');
}

// 2.5 Incentive allowance calculated on basic salary B (not M)
{
  const B = 48058;
  const M = 52864; // with grades
  const r = calculateMonthlyAllowances({
    base: B,
    salaryAfterGrades: M,
    hasInflation: false,
    hasIncentive: true,
    hasRemote: false,
    remoteRate: 0,
    localAllowance: 0,
    transportAllowance: 0,
    telephoneAllowance: 0,
    housingAllowance: 0,
    positionAllowance: 0,
  });
  const expectedIncentive = Math.round(B * 0.10); // 4806
  assert(r.incentiveAllowance === expectedIncentive && r.incentiveAllowance !== Math.round(M * 0.10),
    '2.5 Incentive allowance is exactly 10% of B (4,806) not M (5,286)',
    `Actual: ${r.incentiveAllowance}`
  );
}

// 2.6 Remote allowance for all 5 categories
const catRates = [
  { cat: 'ka', rate: 10000, cap: 50000 },
  { cat: 'kha', rate: 8080, cap: 40000 },
  { cat: 'ga', rate: 6000, cap: 30000 },
  { cat: 'gha', rate: 4000, cap: 20000 },
  { cat: 'nga', rate: 2000, cap: 10000 },
];
catRates.forEach((c) => {
  const r = calculateMonthlyAllowances({
    base: 48058,
    salaryAfterGrades: 48058,
    hasInflation: false,
    hasIncentive: false,
    hasRemote: true,
    remoteRate: c.rate,
    localAllowance: 0,
    transportAllowance: 0,
    telephoneAllowance: 0,
    housingAllowance: 0,
    positionAllowance: 0,
  });
  const exempt = calculateRemoteExemption(r.remoteAllowance, c.cap);
  assert(r.remoteAllowance === c.rate && exempt === c.cap,
    `2.6 Remote category ${c.cat} rate=${c.rate}, exemption cap=${c.cap}`
  );
});

// 2.7 Manually entered allowances
{
  const r = calculateMonthlyAllowances({
    base: 48058,
    salaryAfterGrades: 48058,
    hasInflation: false,
    hasIncentive: false,
    hasRemote: false,
    remoteRate: 0,
    localAllowance: 1500,
    transportAllowance: 2000,
    telephoneAllowance: 1000,
    housingAllowance: 3000,
    positionAllowance: 2500,
  });
  const sum = 1500 + 2000 + 1000 + 3000 + 2500;
  assert(r.monthlyAllowancesTotal === sum && r.monthlyGrossBase === 48058 + sum,
    '2.7 All custom allowances summed properly',
    `Sum: ${r.monthlyAllowancesTotal}`
  );
}

// 2.8 Festival bonus enabled and disabled
{
  const M = 52864;
  const outEnabled = computeCivilSalary({
    posId: 'p06',
    grades: 3,
    employmentType: 'permanent',
    district: 'काठमाडौँ',
    hasInflation: false,
    hasIncentive: false,
    hasRemote: false,
    hasFestival: true,
    hasDress: false,
    period: 'yearly',
  });
  assert(outEnabled.festivalBonus === M, '2.8 Festival bonus enabled = M (52,864)');

  const outDisabled = computeCivilSalary({
    posId: 'p06',
    grades: 3,
    employmentType: 'permanent',
    district: 'काठमाडौँ',
    hasInflation: false,
    hasIncentive: false,
    hasRemote: false,
    hasFestival: false,
    hasDress: false,
    period: 'yearly',
  });
  assert(outDisabled.festivalBonus === 0, '2.8 Festival bonus disabled = 0');
}

// 2.9 Dress allowance enabled and disabled
{
  const outEnabled = computeCivilSalary({
    posId: 'p06',
    grades: 0,
    employmentType: 'permanent',
    district: 'काठमाडौँ',
    hasInflation: false,
    hasIncentive: false,
    hasRemote: false,
    hasFestival: false,
    hasDress: true,
    period: 'yearly',
  });
  assert(outEnabled.dressAllowance === 10000, '2.9 Dress allowance enabled = 10,000');

  const outDisabled = computeCivilSalary({
    posId: 'p06',
    grades: 0,
    employmentType: 'permanent',
    district: 'काठमाडौँ',
    hasInflation: false,
    hasIncentive: false,
    hasRemote: false,
    hasFestival: false,
    hasDress: false,
    period: 'yearly',
  });
  assert(outDisabled.dressAllowance === 0, '2.9 Dress allowance disabled = 0');
}

// 2.10 Permanent versus contract employee deductions
{
  const perm = computeCivilSalary({
    posId: 'p06',
    grades: 0,
    employmentType: 'permanent',
    district: 'काठमाडौँ',
    hasInflation: false,
    hasIncentive: false,
    hasRemote: false,
    hasFestival: false,
    hasDress: false,
    period: 'monthly',
  });
  const expectedPF = Math.round(48058 * 0.10); // 4806
  assert(perm.monthlyPF === expectedPF && perm.monthlyInsurance === 400 && perm.govtPF === expectedPF && perm.govtInsurance === 400,
    '2.10 Permanent employee has 10% PF and 400 insurance plus govt match'
  );

  const contract = computeCivilSalary({
    posId: 'p06',
    grades: 0,
    employmentType: 'contract',
    district: 'काठमाडौँ',
    hasInflation: false,
    hasIncentive: false,
    hasRemote: false,
    hasFestival: false,
    hasDress: false,
    period: 'monthly',
  });
  assert(contract.monthlyPF === 0 && contract.monthlyInsurance === 0 && contract.govtPF === 0 && contract.govtInsurance === 0,
    '2.10 Contract employee has 0 PF and 0 insurance deductions/contributions'
  );
}

// 2.11 Zero taxable income
{
  const zeroTax = computeProgressiveTax(0);
  assert(zeroTax === 0, '2.11 Zero taxable income yields 0 tax');
}

// 2.12 Progressive tax boundaries: 10L, 15L, 25L, 40L
{
  // Boundary 1: Below 10L
  const t999 = computeProgressiveTax(999999);
  assert(t999 === Math.round(999999 * 0.01), '2.12 Tax below 10L (1%)');

  // Boundary 2: Exactly 10L
  const t10L = computeProgressiveTax(1000000);
  assert(t10L === 10000, '2.12 Tax at 10L is 10,000 (1% of 10L)');

  // Boundary 3: Exactly 15L (10,000 + 50,000 = 60,000)
  const t15L = computeProgressiveTax(1500000);
  assert(t15L === 60000, '2.12 Tax at 15L is 60,000 (10k + 10% of 5L)');

  // Boundary 4: Exactly 25L (60,000 + 2,00,000 = 2,60,000)
  const t25L = computeProgressiveTax(2500000);
  assert(t25L === 260000, '2.12 Tax at 25L is 260,000 (60k + 20% of 10L)');

  // Boundary 5: Exactly 40L (2,60,000 + 4,05,000 = 6,65,000)
  const t40L = computeProgressiveTax(4000000);
  assert(t40L === 665000, '2.12 Tax at 40L is 665,000 (260k + 27% of 15L)');

  // Above 40L: 50L (6,65,000 + 29% of 10L = 665k + 290k = 9,55,000)
  const t50L = computeProgressiveTax(5000000);
  assert(t50L === 955000, '2.12 Tax at 50L is 955,000');
}

// 2.13 Monthly, half-monthly, and yearly conversions
{
  const half = computeCivilSalary({
    posId: 'p06',
    grades: 0,
    employmentType: 'permanent',
    district: 'काठमाडौँ',
    hasInflation: true,
    hasIncentive: true,
    hasRemote: false,
    hasFestival: true,
    hasDress: true,
    period: 'half-monthly',
  });
  const month = computeCivilSalary({
    posId: 'p06',
    grades: 0,
    employmentType: 'permanent',
    district: 'काठमाडौँ',
    hasInflation: true,
    hasIncentive: true,
    hasRemote: false,
    hasFestival: true,
    hasDress: true,
    period: 'monthly',
  });
  const year = computeCivilSalary({
    posId: 'p06',
    grades: 0,
    employmentType: 'permanent',
    district: 'काठमाडौँ',
    hasInflation: true,
    hasIncentive: true,
    hasRemote: false,
    hasFestival: true,
    hasDress: true,
    period: 'yearly',
  });

  // Check recurring gross consistency
  assert(Math.abs(month.monthlyGrossBase * 0.5 - (half.monthlyGrossBase * 0.5)) < 1,
    '2.13 Half-monthly base is half of monthly base'
  );
  assert(Math.abs(month.monthlyGrossBase * 12 - (year.monthlyGrossBase * 12)) < 1,
    '2.13 Annual recurring base is 12x monthly base'
  );
  assert(year.periodGross === year.annualGross,
    '2.13 Yearly period gross equals calculated annual gross'
  );
}

// 2.14 Employee PF plus matching government PF
{
  const res = computeCivilSalary({
    posId: 'p01',
    grades: 2,
    employmentType: 'permanent',
    district: 'काठमाडौँ',
    hasInflation: true,
    hasIncentive: true,
    hasRemote: false,
    hasFestival: false,
    hasDress: false,
    period: 'monthly',
  });
  assert(res.periodPF === res.govtPF, '2.14 Employee PF matches Government PF');
  assert(res.chartData.combinedPF === res.periodPF * 2, '2.14 Combined PF is employee PF + govt PF');
}

// 2.15 Net salary and government package calculations
{
  const res = computeCivilSalary({
    posId: 'p08',
    grades: 3,
    employmentType: 'permanent',
    district: 'हुम्ला',
    hasInflation: true,
    hasIncentive: true,
    hasRemote: true,
    hasFestival: true,
    hasDress: true,
    period: 'monthly',
  });
  const expectedNet = res.periodGross - res.periodPF - res.periodInsurance - res.periodTax;
  assert(res.netSalary === expectedNet, '2.15 Net salary = Period Gross - PF - Ins - Tax');
  const expectedGovtPkg = res.periodGross + res.govtPF + res.govtInsurance;
  assert(res.governmentPackage === expectedGovtPkg, '2.15 Government Package = Period Gross + Govt PF + Govt Ins');
}

// 2.16 Invalid, blank, negative, and nonnumeric custom allowance inputs
{
  assert(safeParseAmount('') === 0, '2.16 Blank allowance parsed to 0');
  assert(safeParseAmount(undefined) === 0, '2.16 Undefined allowance parsed to 0');
  assert(safeParseAmount(-500) === 0, '2.16 Negative allowance parsed to 0');
  assert(safeParseAmount('abc') === 0, '2.16 Nonnumeric allowance parsed to 0');
  assert(safeParseAmount('3500') === 3500, '2.16 Valid string allowance parsed to number');
}

// =============================================================================
// 3. PERIOD CONSISTENCY & CHART TESTS
// =============================================================================

{
  const res = computeCivilSalary({
    posId: 'p06',
    grades: 2,
    employmentType: 'permanent',
    district: 'ताप्लेजुङ',
    hasInflation: true,
    hasIncentive: true,
    hasRemote: true,
    hasFestival: true,
    hasDress: true,
    period: 'monthly',
  });

  // Chart series match calculation results
  assert(res.chartData.netSalary === res.netSalary, '3.1 Chart net salary matches result');
  assert(res.chartData.grossSalary === res.periodGross, '3.1 Chart gross salary matches result');
  assert(res.chartData.governmentPackage === res.governmentPackage, '3.1 Chart govt package matches result');
  assert(res.chartData.incomeTax === res.periodTax, '3.1 Chart tax matches result');
  assert(res.chartData.combinedPF === res.periodPF + res.govtPF, '3.1 Chart combined PF is combined');
  assert(res.chartData.combinedInsurance === res.periodInsurance + res.govtInsurance, '3.1 Chart combined insurance is combined');
}

console.log('----------------------------------------------------');
const passedCount = results.filter((r) => r.passed).length;
const failedCount = results.filter((r) => !r.passed).length;
console.log(`Test Execution Finished: ${passedCount} passed, ${failedCount} failed (${results.length} total tests)`);

if (failedCount > 0) {
  process.exit(1);
} else {
  console.log('ALL TESTS PASSED SUCCESSFULLY! ✅');
}
