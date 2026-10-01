import React, { useState } from 'react';
import { TEACHER_SALARY_TIERS } from '../../data/resourcesData';
import {
  Calculator,
  Wallet,
  FileCheck2,
  Calendar,
  Sparkles,
  Download,
  Copy,
  Check,
  RotateCcw,
  ArrowRight,
  TrendingUp,
  Award,
  AlertCircle
} from 'lucide-react';

interface FreeToolsViewProps {
  language?: 'np' | 'en';
  onToast: (msg: string) => void;
}

export const FreeToolsView: React.FC<FreeToolsViewProps> = ({ language = 'np', onToast }) => {
  const [activeTool, setActiveTool] = useState<
    'salary' | 'pension' | 'gpa' | 'lesson_plan' | 'date_converter'
  >('salary');

  // ===================== 1. SALARY CALCULATOR STATE =====================
  const [selectedLevelKey, setSelectedLevelKey] = useState<'secondary' | 'lower_secondary' | 'primary'>('secondary');
  const [selectedRankKey, setSelectedRankKey] = useState<'first' | 'second' | 'third'>('third');
  const [gradeCount, setGradeCount] = useState<number>(3);
  const [includeCit, setIncludeCit] = useState<number>(2000); // Citizen investment trust

  const currentLevelTier = TEACHER_SALARY_TIERS.find((t) => t.levelKey === selectedLevelKey) || TEACHER_SALARY_TIERS[0];
  const currentRankTier = currentLevelTier.ranks.find((r) => r.rankKey === selectedRankKey) || currentLevelTier.ranks[2];

  const basicSalary = currentRankTier.baseSalary;
  const gradeRate = currentRankTier.gradeRate;
  const totalGradeAmount = gradeCount * gradeRate;
  const totalBasicPlusGrade = basicSalary + totalGradeAmount;
  const dearnessAllowance = 2000; // नेपाल सरकार महंगी भत्ता
  const grossMonthlySalary = totalBasicPlusGrade + dearnessAllowance;

  // Deductions
  const pfDeduction = Math.round(basicSalary * 0.1); // कर्मचारी सञ्चय कोष १०%
  const insuranceDeduction = 400; // सावधिक जीवन बीमा
  const totalDeductions = pfDeduction + insuranceDeduction + includeCit;
  const netTakeHomeSalary = grossMonthlySalary - totalDeductions;

  // ===================== 2. PENSION CALCULATOR STATE =====================
  const [pensionServiceYears, setPensionServiceYears] = useState<number>(25);
  const [pensionLastSalary, setPensionLastSalary] = useState<number>(48737);
  // Nepal formula: (Total Service Years * Last Basic Salary) / 50 + medical allowance 10%
  const rawMonthlyPension = Math.round((pensionServiceYears * pensionLastSalary) / 50);
  const medicalAllowance = Math.round(rawMonthlyPension * 0.1);
  const totalMonthlyPension = rawMonthlyPension + medicalAllowance;

  // ===================== 3. GPA CALCULATOR STATE =====================
  const [theoryMarks, setTheoryMarks] = useState<number>(68); // out of 75
  const [practicalMarks, setPracticalMarks] = useState<number>(24); // out of 25

  const calculateSubjectGpa = () => {
    // Check 35% theory requirement (75 * 0.35 = 26.25)
    if (theoryMarks < 26.25 || practicalMarks < 8.75) {
      return { gpa: '0.00', grade: 'NG', remark: 'Non-Graded (सैद्धान्तिकमा न्यूनतम ३५% पुगेन)', color: 'text-rose-600' };
    }
    const total = theoryMarks + practicalMarks; // out of 100
    if (total >= 90) return { gpa: '4.00', grade: 'A+', remark: 'विशिष्ट (Outstanding)', color: 'text-emerald-700' };
    if (total >= 80) return { gpa: '3.60', grade: 'A', remark: 'उत्कृष्ट (Excellent)', color: 'text-emerald-600' };
    if (total >= 70) return { gpa: '3.20', grade: 'B+', remark: 'धेरै राम्रो (Very Good)', color: 'text-blue-600' };
    if (total >= 60) return { gpa: '2.80', grade: 'B', remark: 'राम्रो (Good)', color: 'text-blue-500' };
    if (total >= 50) return { gpa: '2.40', grade: 'C+', remark: 'सन्तोषजनक (Satisfactory)', color: 'text-amber-600' };
    if (total >= 40) return { gpa: '2.00', grade: 'C', remark: 'स्वीकार्य (Acceptable)', color: 'text-amber-700' };
    if (total >= 35) return { gpa: '1.60', grade: 'D', remark: 'आधारभूत (Basic)', color: 'text-orange-600' };
    return { gpa: '0.00', grade: 'NG', remark: 'गैर-वर्गीकृत (Non-Graded)', color: 'text-rose-600' };
  };
  const gpaResult = calculateSubjectGpa();

  // ===================== 4. LESSON PLAN BUILDER STATE =====================
  const [lpGrade, setLpGrade] = useState('कक्षा १० (Grade 10)');
  const [lpSubject, setLpSubject] = useState('अनिवार्य गणित (Compulsory Math)');
  const [lpTopic, setLpTopic] = useState('एकाइ ५: चक्रीय चतुर्भुजका साध्यहरू (Theorems on Cyclic Quadrilateral)');
  const [lpPeriod, setLpPeriod] = useState('४५ मिनेट घण्टी (45 mins)');

  // ===================== 5. AGE & RETIREMENT CALCULATOR =====================
  const [birthYearBS, setBirthYearBS] = useState<number>(2038);
  const [birthMonthBS, setBirthMonthBS] = useState<number>(5);
  const [birthDayBS, setBirthDayBS] = useState<number>(15);
  const retirementYearBS = birthYearBS + 60; // 60-year retirement limit

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-teal-900 via-emerald-950 to-slate-900 text-white rounded-2xl p-6 shadow-sm border border-teal-800/40">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-200 text-xs font-bold border border-teal-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{language === 'np' ? 'निःशुल्क शिक्षक टुल्स' : 'Free Educator Tools & Calculators'}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            {language === 'np' ? 'निःशुल्क शिक्षक टुल्स (Free Tools)' : 'Free Teacher Tools & Calculators'}
          </h2>
          <p className="text-xs md:text-sm text-teal-100/90 leading-relaxed">
            {language === 'np'
              ? 'नेपाल सरकार शिक्षक तलब क्यालकुलेटर २०८१/८२, पेन्सन हिसाब, SEE/NEB अक्षराङ्कन GPA क्यालकुलेटर र दैनिक पाठ योजना जनरेटर।'
              : 'Official teacher salary scale calculator 2081/82, pension projector, letter grading GPA calculator, and daily CDC lesson planner.'}
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xs px-4 py-3 rounded-xl border border-white/10 shrink-0">
          <div className="text-center">
            <span className="block text-2xl font-black text-amber-300 font-mono">100%</span>
            <span className="text-[10px] text-teal-200 uppercase font-semibold tracking-wider">
              {language === 'np' ? 'निःशुल्क' : 'Free Always'}
            </span>
          </div>
          <div className="w-px h-8 bg-white/20"></div>
          <div className="text-center">
            <span className="block text-2xl font-black text-white font-mono">5</span>
            <span className="text-[10px] text-teal-200 uppercase font-semibold tracking-wider">
              {language === 'np' ? 'टुल्स' : 'Calculators'}
            </span>
          </div>
        </div>
      </div>

      {/* Tool Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
        <button
          onClick={() => setActiveTool('salary')}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${
            activeTool === 'salary'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Wallet className="w-4 h-4" />
          <span>{language === 'np' ? 'शिक्षक तलब क्यालकुलेटर' : 'Salary Calc'}</span>
        </button>

        <button
          onClick={() => setActiveTool('pension')}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${
            activeTool === 'pension'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>{language === 'np' ? 'पेन्सन तथा उपदान' : 'Pension & Gratuity'}</span>
        </button>

        <button
          onClick={() => setActiveTool('gpa')}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${
            activeTool === 'gpa'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>{language === 'np' ? 'अक्षराङ्कन GPA क्यालकुलेटर' : 'GPA Calculator'}</span>
        </button>

        <button
          onClick={() => setActiveTool('lesson_plan')}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${
            activeTool === 'lesson_plan'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FileCheck2 className="w-4 h-4" />
          <span>{language === 'np' ? 'पाठ योजना जनरेटर' : 'Lesson Planner'}</span>
        </button>

        <button
          onClick={() => setActiveTool('date_converter')}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 col-span-2 sm:col-span-1 ${
            activeTool === 'date_converter'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>{language === 'np' ? 'अवकाश उमेर क्यालकुलेटर' : 'Retirement Age'}</span>
        </button>
      </div>

      {/* ===================== TOOL 1: SALARY CALCULATOR ===================== */}
      {activeTool === 'salary' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
          {/* Controls Column */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">
                  {language === 'np' ? 'नेपाल शिक्षक नयाँ तलबमान तथा ग्रेड क्यालकुलेटर २०८१/८२' : 'Nepal Teacher Salary Calculator 2081/82'}
                </h3>
                <p className="text-xs text-slate-500">
                  {language === 'np' ? 'अर्थ मन्त्रालयको नयाँ तलबमान र ग्रेड दर अनुसार' : 'Official Ministry of Finance salary scale & increment schedule'}
                </p>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800">
                २०८१ श्रावण लागू
              </span>
            </div>

            {/* Level Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                {language === 'np' ? 'शिक्षण तह छान्नुहोस् (Teaching Level)' : 'Teaching Level'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {TEACHER_SALARY_TIERS.map((tier) => (
                  <button
                    key={tier.levelKey}
                    type="button"
                    onClick={() => setSelectedLevelKey(tier.levelKey)}
                    className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                      selectedLevelKey === tier.levelKey
                        ? 'border-emerald-600 bg-emerald-50/80 text-emerald-900 ring-2 ring-emerald-500/20'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="text-xs font-extrabold">{tier.levelName.split('(')[0]}</div>
                    <div className="text-[10px] text-slate-400 font-normal">{tier.levelNameEn}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Rank Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                {language === 'np' ? 'श्रेणी (Teacher Rank / Category)' : 'Teacher Rank'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {currentLevelTier.ranks.map((rank) => (
                  <button
                    key={rank.rankKey}
                    type="button"
                    onClick={() => setSelectedRankKey(rank.rankKey)}
                    className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all ${
                      selectedRankKey === rank.rankKey
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div>{rank.rankName.split('(')[0]}</div>
                    <div className="text-[10px] font-mono text-emerald-700">रु {rank.baseSalary.toLocaleString()}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Grade Count Slider */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">
                  {language === 'np' ? 'हालसम्म प्राप्त ग्रेड सङ्ख्या (Grade Increments):' : 'Number of Grade Increments:'}
                </span>
                <span className="text-base font-black text-emerald-700 font-mono">
                  {gradeCount} ग्रेड (रु {totalGradeAmount.toLocaleString()})
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={12}
                value={gradeCount}
                onChange={(e) => setGradeCount(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>० ग्रेड (सुरु)</span>
                <span>३ ग्रेड</span>
                <span>६ ग्रेड</span>
                <span>८ ग्रेड (अधिकतम नियमित)</span>
                <span>१२ ग्रेड</span>
              </div>
              <p className="text-[11px] text-slate-500 pt-1">
                यस श्रेणीको प्रति ग्रेड दर: <strong>रु {gradeRate.toLocaleString()}</strong> प्रति वर्ष
              </p>
            </div>

            {/* Deductions inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {language === 'np' ? 'नागरिक लगानी कोष कट्टी (CIT Deduction)' : 'CIT Voluntary Deduction'}
                </label>
                <input
                  type="number"
                  step={500}
                  value={includeCit}
                  onChange={(e) => setIncludeCit(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 font-mono font-bold"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {language === 'np' ? 'सावधिक जीवन बीमा कट्टी (बीमा)' : 'Life Insurance Deduction'}
                </label>
                <input
                  type="text"
                  disabled
                  value="रु ४००.०० (नियमित)"
                  className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-lg text-slate-600 font-mono font-bold"
                />
              </div>
            </div>
          </div>

          {/* Result Salary Breakdown Card */}
          <div className="bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 text-white rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-6">
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-500/30 text-emerald-200 border border-emerald-400/30">
                मासिक तलब विवरण (Pay Slip)
              </span>
              <div className="mt-3">
                <span className="text-xs text-emerald-200/80 block">खातामा जम्मा हुने खुद तलब (Net In-Hand)</span>
                <div className="text-3xl sm:text-4xl font-black text-white font-mono mt-0.5">
                  रु {netTakeHomeSalary.toLocaleString()}
                </div>
                <span className="text-[11px] text-emerald-200/90 mt-1 block">
                  प्रति महिना सिधै बैंक खातामा
                </span>
              </div>
            </div>

            {/* Line items */}
            <div className="space-y-2.5 text-xs border-t border-white/10 pt-4 text-emerald-100/90 font-mono">
              <div className="flex justify-between">
                <span className="font-sans text-white/80">सुरु आधारभूत तलब:</span>
                <span className="font-bold text-white">रु {basicSalary.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-white/80">ग्रेड रकम ({gradeCount} ग्रेड):</span>
                <span className="font-bold text-amber-300">+रु {totalGradeAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-white/80">महंगी भत्ता (Dearness):</span>
                <span className="font-bold text-white">+रु {dearnessAllowance.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2 font-bold text-white">
                <span className="font-sans">कुल मासिक तलब (Gross):</span>
                <span>रु {grossMonthlySalary.toLocaleString()}</span>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-1 text-[11px] text-rose-200">
                <div className="flex justify-between">
                  <span className="font-sans text-white/70">कर्मचारी सञ्चय कोष (१०%):</span>
                  <span>-रु {pfDeduction.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-sans text-white/70">बीमा कट्टी:</span>
                  <span>-रु {insuranceDeduction}</span>
                </div>
                {includeCit > 0 && (
                  <div className="flex justify-between">
                    <span className="font-sans text-white/70">ना.ल.कोष (CIT):</span>
                    <span>-रु {includeCit.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-rose-300 pt-1 border-t border-white/10">
                  <span className="font-sans">जम्मा कट्टी:</span>
                  <span>-रु {totalDeductions.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onToast(language === 'np' ? 'तलब विवरण PDF डाउनलोड भयो!' : 'Salary breakdown slip exported!')}
              className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs rounded-xl shadow-xs inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{language === 'np' ? 'पे-स्लिप PDF डाउनलोड गर्नुहोस्' : 'Download Pay Slip'}</span>
            </button>
          </div>
        </div>
      )}

      {/* ===================== TOOL 2: PENSION & GRATUITY ===================== */}
      {activeTool === 'pension' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">
                  {language === 'np' ? 'शिक्षक निवृत्तिभरण (पेन्सन) तथा उपदान क्यालकुलेटर' : 'Teacher Pension & Gratuity Calculator'}
                </h3>
                <p className="text-xs text-slate-500">
                  {language === 'np' ? 'नेपाल शिक्षा नियमावली तथा निजामती सेवा ऐनको पेन्सन सूत्र अनुसार' : 'Statutory formula: (Total Service Years × Last Basic Salary) / 50'}
                </p>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">
                २० वर्ष पुगेकालाई पेन्सन
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {language === 'np' ? 'जम्मा स्थायी सेवा अवधि (Years of Service)' : 'Permanent Service Years'}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={5}
                    max={40}
                    value={pensionServiceYears}
                    onChange={(e) => setPensionServiceYears(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 font-mono font-bold"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                    वर्ष
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  न्यूनतम २० वर्ष पुगेपछि आजीवन पेन्सन लागू हुन्छ।
                </span>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {language === 'np' ? 'अन्तिम आधारभूत तलब (Last Basic Salary)' : 'Last Basic Salary'}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold font-mono">
                    रु
                  </span>
                  <input
                    type="number"
                    step={500}
                    value={pensionLastSalary}
                    onChange={(e) => setPensionLastSalary(Number(e.target.value))}
                    className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-lg text-slate-800 font-mono font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="bg-amber-50 rounded-xl p-4 border border-amber-200/80 text-xs space-y-1 text-amber-900">
              <div className="font-bold flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-700" />
                <span>उपदान नियम (यदि सेवा अवधि २० वर्ष भन्दा कम भएमा):</span>
              </div>
              <p className="text-[11px] text-amber-800 leading-relaxed">
                • ५ देखि १० वर्ष सेवा गरेकालाई: प्रत्येक वर्षको आधा महिनाको तलब बराबर एकमुष्ट उपदान।
                <br />
                • १० देखि १५ वर्ष सेवा गरेकालाई: प्रत्येक वर्षको एक महिनाको तलब बराबर।
                <br />
                • १५ देखि २० वर्ष सेवा गरेकालाई: प्रत्येक वर्षको डेढ (१.५) महिनाको तलब बराबर एकमुष्ट उपदान पाइन्छ।
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-6">
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-purple-500/30 text-purple-200 border border-purple-400/30">
                अनुमानित मासिक निवृत्तिभरण (Pension)
              </span>
              <div className="mt-3">
                <span className="text-xs text-purple-200/80 block">मासिक पेन्सन रकम (Monthly Pension)</span>
                <div className="text-3xl sm:text-4xl font-black text-white font-mono mt-0.5">
                  रु {totalMonthlyPension.toLocaleString()}
                </div>
                <span className="text-[11px] text-purple-200/90 mt-1 block">
                  औषधोपचार भत्ता सहित आजीवन प्राप्त हुने
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs border-t border-white/10 pt-4 text-purple-100 font-mono">
              <div className="flex justify-between">
                <span className="font-sans text-white/80">मूल पेन्सन सूत्र ({pensionServiceYears} × {pensionLastSalary} / ५०):</span>
                <span className="font-bold text-white">रु {rawMonthlyPension.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-white/80">औषधोपचार सुविधा (१०%):</span>
                <span className="font-bold text-amber-300">+रु {medicalAllowance.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2 font-bold text-white">
                <span className="font-sans">जम्मा मासिक पेन्सन:</span>
                <span>रु {totalMonthlyPension.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => onToast('Pension calculation statement downloaded.')}
              className="w-full py-2.5 bg-purple-500 hover:bg-purple-400 text-purple-950 font-bold text-xs rounded-xl shadow-xs inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{language === 'np' ? 'पेन्सन स्टेटमेन्ट डाउनलोड गर्नुहोस्' : 'Download Pension Sheet'}</span>
            </button>
          </div>
        </div>
      )}

      {/* ===================== TOOL 3: GPA CALCULATOR ===================== */}
      {activeTool === 'gpa' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">
                  {language === 'np' ? 'SEE तथा NEB अक्षराङ्कन GPA क्यालकुलेटर (Grading System २०७८)' : 'Letter Grading GPA Calculator'}
                </h3>
                <p className="text-xs text-slate-500">
                  {language === 'np' ? 'सैद्धान्तिकमा न्यूनतम ३५% (२६.२५/७५) नल्याएमा NG हुने प्रावधान सहित' : 'With mandatory 35% pass mark check on theory'}
                </p>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">
                नयाँ अक्षराङ्कन कार्यविधि २०७८
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {language === 'np' ? 'सैद्धान्तिक प्राप्ताङ्क (Theory /75)' : 'Theory Marks (Out of 75)'}
                </label>
                <input
                  type="number"
                  min={0}
                  max={75}
                  value={theoryMarks}
                  onChange={(e) => setTheoryMarks(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 font-mono font-bold"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  उत्तीर्णाङ्क: २६.२५ अङ्क (३५%)
                </span>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {language === 'np' ? 'प्रयोगात्मक / आन्तरिक प्राप्ताङ्क (Practical /25)' : 'Internal / Practical (Out of 25)'}
                </label>
                <input
                  type="number"
                  min={0}
                  max={25}
                  value={practicalMarks}
                  onChange={(e) => setPracticalMarks(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 font-mono font-bold"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  उत्तीर्णाङ्क: ८.७५ अङ्क (३५%)
                </span>
              </div>
            </div>

            {/* Quick reference table */}
            <div className="rounded-xl border border-slate-200 overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-2">प्राप्ताङ्क प्रतिशत</th>
                    <th className="p-2">ग्रेड</th>
                    <th className="p-2">ग्रेड प्वाइन्ट (GPA)</th>
                    <th className="p-2">उपलब्धि स्तर</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-[11px]">
                  <tr className="bg-emerald-50/40">
                    <td className="p-2 font-mono">९० र सो भन्दा माथि</td>
                    <td className="p-2 font-bold text-emerald-800">A+</td>
                    <td className="p-2 font-mono font-bold">4.00</td>
                    <td className="p-2">विशिष्ट (Outstanding)</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-mono">८० देखि ९० भन्दा कम</td>
                    <td className="p-2 font-bold text-emerald-700">A</td>
                    <td className="p-2 font-mono font-bold">3.60</td>
                    <td className="p-2">उत्कृष्ट (Excellent)</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-mono">७० देखि ८० भन्दा कम</td>
                    <td className="p-2 font-bold text-blue-700">B+</td>
                    <td className="p-2 font-mono font-bold">3.20</td>
                    <td className="p-2">धेरै राम्रो (Very Good)</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-mono">३५ भन्दा कम (सैद्धान्तिक)</td>
                    <td className="p-2 font-bold text-rose-600">NG</td>
                    <td className="p-2 font-mono font-bold">0.00</td>
                    <td className="p-2 text-rose-600">अवर्गीकृत (Non-Graded - पुनः परीक्षा)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between space-y-4 text-center">
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'np' ? 'गणना गरिएको नतिजा' : 'Calculated Grade'}
              </span>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className={`text-5xl font-black font-mono ${gpaResult.color}`}>
                  {gpaResult.grade}
                </div>
                <div className="text-xl font-black text-slate-800 font-mono mt-1">
                  GPA {gpaResult.gpa}
                </div>
                <span className={`text-xs font-bold mt-1 block ${gpaResult.color}`}>
                  {gpaResult.remark}
                </span>
              </div>

              <div className="text-xs text-slate-500 space-y-1 pt-2">
                <p>कुल प्राप्ताङ्क: <strong>{theoryMarks + practicalMarks} / १००</strong></p>
                <p>प्रतिशत: <strong>{((theoryMarks + practicalMarks)).toFixed(1)}%</strong></p>
              </div>
            </div>

            <button
              onClick={() => onToast('Grade sheet ledger generated!')}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
            >
              {language === 'np' ? 'CAS ५० लेजर सिट खोल्नुहोस्' : 'Export CAS Ledger Sheet'}
            </button>
          </div>
        </div>
      )}

      {/* ===================== TOOL 4: DAILY LESSON PLAN GENERATOR ===================== */}
      {activeTool === 'lesson_plan' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5 animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">
                {language === 'np' ? 'दैनिक पाठ योजना जनरेटर (CDC Format Lesson Plan Builder)' : 'CDC Lesson Plan Builder'}
              </h3>
              <p className="text-xs text-slate-500">
                {language === 'np' ? 'नेपाल पाठ्यक्रम विकास केन्द्रको ढाँचामा आधारित ४५ मिनेटको पाठ योजना' : 'Competency-based CDC template with evaluation and activities'}
              </p>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
              CDC ढाँचा
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                {language === 'np' ? 'कक्षा (Grade)' : 'Grade'}
              </label>
              <select
                value={lpGrade}
                onChange={(e) => setLpGrade(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 bg-white"
              >
                <option>कक्षा १० (Grade 10 - SEE)</option>
                <option>कक्षा ९ (Grade 9)</option>
                <option>कक्षा ८ (Grade 8 - BLE)</option>
                <option>कक्षा ११ (Grade 11 - NEB)</option>
                <option>कक्षा १२ (Grade 12 - NEB)</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">
                {language === 'np' ? 'विषय (Subject)' : 'Subject'}
              </label>
              <select
                value={lpSubject}
                onChange={(e) => setLpSubject(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 bg-white"
              >
                <option>अनिवार्य गणित (Compulsory Math)</option>
                <option>विज्ञान तथा प्रविधि (Science & Tech)</option>
                <option>अनिवार्य नेपाली (Compulsory Nepali)</option>
                <option>अनिवार्य अङ्ग्रेजी (Compulsory English)</option>
                <option>सामाजिक अध्ययन (Social Studies)</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">
                {language === 'np' ? 'घण्टी अवधि (Period Duration)' : 'Duration'}
              </label>
              <input
                type="text"
                value={lpPeriod}
                onChange={(e) => setLpPeriod(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="font-bold text-slate-700 block mb-1">
              {language === 'np' ? 'पाठ शीर्षक तथा एकाइ (Topic & Unit)' : 'Lesson Topic & Unit'}
            </label>
            <input
              type="text"
              value={lpTopic}
              onChange={(e) => setLpTopic(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 font-bold"
            />
          </div>

          {/* Generated CDC Plan Preview */}
          <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="font-bold text-slate-800 text-sm">
                दैनिक पाठ योजना पूर्वावलोकन ({lpGrade} - {lpSubject})
              </span>
              <span className="text-[11px] text-emerald-700 font-bold">घण्टी: {lpPeriod}</span>
            </div>

            <div className="space-y-2 text-slate-700 leading-relaxed">
              <p>
                <strong className="text-slate-900">१. विशिष्ट उद्देश्य (Specific Objectives):</strong> यस पाठको अन्त्यमा विद्यार्थीहरू चक्रीय चतुर्भुजको सम्मुख कोणहरूको योगफल १८०° हुन्छ भनी सैद्धान्तिक रूपमा प्रमाणित गर्न सक्नेछन्।
              </p>
              <p>
                <strong className="text-slate-900">२. शैक्षिक सामग्री (Instructional Materials):</strong> ज्यामितीय बक्स, वृत्त आकारको चार्ट पेपर, जिओजेब्रा सफ्टवेयर र स्मार्टबोर्ड।
              </p>
              <p>
                <strong className="text-slate-900">३. शिक्षण सिकाइ क्रियाकलाप (Teaching Learning Activities):</strong>
                <br />
                • पूर्वज्ञान परीक्षण र विषय प्रवेश (१० मिनेट)
                <br />
                • शिक्षक द्वारा सैद्धान्तिक साध्यको प्रमाण प्रदर्शन (१५ मिनेट)
                <br />
                • विद्यार्थीहरू बीच ४/४ जनाको समूहमा नमुना प्रश्न समाधान अभ्यास (१५ मिनेट)
                <br />
                • निष्कर्ष तथा फिडब्याक (५ मिनेट)
              </p>
              <p>
                <strong className="text-slate-900">४. मूल्याङ्कन तथा गृहकार्य (Evaluation & Homework):</strong> अभ्यास ५.२ बाट प्रश्न नं २ र ४ समाधान गर्न दिने।
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onToast(language === 'np' ? 'पाठ योजना PDF सफलतापूर्वक तयार भई डाउनलोड भयो!' : 'Lesson Plan PDF downloaded!')}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>{language === 'np' ? 'पाठ योजना PDF डाउनलोड गर्नुहोस्' : 'Download Lesson Plan (PDF)'}</span>
            </button>
            <button
              onClick={() => onToast(language === 'np' ? 'पाठ योजना क्लिपबोर्डमा कपी भयो!' : 'Copied to clipboard!')}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl inline-flex items-center gap-1.5"
            >
              <Copy className="w-4 h-4" />
              <span>{language === 'np' ? 'कपी गर्नुहोस्' : 'Copy Text'}</span>
            </button>
          </div>
        </div>
      )}

      {/* ===================== TOOL 5: RETIREMENT AGE ===================== */}
      {activeTool === 'date_converter' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">
                  {language === 'np' ? 'शिक्षक ६० वर्षे उमेर हद अनिवार्य अवकाश मिति क्यालकुलेटर' : 'Teacher 60-Year Retirement Age Calculator'}
                </h3>
                <p className="text-xs text-slate-500">
                  {language === 'np' ? 'नागरिकता वा सिटरोलमा उल्लेखित जन्ममिति अनुसार' : 'Based on official sheet-roll birthdate'}
                </p>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                ६० वर्षे उमेर हद
              </span>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">
                {language === 'np' ? 'नागरिकता वा शैक्षिक प्रमाणपत्र अनुसार जन्ममिति (Bikram Sambat):' : 'Birthdate in B.S.'}
              </label>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-slate-400 font-medium block mb-1">वर्ष (Year B.S.)</span>
                  <input
                    type="number"
                    min={2010}
                    max={2060}
                    value={birthYearBS}
                    onChange={(e) => setBirthYearBS(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono font-bold text-slate-800"
                  />
                </div>
                <div>
                  <span className="text-slate-400 font-medium block mb-1">महिना (Month 1-12)</span>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={birthMonthBS}
                    onChange={(e) => setBirthMonthBS(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono font-bold text-slate-800"
                  />
                </div>
                <div>
                  <span className="text-slate-400 font-medium block mb-1">गते (Day 1-32)</span>
                  <input
                    type="number"
                    min={1}
                    max={32}
                    value={birthDayBS}
                    onChange={(e) => setBirthDayBS(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono font-bold text-slate-800"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-900 via-stone-900 to-slate-900 text-white rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-500/30 text-amber-200 border border-amber-400/30">
                अनिवार्य अवकाश मिति
              </span>
              <div className="mt-3">
                <span className="text-xs text-amber-200/80 block">६० वर्ष पुग्ने मिति (Retirement Date B.S.)</span>
                <div className="text-3xl font-black text-amber-300 font-mono mt-0.5">
                  वि.सं. {retirementYearBS}/{String(birthMonthBS).padStart(2, '0')}/{String(birthDayBS).padStart(2, '0')}
                </div>
                <span className="text-[11px] text-amber-100/90 mt-1 block">
                  उक्त मितिको अघिल्लो दिनबाट सेवा निवृत्त हुनुहुनेछ।
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 text-xs text-amber-100/80">
              हालको उमेर: <strong className="text-white font-mono">{2081 - birthYearBS} वर्ष</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
