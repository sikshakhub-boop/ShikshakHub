import React, { useState, useMemo } from 'react';
import {
  Wallet,
  Printer,
  ChevronDown,
  Info,
  FileText,
  CheckCircle2,
  HelpCircle,
  Plus,
  Minus,
  BarChart3,
  Copy,
  Check,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { TEACHER_SALARY_TIERS } from '../../data/resourcesData';
import { EDCU_OFFICES } from '../../data/edcuDirectoryData';
import { ToolsInternalNav } from '../ToolsInternalNav';

interface TeacherSalaryCalculatorPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

// Preset Quick Selection Shortcuts
interface PresetChoice {
  id: string;
  labelNp: string;
  labelEn: string;
  levelKey: 'secondary' | 'lower_secondary' | 'primary' | 'ecd' | 'helper';
  typeKey: 'permanent' | 'rahat' | 'contract' | 'grant' | 'ecd' | 'helper';
  rankKey: 'first' | 'second' | 'third' | 'ungraded';
  grades: number;
}

const PRESET_CHOICES: PresetChoice[] = [
  { id: 'sec_1', labelNp: 'मावि - स्थायी प्रथम', labelEn: 'Secondary - Permanent 1st', levelKey: 'secondary', typeKey: 'permanent', rankKey: 'first', grades: 3 },
  { id: 'sec_grant', labelNp: 'मावि - अनुदान', labelEn: 'Secondary - Grant', levelKey: 'secondary', typeKey: 'grant', rankKey: 'third', grades: 0 },
  { id: 'lsec_rahat', labelNp: 'निमावि - राहत', labelEn: 'Lower Sec - Rahat', levelKey: 'lower_secondary', typeKey: 'rahat', rankKey: 'third', grades: 0 },
  { id: 'lsec_contract', labelNp: 'निमावि - करार', labelEn: 'Lower Sec - Contract', levelKey: 'lower_secondary', typeKey: 'contract', rankKey: 'third', grades: 0 },
  { id: 'pri_3', labelNp: 'प्रावि - स्थायी तृतीय', labelEn: 'Primary - Permanent 3rd', levelKey: 'primary', typeKey: 'permanent', rankKey: 'third', grades: 0 },
  { id: 'ecd_helper', labelNp: 'बालविकास सहयोगी', labelEn: 'ECD Helper', levelKey: 'ecd', typeKey: 'ecd', rankKey: 'ungraded', grades: 0 },
  { id: 'school_helper', labelNp: 'विद्यालय सहयोगी', labelEn: 'School Helper', levelKey: 'helper', typeKey: 'helper', rankKey: 'ungraded', grades: 0 },
  { id: 'sec_teaching_grant', labelNp: 'मावि - शिक्षण अनुदान', labelEn: 'Secondary - Teaching Grant', levelKey: 'secondary', typeKey: 'grant', rankKey: 'second', grades: 0 },
];

// Pure Translations
const LEVEL_NAMES = {
  primary: { np: 'प्राथमिक तह', en: 'Primary Level' },
  lower_secondary: { np: 'निम्न माध्यमिक तह', en: 'Lower Secondary Level' },
  secondary: { np: 'माध्यमिक तह', en: 'Secondary Level' },
  ecd: { np: 'बालविकास सहयोगी', en: 'ECD Helper' },
  helper: { np: 'विद्यालय सहयोगी', en: 'School Helper' },
};

const TYPE_NAMES = {
  permanent: { np: 'स्थायी', en: 'Permanent' },
  rahat: { np: 'राहत', en: 'Rahat' },
  contract: { np: 'करार', en: 'Contract' },
  grant: { np: 'अनुदान', en: 'Grant' },
  ecd: { np: 'बालविकास', en: 'ECD' },
  helper: { np: 'विद्यालय सहयोगी', en: 'School Staff' },
};

const RANK_NAMES = {
  first: { np: 'प्रथम श्रेणी', en: 'First Class' },
  second: { np: 'द्वितीय श्रेणी', en: 'Second Class' },
  third: { np: 'तृतीय श्रेणी', en: 'Third Class' },
  ungraded: { np: 'श्रेणीविहीन', en: 'Ungraded' },
};

// Leave Benefits Data
const TEACHER_LEAVES = [
  { icon: '🥳', nameNp: 'भैपरी आउने बिदा', nameEn: 'Casual Leave', daysNp: 'वर्षमा ६ दिन', daysEn: '6 days / year' },
  { icon: '🎪', nameNp: 'पर्व बिदा', nameEn: 'Festival Leave', daysNp: 'वर्षमा ६ दिन', daysEn: '6 days / year' },
  { icon: '🤒', nameNp: 'बिरामी बिदा', nameEn: 'Sick Leave', daysNp: 'वर्षमा १२ दिन', daysEn: '12 days / year' },
  { icon: '🍼', nameNp: 'सुत्केरी बिदा', nameEn: 'Maternity Leave', daysNp: '९८ दिन', daysEn: '98 days' },
  { icon: '👶', nameNp: 'पितृत्व बिदा', nameEn: 'Paternity Leave', daysNp: '१५ दिन', daysEn: '15 days' },
  { icon: '🕯️', nameNp: 'काजक्रिया बिदा', nameEn: 'Mourning Leave', daysNp: 'वर्षमा १५ दिन', daysEn: '15 days / year' },
  { icon: '📚', nameNp: 'अध्ययन बिदा', nameEn: 'Study Leave', daysNp: '३ वर्ष सम्म', daysEn: 'Up to 3 years' },
  { icon: '⏸️', nameNp: 'असाधारण बिदा', nameEn: 'Extraordinary Leave', daysNp: '१ वर्ष/पटक', daysEn: '1 year / term' },
];

// Helper to convert numbers to Nepali Digits
const toNepaliDigits = (numStr: string | number): string => {
  const nepaliDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  return String(numStr).replace(/[0-9]/g, (w) => nepaliDigits[Number(w)]);
};

export const TeacherSalaryCalculatorPage: React.FC<TeacherSalaryCalculatorPageProps> = ({
  language,
  onNavigate,
}) => {
  // Preset Selection
  const [activePreset, setActivePreset] = useState<string>('pri_3');

  // Core Form Controls
  const [selectedLevelKey, setSelectedLevelKey] = useState<'secondary' | 'lower_secondary' | 'primary' | 'ecd' | 'helper'>('primary');
  const [selectedTypeKey, setSelectedTypeKey] = useState<'permanent' | 'rahat' | 'contract' | 'grant' | 'ecd' | 'helper'>('permanent');
  const [selectedRankKey, setSelectedRankKey] = useState<'first' | 'second' | 'third' | 'ungraded'>('third');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('edcu-kathmandu');
  const [gradeCount, setGradeCount] = useState<number>(0);

  // Period View State (Monthly, Quarterly, Annual)
  const [periodView, setPeriodView] = useState<'monthly' | 'quarterly' | 'annual'>('monthly');

  // Allowances Checklist + Custom Input Amounts
  const [hasHeadmaster, setHasHeadmaster] = useState<boolean>(false);
  const [headmasterAmountInput, setHeadmasterAmountInput] = useState<number>(1500);

  const [hasDashain, setHasDashain] = useState<boolean>(true);

  const [hasDress, setHasDress] = useState<boolean>(false);
  const [dressAmountAnnualInput, setDressAmountAnnualInput] = useState<number>(10000);

  const [hasRemote, setHasRemote] = useState<boolean>(false);
  const [remoteAmountInput, setRemoteAmountInput] = useState<number>(2000);

  const [hasMahangi, setHasMahangi] = useState<boolean>(true);
  const [mahangiAmountInput, setMahangiAmountInput] = useState<number>(5000);

  const [hasIncentive, setHasIncentive] = useState<boolean>(true);

  const [hasLocal, setHasLocal] = useState<boolean>(false);
  const [localAmountInput, setLocalAmountInput] = useState<number>(0);

  const [hasTechnical, setHasTechnical] = useState<boolean>(false);
  const [technicalAmountInput, setTechnicalAmountInput] = useState<number>(2000);

  // Custom Deductions
  const [citDeductionInput, setCitDeductionInput] = useState<number>(0);

  // Collapsible Leave Box State
  const [showLeavesBox, setShowLeavesBox] = useState<boolean>(true);

  // Toast Notification
  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);

  // Apply Preset
  const handleApplyPreset = (preset: PresetChoice) => {
    setActivePreset(preset.id);
    setSelectedLevelKey(preset.levelKey);
    setSelectedTypeKey(preset.typeKey);
    setSelectedRankKey(preset.rankKey);
    setGradeCount(preset.grades);
  };

  // Base Salary Calculation based on Level & Rank
  const { baseSalary, gradeRate, maxGrades, rankLabel, levelLabel } = useMemo(() => {
    if (selectedLevelKey === 'ecd') {
      return {
        baseSalary: 17000,
        gradeRate: 0,
        maxGrades: 0,
        rankLabel: RANK_NAMES['ungraded'][language],
        levelLabel: LEVEL_NAMES['ecd'][language],
      };
    }
    if (selectedLevelKey === 'helper') {
      return {
        baseSalary: 20000,
        gradeRate: 500,
        maxGrades: 4,
        rankLabel: RANK_NAMES['ungraded'][language],
        levelLabel: LEVEL_NAMES['helper'][language],
      };
    }

    const tierLevel = TEACHER_SALARY_TIERS.find((t) => t.levelKey === selectedLevelKey) || TEACHER_SALARY_TIERS[2];
    const rankTier = tierLevel.ranks.find((r) => r.rankKey === selectedRankKey) || tierLevel.ranks[2];

    return {
      baseSalary: rankTier.baseSalary,
      gradeRate: rankTier.gradeRate,
      maxGrades: rankTier.maxGrades,
      rankLabel: language === 'np' ? rankTier.rankName : rankTier.rankKey.toUpperCase() + ' Class',
      levelLabel: LEVEL_NAMES[selectedLevelKey][language],
    };
  }, [selectedLevelKey, selectedRankKey, language]);

  // Adjust grade count
  const safeGradeCount = Math.min(gradeCount, maxGrades);

  // Calculation Breakdown
  const totalGradeAmount = safeGradeCount * gradeRate;
  const basicPlusGrade = baseSalary + totalGradeAmount;

  // Monthly Allowances
  const incentiveAmount = hasIncentive ? Math.round(basicPlusGrade * 0.10) : 0;
  const mahangiAmount = hasMahangi ? 2000 : 0;
  const headmasterAmount = hasHeadmaster ? 1500 : 0;
  const remoteAmount = hasRemote ? 2000 : 0;
  const dressAmountMonthly = hasDress ? Math.round(10000 / 12) : 0;
  const localAmount = hasLocal ? (localAmountInput || 0) : 0;
  const technicalAmount = hasTechnical ? 2000 : 0;

  const totalMonthlyGross = basicPlusGrade + incentiveAmount + mahangiAmount + headmasterAmount + remoteAmount + dressAmountMonthly + localAmount + technicalAmount;

  // Monthly Deductions
  const isPFApplicable = selectedTypeKey === 'permanent' || selectedTypeKey === 'rahat';
  const pfEmployeeMonthly = isPFApplicable ? Math.round(baseSalary * 0.10) : 0;
  const insuranceEmployeeMonthly = isPFApplicable ? 400 : 0;
  const citMonthly = citDeductionInput || 0;

  // Tax Estimation
  const taxableGross = totalMonthlyGross - pfEmployeeMonthly - insuranceEmployeeMonthly - citMonthly;
  const incomeTaxMonthly = Math.max(0, Math.round(taxableGross > 45000 ? (taxableGross - 45000) * 0.01 + 407.92 : 407.92));

  const totalMonthlyDeductions = pfEmployeeMonthly + insuranceEmployeeMonthly + citMonthly + incomeTaxMonthly;
  const netMonthlyTakeHome = totalMonthlyGross - totalMonthlyDeductions;

  // Govt Contributions
  const pfGovtMonthly = isPFApplicable ? Math.round(baseSalary * 0.10) : 0;
  const insuranceGovtMonthly = isPFApplicable ? 400 : 0;
  const totalGovtContributionMonthly = pfGovtMonthly + insuranceGovtMonthly;
  const totalGovtPackageMonthly = totalMonthlyGross + totalGovtContributionMonthly;

  // Period Multiplier (Monthly / Quarterly / Annual)
  const periodMultiplier = periodView === 'monthly' ? 1 : periodView === 'quarterly' ? 3 : 12;
  const dashainBonusAnnual = (periodView === 'annual' && hasDashain) ? basicPlusGrade : 0;

  const displayGross = totalMonthlyGross * periodMultiplier + dashainBonusAnnual;
  const displayDeductions = totalMonthlyDeductions * periodMultiplier;
  const displayNet = displayGross - displayDeductions;
  const displayGovtPackage = totalGovtPackageMonthly * periodMultiplier + dashainBonusAnnual;

  const displayPFEmployee = pfEmployeeMonthly * periodMultiplier;
  const displayInsuranceEmployee = insuranceEmployeeMonthly * periodMultiplier;
  const displayTax = incomeTaxMonthly * periodMultiplier;
  const displayPFGovt = pfGovtMonthly * periodMultiplier;
  const displayInsuranceGovt = insuranceGovtMonthly * periodMultiplier;

  // Formatting Number Helper
  const fmtNum = (val: number): string => {
    const formatted = val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return language === 'np' ? toNepaliDigits(formatted) : formatted;
  };

  const fmtInt = (val: number): string => {
    const formatted = Math.round(val).toLocaleString('en-US');
    return language === 'np' ? toNepaliDigits(formatted) : formatted;
  };

  const currencySymbol = language === 'np' ? 'रु.' : 'Rs.';

  // Construct Header Title
  const typeLabel = TYPE_NAMES[selectedTypeKey][language];
  const gradeLabel = language === 'np' ? `${toNepaliDigits(safeGradeCount)} ग्रेड` : `${safeGradeCount} Grades`;
  const headerSubtitle = language === 'np' ? 'तलव तथा सेवा सुविधा विवरण' : 'Salary & Service Benefits Breakdown';

  const fullTitleText = `${levelLabel} (${typeLabel} • ${rankLabel} • ${gradeLabel}): ${headerSubtitle}`;

  // Find District Object
  const currentDistrictObj = EDCU_OFFICES.find((d) => d.id === selectedDistrict) || EDCU_OFFICES[0];
  const districtName = language === 'np' ? `${currentDistrictObj.districtNp} (${currentDistrictObj.provinceNp})` : `${currentDistrictObj.districtEn} (${currentDistrictObj.provinceEn})`;

  // Copy Slip Handler
  const showCopyToast = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedNotification(label);
    setTimeout(() => setCopiedNotification(null), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  // Salary Slip Raw Text
  const salarySlipText = `
=== ${language === 'np' ? 'शिक्षक तलब तथा सेवा सुविधा विवरण' : 'Teacher Salary & Benefits Details'} (SikshakHub) ===
${fullTitleText}
${language === 'np' ? 'जिल्ला' : 'District'}: ${districtName}
------------------------------------------------
${language === 'np' ? 'हात्मा आउने खुद (Net Pay)' : 'Net Take-Home Pay'}: ${currencySymbol} ${fmtNum(displayNet)}
${language === 'np' ? 'कुल तलब (Gross Earnings)' : 'Gross Earnings'}: ${currencySymbol} ${fmtNum(displayGross)}
${language === 'np' ? 'सरकारी कुल प्याकेज' : 'Total Govt Package'}: ${currencySymbol} ${fmtNum(displayGovtPackage)}
${language === 'np' ? 'कर्मचारी कट्टी (Deductions)' : 'Total Deductions'}: ${currencySymbol} ${fmtNum(displayDeductions)}
  `.trim();

  // Bar Chart Scale
  const maxBarValue = Math.max(displayGovtPackage, displayGross, displayNet, 1000);

  return (
    <div className="w-full bg-[#f4f6fa] dark:bg-slate-950 min-h-screen pb-20 text-slate-900 dark:text-slate-100 font-sans">
      {/* Toast Notification */}
      {copiedNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 dark:bg-slate-800 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-bold">{copiedNotification}</span>
        </div>
      )}

      {/* Hero Banner Header (Exact Unchanged Headings/Descriptions Intact) */}
      <section className="bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <button
                onClick={() => onNavigate('home')}
                className="hover:underline text-slate-300 hover:text-white cursor-pointer"
              >
                {language === 'np' ? 'गृहपृष्ठ' : 'Home'}
              </button>
              <span>/</span>
              <button
                onClick={() => onNavigate('tools')}
                className="hover:underline text-slate-300 hover:text-white cursor-pointer"
              >
                {language === 'np' ? 'निःशुल्क औजारहरू' : 'Free Tools'}
              </button>
              <span>/</span>
              <span className="text-emerald-400 font-bold">
                {language === 'np' ? 'शिक्षक तलब क्याल्कुलेटर २०८१/८२' : 'Teacher Salary Calculator'}
              </span>
            </nav>

            <button
              onClick={() => onNavigate('tools')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-all cursor-pointer"
            >
              ← {language === 'np' ? 'सबै औजारहरूमा फर्कनुहोस्' : 'Back to All Tools'}
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-3">
                <Wallet className="w-4 h-4" />
                <span>
                  {language === 'np' ? 'अन्तिम अपडेट: २०८३/०५/०३ (अद्यावधिक योगदान दर)' : 'Last Updated: 2083/05/03 (Official Rates)'}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {language === 'np'
                  ? 'नेपाल सरकार शिक्षक सेवा आयोग शिक्षकको तलब २०८३'
                  : 'Nepal Government Teacher Salary Calculator 2083'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
                {language === 'np'
                  ? 'तह, श्रेणी, र ग्रेडको आधारमा सरकारी योगदान सहितको तलब विवरण निकाल्नुहोस्।'
                  : 'Calculate base salary, grade increments, allowances, provident fund, tax deductions, and govt contribution package for teachers in Nepal.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{language === 'np' ? 'प्रिन्ट / सेभ' : 'Print Salary Slip'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* PRESET QUICK SELECTION BAR (छिटो छनौट) */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 whitespace-nowrap uppercase tracking-wider">
              {language === 'np' ? 'छिटो छनौट:' : 'Quick Select:'}
            </span>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
              {PRESET_CHOICES.map((preset) => {
                const isSelected = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-400/30'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {language === 'np' ? preset.labelNp : preset.labelEn}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* TWO-COLUMN CALCULATOR GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT FORM PANEL: शिक्षक विवरण छान्नुहोस् */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                <span className="text-lg">⚙️</span>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  {language === 'np' ? 'शिक्षक विवरण छान्नुहोस्' : 'Select Teacher Details'}
                </h2>
              </div>

              {/* 2x2 Grid Form Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1. शिक्षक तह */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    {language === 'np' ? 'शिक्षक तह' : 'Teacher Level'}
                  </label>
                  <select
                    value={selectedLevelKey}
                    onChange={(e) => setSelectedLevelKey(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold"
                  >
                    <option value="primary">{LEVEL_NAMES.primary[language]}</option>
                    <option value="lower_secondary">{LEVEL_NAMES.lower_secondary[language]}</option>
                    <option value="secondary">{LEVEL_NAMES.secondary[language]}</option>
                    <option value="ecd">{LEVEL_NAMES.ecd[language]}</option>
                    <option value="helper">{LEVEL_NAMES.helper[language]}</option>
                  </select>
                </div>

                {/* 2. शिक्षक किसिम */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    {language === 'np' ? 'शिक्षक किसिम' : 'Teacher Type'}
                  </label>
                  <select
                    value={selectedTypeKey}
                    onChange={(e) => setSelectedTypeKey(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold"
                  >
                    <option value="permanent">{TYPE_NAMES.permanent[language]}</option>
                    <option value="rahat">{TYPE_NAMES.rahat[language]}</option>
                    <option value="contract">{TYPE_NAMES.contract[language]}</option>
                    <option value="grant">{TYPE_NAMES.grant[language]}</option>
                    <option value="ecd">{TYPE_NAMES.ecd[language]}</option>
                    <option value="helper">{TYPE_NAMES.helper[language]}</option>
                  </select>
                </div>

                {/* 3. शिक्षक श्रेणी */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    {language === 'np' ? 'शिक्षक श्रेणी' : 'Teacher Class / Rank'}
                  </label>
                  <select
                    value={selectedRankKey}
                    disabled={selectedLevelKey === 'ecd' || selectedLevelKey === 'helper'}
                    onChange={(e) => setSelectedRankKey(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold disabled:opacity-50"
                  >
                    <option value="third">{RANK_NAMES.third[language]}</option>
                    <option value="second">{RANK_NAMES.second[language]}</option>
                    <option value="first">{RANK_NAMES.first[language]}</option>
                    <option value="ungraded">{RANK_NAMES.ungraded[language]}</option>
                  </select>
                </div>

                {/* 4. कार्यरत जिल्ला */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {language === 'np' ? 'कार्यरत जिल्ला' : 'Working District'}
                    </label>
                    <span className="text-slate-400 cursor-help" title="Select working district from 77 districts">
                      <HelpCircle className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <select
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold"
                  >
                    {EDCU_OFFICES.map((office) => (
                      <option key={office.id} value={office.id}>
                        {language === 'np' ? `${office.districtNp} (${office.provinceNp})` : `${office.districtEn} (${office.provinceEn})`}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* GRADE SLIDER & INCREMENT BUTTONS */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <span>{language === 'np' ? `ग्रेड (०-${toNepaliDigits(maxGrades)}):` : `Grade (0-${maxGrades}):`}</span>
                    <span className="text-blue-600 font-black">
                      {language === 'np' ? toNepaliDigits(safeGradeCount) : safeGradeCount}
                    </span>
                  </label>
                  <span className="text-[11px] font-bold text-slate-500">
                    {language === 'np' ? 'दर:' : 'Rate:'} {currencySymbol} {fmtInt(gradeRate)} ({safeGradeCount * gradeRate > 0 ? `+${currencySymbol} ${fmtInt(safeGradeCount * gradeRate)}` : language === 'np' ? '० ग्रेड' : '0 Grade'})
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setGradeCount((prev) => Math.max(0, prev - 1))}
                    disabled={safeGradeCount <= 0}
                    className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-black flex items-center justify-center shrink-0 disabled:opacity-30 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <input
                    type="range"
                    min="0"
                    max={maxGrades || 1}
                    value={safeGradeCount}
                    onChange={(e) => setGradeCount(Number(e.target.value))}
                    disabled={maxGrades === 0}
                    className="w-full accent-blue-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-800 rounded-lg"
                  />

                  <button
                    type="button"
                    onClick={() => setGradeCount((prev) => Math.min(maxGrades, prev + 1))}
                    disabled={safeGradeCount >= maxGrades}
                    className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-black flex items-center justify-center shrink-0 disabled:opacity-30 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* ALLOWANCES & BENEFITS CHECKBOXES + TOOLTIPS */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🎁</span>
                    <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                      {language === 'np' ? 'भत्ता तथा सुविधाहरू' : 'Allowances & Benefits'}
                    </h3>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {language === 'np' ? 'स्थानीय भत्ता बाहेक अन्य चेकबक्स मात्र' : 'Checkboxes with details'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {/* 1. प्रधानाध्यापक भत्ता */}
                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={hasHeadmaster}
                        onChange={(e) => setHasHeadmaster(e.target.checked)}
                        className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                        {language === 'np' ? 'प्रधानाध्यापक भत्ता (रु. १,५००)' : 'Headteacher Allowance (Rs. 1,500)'}
                      </span>
                    </div>
                    <div className="relative group shrink-0">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                        {language === 'np'
                          ? 'प्रधानाध्यापक पदमा कार्यरत शिक्षकलाई तह अनुसार मासिक रु. १,५०० सम्म उपलब्ध गराइने भत्ता।'
                          : 'Monthly allowance of Rs. 1,500 for Headteacher position.'}
                      </div>
                    </div>
                  </label>

                  {/* 2. चाडपर्व भत्ता */}
                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={hasDashain}
                        onChange={(e) => setHasDashain(e.target.checked)}
                        className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                        {language === 'np' ? 'चाडपर्व भत्ता (१ महिना)' : 'Festival Allowance (1 Mo)'}
                      </span>
                    </div>
                    <div className="relative group shrink-0">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                        {language === 'np'
                          ? 'बडादसैँ / चाडपर्व खर्च बापत वर्षमा १ महिनाको सुरु तलब स्केल बराबर पाइने रकम।'
                          : 'Annual festival allowance equal to 1 month base salary.'}
                      </div>
                    </div>
                  </label>

                  {/* 3. पोशाक भत्ता */}
                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={hasDress}
                        onChange={(e) => setHasDress(e.target.checked)}
                        className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                        {language === 'np' ? 'पोशाक भत्ता (वार्षिक रु. १०,०००)' : 'Dress Allowance (Rs. 10,000/yr)'}
                      </span>
                    </div>
                    <div className="relative group shrink-0">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                        {language === 'np'
                          ? 'स्थायी तथा राहत शिक्षकहरूलाई पोसाक बापत वर्षमा एक पटक उपलब्ध गराइने रु. १०,००० भत्ता।'
                          : 'Annual dress allowance of Rs. 10,000 provided once a year.'}
                      </div>
                    </div>
                  </label>

                  {/* 4. दुर्गम क्षेत्र भत्ता */}
                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={hasRemote}
                        onChange={(e) => setHasRemote(e.target.checked)}
                        className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                        {language === 'np' ? 'दुर्गम क्षेत्र भत्ता (रु. २,०००)' : 'Remote Area Allowance (Rs. 2,000)'}
                      </span>
                    </div>
                    <div className="relative group shrink-0">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                        {language === 'np'
                          ? 'नेपाल सरकारले तोकेको भौगोलिक वर्गीकरण अनुसार दुर्गम क्षेत्रमा पाइने मासिक रु. २,००० सम्मको भत्ता।'
                          : 'Monthly remote area allowance of Rs. 2,000 based on geographic region.'}
                      </div>
                    </div>
                  </label>

                  {/* 5. महंगी भत्ता */}
                  <label className="flex items-center justify-between p-3 rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/40 dark:bg-blue-950/30 hover:bg-blue-100/50 dark:hover:bg-blue-900/40 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={hasMahangi}
                        onChange={(e) => setHasMahangi(e.target.checked)}
                        className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-extrabold text-blue-900 dark:text-blue-300 truncate">
                        {language === 'np' ? 'महंगी भत्ता (रु. २,०००)' : 'Dearness Allowance (Rs. 2,000)'}
                      </span>
                    </div>
                    <div className="relative group shrink-0">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                        {language === 'np'
                          ? 'नेपाल सरकारका सबै राष्ट्रसेवक कर्मचारी तथा शिक्षकहरूलाई उपलब्ध गराइने अनिवार्य मासिक रु. २,००० महंगी भत्ता।'
                          : 'Official government monthly dearness allowance of Rs. 2,000.'}
                      </div>
                    </div>
                  </label>

                  {/* 6. प्रोत्साहन भत्ता */}
                  <label className="flex items-center justify-between p-3 rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/40 dark:bg-blue-950/30 hover:bg-blue-100/50 dark:hover:bg-blue-900/40 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={hasIncentive}
                        onChange={(e) => setHasIncentive(e.target.checked)}
                        className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-extrabold text-blue-900 dark:text-blue-300 truncate">
                        {language === 'np' ? 'प्रोत्साहन भत्ता (१०%)' : 'Incentive Allowance (10%)'}
                      </span>
                    </div>
                    <div className="relative group shrink-0">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                        {language === 'np'
                          ? 'शिक्षक प्रोत्साहन नीति अनुसार सुरु तलब र ग्रेड रकमको १०% बराबर पाइने मासिक भत्ता।'
                          : 'Monthly incentive allowance equal to 10% of basic scale plus grade.'}
                      </div>
                    </div>
                  </label>

                  {/* 7. स्थानीय भत्ता (ONLY CUSTOM INPUT FIELD) */}
                  <div className="p-3 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/30 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <input
                        type="checkbox"
                        checked={hasLocal}
                        onChange={(e) => setHasLocal(e.target.checked)}
                        className="w-4 h-4 accent-emerald-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-extrabold text-emerald-950 dark:text-emerald-200 truncate">
                        {language === 'np' ? 'स्थानीय भत्ता' : 'Local Allowance'}
                      </span>
                      <div className="relative group shrink-0">
                        <HelpCircle className="w-3.5 h-3.5 text-emerald-600 hover:text-emerald-700 cursor-pointer" />
                        <div className="absolute left-0 sm:left-auto sm:right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                          {language === 'np'
                            ? 'सम्बन्धित स्थानीय तह (गाउँपालिका/नगरपालिका) ले तोके अनुसारको मासिक स्थानीय भत्ता रकम यहाँ प्रविष्टि गर्नुहोस्।'
                            : 'Enter your local municipality allowance amount as rates vary by local level.'}
                        </div>
                      </div>
                    </div>

                    <input
                      type="number"
                      disabled={!hasLocal}
                      value={localAmountInput || ''}
                      onChange={(e) => setLocalAmountInput(Number(e.target.value))}
                      placeholder={`${currencySymbol} ०`}
                      className="w-24 px-2 py-1 text-xs bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 rounded-lg text-right font-bold disabled:opacity-40 focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  {/* 8. प्राविधिक भत्ता */}
                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={hasTechnical}
                        onChange={(e) => setHasTechnical(e.target.checked)}
                        className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                        {language === 'np' ? 'प्राविधिक भत्ता (रु. २,०००)' : 'Technical Allowance (Rs. 2,000)'}
                      </span>
                    </div>
                    <div className="relative group shrink-0">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                        {language === 'np'
                          ? 'प्राविधिक तथा व्यावसायिक विषय अध्यापन गराउने शिक्षकहरूका लागि उपलब्ध गराइने मासिक रु. २,००० प्राविधिक भत्ता।'
                          : 'Monthly technical allowance of Rs. 2,000 for technical subject teachers.'}
                      </div>
                    </div>
                  </label>
                </div>


              </div>

              {/* TEACHER LEAVE BENEFITS SUMMARY BOX (शिक्षक बिदा सुविधा) */}
              <div className="pt-2">
                <div
                  onClick={() => setShowLeavesBox(!showLeavesBox)}
                  className="flex items-center justify-between p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/80 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">📅</span>
                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-blue-950 dark:text-blue-200">
                        {language === 'np' ? 'शिक्षक बिदा सुविधा' : 'Teacher Leave Quotas'} <span className="text-[10px] font-normal text-slate-500 dark:text-slate-400">({language === 'np' ? 'स्रोत: शिक्षा नियमावली, २०५९' : 'Education Rules 2059'})</span>
                      </h4>
                    </div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-blue-600 transition-transform ${showLeavesBox ? 'rotate-180' : ''}`} />
                </div>

                {showLeavesBox && (
                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs animate-in fade-in duration-200">
                    {TEACHER_LEAVES.map((item, index) => (
                      <div
                        key={index}
                        className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-col justify-between"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm">{item.icon}</span>
                          <span className="font-bold text-[11px] text-slate-800 dark:text-slate-200 line-clamp-1">
                            {language === 'np' ? item.nameNp : item.nameEn}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] font-black text-blue-600 dark:text-blue-400">
                          {language === 'np' ? item.daysNp : item.daysEn}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: DYNAMIC SALARY DISPLAY & BREAKDOWN */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              {/* HEADER WITH TITLE & PERIOD TOGGLES */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-snug">
                    {fullTitleText}
                  </h3>
                </div>

                {/* PERIOD TOGGLES (मासिक, त्रैमासिक, वार्षिक) */}
                <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPeriodView('monthly')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      periodView === 'monthly'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {language === 'np' ? 'मासिक' : 'Monthly'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPeriodView('quarterly')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      periodView === 'quarterly'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {language === 'np' ? 'त्रैमासिक' : 'Quarterly'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPeriodView('annual')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      periodView === 'annual'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {language === 'np' ? 'वार्षिक' : 'Annual'}
                  </button>
                </div>
              </div>

              {/* 3 HIGHLIGHT KPI CARDS (FIXED: Currency and Amount Displayed in ONE SINGLE LINE!) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* 1. हात्मा आउने (Net) */}
                <div className="p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 flex flex-col justify-between min-h-[105px]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    {language === 'np' ? 'हात्मा आउने (Net)' : 'Take-Home (Net)'}
                  </span>
                  <div className="mt-2 flex items-baseline flex-nowrap whitespace-nowrap overflow-hidden text-ellipsis font-black text-emerald-600 dark:text-emerald-300 tracking-tight">
                    <span className="text-sm sm:text-base font-bold mr-1 shrink-0">{currencySymbol}</span>
                    <span className="text-lg sm:text-xl md:text-2xl truncate">{fmtNum(displayNet)}</span>
                  </div>
                </div>

                {/* 2. कुल तलब (Gross) */}
                <div className="p-4 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-300 dark:border-blue-800 text-blue-900 dark:text-blue-200 flex flex-col justify-between min-h-[105px]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                    {language === 'np' ? 'कुल तलब (Gross)' : 'Gross Earnings'}
                  </span>
                  <div className="mt-2 flex items-baseline flex-nowrap whitespace-nowrap overflow-hidden text-ellipsis font-black text-blue-600 dark:text-blue-300 tracking-tight">
                    <span className="text-sm sm:text-base font-bold mr-1 shrink-0">{currencySymbol}</span>
                    <span className="text-lg sm:text-xl md:text-2xl truncate">{fmtNum(displayGross)}</span>
                  </div>
                </div>

                {/* 3. सरकारी कुल प्याकेज */}
                <div className="p-4 rounded-2xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-300 dark:border-purple-800 text-purple-900 dark:text-purple-200 flex flex-col justify-between min-h-[105px]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
                    {language === 'np' ? 'सरकारी कुल प्याकेज' : 'Total Govt Package'}
                  </span>
                  <div className="mt-2 flex items-baseline flex-nowrap whitespace-nowrap overflow-hidden text-ellipsis font-black text-purple-600 dark:text-purple-300 tracking-tight">
                    <span className="text-sm sm:text-base font-bold mr-1 shrink-0">{currencySymbol}</span>
                    <span className="text-lg sm:text-xl md:text-2xl truncate">{fmtNum(displayGovtPackage)}</span>
                  </div>
                </div>
              </div>

              {/* DETAILED BREAKDOWN LIST (विस्तृत तलब तथा कट्टी विवरण) */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm">📋</span>
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                    {language === 'np' ? 'विस्तृत तलब तथा कट्टी विवरण' : 'Detailed Salary & Deduction Breakdown'}
                  </h4>
                </div>

                {/* EARNINGS SECTION */}
                <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                  <p className="font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5 pb-2 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-emerald-600">+</span>
                    <span>{language === 'np' ? 'आम्दानी तथा भत्ता (Gross Earnings)' : 'Gross Earnings'}</span>
                  </p>

                  <div className="flex justify-between py-1">
                    <span className="text-slate-600 dark:text-slate-400 font-medium">{language === 'np' ? 'आधार तलब:' : 'Base Salary:'}</span>
                    <span className="font-bold">{currencySymbol} {fmtInt(baseSalary * periodMultiplier)}</span>
                  </div>

                  {totalGradeAmount > 0 && (
                    <div className="flex justify-between py-1">
                      <span className="text-slate-600 dark:text-slate-400 font-medium">
                        {language === 'np' ? `ग्रेड रकम (${toNepaliDigits(safeGradeCount)} वटा):` : `Grade Amount (${safeGradeCount}):`}
                      </span>
                      <span className="font-bold">{currencySymbol} {fmtInt(totalGradeAmount * periodMultiplier)}</span>
                    </div>
                  )}

                  {hasIncentive && (
                    <div className="flex justify-between py-1">
                      <span className="text-slate-600 dark:text-slate-400 font-medium">{language === 'np' ? 'प्रोत्साहन भत्ता (१०%):' : 'Incentive Allowance (10%):'}</span>
                      <span className="font-bold">{currencySymbol} {fmtInt(incentiveAmount * periodMultiplier)}</span>
                    </div>
                  )}

                  {hasMahangi && (
                    <div className="flex justify-between py-1">
                      <span className="text-slate-600 dark:text-slate-400 font-medium">{language === 'np' ? 'महंगी भत्ता:' : 'Dearness Allowance:'}</span>
                      <span className="font-bold">{currencySymbol} {fmtInt(mahangiAmount * periodMultiplier)}</span>
                    </div>
                  )}

                  {hasHeadmaster && (
                    <div className="flex justify-between py-1">
                      <span className="text-slate-600 dark:text-slate-400 font-medium">{language === 'np' ? 'प्रधानाध्यापक भत्ता:' : 'Headteacher Allowance:'}</span>
                      <span className="font-bold">{currencySymbol} {fmtInt(headmasterAmount * periodMultiplier)}</span>
                    </div>
                  )}

                  {hasDress && (
                    <div className="flex justify-between py-1">
                      <span className="text-slate-600 dark:text-slate-400 font-medium">{language === 'np' ? 'पोशाक भत्ता:' : 'Dress Allowance:'}</span>
                      <span className="font-bold">{currencySymbol} {fmtInt(dressAmountMonthly * periodMultiplier)}</span>
                    </div>
                  )}

                  {hasRemote && (
                    <div className="flex justify-between py-1">
                      <span className="text-slate-600 dark:text-slate-400 font-medium">{language === 'np' ? 'दुर्गम क्षेत्र भत्ता:' : 'Remote Allowance:'}</span>
                      <span className="font-bold">{currencySymbol} {fmtInt(remoteAmount * periodMultiplier)}</span>
                    </div>
                  )}

                  {hasLocal && localAmount > 0 && (
                    <div className="flex justify-between py-1">
                      <span className="text-slate-600 dark:text-slate-400 font-medium">{language === 'np' ? 'स्थानीय भत्ता:' : 'Local Allowance:'}</span>
                      <span className="font-bold">{currencySymbol} {fmtInt(localAmount * periodMultiplier)}</span>
                    </div>
                  )}

                  {hasTechnical && (
                    <div className="flex justify-between py-1">
                      <span className="text-slate-600 dark:text-slate-400 font-medium">{language === 'np' ? 'प्राविधिक भत्ता:' : 'Technical Allowance:'}</span>
                      <span className="font-bold">{currencySymbol} {fmtInt(technicalAmount * periodMultiplier)}</span>
                    </div>
                  )}

                  {hasDashain && periodView === 'annual' && (
                    <div className="flex justify-between py-1 text-emerald-700 dark:text-emerald-300 font-bold border-t border-slate-200 dark:border-slate-700/60 pt-1">
                      <span>{language === 'np' ? 'चाडपर्व भत्ता (१ महिना):' : 'Festival Bonus (1 Mo):'}</span>
                      <span>{currencySymbol} {fmtInt(basicPlusGrade)}</span>
                    </div>
                  )}
                </div>

                {/* DEDUCTIONS SECTION */}
                <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                  <p className="font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5 pb-2 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-rose-600">—</span>
                    <span>{language === 'np' ? 'कर्मचारी कट्टी (Deductions)' : 'Deductions'}</span>
                  </p>

                  <div className="flex justify-between py-1 text-rose-600 dark:text-rose-400 font-semibold">
                    <span>{language === 'np' ? 'सञ्चय कोष (कर्मचारी १०%):' : 'Provident Fund (10%):'}</span>
                    <span>-{currencySymbol} {fmtInt(displayPFEmployee)}</span>
                  </div>

                  <div className="flex justify-between py-1 text-rose-600 dark:text-rose-400 font-semibold">
                    <span>{language === 'np' ? 'नागरिक लगानी कोष / बीमा:' : 'CIT / Insurance Contribution:'}</span>
                    <span>-{currencySymbol} {fmtInt(displayInsuranceEmployee + (citMonthly * periodMultiplier))}</span>
                  </div>

                  <div className="flex justify-between py-1 text-rose-600 dark:text-rose-400 font-semibold">
                    <span>{language === 'np' ? 'आयकर (श्रेणीगत दर):' : 'Income Tax:'}</span>
                    <span>-{currencySymbol} {fmtNum(displayTax)}</span>
                  </div>
                </div>

                {/* GOVT CONTRIBUTION SECTION */}
                <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                  <p className="font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5 pb-2 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-purple-600">🏛️</span>
                    <span>{language === 'np' ? 'सरकारी थप योगदान (Government Contribution)' : 'Government Contribution'}</span>
                  </p>

                  <div className="flex justify-between py-1 text-purple-700 dark:text-purple-300 font-semibold">
                    <span>{language === 'np' ? 'सरकारी थप सञ्चय कोष (१०%):' : 'Govt Provident Fund (10%):'}</span>
                    <span>+{currencySymbol} {fmtInt(displayPFGovt)}</span>
                  </div>

                  <div className="flex justify-between py-1 text-purple-700 dark:text-purple-300 font-semibold">
                    <span>{language === 'np' ? 'सरकारी थप बीमा:' : 'Govt Insurance Contribution:'}</span>
                    <span>+{currencySymbol} {fmtInt(displayInsuranceGovt)}</span>
                  </div>
                </div>
              </div>

              {/* ACTION BAR & SOCIAL SHARES */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>{language === 'np' ? 'प्रिन्ट / सेभ' : 'Print / Save PDF'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => showCopyToast(salarySlipText, language === 'np' ? 'तलब विवरण कपी भयो!' : 'Salary Slip Copied!')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{language === 'np' ? 'कपी गर्नुहोस्' : 'Copy Slip'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* COMPARATIVE VISUAL BAR CHART (POLISHED GRAPH SECTION) */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                {language === 'np' ? 'तलब तथा सरकारी कोष तुलनात्मक ग्राफ' : 'Salary & Govt Fund Comparison Graph'}
              </h3>
            </div>

            <span className="text-xs font-extrabold text-slate-500 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
              {periodView === 'monthly' ? (language === 'np' ? 'मासिक' : 'Monthly') : periodView === 'quarterly' ? (language === 'np' ? 'त्रैमासिक' : 'Quarterly') : (language === 'np' ? 'वार्षिक' : 'Annual')}
            </span>
          </div>

          <div className="pt-2">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4 items-end h-72 border-b border-slate-200 dark:border-slate-800 pb-3 px-2">
              {/* Bar 1: Net */}
              <div className="flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[11px] font-black text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                  {currencySymbol} {fmtInt(displayNet)}
                </span>
                <div
                  style={{ height: `${Math.min(100, Math.max(14, (displayNet / maxBarValue) * 100))}%` }}
                  className="w-full max-w-[48px] bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-2xl transition-all duration-500 shadow-md group-hover:scale-105"
                />
                <span className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300 text-center line-clamp-1">
                  {language === 'np' ? 'हात्मा आउने' : 'Take-Home'}
                </span>
              </div>

              {/* Bar 2: Gross */}
              <div className="flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[11px] font-black text-blue-600 dark:text-blue-400 whitespace-nowrap">
                  {currencySymbol} {fmtInt(displayGross)}
                </span>
                <div
                  style={{ height: `${Math.min(100, Math.max(14, (displayGross / maxBarValue) * 100))}%` }}
                  className="w-full max-w-[48px] bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-2xl transition-all duration-500 shadow-md group-hover:scale-105"
                />
                <span className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300 text-center line-clamp-1">
                  {language === 'np' ? 'कुल तलब' : 'Gross Pay'}
                </span>
              </div>

              {/* Bar 3: Total Package */}
              <div className="flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[11px] font-black text-purple-600 dark:text-purple-400 whitespace-nowrap">
                  {currencySymbol} {fmtInt(displayGovtPackage)}
                </span>
                <div
                  style={{ height: `${Math.min(100, Math.max(14, (displayGovtPackage / maxBarValue) * 100))}%` }}
                  className="w-full max-w-[48px] bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-2xl transition-all duration-500 shadow-md group-hover:scale-105"
                />
                <span className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300 text-center line-clamp-1">
                  {language === 'np' ? 'सरकारी प्याकेज' : 'Govt Package'}
                </span>
              </div>

              {/* Bar 4: Total PF (20%) */}
              <div className="flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[11px] font-black text-cyan-600 dark:text-cyan-400 whitespace-nowrap">
                  {currencySymbol} {fmtInt(displayPFEmployee + displayPFGovt)}
                </span>
                <div
                  style={{ height: `${Math.min(100, Math.max(10, ((displayPFEmployee + displayPFGovt) / maxBarValue) * 100))}%` }}
                  className="w-full max-w-[48px] bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t-2xl transition-all duration-500 shadow-md group-hover:scale-105"
                />
                <span className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300 text-center line-clamp-1">
                  {language === 'np' ? 'सञ्चय कोष (२०%)' : 'Total PF (20%)'}
                </span>
              </div>

              {/* Bar 5: Tax */}
              <div className="flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[11px] font-black text-rose-600 dark:text-rose-400 whitespace-nowrap">
                  {currencySymbol} {fmtInt(displayTax)}
                </span>
                <div
                  style={{ height: `${Math.min(100, Math.max(8, (displayTax / maxBarValue) * 100))}%` }}
                  className="w-full max-w-[48px] bg-gradient-to-t from-rose-600 to-rose-400 rounded-t-2xl transition-all duration-500 shadow-md group-hover:scale-105"
                />
                <span className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300 text-center line-clamp-1">
                  {language === 'np' ? 'आयकर' : 'Income Tax'}
                </span>
              </div>

              {/* Bar 6: Insurance */}
              <div className="flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[11px] font-black text-amber-600 dark:text-amber-400 whitespace-nowrap">
                  {currencySymbol} {fmtInt(displayInsuranceEmployee + displayInsuranceGovt)}
                </span>
                <div
                  style={{ height: `${Math.min(100, Math.max(8, ((displayInsuranceEmployee + displayInsuranceGovt) / maxBarValue) * 100))}%` }}
                  className="w-full max-w-[48px] bg-gradient-to-t from-amber-600 to-amber-400 rounded-t-2xl transition-all duration-500 shadow-md group-hover:scale-105"
                />
                <span className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300 text-center line-clamp-1">
                  {language === 'np' ? 'कुल बीमा' : 'Insurance'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* OFFICIAL SALARY SCALE REFERENCE TABLE 2081/82 */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {language === 'np' ? 'नेपाल सरकार शिक्षक तलब स्केल तालिका (Official Salary Table 2081/82)' : 'Nepal Government Official Teacher Salary Table (2081/82)'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'np' ? 'सबै तह र श्रेणीका शिक्षकहरूको सुरु तलब र ग्रेड दर' : 'Official base scale and grade increment rates for all levels and ranks'}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-extrabold uppercase border-b-2 border-slate-300 dark:border-slate-700">
                  <th className="py-3 px-3">{language === 'np' ? 'शिक्षक तह' : 'Level'}</th>
                  <th className="py-3 px-3">{language === 'np' ? 'श्रेणी (Rank)' : 'Class / Rank'}</th>
                  <th className="py-3 px-3">{language === 'np' ? 'सुरु तलब (Base)' : 'Base Scale'}</th>
                  <th className="py-3 px-3">{language === 'np' ? 'प्रति ग्रेड दर' : 'Grade Rate'}</th>
                  <th className="py-3 px-3">{language === 'np' ? 'अधिकतम ग्रेड सङ्ख्या' : 'Max Grades'}</th>
                  <th className="py-3 px-3">{language === 'np' ? 'अधिकतम ग्रेड रकम' : 'Max Grade Amt'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-semibold text-slate-800 dark:text-slate-200">
                {TEACHER_SALARY_TIERS.flatMap((level) =>
                  level.ranks.map((rank) => (
                    <tr key={`${level.levelKey}-${rank.rankKey}`} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="py-3 px-3 font-bold">{language === 'np' ? level.levelName : level.levelKey.replace('_', ' ').toUpperCase()}</td>
                      <td className="py-3 px-3">{language === 'np' ? rank.rankName : rank.rankKey.toUpperCase()}</td>
                      <td className="py-3 px-3 font-bold text-emerald-700 dark:text-emerald-400">{currencySymbol} {fmtInt(rank.baseSalary)}</td>
                      <td className="py-3 px-3">{currencySymbol} {fmtInt(rank.gradeRate)}</td>
                      <td className="py-3 px-3 font-bold">{language === 'np' ? `${toNepaliDigits(rank.maxGrades)} वटा` : `${rank.maxGrades}`}</td>
                      <td className="py-3 px-3">{currencySymbol} {fmtInt(rank.gradeRate * rank.maxGrades)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* EDUCATIONAL RULES & GUIDES */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
              <Info className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {language === 'np' ? 'शिक्षक तलब allowance र कट्टी सम्बन्धी महत्वपूर्ण जानकारी' : 'Important Rules Regarding Allowances & Deductions'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'np' ? 'शिक्षक सेवा नियमावली र अर्थ मन्त्रालयको नियम अनुसार' : 'According to Education Rules 2059 & Ministry of Finance regulations'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{language === 'np' ? 'कर्मचारी सञ्चय कोष (Provident Fund - १०%)' : 'Provident Fund (10%)'}</span>
              </h3>
              <p>
                {language === 'np'
                  ? 'सरकारी तथा सामुदायिक विद्यालयका शिक्षकहरूको सुरु तलबको १० प्रतिशत रकम कर्मचारी सञ्चय कोषमा कट्टा हुन्छ। उत्ति नै रकम (१०%) सरकारले थप गरी शिक्षकको कोषमा जम्मा गरिदिन्छ।'
                  : '10% of base salary is deducted for Provident Fund, and the Government matches an additional 10%.'}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{language === 'np' ? 'महंगी भत्ता (Dearness Allowance - रु ५,०००)' : 'Dearness Allowance'}</span>
              </h3>
              <p>
                {language === 'np'
                  ? 'नेपाल सरकारले सबै स्थायी तथा राहत शिक्षकहरूलाई स्वीकृत दर अनुसार महंगी भत्ता प्रदान गर्दै आएको छ।'
                  : 'Monthly dearness allowance provided to all eligible teachers.'}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{language === 'np' ? 'चाडपर्व खर्च (Dashain Bonus - १ महिनाको तलब)' : 'Festival Allowance (Dashain Bonus)'}</span>
              </h3>
              <p>
                {language === 'np'
                  ? 'प्रत्येक वर्ष बडादशैँको अवसरमा शिक्षकहरूले १ महिनाको सुरु तलब र ग्रेड बराबरको रकम चाडपर्व खर्च बापत प्राप्त गर्दछन्।'
                  : 'Annual Dashain festival bonus equivalent to 1 month of base salary plus grade.'}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{language === 'np' ? 'नागरिक लगानी कोष (CIT Tax Benefit)' : 'CIT Tax Exemption'}</span>
              </h3>
              <p>
                {language === 'np'
                  ? 'शिक्षकहरूले आफ्नो इच्छा अनुसार CIT मा बचत गर्न सक्दछन्। यसरी बचत गरिएको रकममा नियम अनुसार आयकर छुटको सुविधा पाइन्छ।'
                  : 'Voluntary monthly CIT contribution provides income tax exemptions.'}
              </p>
            </div>
          </div>
        </section>

        {/* INTERNAL CROSS-LINKING TO OTHER FREE TOOLS */}
        <ToolsInternalNav currentToolId="salary" language={language} />
      </div>
    </div>
  );
};
