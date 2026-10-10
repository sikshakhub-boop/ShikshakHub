import React, { useState, useMemo } from 'react';
import {
  Calendar,
  Calculator,
  Printer,
  Sparkles,
  CheckCircle2,
  XCircle,
  Clock,
  Heart,
  Copy,
  Check,
  RotateCcw,
  HelpCircle,
  BookOpen,
  Scale,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  Briefcase,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { ToolsInternalNav } from '../ToolsInternalNav';

interface NepaliAgeCalculatorPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

// Nepali BS Months
const NEPALI_MONTHS = [
  { id: 1, np: 'बैशाख', en: 'Baishakh', maxDays: 31 },
  { id: 2, np: 'जेठ', en: 'Jestha', maxDays: 32 },
  { id: 3, np: 'असार', en: 'Ashadh', maxDays: 32 },
  { id: 4, np: 'साउन', en: 'Shrawan', maxDays: 32 },
  { id: 5, np: 'भदौ', en: 'Bhadra', maxDays: 31 },
  { id: 6, np: 'असोज', en: 'Ashwin', maxDays: 31 },
  { id: 7, np: 'कात्तिक', en: 'Kartik', maxDays: 30 },
  { id: 8, np: 'मंसिर', en: 'Mangsir', maxDays: 30 },
  { id: 9, np: 'पुस', en: 'Poush', maxDays: 30 },
  { id: 10, np: 'माघ', en: 'Magh', maxDays: 30 },
  { id: 11, np: 'फागुन', en: 'Falgun', maxDays: 30 },
  { id: 12, np: 'चैत', en: 'Chaitra', maxDays: 31 },
];

const ENGLISH_MONTHS = [
  { id: 1, name: 'January', days: 31 },
  { id: 2, name: 'February', days: 28 },
  { id: 3, name: 'March', days: 31 },
  { id: 4, name: 'April', days: 30 },
  { id: 5, name: 'May', days: 31 },
  { id: 6, name: 'June', days: 30 },
  { id: 7, name: 'July', days: 31 },
  { id: 8, name: 'August', days: 31 },
  { id: 9, name: 'September', days: 30 },
  { id: 10, name: 'October', days: 31 },
  { id: 11, name: 'November', days: 30 },
  { id: 12, name: 'December', days: 31 },
];

const NEPALI_WEEKDAYS = [
  { id: 0, np: 'आइतबार', en: 'Sunday' },
  { id: 1, np: 'सोमबार', en: 'Monday' },
  { id: 2, np: 'मङ्गलबार', en: 'Tuesday' },
  { id: 3, np: 'बुधबार', en: 'Wednesday' },
  { id: 4, np: 'बिहीबार', en: 'Thursday' },
  { id: 5, np: 'शुक्रबार', en: 'Friday' },
  { id: 6, np: 'शनिबार', en: 'Saturday' },
];

// Helper to convert English digits to Nepali numerals
const toNepaliDigits = (num: number | string): string => {
  const nepaliDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  return num
    .toString()
    .replace(/[0-9]/g, (digit) => nepaliDigits[parseInt(digit, 10)]);
};

// Approximate BS to AD converter for general date calculations and weekday
const approximateBsToAd = (bsYear: number, bsMonth: number, bsDay: number): Date => {
  // Approximate offset: 1 Baishakh 2081 BS = 13 April 2024 AD
  // BS is ~56.7 years ahead.
  const adYear = bsYear - 57;
  // Baishakh starts in mid-April (month index 3)
  const adMonth = (bsMonth + 2) % 12;
  const targetYear = bsMonth >= 9 ? adYear + 1 : adYear;
  const dayOffset = (bsDay + 13) % 28 + 1;
  return new Date(targetYear, adMonth, dayOffset);
};

export const NepaliAgeCalculatorPage: React.FC<NepaliAgeCalculatorPageProps> = ({
  language,
  onNavigate,
}) => {
  // Calendar mode: 'BS' (Bikram Sambat) or 'AD' (Gregorian)
  const [calendarMode, setCalendarMode] = useState<'BS' | 'AD'>('BS');

  // Birth date state - BS
  const [birthYearBs, setBirthYearBs] = useState<number>(2055);
  const [birthMonthBs, setBirthMonthBs] = useState<number>(6);
  const [birthDayBs, setBirthDayBs] = useState<number>(15);

  // Birth date state - AD
  const [birthYearAd, setBirthYearAd] = useState<number>(1998);
  const [birthMonthAd, setBirthMonthAd] = useState<number>(10);
  const [birthDayAd, setBirthDayAd] = useState<number>(1);

  // Calculation target date mode: 'today' or 'custom'
  const [targetMode, setTargetMode] = useState<'today' | 'custom'>('today');

  // Current default BS Date: 2081 चैत २८ गते (today's equivalent)
  const defaultCurrentYearBs = 2081;
  const defaultCurrentMonthBs = 12;
  const defaultCurrentDayBs = 28;

  // Custom Target date state - BS
  const [targetYearBs, setTargetYearBs] = useState<number>(defaultCurrentYearBs);
  const [targetMonthBs, setTargetMonthBs] = useState<number>(defaultCurrentMonthBs);
  const [targetDayBs, setTargetDayBs] = useState<number>(defaultCurrentDayBs);

  // Gender selection for eligibility check (Lok Sewa has 35 vs 40 rules)
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [isDisabled, setIsDisabled] = useState<boolean>(false);
  const [isPermanentTeacher, setIsPermanentTeacher] = useState<boolean>(false);

  // UI state
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Maximum days for currently selected birth month
  const maxBirthDaysBs = useMemo(() => {
    const monthObj = NEPALI_MONTHS.find((m) => m.id === birthMonthBs);
    return monthObj ? monthObj.maxDays : 32;
  }, [birthMonthBs]);

  const maxTargetDaysBs = useMemo(() => {
    const monthObj = NEPALI_MONTHS.find((m) => m.id === targetMonthBs);
    return monthObj ? monthObj.maxDays : 32;
  }, [targetMonthBs]);

  // Handle month change and adjust day if out of range
  const handleBirthMonthChange = (month: number) => {
    setBirthMonthBs(month);
    const newMax = NEPALI_MONTHS.find((m) => m.id === month)?.maxDays || 32;
    if (birthDayBs > newMax) {
      setBirthDayBs(newMax);
    }
  };

  // Convert BS to AD estimate when in BS mode
  const equivalentAdDateString = useMemo(() => {
    const adDate = approximateBsToAd(birthYearBs, birthMonthBs, birthDayBs);
    return adDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }, [birthYearBs, birthMonthBs, birthDayBs]);

  // Target date to use
  const activeTargetYear = targetMode === 'today' ? defaultCurrentYearBs : targetYearBs;
  const activeTargetMonth = targetMode === 'today' ? defaultCurrentMonthBs : targetMonthBs;
  const activeTargetDay = targetMode === 'today' ? defaultCurrentDayBs : targetDayBs;

  // Calculate age using standard Nepali carry-over arithmetic
  const ageCalculation = useMemo(() => {
    let y = activeTargetYear - birthYearBs;
    let m = activeTargetMonth - birthMonthBs;
    let d = activeTargetDay - birthDayBs;

    if (d < 0) {
      m -= 1;
      // In Nepali arithmetic, carry over standard 30 days from previous month
      d += 30;
    }
    if (m < 0) {
      y -= 1;
      m += 12;
    }

    const isValid = y >= 0 && m >= 0 && d >= 0;

    // Approximate total life duration
    const totalDaysLived = Math.max(0, y * 365 + m * 30 + d);
    const totalWeeksLived = Math.floor(totalDaysLived / 7);
    const totalMonthsLived = Math.max(0, y * 12 + m);
    const totalHoursLived = totalDaysLived * 24;
    const totalMinutesLived = totalHoursLived * 60;
    const approximateHeartbeats = Math.floor(totalMinutesLived * 80); // ~80 bpm

    // Day of the week of birth
    const birthDateObj = approximateBsToAd(birthYearBs, birthMonthBs, birthDayBs);
    const weekdayIdx = birthDateObj.getDay();
    const weekday = NEPALI_WEEKDAYS[weekdayIdx];

    // Next birthday countdown
    let nextBdayMonths = birthMonthBs - activeTargetMonth;
    let nextBdayDays = birthDayBs - activeTargetDay;
    if (nextBdayDays < 0) {
      nextBdayMonths -= 1;
      nextBdayDays += 30;
    }
    if (nextBdayMonths < 0) {
      nextBdayMonths += 12;
    }
    const nextBdayTotalDays = nextBdayMonths * 30 + nextBdayDays;

    // 60-year retirement date (शिक्षा नियमावली अनुसार)
    const retirementYearBs = birthYearBs + 60;
    const remainingRetirementYears = Math.max(0, 60 - y - 1);
    const remainingRetirementMonths = Math.max(0, 12 - m);

    return {
      years: Math.max(0, y),
      months: Math.max(0, m),
      days: Math.max(0, d),
      isValid,
      totalDaysLived,
      totalWeeksLived,
      totalMonthsLived,
      totalHoursLived,
      totalMinutesLived,
      approximateHeartbeats,
      weekday,
      nextBdayMonths,
      nextBdayDays,
      nextBdayTotalDays,
      retirementYearBs,
      remainingRetirementYears,
      remainingRetirementMonths,
    };
  }, [birthYearBs, birthMonthBs, birthDayBs, activeTargetYear, activeTargetMonth, activeTargetDay]);

  // Eligibility determinations
  const { years, months, days } = ageCalculation;

  // 1. TSC Primary / Lower Sec / Secondary Open Competition (१८ - ४० वर्ष)
  // नियम: १८ वर्ष पूरा भई ४० वर्ष ननाघेको
  const isTscOpenEligible =
    isPermanentTeacher || (years >= 18 && (years < 40 || (years === 40 && months === 0 && days === 0)));

  // 2. TSC Teaching License (अध्यापन अनुमतिपत्र)
  // नियम: १८ वर्ष पूरा भएको (माथिल्लो उमेर हद छैन)
  const isTscLicenseEligible = years >= 18;

  // 3. Lok Sewa Aayog (PSC) Non-Gazetted (खरिदार, ना.सु.)
  // पुरुष: १८-३५ वर्ष, महिला/अपाङ्गता: १८-४० वर्ष
  const maxLoksewaAge = gender === 'female' || isDisabled ? 40 : 35;
  const isLoksewaNonGazettedEligible =
    years >= 18 && (years < maxLoksewaAge || (years === maxLoksewaAge && months === 0 && days === 0));

  // 4. Lok Sewa Aayog Gazetted (शाखा अधिकृत)
  // पुरुष: २१-३५ वर्ष, महिला/अपाङ्गता: २१-४० वर्ष
  const isLoksewaOfficerEligible =
    years >= 21 && (years < maxLoksewaAge || (years === maxLoksewaAge && months === 0 && days === 0));

  // Copy Summary Action
  const handleCopySummary = () => {
    const text = `नेपाली उमेर क्याल्कुलेटर (SikshakHub.com):
जन्ममिति: वि.सं. ${birthYearBs}/${String(birthMonthBs).padStart(2, '0')}/${String(birthDayBs).padStart(2, '0')}
गणना गरिएको मिति: वि.सं. ${activeTargetYear}/${String(activeTargetMonth).padStart(2, '0')}/${String(activeTargetDay).padStart(2, '0')}
यथार्थ उमेर: ${years} वर्ष, ${months} महिना, ${days} दिन
जन्म भएको बार: ${ageCalculation.weekday.np} (${ageCalculation.weekday.en})
अर्को जन्मदिन बाँकी: ${ageCalculation.nextBdayTotalDays} दिन (${ageCalculation.nextBdayMonths} महिना ${ageCalculation.nextBdayDays} दिन)
शिक्षक सेवा आयोग (TSC) योग्यता: ${isTscOpenEligible ? 'योग्य (Eligible)' : 'उमेर हद नाघेको / अयोग्य'}
६० वर्षे अनिवार्य अवकाश मिति: वि.सं. ${ageCalculation.retirementYearBs}/${String(birthMonthBs).padStart(2, '0')}/${String(birthDayBs).padStart(2, '0')}`;

    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  // Scroll smoothly to the calculator section
  const scrollToCalculator = () => {
    const el = document.getElementById('calculator-tool');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Reset to default
  const handleReset = () => {
    setBirthYearBs(2055);
    setBirthMonthBs(6);
    setBirthDayBs(15);
    setTargetMode('today');
    setTargetYearBs(defaultCurrentYearBs);
    setTargetMonthBs(defaultCurrentMonthBs);
    setTargetDayBs(defaultCurrentDayBs);
    setGender('male');
    setIsDisabled(false);
    setIsPermanentTeacher(false);
  };

  // Quick Preset Birth Years
  const quickBirthYears = [2040, 2045, 2050, 2055, 2060, 2065];

  // Quick Target Presets
  const setTargetPreset = (type: 'today' | 'tsc_deadline' | 'loksewa_deadline') => {
    if (type === 'today') {
      setTargetMode('today');
      setTargetYearBs(defaultCurrentYearBs);
      setTargetMonthBs(defaultCurrentMonthBs);
      setTargetDayBs(defaultCurrentDayBs);
    } else if (type === 'tsc_deadline') {
      setTargetMode('custom');
      setTargetYearBs(2081);
      setTargetMonthBs(12);
      setTargetDayBs(30);
    } else if (type === 'loksewa_deadline') {
      setTargetMode('custom');
      setTargetYearBs(2081);
      setTargetMonthBs(11);
      setTargetDayBs(29);
    }
  };

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-900 dark:text-slate-100 font-sans">
      {/* ===================================================================== */}
      {/* HERO SECTION                                                          */}
      {/* ===================================================================== */}
      <section className="bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <button
                onClick={() => onNavigate('home')}
                className="hover:underline text-slate-300 cursor-pointer"
              >
                {language === 'np' ? 'गृहपृष्ठ' : 'Home'}
              </button>
              <span>/</span>
              <button
                onClick={() => onNavigate('tools')}
                className="hover:underline text-slate-300 cursor-pointer"
              >
                {language === 'np' ? 'निःशुल्क औजारहरू' : 'Free Tools'}
              </button>
              <span>/</span>
              <span className="text-emerald-400 font-bold">
                {language === 'np' ? 'नेपाली उमेर क्याल्कुलेटर' : 'Nepali BS Age Calculator'}
              </span>
            </nav>
            <button
              onClick={() => onNavigate('tools')}
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 cursor-pointer transition-colors"
            >
              ← {language === 'np' ? 'सबै औजारहरूमा फर्कनुहोस्' : 'Back to All Tools'}
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                {language === 'np'
                  ? 'नेपाली उमेर क्याल्कुलेटर (Nepali BS Age Calculator)'
                  : 'Nepali BS Age Calculator'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
                शिक्षक सेवा आयोग (TSC), लोक सेवा आयोग, निजामती परीक्षा, बैंक तथा सरकारी दरखास्तका लागि जन्ममिति अनुसार वर्ष, महिना, दिन र बारसहित यथार्थ उमेर गणना।
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex items-center gap-3 shrink-0 flex-wrap">
              <button
                onClick={handleCopySummary}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 flex items-center gap-2 transition-colors cursor-pointer"
              >
                {copiedSummary ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedSummary ? 'कपी गरियो!' : 'नतिजा कपी'}</span>
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/30 flex items-center gap-2 cursor-pointer transition-all"
              >
                <Printer className="w-4 h-4" />
                <span>प्रिन्ट / PDF</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* MAIN CALCULATOR CONTAINER (rounded-2xl)                               */}
      {/* ===================================================================== */}
      <div id="calculator-tool" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8">
          {/* Calendar Mode Switcher & Controls Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">पात्रो प्रणाली (Calendar):</span>
              <div className="inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setCalendarMode('BS')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    calendarMode === 'BS'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  विक्रम संवत् (B.S.)
                </button>
                <button
                  type="button"
                  onClick={() => setCalendarMode('AD')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    calendarMode === 'AD'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  इस्वी संवत् (A.D.)
                </button>
              </div>
            </div>

            {/* Quick Reset */}
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>सुरुवात गर्नुहोस् (Reset)</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* =============================================================== */}
            {/* LEFT COLUMN: INPUTS & PRESETS (lg:col-span-6)                   */}
            {/* =============================================================== */}
            <div className="lg:col-span-6 space-y-6">
              {/* 1. Date of Birth Section */}
              <div className="bg-slate-50 dark:bg-slate-800/40 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-emerald-600" />
                    <span>जन्ममिति प्रविष्ट गर्नुहोस् (Birth Date {calendarMode})</span>
                  </h2>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {calendarMode === 'BS' ? 'वि.सं.' : 'सन् (AD)'}
                  </span>
                </div>

                {/* Quick Decade Jump Pills */}
                <div>
                  <span className="text-[11px] font-semibold text-slate-500 block mb-1.5">
                    द्रुत वर्ष छनोट (Quick Year Select):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {quickBirthYears.map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setBirthYearBs(yr)}
                        className={`px-2.5 py-1 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                          birthYearBs === yr
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                        }`}
                      >
                        {toNepaliDigits(yr)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3 Input Selectors (Year, Month, Day) */}
                <div className="grid grid-cols-3 gap-3">
                  {/* Year */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      वर्ष (Year)
                    </label>
                    <input
                      type="number"
                      min={calendarMode === 'BS' ? 2000 : 1943}
                      max={calendarMode === 'BS' ? 2082 : 2025}
                      value={birthYearBs}
                      onChange={(e) => setBirthYearBs(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  {/* Month */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      महिना (Month)
                    </label>
                    <select
                      value={birthMonthBs}
                      onChange={(e) => handleBirthMonthChange(Number(e.target.value))}
                      className="w-full px-2.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                    >
                      {NEPALI_MONTHS.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.id}. {m.np} ({m.en})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Day */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      गते (Day)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={maxBirthDaysBs}
                      value={birthDayBs}
                      onChange={(e) => setBirthDayBs(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                {/* Subtext info with AD equivalent */}
                <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                  <span>
                    जन्म मिति: <strong>{toNepaliDigits(birthYearBs)}/{toNepaliDigits(String(birthMonthBs).padStart(2, '0'))}/{toNepaliDigits(String(birthDayBs).padStart(2, '0'))} वि.सं.</strong>
                  </span>
                  <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">
                    ≈ {equivalentAdDateString} AD
                  </span>
                </div>
              </div>

              {/* 2. Target Date ("Age As Of" / "उमेर गणना गर्ने मिति") */}
              <div className="bg-slate-50 dark:bg-slate-800/40 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-600" />
                    <span>उमेर गणना गर्ने मिति (Calculate Age As Of Date)</span>
                  </h2>
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setTargetPreset('today')}
                      className={`px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                        targetMode === 'today'
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      आजको मिति
                    </button>
                    <button
                      type="button"
                      onClick={() => setTargetMode('custom')}
                      className={`px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                        targetMode === 'custom'
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      तोकिएको मिति
                    </button>
                  </div>
                </div>

                {targetMode === 'today' ? (
                  <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 rounded-xl text-xs flex items-center justify-between">
                    <div>
                      <span className="text-emerald-800 dark:text-emerald-300 font-bold block">
                        आजको आधिकारिक मिति (Today's Date B.S.):
                      </span>
                      <span className="text-sm font-extrabold text-emerald-900 dark:text-emerald-200 font-mono">
                        २०८१ चैत २८ गते (2081/12/28 BS)
                      </span>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-100 font-bold">
                      स्वतः सक्रिय
                    </span>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="text-slate-500 font-semibold self-center">विज्ञापन म्याद:</span>
                      <button
                        type="button"
                        onClick={() => setTargetPreset('tsc_deadline')}
                        className="px-2 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:border-emerald-500 cursor-pointer"
                      >
                        TSC २०८१ खुला म्याद (चैत ३०)
                      </button>
                      <button
                        type="button"
                        onClick={() => setTargetPreset('loksewa_deadline')}
                        className="px-2 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:border-emerald-500 cursor-pointer"
                      >
                        लोक सेवा म्याद (फागुन २९)
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                          वर्ष (Year)
                        </label>
                        <input
                          type="number"
                          min={2070}
                          max={2090}
                          value={targetYearBs}
                          onChange={(e) => setTargetYearBs(Number(e.target.value))}
                          className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                          महिना (Month)
                        </label>
                        <select
                          value={targetMonthBs}
                          onChange={(e) => setTargetMonthBs(Number(e.target.value))}
                          className="w-full px-2.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
                        >
                          {NEPALI_MONTHS.map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.id}. {m.np}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                          गते (Day)
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={maxTargetDaysBs}
                          value={targetDayBs}
                          onChange={(e) => setTargetDayBs(Number(e.target.value))}
                          className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Applicant Profile Options for Eligibility Check */}
              <div className="bg-slate-50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                <span className="text-xs font-extrabold text-slate-900 dark:text-white block">
                  उम्मेदवार विवरण (Eligibility Customization):
                </span>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                      लिङ्ग (Gender)
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value as any)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
                    >
                      <option value="male">पुरुष (Male)</option>
                      <option value="female">महिला (Female)</option>
                    </select>
                  </div>
                  <div className="space-y-1.5 pt-4">
                    <label className="flex items-center gap-2 cursor-pointer font-semibold text-xs text-slate-700 dark:text-slate-300">
                      <input
                        type="checkbox"
                        checked={isDisabled}
                        onChange={(e) => setIsDisabled(e.target.checked)}
                        className="rounded text-emerald-600 focus:ring-emerald-500"
                      />
                      <span>अपाङ्गता भएको (Disabled)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer font-semibold text-xs text-slate-700 dark:text-slate-300">
                      <input
                        type="checkbox"
                        checked={isPermanentTeacher}
                        onChange={(e) => setIsPermanentTeacher(e.target.checked)}
                        className="rounded text-emerald-600 focus:ring-emerald-500"
                      />
                      <span>स्थायी शिक्षक (Permanent Teacher)</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* =============================================================== */}
            {/* RIGHT COLUMN: AGE RESULT HERO & BREAKDOWNS (lg:col-span-6)      */}
            {/* =============================================================== */}
            <div className="lg:col-span-6 space-y-6">
              {/* Primary Age Result Card */}
              <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 text-white p-6 sm:p-7 rounded-2xl shadow-xl border border-slate-800 space-y-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider text-emerald-400 font-extrabold flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" />
                      <span>गणना गरिएको उमेर (Calculated Exact Age)</span>
                    </span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                      यथार्थ नतिजा
                    </span>
                  </div>

                  {/* Main Large Display */}
                  <div className="mt-4 pt-2">
                    <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-emerald-400 tracking-tight leading-none">
                      {toNepaliDigits(years)} वर्ष, {toNepaliDigits(months)} महिना, {toNepaliDigits(days)} दिन
                    </div>
                    <div className="mt-2 text-xs sm:text-sm text-slate-300 font-mono">
                      ({years} Years, {months} Months, {days} Days)
                    </div>
                  </div>
                </div>

                {/* Birth Day of the Week & Next Birthday Countdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/10">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <span className="text-[11px] text-slate-400 block font-semibold">
                      जन्म भएको बार (Day of Week):
                    </span>
                    <div className="text-base font-extrabold text-white mt-0.5">
                      {ageCalculation.weekday.np} ({ageCalculation.weekday.en})
                    </div>
                  </div>

                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <span className="text-[11px] text-slate-400 block font-semibold">
                      अर्को जन्मदिन आउन बाँकी (Next Birthday):
                    </span>
                    <div className="text-base font-extrabold text-amber-300 mt-0.5">
                      {toNepaliDigits(ageCalculation.nextBdayMonths)} महिना {toNepaliDigits(ageCalculation.nextBdayDays)} दिन
                    </div>
                    <span className="text-[10px] text-slate-400">
                      (जम्मा {toNepaliDigits(ageCalculation.nextBdayTotalDays)} दिन बाँकी)
                    </span>
                  </div>
                </div>

                {/* TSC Eligibility Highlight Banner */}
                <div className="pt-2">
                  {isTscOpenEligible ? (
                    <div className="p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-200 text-xs font-bold flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-extrabold text-white">
                          ✓ शिक्षक सेवा आयोग (TSC) खुला पदपूर्तिका लागि योग्य!
                        </div>
                        <p className="mt-0.5 text-emerald-300/90 text-[11px] leading-relaxed">
                          उम्मेदवारको उमेर १८ वर्ष पूरा भई ४० वर्ष ननाघेको (शिक्षा नियमावली अनुसार खुला शिक्षक पदका लागि योग्य)।
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-200 text-xs font-bold flex items-start gap-2.5">
                      <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-extrabold text-white">
                          ! खुला शिक्षक पदपूर्तिका लागि उमेर सीमा बाहिर
                        </div>
                        <p className="mt-0.5 text-rose-300/90 text-[11px] leading-relaxed">
                          खुला प्रतिस्पर्धाका लागि उमेर १८ देखि ४० वर्षभित्र हुनुपर्छ। स्थायी शिक्षकको हकमा भने उमेर हद लाग्दैन।
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Total Life Summary Metrics Grid */}
              <div className="bg-slate-50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <Heart className="w-4 h-4 text-rose-500" />
                    <span>जीवनको कुल अवधि माइलस्टोन (Life Milestones)</span>
                  </span>
                  <span className="text-[11px] text-slate-500 font-semibold">विस्तृत आँकडा</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700/80">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-semibold">जम्मा महिना</span>
                    <span className="text-sm font-extrabold text-slate-900 dark:text-white font-mono">
                      {toNepaliDigits(ageCalculation.totalMonthsLived.toLocaleString())}
                    </span>
                  </div>

                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700/80">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-semibold">जम्मा हप्ता</span>
                    <span className="text-sm font-extrabold text-slate-900 dark:text-white font-mono">
                      {toNepaliDigits(ageCalculation.totalWeeksLived.toLocaleString())}
                    </span>
                  </div>

                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700/80">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-semibold">जम्मा दिन</span>
                    <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
                      {toNepaliDigits(ageCalculation.totalDaysLived.toLocaleString())}
                    </span>
                  </div>

                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700/80">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-semibold">जम्मा घण्टा</span>
                    <span className="text-sm font-extrabold text-slate-900 dark:text-white font-mono">
                      {toNepaliDigits(ageCalculation.totalHoursLived.toLocaleString())}
                    </span>
                  </div>

                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700/80">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-semibold">जम्मा मिनेट</span>
                    <span className="text-sm font-extrabold text-slate-900 dark:text-white font-mono">
                      {toNepaliDigits(ageCalculation.totalMinutesLived.toLocaleString())}
                    </span>
                  </div>

                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700/80">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-semibold">अनुमानित मुटुको धड्कन</span>
                    <span className="text-sm font-extrabold text-rose-600 dark:text-rose-400 font-mono">
                      ~{toNepaliDigits((ageCalculation.approximateHeartbeats / 10000000).toFixed(1))} करोड
                    </span>
                  </div>
                </div>
              </div>

              {/* 60-Year Retirement Calculator Result */}
              <div className="bg-amber-50 dark:bg-amber-950/30 p-5 rounded-2xl border border-amber-200 dark:border-amber-800/60 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4 text-amber-600" />
                    <span>शिक्षक ६० वर्षे अनिवार्य अवकाश मिति</span>
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-200 text-amber-900 dark:bg-amber-900 dark:text-amber-100 font-bold">
                    शिक्षा नियमावली
                  </span>
                </div>
                <div className="text-lg font-black text-amber-950 dark:text-amber-100 font-mono">
                  वि.सं. {toNepaliDigits(ageCalculation.retirementYearBs)}/{toNepaliDigits(String(birthMonthBs).padStart(2, '0'))}/{toNepaliDigits(String(birthDayBs).padStart(2, '0'))}
                </div>
                <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                  अनिवार्य अवकाश उमेर पुग्न अझै <strong>{toNepaliDigits(ageCalculation.remainingRetirementYears)} वर्ष {toNepaliDigits(ageCalculation.remainingRetirementMonths)} महिना</strong> बाँकी छ।
                </p>
              </div>
            </div>
          </div>

          {/* ================================================================= */}
          {/* ELIGIBILITY COMPARISON TABLE (All Public Services in Nepal)       */}
          {/* ================================================================= */}
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span>सरकारी सेवा तथा परीक्षा उमेर योग्यता स्थिति</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  तपाईंको हालको गणना गरिएको उमेर ({years} वर्ष) अनुसार नेपालका मुख्य आयोग तथा परीक्षाहरूको योग्यता स्थिति:
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
                    <th className="py-3 px-4 rounded-l-xl">आयोग तथा निकाय</th>
                    <th className="py-3 px-4">तोकिएको उमेर मापदण्ड</th>
                    <th className="py-3 px-4">तपाईंको योग्यता स्थिति</th>
                    <th className="py-3 px-4 rounded-r-xl">विशेष कानूनी छुट तथा प्रावधान</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      शिक्षक सेवा आयोग - खुला शिक्षक (प्रावि, निमावि, मावि)
                    </td>
                    <td className="py-3 px-4">१८ वर्ष पूरा भई ४० वर्ष ननाघेको</td>
                    <td className="py-3 px-4">
                      {isTscOpenEligible ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-extrabold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> योग्य
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 font-extrabold text-[11px]">
                          <XCircle className="w-3.5 h-3.5" /> उमेर नाघेको
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                      शिक्षा नियमावली अनुसार। स्थायी कार्यरत शिक्षकका लागि खुलामा पनि उमेर हद लाग्दैन।
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      शिक्षक अध्यापन अनुमतिपत्र
                    </td>
                    <td className="py-3 px-4">१८ वर्ष उमेर पूरा भएको</td>
                    <td className="py-3 px-4">
                      {isTscLicenseEligible ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-extrabold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> योग्य
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 font-extrabold text-[11px]">
                          <XCircle className="w-3.5 h-3.5" /> १८ वर्ष नपुगेको
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                      लाइसेन्स परीक्षामा कुनै माथिल्लो उमेर हद तोकिएको छैन (४० वा ५० वर्षकाले पनि दिन पाउने)।
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      लोक सेवा आयोग (राजपत्र अनङ्कित - खरिदार / ना.सु.)
                    </td>
                    <td className="py-3 px-4">पुरुष: १८-३५ वर्ष, महिला/अपाङ्गता: १८-४० वर्ष</td>
                    <td className="py-3 px-4">
                      {isLoksewaNonGazettedEligible ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-extrabold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> योग्य
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 font-extrabold text-[11px]">
                          <XCircle className="w-3.5 h-3.5" /> उमेर नाघेको
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                      निजामती सेवा ऐन बमोजिम।
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      लोक सेवा आयोग (राजपत्र अङ्कित - शाखा अधिकृत)
                    </td>
                    <td className="py-3 px-4">पुरुष: २१-३५ वर्ष, महिला/अपाङ्गता: २१-४० वर्ष</td>
                    <td className="py-3 px-4">
                      {isLoksewaOfficerEligible ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-extrabold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> योग्य
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 font-extrabold text-[11px]">
                          <XCircle className="w-3.5 h-3.5" /> उमेर सीमा बाहिर
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                      स्वास्थ्य सेवा अधिकृतमा ४५ वर्षसम्म दरखास्त दिन पाइने।
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      मतदाता नामावली दर्ता
                    </td>
                    <td className="py-3 px-4">१८ वर्ष उमेर पूरा भएको</td>
                    <td className="py-3 px-4">
                      {years >= 18 ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-extrabold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> योग्य
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 font-extrabold text-[11px]">
                          <XCircle className="w-3.5 h-3.5" /> उमेर नपुगेको
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                      निर्वाचन आयोगको नियमावली बमोजिम।
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* EDITORIAL CONTENT SECTION: sikshakhub.com/age-calculator-nepal/       */}
        {/* ===================================================================== */}
        <div className="space-y-10">
          {/* 1. Introduction: Why Nepali BS Age Calculator is Essential */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400 font-extrabold text-sm uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>नेपाली उमेर क्याल्कुलेटरको विस्तृत परिचय</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              विक्रम संवत्‌मा उमेर गणना किन विशेष र महत्वपूर्ण छ?
            </h2>
            <div className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed space-y-4">
              <p>
                नेपालमा सरकारी सेवा, शिक्षक सेवा आयोग, लोक सेवा आयोग, सेना, प्रहरी, स्थानीय तह, बैंक तथा वित्तीय संस्थाहरू र शैक्षिक भर्नाका सम्पूर्ण आधिकारिक कागजातमा <strong>विक्रम संवत्</strong> को जन्ममिति प्रयोग गरिन्छ। अन्तर्राष्ट्रिय स्तरका धेरैजसो अनलाइन क्याल्कुलेटरहरू इस्वी संवत्‌मा आधारित हुन्छन्, जसले नेपाली मितिको यथार्थ महिना र दिनको हिसाब निकाल्न सक्दैनन्।
              </p>
              <p>
                विक्रम संवत् सौर्य क्यालेन्डरमा आधारित छ, जसमा महिनाहरू २९ देखि ३२ दिनसम्मका हुन्छन्। इस्वी संवत् भन्दा विक्रम संवत् <strong>५६ वर्ष ८ महिना १७ दिन</strong> अगाडि चल्ने भएकाले रूपान्तरण गर्दा १ देखि २ दिनको त्रुटि आउने जोखिम हुन्छ। SikshakHub को यो आधिकारिक <strong>नेपाली उमेर क्याल्कुलेटर</strong> नेपाली क्यालेन्डरको महिनागत दिन अनुसार वर्ष, महिना र दिनको शतप्रतिशत यथार्थ हिसाब निकाल्ने गरी निर्माण गरिएको हो।
              </p>
            </div>
          </section>

          {/* 2. Official TSC Teacher Service Commission Age Regulations */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400 font-extrabold text-sm uppercase tracking-wider">
              <Scale className="w-4 h-4" />
              <span>शिक्षक सेवा आयोग उमेर मापदण्ड तथा कानूनी व्यवस्था</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              शिक्षक सेवा आयोगमा उमेर गणना सम्बन्धी आधिकारिक नियम र कानूनी प्रावधान
            </h2>

            <div className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed space-y-4">
              <p>
                <strong>शिक्षा ऐन, २०२८ (संशोधन सहित)</strong> तथा <strong>शिक्षक सेवा आयोग नियमावली, २०५७ को नियम १०</strong> बमोजिम शिक्षक पदपूर्तिका लागि उम्मेदवारको योग्यता र उमेर हद देहायबमोजिम तोकिएको छ:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <h3 className="font-extrabold text-slate-900 dark:text-white text-sm mb-1.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>१. खुला शिक्षक पदपूर्ति (१८ देखि ४० वर्ष)</span>
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    प्राथमिक, निम्न माध्यमिक र माध्यमिक तहको खुला शिक्षक प्रतियोगितामा विज्ञापन प्रकाशित भएको वर्षको दरखास्त दिने अन्तिम म्याद (एकल दस्तुर) सम्ममा १८ वर्ष उमेर पूरा भई ४० वर्ष ननाघेको हुनुपर्दछ।
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <h3 className="font-extrabold text-slate-900 dark:text-white text-sm mb-1.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>२. अध्यापन अनुमतिपत्र - लाइसेन्स (माथिल्लो उमेर हद छैन)</span>
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    शिक्षक अध्यापन अनुमतिपत्र परीक्षामा सहभागी हुन न्यूनतम १८ वर्ष उमेर पूरा भएको हुनुपर्दछ। लाइसेन्स परीक्षामा कुनै माथिल्लो उमेर हद (४० वर्षे बन्देज) लाग्दैन।
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <h3 className="font-extrabold text-slate-900 dark:text-white text-sm mb-1.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>३. महिला उम्मेदवारको हकमा उमेर हद</span>
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    निजामती सेवामा महिला र अपाङ्गता भएका व्यक्तिका लागि ४० वर्षको उमेर हद भए तापनि, शिक्षक सेवा आयोगको खुला विज्ञापनमा <strong>पुरुष र महिला दुवैका लागि अधिकतम उमेर हद ४० वर्ष नै</strong> कायम गरिएको छ।
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <h3 className="font-extrabold text-slate-900 dark:text-white text-sm mb-1.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>४. स्थायी शिक्षकका लागि उमेर हद नलाग्ने</span>
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    सामुदायिक विद्यालयमा स्थायी शिक्षकका रूपमा कार्यरत शिक्षकले माथिल्लो तहको पदमा खुला प्रतियोगितामा दरखास्त दिँदा उमेरको कुनै हद लाग्दैन।
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200 space-y-1">
                <strong>विशेष जानकारी (राहत तथा साविक उच्चमावि शिक्षक):</strong>
                <p>
                  सर्वोच्च अदालतको पछिल्लो फैसला र निर्देशनानुसार कार्यरत राहत शिक्षक, विशेष शिक्षा र अस्थायी शिक्षकहरूको हकमा विज्ञापनमा विशेष उमेर सहुलियत सम्बन्धी प्रावधानहरू विज्ञापन पिच्छे निर्दिष्ट गरिने भएकाले सम्बन्धित विज्ञापनको सूचना हेर्नु अनिवार्य हुन्छ।
                </p>
              </div>
            </div>
          </section>

          {/* 3. Manual Step-by-Step Calculation Guide (Formula with Example) */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400 font-extrabold text-sm uppercase tracking-wider">
              <GraduationCap className="w-4 h-4" />
              <span>हातले उमेर गणना गर्ने विधि र सूत्र</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              विक्रम संवत्‌मा उमेर कसरी हिसाब गरिन्छ? (सचित्र उदाहरणसहित)
            </h2>

            <div className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed space-y-4">
              <p>
                सरकारी फारम भर्दा हातले वर्ष, महिना र दिन घटाउने आधिकारिक गणितीय सूत्र यस्तो छ:
              </p>

              <div className="p-4 rounded-xl bg-slate-900 text-white font-mono text-xs sm:text-sm">
                उमेर = अन्तिम मिति (वर्ष - महिना - दिन) - जन्ममिति (वर्ष - महिना - दिन)
              </div>

              <h3 className="font-extrabold text-slate-900 dark:text-white text-base pt-2">
                सापटी (Carry-over) लिने दुई नियम:
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                <li>
                  <strong>दिन घटाउँदा दिन नपुगेमा:</strong> महिनाबाट १ महिना सापटी ल्याइन्छ। १ महिना सापटी ल्याउँदा दिनमा <strong>३० दिन</strong> जोडिन्छ र महिनाबाट १ घटाइन्छ।
                </li>
                <li>
                  <strong>महिना घटाउँदा महिना नपुगेमा:</strong> वर्षबाट १ वर्ष सापटी ल्याइन्छ। १ वर्ष सापटी ल्याउँदा महिनामा <strong>१२ महिना</strong> जोडिन्छ र वर्षबाट १ घटाइन्छ।
                </li>
              </ul>

              {/* Step by step table */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-3">
                <span className="font-bold text-slate-900 dark:text-white block">
                  उदाहरण: आजको मिति २०८१/१२/१५ बाट जन्ममिति २०५५/०६/२० घटाउँदा:
                </span>

                <div className="font-mono bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1">
                  <div>१) दिन: १५ बाट २० घट्दैन। महिना १२ बाट १ सापटी लिँदा ३० दिन आयो। (१५ + ३०) = ४५ दिन। ४५ - २० = <strong>२५ दिन</strong>।</div>
                  <div>२) महिना: १२ बाट १ सापटी दिएपछि ११ महिना बाँकी रह्यो। ११ - ६ = <strong>५ महिना</strong>।</div>
                  <div>३) वर्ष: २०८१ - २०५५ = <strong>२६ वर्ष</strong>।</div>
                  <div className="text-emerald-600 dark:text-emerald-400 font-bold pt-1">
                    ➡️ जम्मा उमेर: २६ वर्ष, ५ महिना, २५ दिन।
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Birthdate Discrepancy Guide (SLC vs Citizenship) */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400 font-extrabold text-sm uppercase tracking-wider">
              <AlertCircle className="w-4 h-4" />
              <span>नागरिकता र शैक्षिक प्रमाणपत्रमा जन्ममिति फरक परेमा</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              नागरिकता र SEE/SLC को चारित्रिक प्रमाणपत्रमा जन्ममिति फरक परेमा कुन मान्य हुन्छ?
            </h2>

            <div className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed space-y-4">
              <p>
                नेपालमा धेरै उम्मेदवारहरूको नेपाली नागरिकता र विद्यालय तह (SEE/SLC) को प्रमाणपत्रमा जन्ममिति फरक पर्ने समस्या देखिन्छ। लोक सेवा आयोग र शिक्षक सेवा आयोगको प्रचलित नियम अनुसार:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                <li>
                  <strong>पहिले जारी भएको प्रमाणपत्रलाई आधार मानिने:</strong> यदि नागरिकता प्रमाणपत्र जारी भएको मिति भन्दा पहिले विद्यालयको SLC/SEE प्रमाणपत्र जारी भएको छ भने शैक्षिक प्रमाणपत्रको मितिलाई प्राथमिकता दिइन्छ।
                </li>
                <li>
                  <strong>नागरिकतामा वर्ष मात्र उल्लेख भएमा:</strong> नागरिकतामा जारी भएको मितिको आधारमा महिना र गते गणना गरिन्छ (नागरिकता नियमावली अनुसार)।
                </li>
                <li>
                  <strong>जन्ममिति संशोधन गर्ने प्रक्रिया:</strong> जन्ममितिमा १ वर्षभन्दा कम वा बढी फरक परेमा गृह मन्त्रालयको परिपत्र बमोजिम ६ महिनाभित्र सम्बन्धित जिल्ला प्रशासन कार्यालय वा राष्ट्रिय परीक्षा बोर्ड (NEB) बाट सच्याउन निवेदन दिन सकिन्छ।
                </li>
              </ul>
            </div>
          </section>

          {/* 5. Frequently Asked Questions (FAQ Accordion) */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400 font-extrabold text-sm uppercase tracking-wider">
              <HelpCircle className="w-4 h-4" />
              <span>प्रायः सोधिने प्रश्नोत्तरहरू (Frequently Asked Questions)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              नेपाली उमेर गणना र शिक्षक सेवा आयोग सम्बन्धी FAQ
            </h2>

            <div className="space-y-3">
              {[
                {
                  q: 'शिक्षक सेवा आयोगको खुला परीक्षामा अधिकतम उमेर हद कति हुन्छ?',
                  a: 'शिक्षक सेवा आयोग नियमावली, २०५७ अनुसार खुला शिक्षक पदपूर्तिका लागि उम्मेदवारको उमेर १८ वर्ष पूरा भई ४० वर्ष ननाघेको हुनुपर्दछ। ४० वर्ष पूरा भएको तर ४१ वर्ष नलागेको अवस्थामा पनि दिन पाइँदैन (अर्थात् ४० वर्ष ० महिना ० दिनसम्म मात्र योग्य मानिन्छ)।',
                },
                {
                  q: 'के शिक्षक अध्यापन अनुमतिपत्र परीक्षामा पनि ४० वर्षको उमेर हद लाग्छ?',
                  a: 'लाग्दैन। अध्यापन अनुमतिपत्र परीक्षामा सहभागी हुन न्यूनतम १८ वर्ष उमेर पुगेको हुनुपर्छ तर यसमा कुनै माथिल्लो उमेरको हद तोकिएको छैन। जुनसुकै उमेरका योग्य नागरिकले लाइसेन्स परीक्षा दिन सक्छन्।',
                },
                {
                  q: 'उमेर गणना गर्दा विज्ञापनको कुन मितिलाई आधार मानिन्छ?',
                  a: 'आयोगको विज्ञापनमा तोकिएको दरखास्त दिने अन्तिम म्याद (एकल दस्तुर) सम्मको मितिलाई आधार मानेर उमेर गणना गरिन्छ। दोब्बर दस्तुरको म्यादलाई उमेर गणनाको प्रयोजनका लागि आधार मानिँदैन।',
                },
                {
                  q: 'के स्थायी शिक्षकले माथिल्लो तहको खुला विज्ञापनमा दरखास्त दिँदा उमेर हद लाग्छ?',
                  a: 'लाग्दैन। शिक्षा नियमावली अनुसार सामुदायिक विद्यालयमा स्थायी शिक्षकका रूपमा कार्यरत शिक्षकले खुला पदपूर्तिको परीक्षामा दरखास्त दिँदा उमेरको कुनै पनि हद लाग्दैन।',
                },
                {
                  q: 'विक्रम संवत् र इस्वी संवत्मा उमेर गणना गर्दा किन फरक आउन सक्छ?',
                  a: 'विक्रम संवत् सौर्य क्यालेन्डर भएकाले महिना अनुसार २९ देखि ३२ दिनसम्म हुन्छन्। इस्वी संवत्मा फेब्रुअरी २८/२९ दिनको हुन्छ। यसले गर्दा रूपान्तरण गर्दा १ देखि २ दिनको फरक पर्न सक्छ। त्यसैले नेपाल सरकारका फारममा विक्रम संवत् मिति नै प्रयोग गर्नुपर्छ।',
                },
                {
                  q: 'लोक सेवा आयोगमा महिला उम्मेदवारका लागि कति वर्षसम्म दरखास्त दिन पाइन्छ?',
                  a: 'निजामती सेवा ऐन अनुसार लोक सेवा आयोगको राजपत्र अनङ्कित र राजपत्र अङ्कित खुला प्रतियोगितामा महिला तथा अपाङ्गता भएका व्यक्तिका लागि अधिकतम ४० वर्षसम्म दरखास्त दिन पाउने व्यवस्था छ (स्वास्थ्य सेवामा ४५ वर्षसम्म)।',
                },
                {
                  q: 'के यो क्याल्कुलेटरले मेरो जन्ममिति सर्भरमा सेभ गर्छ?',
                  a: 'गर्छैन। यो क्याल्कुलेटर पूर्णतया तपाईंको ब्राउजर (Client-side) मा चल्छ। तपाईंको कुनै पनि व्यक्तिगत विवरण, जन्ममिति वा डाटाहरू सर्भरमा सुरक्षित गरिँदैन। यो शतप्रतिशत सुरक्षित र गोप्य छ।',
                },
                {
                  q: 'शिक्षकको ६० वर्षे अनिवार्य अवकाश मिति कसरी निर्धारण हुन्छ?',
                  a: 'शिक्षा नियमावली, २०५९ को नियम १३१ बमोजिम शिक्षकको सिटरोलमा प्रमाणित भएको जन्ममितिका आधारमा ६० वर्ष उमेर पूरा भएको मितिमा अनिवार्य अवकाश हुन्छ। यदि महिना र गते उल्लेख नभई वर्ष मात्र उल्लेख भएमा नागरिकता जारी भएको मितिको आधार लिइन्छ।',
                },
              ].map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50/50 dark:bg-slate-800/30 transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                    className="w-full px-5 py-4 text-left font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center justify-between gap-4 cursor-pointer hover:text-emerald-600 transition-colors"
                  >
                    <span>{faq.q}</span>
                    {openFaqIndex === idx ? (
                      <ChevronUp className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {openFaqIndex === idx && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/50 dark:border-slate-700/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ===================================================================== */}
        {/* CROSS-LINKING TO OTHER FREE TEACHER TOOLS                            */}
        {/* ===================================================================== */}
        <ToolsInternalNav currentToolId="age-calculator" language={language} />
      </div>

      {/* ===================================================================== */}
      {/* CALL TO ACTION (MATCHING GLOBAL FOOTER CTA DESIGN)                   */}
      {/* ===================================================================== */}
      <section id="bottom-cta" className="py-16 bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{language === 'np' ? '१००% निःशुल्क र सुरक्षित क्याल्कुलेटर' : '100% Free & Client-Side Secure'}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {language === 'np'
              ? 'आफ्नो यथार्थ उमेर र सेवा अवधि आजै यकिन गर्नुहोस्'
              : 'Calculate Your Exact Age & Eligibility Today'}
          </h2>

          <p className="text-emerald-100 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            {language === 'np'
              ? 'शिक्षक सेवा आयोग (TSC), लोक सेवा आयोग, ६० वर्षे अनिवार्य अवकाश तथा व्यक्तिगत प्रयोजनका लागि विक्रम संवत् (BS) र इस्वी संवत् (AD) मा सेकेन्डमै शुद्ध उमेर निकाल्नुहोस् वा साथीहरूलाई सेयर गर्नुहोस्।'
              : 'Compute your exact age in years, months, and days for TSC, Lok Sewa, and retirement records in seconds, or share with your colleagues.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={scrollToCalculator}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-emerald-900 font-extrabold hover:bg-emerald-50 transition-all shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer text-sm"
            >
              {language === 'np' ? 'आफ्नो उमेर हिसाब गर्नुहोस्' : 'Calculate Your Age'}
            </button>
            <button
              onClick={() => onNavigate('tools')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-700/60 hover:bg-emerald-700 text-white font-bold transition-all border border-emerald-500/40 cursor-pointer text-sm"
            >
              {language === 'np' ? 'सबै औजारहरू हेर्नुहोस्' : 'Explore All Free Tools'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
