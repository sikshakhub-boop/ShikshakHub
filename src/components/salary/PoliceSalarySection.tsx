import React, { useState, useMemo, useEffect } from 'react';
import {
  ShieldCheck,
  Calculator,
  ChevronDown,
  ChevronUp,
  Printer,
  Copy,
  Calendar,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  HelpCircle,
  Award,
  Sparkles,
  MapPin,
  Clock,
  HeartPulse,
  Scale,
  GraduationCap,
  Building2,
  Crown,
  Share2,
  ExternalLink,
  Search,
  Minus,
  Plus,
  Video,
  Lightbulb,
  Receipt
} from 'lucide-react';
import { Language } from '../../data/translations';
import { EDCU_OFFICES } from '../../data/edcuDirectoryData';
import {
  POLICE_POSITIONS,
  POLICE_CATEGORIES,
  POLICE_PRESETS,
  PolicePosition,
  PoliceCategory,
  PoliceSalaryCalculationInput,
  computePoliceSalary,
  getSelectedPolicePosition,
  getPolicePositionSlug,
  getPolicePositionBySlug,
  getPolicePositionSeoMeta,
  POLICE_FAQS
} from '../../utils/policeSalaryEngine';
import {
  getCleanDistrictName,
  getDistrictRemoteInfo,
  DisplayPeriod,
  EmploymentType
} from '../../utils/civilSalaryEngine';
import { SalarySubSpoke } from '../pages/SalaryInNepalHubPage';

interface PoliceSalarySectionProps {
  language: Language;
  onNavigate: (view: any) => void;
  onSwitchSpoke: (spoke: SalarySubSpoke) => void;
  onCopy: (text: string) => void;
  showMobileFloatingBar: boolean;
  initialSlug?: string | null;
}

export const PoliceSalarySection: React.FC<PoliceSalarySectionProps> = ({
  language,
  onNavigate,
  onSwitchSpoke,
  onCopy,
  showMobileFloatingBar,
  initialSlug
}) => {
  const isNp = language === 'np';

  const formatNumber = (num: number) => {
    return isNp ? num.toLocaleString('ne-NP') : num.toLocaleString('en-US');
  };

  const formatCurrency = (num: number) => {
    const formatted = isNp
      ? num.toLocaleString('ne-NP', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
      : num.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    return `रु ${formatted}`;
  };

  // Resolve initial position from URL or props
  const resolveInitialPosId = (): string => {
    if (initialSlug) {
      const pos = getPolicePositionBySlug(initialSlug);
      if (pos) return pos.id;
    }
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      const match = path.match(/\/(?:nepal-police|police|salary-in-nepal\/police)\/([a-z0-9-]+)/);
      if (match && match[1]) {
        const pos = getPolicePositionBySlug(match[1]);
        if (pos) return pos.id;
      }
      const params = new URLSearchParams(window.location.search);
      const postParam = params.get('post') || params.get('pos') || params.get('slug');
      if (postParam) {
        const pos = getPolicePositionBySlug(postParam);
        if (pos) return pos.id;
      }
    }
    return 'pol14'; // Default Police Constable (प्रहरी जवान)
  };

  const [policePosId, setPolicePosId] = useState<string>(resolveInitialPosId);
  const selectedPos = useMemo(() => getSelectedPolicePosition(policePosId), [policePosId]);

  const [policeCategory, setPoliceCategory] = useState<PoliceCategory>(selectedPos.cat);
  const [policeGradeYears, setPoliceGradeYears] = useState<number>(3);
  const [policeActivePreset, setPoliceActivePreset] = useState<string>('jawan-3g');
  const [policeSelectedDistrict, setPoliceSelectedDistrict] = useState<string>('ताप्लेजुङ');
  const [policeEmploymentType, setPoliceEmploymentType] = useState<EmploymentType>('permanent');
  const [policePeriodView, setPolicePeriodView] = useState<DisplayPeriod>('monthly');

  // Allowances checklist (clean text only, rates handled by engine)
  const [policeHasDearness, setPoliceHasDearness] = useState<boolean>(true);
  const [policeHasRation, setPoliceHasRation] = useState<boolean>(true);
  const [policeHasDashain, setPoliceHasDashain] = useState<boolean>(true);
  const [policeHasDress, setPoliceHasDress] = useState<boolean>(true);
  const [policeHasRemote, setPoliceHasRemote] = useState<boolean>(true);
  const [policeHasRisk, setPoliceHasRisk] = useState<boolean>(true);

  // Table & FAQs
  const [tableSearch, setTableSearch] = useState<string>('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Dynamic SEO metadata
  const policeSeoMeta = useMemo(() => {
    return getPolicePositionSeoMeta(policePosId, isNp);
  }, [policePosId, isNp]);

  // Synchronize document.title, meta tags, and OpenGraph dynamically
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = policeSeoMeta.title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', policeSeoMeta.metaDesc);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', policeSeoMeta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', policeSeoMeta.metaDesc);
  }, [policeSeoMeta]);

  // Handle position change & URL pushState
  const handlePositionChange = (id: string, grades?: number) => {
    setPolicePosId(id);
    const pos = getSelectedPolicePosition(id);
    setPoliceCategory(pos.cat);
    if (grades !== undefined) {
      setPoliceGradeYears(grades);
    } else {
      setPoliceGradeYears((prev) => Math.min(prev, pos.gmax));
    }
    if (typeof window !== 'undefined') {
      const slug = getPolicePositionSlug(id);
      const isHubPath = window.location.pathname.includes('/salary-in-nepal');
      const targetUrl = isHubPath ? `/salary-in-nepal/police/${slug}` : `/nepal-police/${slug}`;
      window.history.pushState({ posId: id, slug }, '', targetUrl);
    }
  };

  // Salary calculation output
  const calcResult = useMemo(() => {
    const input: PoliceSalaryCalculationInput = {
      posId: policePosId,
      grades: policeGradeYears,
      employmentType: policeEmploymentType,
      district: policeSelectedDistrict,
      hasInflation: policeHasDearness,
      hasRation: policeHasRation,
      hasRemote: policeHasRemote,
      hasFestival: policeHasDashain,
      hasDress: policeHasDress,
      hasRisk: policeHasRisk,
      period: policePeriodView
    };
    return computePoliceSalary(input);
  }, [
    policePosId,
    policeGradeYears,
    policeEmploymentType,
    policeSelectedDistrict,
    policeHasDearness,
    policeHasRation,
    policeHasRemote,
    policeHasDashain,
    policeHasDress,
    policeHasRisk,
    policePeriodView
  ]);

  const handleCopySlip = () => {
    if (typeof window === 'undefined') return;
    const periodLabel =
      policePeriodView === 'half-monthly'
        ? (isNp ? 'अर्धमासिक' : 'Half-Monthly')
        : policePeriodView === 'yearly'
        ? (isNp ? 'वार्षिक' : 'Yearly')
        : (isNp ? 'मासिक' : 'Monthly');

    const slip = `
👮 नेपाल प्रहरी तलब स्लिप २०८३/२०८४ (${periodLabel})
------------------------------------------------
दर्जा: ${selectedPos.label} (${selectedPos.cat})
कार्यरत जिल्ला: ${policeSelectedDistrict}
सेवा अवधि (ग्रेड): ${formatNumber(calcResult.grades)} ग्रेड
------------------------------------------------
${isNp ? 'सुरु आधारभूत तलब' : 'Base Salary'}: ${formatCurrency(calcResult.baseSalary * calcResult.multiplier)}
${calcResult.grades > 0 ? `${isNp ? 'ग्रेड रकम' : 'Grade Allowance'} (${calcResult.grades}): +${formatCurrency(calcResult.gradeAllowance * calcResult.multiplier)}\n` : ''}${calcResult.inflationAllowance > 0 ? `${isNp ? 'महँगी भत्ता' : 'Dearness Allowance'}: +${formatCurrency(calcResult.inflationAllowance * calcResult.multiplier)}\n` : ''}${calcResult.rationAllowance > 0 ? `${isNp ? 'रासन भत्ता' : 'Ration Allowance'}: +${formatCurrency(calcResult.rationAllowance * calcResult.multiplier)}\n` : ''}${calcResult.remoteAllowance > 0 ? `${isNp ? 'दुर्गम क्षेत्र भत्ता' : 'Remote Allowance'}: +${formatCurrency(calcResult.remoteAllowance * calcResult.multiplier)}\n` : ''}${calcResult.riskAllowance > 0 ? `${isNp ? 'जोखिम तथा सुरक्षा भत्ता' : 'Risk Allowance'}: +${formatCurrency(calcResult.riskAllowance * calcResult.multiplier)}\n` : ''}------------------------------------------------
${isNp ? 'कुल सकल आम्दानी' : 'Gross Earnings'}: ${formatCurrency(calcResult.periodGross)}
${isNp ? 'कर्मचारी सञ्चय कोष (१०%)' : 'Provident Fund (EPF)'}: -${formatCurrency(calcResult.periodPF)}
${isNp ? 'प्रहरी कल्याणकारी कोष' : 'Police Welfare Fund'}: -${formatCurrency(calcResult.periodWelfare)}
${isNp ? 'सावधिक जीवन बीमा' : 'Life Insurance'}: -${formatCurrency(calcResult.periodInsurance)}
${isNp ? 'प्रगतिशील आयकर' : 'Income Tax'}: -${formatCurrency(calcResult.periodTax)}
${isNp ? 'कुल कट्टी' : 'Total Deductions'}: -${formatCurrency(calcResult.periodTotalDeductions)}
------------------------------------------------
${isNp ? 'हात्मा आउने खुद तलब' : 'Net Take-Home Pay'}: ${formatCurrency(calcResult.netSalary)}
${isNp ? 'सरकारी कुल प्याकेज' : 'Total Govt Package'}: ${formatCurrency(calcResult.governmentPackage)}
    `.trim();
    onCopy(slip);
  };

  const handleShare = (platform: 'whatsapp' | 'facebook' | 'messenger' | 'viber') => {
    if (typeof window === 'undefined') return;
    const periodLabel =
      policePeriodView === 'half-monthly'
        ? (isNp ? 'अर्धमासिक' : 'Half-Monthly')
        : policePeriodView === 'yearly'
        ? (isNp ? 'वार्षिक' : 'Yearly')
        : (isNp ? 'मासिक' : 'Monthly');

    const shareText = isNp
      ? `👮 नेपाल प्रहरी तलब क्याल्कुलेटर २०८३/२०८४ अनुसार ${selectedPos.label} को ${periodLabel} खुद तलब ${formatCurrency(calcResult.netSalary)} र सकल आम्दानी ${formatCurrency(calcResult.periodGross)} रहेको छ। पूरा तलब स्लिप हेर्नुहोस्: ${window.location.href}`
      : `Nepal Police Salary Calculator 2083/2084: ${periodLabel} net pay for ${selectedPos.label} is ${formatCurrency(calcResult.netSalary)}. View details: ${window.location.href}`;

    let shareUrl = '';
    if (platform === 'whatsapp') {
      shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    } else if (platform === 'facebook') {
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
    } else if (platform === 'messenger') {
      shareUrl = `https://www.facebook.com/dialog/send?link=${encodeURIComponent(window.location.href)}&app_id=291494419107518&redirect_uri=${encodeURIComponent(window.location.href)}`;
    } else if (platform === 'viber') {
      shareUrl = `viber://forward?text=${encodeURIComponent(shareText)}`;
    }
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  const handleScrollToCalculator = () => {
    const el = document.getElementById('police-breakdown-card') || document.getElementById('police-calculator');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Filtered positions for table
  const filteredPositions = useMemo(() => {
    return POLICE_POSITIONS.filter((p) => {
      const matchesSearch =
        tableSearch === '' ||
        p.label.toLowerCase().includes(tableSearch.toLowerCase()) ||
        p.labelEn.toLowerCase().includes(tableSearch.toLowerCase()) ||
        p.cat.toLowerCase().includes(tableSearch.toLowerCase());
      return matchesSearch;
    });
  }, [tableSearch]);

  return (
    <div className="space-y-16 animate-in fade-in duration-200 pb-20 lg:pb-0">
      {/* ----------------------------------------------------------------------- */}
      {/* 1. HERO HEADER BANNER (FULL WIDTH DESIGN)                               */}
      {/* ----------------------------------------------------------------------- */}
      <div className="relative left-1/2 -translate-x-1/2 w-screen -mt-10 bg-gradient-to-b from-blue-950 via-slate-900 to-slate-900 text-white py-10 border-b border-slate-800 shadow-xl overflow-hidden">
        {/* Decorative radial glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
          {/* Breadcrumb Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <button
                onClick={() => onNavigate('home')}
                className="hover:underline text-slate-300 hover:text-white cursor-pointer"
              >
                {isNp ? 'गृहपृष्ठ' : 'Home'}
              </button>
              <span>/</span>
              <button
                onClick={() => onSwitchSpoke('overview')}
                className="hover:underline text-slate-300 hover:text-white cursor-pointer"
              >
                SalaryHub
              </button>
              <span>/</span>
              <button
                onClick={() => onSwitchSpoke('police')}
                className="hover:underline text-slate-300 hover:text-white cursor-pointer"
              >
                {isNp ? 'नेपाल प्रहरी' : 'Nepal Police'}
              </button>
              {policePosId && (
                <>
                  <span>/</span>
                  <span className="text-blue-400 font-bold">
                    {selectedPos.label}
                  </span>
                </>
              )}
            </nav>

            {/* Last Updated Date badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/90 text-blue-400 text-xs font-bold border border-slate-700/80 shadow-xs">
              <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>{isNp ? 'अद्यावधिक मिति: २०८३/०६/२०' : 'Last Updated: 2083/06/20'}</span>
            </div>
          </div>

          {/* Hero Header Content (Dynamic H1 & Description per selected position) */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                {policeSeoMeta.h1}
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                {policeSeoMeta.heroDesc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    navigator.clipboard.writeText(window.location.href);
                    onCopy(isNp ? 'पृष्ठको लिङ्क कपी भयो!' : 'Page link copied!');
                  }
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs transition-all cursor-pointer shadow-sm"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{isNp ? 'शेयर' : 'Share'}</span>
              </button>

              <button
                onClick={() => {
                  if (typeof window !== 'undefined') window.print();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{isNp ? 'तलब स्लिप प्रिन्ट' : 'Print Slip'}</span>
              </button>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80">
            <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-sm">
              <span className="text-[11px] font-bold text-blue-300 uppercase tracking-wide block">
                {isNp ? 'कुल दर्जा / तह' : 'Total Ranks'}
              </span>
              <span className="text-lg sm:text-xl font-black text-white mt-0.5 block">
                {isNp ? '१५ दर्जा' : '15 Ranks'}
              </span>
              <span className="text-[10px] text-slate-400 block mt-0.5">
                {isNp ? 'जवान देखि आईजिपी सम्म' : 'Constable to IGP'}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-sm">
              <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-wide block">
                {isNp ? 'मासिक रासन भत्ता' : 'Monthly Ration'}
              </span>
              <span className="text-lg sm:text-xl font-black text-emerald-400 mt-0.5 block">
                {isNp ? 'रु ६,५००–९,०००' : 'NPR 6.5k - 9k'}
              </span>
              <span className="text-[10px] text-slate-400 block mt-0.5">
                {isNp ? 'नगद वा मेस खाना' : 'Cash or Mess Meal'}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-sm">
              <span className="text-[11px] font-bold text-cyan-300 uppercase tracking-wide block">
                {isNp ? 'एफपियु / युएन मिसन' : 'UN FPU Mission'}
              </span>
              <span className="text-lg sm:text-xl font-black text-cyan-400 mt-0.5 block">
                {isNp ? '१५–२० लाख बचत' : '1.5 - 2.0M Savings'}
              </span>
              <span className="text-[10px] text-slate-400 block mt-0.5">
                {isNp ? 'शान्ति मिसन अवसर' : 'Peacekeeping quota'}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-sm">
              <span className="text-[11px] font-bold text-purple-300 uppercase tracking-wide block">
                {isNp ? 'पेन्सन सेवा अवधि' : 'Pension Eligibility'}
              </span>
              <span className="text-lg sm:text-xl font-black text-purple-300 mt-0.5 block">
                {isNp ? '१६ देखि २० वर्ष' : '16 to 20 Years'}
              </span>
              <span className="text-[10px] text-slate-400 block mt-0.5">
                {isNp ? 'जवान १६, असई १८, अधिकृत २०' : 'Constable 16, ASI 18, Officer 20'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ----------------------------------------------------------------------- */}
      {/* 2. DEDICATED NEPAL POLICE SALARY CALCULATOR                             */}
      {/* ----------------------------------------------------------------------- */}
      <section id="police-calculator" className="space-y-8 scroll-mt-24">
        <div className="space-y-6">
          {/* Quick Presets Bar */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 whitespace-nowrap uppercase tracking-wider flex items-center gap-1.5 shrink-0">
                <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                <span>{isNp ? 'छिटो छनोट (Presets):' : 'Quick Presets:'}</span>
              </span>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none flex-nowrap w-full">
                {POLICE_PRESETS.map((preset) => {
                  const isSelected =
                    policePosId === preset.posId &&
                    policeGradeYears === preset.grades;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setPoliceActivePreset(preset.id);
                        handlePositionChange(preset.posId, preset.grades);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border shrink-0 ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/80'
                      }`}
                    >
                      {isNp ? preset.labelNp : preset.labelEn}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* TWO-COLUMN CALCULATOR GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* LEFT FORM PANEL */}
            <div className="lg:col-span-6 flex flex-col h-full">
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 flex-1 flex flex-col justify-between h-full">
                <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <span className="text-lg">⚙️</span>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                    {isNp ? 'प्रहरी कर्मचारी विवरण छान्नुहोस्' : 'Select Nepal Police Details'}
                  </h3>
                </div>

                {/* 2x2 Grid Form Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* 1. श्रेणी / सेवा समूह */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      {isNp ? 'श्रेणी / सेवा समूह (४ वर्ग)' : 'Category / Class (4 Classes)'}
                    </label>
                    <select
                      value={policeCategory}
                      onChange={(e) => {
                        const newCat = e.target.value as PoliceCategory;
                        setPoliceCategory(newCat);
                        const firstInCat = POLICE_POSITIONS.find((p) => p.cat === newCat);
                        if (firstInCat) {
                          handlePositionChange(firstInCat.id);
                        }
                      }}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold cursor-pointer"
                    >
                      {POLICE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* 2. पद / दर्जा */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      {isNp ? 'पद / दर्जा (१५ पदहरू)' : 'Rank / Position (15 Posts)'}
                    </label>
                    <select
                      value={policePosId}
                      onChange={(e) => {
                        handlePositionChange(e.target.value);
                      }}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold cursor-pointer"
                    >
                      {POLICE_CATEGORIES.map((cat) => (
                        <optgroup key={cat} label={`--- ${cat} ---`}>
                          {POLICE_POSITIONS.filter((p) => p.cat === cat).map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.label}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>

                  {/* 3. कार्यरत जिल्ला */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        {isNp ? 'कार्यरत जिल्ला' : 'Working District'}
                      </label>
                      <span className="text-slate-400 cursor-help" title={isNp ? '७७ वटै जिल्लाहरू' : '77 Districts'}>
                        📍
                      </span>
                    </div>
                    <select
                      value={policeSelectedDistrict}
                      onChange={(e) => setPoliceSelectedDistrict(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold cursor-pointer"
                    >
                      {EDCU_OFFICES.map((office) => {
                        const clean = getCleanDistrictName(office.districtNp);
                        return (
                          <option key={office.id} value={clean}>
                            {isNp ? clean : office.districtEn}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {/* 4. रोजगारी प्रकार */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      {isNp ? 'रोजगारी प्रकार' : 'Employment Type'}
                    </label>
                    <select
                      value={policeEmploymentType}
                      onChange={(e) => setPoliceEmploymentType(e.target.value as EmploymentType)}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold cursor-pointer"
                    >
                      <option value="permanent">{isNp ? 'स्थायी (सञ्चय कोष र बीमा कट्टी हुने)' : 'Permanent (EPF + Insurance)'}</option>
                      <option value="contract">{isNp ? 'करार (कट्टीहरू शून्य हुने)' : 'Contract'}</option>
                    </select>
                  </div>
                </div>

                {/* GRADE SLIDER & BUTTONS */}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <span>
                        {isNp
                          ? `ग्रेड (०-${formatNumber(selectedPos.gmax)}):`
                          : `Grade (0-${selectedPos.gmax}):`}
                      </span>
                      <span className="text-blue-600 font-black">
                        {formatNumber(calcResult.grades)}
                      </span>
                    </label>
                    <span className="text-[11px] font-bold text-slate-500">
                      {isNp ? 'दर:' : 'Rate:'} {formatCurrency(calcResult.gradeRate)} (
                      {calcResult.gradeAllowance > 0
                        ? `+${formatCurrency(calcResult.gradeAllowance * calcResult.multiplier)}`
                        : isNp
                        ? '० ग्रेड'
                        : '0 Grade'}
                      )
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPoliceGradeYears((prev) => Math.max(0, prev - 1))}
                      disabled={calcResult.grades <= 0 || selectedPos.gmax === 0}
                      className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-black flex items-center justify-center shrink-0 disabled:opacity-30 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>

                    <input
                      type="range"
                      min="0"
                      max={selectedPos.gmax || 1}
                      value={calcResult.grades}
                      onChange={(e) => setPoliceGradeYears(Number(e.target.value))}
                      disabled={selectedPos.gmax === 0}
                      className="w-full accent-blue-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-800 rounded-lg disabled:opacity-40"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setPoliceGradeYears((prev) =>
                          Math.min(selectedPos.gmax, prev + 1)
                        )
                      }
                      disabled={
                        calcResult.grades >= selectedPos.gmax ||
                        selectedPos.gmax === 0
                      }
                      className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-black flex items-center justify-center shrink-0 disabled:opacity-30 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* ALLOWANCES CHECKLIST */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-base">🎁</span>
                      <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                        {isNp ? 'भत्ता तथा सुविधाहरू' : 'Allowances & Benefits'}
                      </h4>
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {isNp ? 'आधिकारिक दर अनुसार' : 'Official Rates'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {/* 1. महँगी भत्ता */}
                    <label className="flex items-center justify-between p-3 rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/40 dark:bg-blue-950/30 hover:bg-blue-100/50 dark:hover:bg-blue-900/40 cursor-pointer transition-colors">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={policeHasDearness}
                          onChange={(e) => setPoliceHasDearness(e.target.checked)}
                          className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                        />
                        <span className="font-extrabold text-blue-900 dark:text-blue-300 truncate">
                          {isNp ? 'महँगी भत्ता' : 'Dearness Allowance'}
                        </span>
                      </div>
                      <div className="relative group shrink-0">
                        <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                        <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                          {isNp
                            ? 'प्रत्येक प्रहरी कर्मचारीलाई मासिक रु २,००० महँगी भत्ता उपलब्ध हुन्छ।'
                            : 'NPR 2,000/month dearness allowance provided to police personnel.'}
                        </div>
                      </div>
                    </label>

                    {/* 2. रासन भत्ता */}
                    <label className="flex items-center justify-between p-3 rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/40 dark:bg-blue-950/30 hover:bg-blue-100/50 dark:hover:bg-blue-900/40 cursor-pointer transition-colors">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={policeHasRation}
                          onChange={(e) => setPoliceHasRation(e.target.checked)}
                          className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                        />
                        <span className="font-extrabold text-blue-900 dark:text-blue-300 truncate">
                          {isNp ? 'रासन भत्ता' : 'Ration Allowance'}
                        </span>
                      </div>
                      <div className="relative group shrink-0">
                        <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                        <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                          {isNp
                            ? 'जिल्लाको दररेट अनुसार मासिक करिब रु ८,५०० नगद रासन भत्ता।'
                            : 'NPR 8,500/month cash ration credited directly to bank account.'}
                        </div>
                      </div>
                    </label>

                    {/* 3. चाडपर्व भत्ता */}
                    <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={policeHasDashain}
                          onChange={(e) => setPoliceHasDashain(e.target.checked)}
                          className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                        />
                        <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                          {isNp ? 'चाडपर्व भत्ता' : 'Festival Bonus (Dashain)'}
                        </span>
                      </div>
                      <div className="relative group shrink-0">
                        <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                        <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                          {isNp
                            ? 'बडादशैँमा १ महिनाको पूरा आधारभूत तलब (ग्रेड सहित) बराबर चाडपर्व खर्च पाइन्छ।'
                            : 'Annual festival bonus equal to 1 month salary after grades.'}
                        </div>
                      </div>
                    </label>

                    {/* 4. पोशाक भत्ता */}
                    <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={policeHasDress}
                          onChange={(e) => setPoliceHasDress(e.target.checked)}
                          className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                        />
                        <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                          {isNp ? 'पोशाक भत्ता' : 'Dress Allowance'}
                        </span>
                      </div>
                      <div className="relative group shrink-0">
                        <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                        <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                          {isNp
                            ? 'वार्षिक रु १०,००० पोशाक/वर्दी भत्ता उपलब्ध हुन्छ।'
                            : 'Annual dress allowance NPR 10,000.'}
                        </div>
                      </div>
                    </label>

                    {/* 5. दुर्गम क्षेत्र भत्ता */}
                    <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={policeHasRemote}
                          onChange={(e) => setPoliceHasRemote(e.target.checked)}
                          className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                        />
                        <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                          {isNp ? 'दुर्गम क्षेत्र भत्ता' : 'Remote Allowance'}
                        </span>
                      </div>
                      <div className="relative group shrink-0">
                        <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                        <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                          {isNp
                            ? 'जिल्लाको वर्गीकरण अनुसार क देखि ङ वर्गसम्म मासिक दुर्गम भत्ता।'
                            : 'Remote hardship allowance based on district tier.'}
                        </div>
                      </div>
                    </label>

                    {/* 6. जोखिम तथा सुरक्षा भत्ता */}
                    <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={policeHasRisk}
                          onChange={(e) => setPoliceHasRisk(e.target.checked)}
                          className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                        />
                        <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                          {isNp ? 'जोखिम तथा सुरक्षा भत्ता' : 'Risk & Security Allowance'}
                        </span>
                      </div>
                      <div className="relative group shrink-0">
                        <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                        <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                          {isNp
                            ? 'प्रहरी कर्मचारीलाई मासिक रु २,००० जोखिम तथा सुरक्षा भत्ता।'
                            : 'Police operational risk allowance.'}
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SUMMARY & RESULT PANEL (SAME DESIGN AS NIZAMATI & ARMY) */}
            <div className="lg:col-span-6 flex flex-col h-full">
              <div
                id="police-breakdown-card"
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-sm flex-1 flex flex-col justify-between h-full space-y-6"
              >
                {/* HEADER WITH TITLE & PERIOD TOGGLES */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-snug">
                      {isNp
                        ? `${selectedPos.cat} - ${selectedPos.label} (ग्रेड ${policeGradeYears}): तलब तथा सेवा सुविधा`
                        : `${selectedPos.cat} - ${selectedPos.label} (Grade ${policeGradeYears}): Salary & Benefits`}
                    </h3>
                  </div>

                  {/* PERIOD TOGGLES */}
                  <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPolicePeriodView('half-monthly')}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        policePeriodView === 'half-monthly'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {isNp ? 'अर्धमासिक' : 'Half-Mo'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPolicePeriodView('monthly')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        policePeriodView === 'monthly'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {isNp ? 'मासिक' : 'Monthly'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPolicePeriodView('yearly')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        policePeriodView === 'yearly'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {isNp ? 'वार्षिक' : 'Yearly'}
                    </button>
                  </div>
                </div>

                {/* 3 HIGHLIGHT KPI CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5">
                  {/* 1. हात्मा आउने खुद तलब */}
                  <div className="px-3.5 py-2.5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 flex flex-col justify-center">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 leading-tight">
                      {isNp ? 'हात्मा आउने खुद' : 'Take-Home (Net)'}
                    </span>
                    <div className="mt-0.5 flex items-baseline flex-nowrap font-black text-emerald-600 dark:text-emerald-300 tracking-tight">
                      <span
                        className={`font-black tabular-nums tracking-tight whitespace-nowrap ${
                          policePeriodView === 'yearly'
                            ? 'text-base sm:text-base lg:text-lg xl:text-xl'
                            : 'text-lg sm:text-xl md:text-2xl'
                        }`}
                      >
                        {formatCurrency(calcResult.netSalary)}
                      </span>
                    </div>
                  </div>

                  {/* 2. कुल सकल आम्दानी */}
                  <div className="px-3.5 py-2.5 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-300 dark:border-blue-800 text-blue-900 dark:text-blue-200 flex flex-col justify-center">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 leading-tight">
                      {isNp ? 'कुल सकल आम्दानी' : 'Gross Earnings'}
                    </span>
                    <div className="mt-0.5 flex items-baseline flex-nowrap font-black text-blue-600 dark:text-blue-300 tracking-tight">
                      <span
                        className={`font-black tabular-nums tracking-tight whitespace-nowrap ${
                          policePeriodView === 'yearly'
                            ? 'text-base sm:text-base lg:text-lg xl:text-xl'
                            : 'text-lg sm:text-xl md:text-2xl'
                        }`}
                      >
                        {formatCurrency(calcResult.periodGross)}
                      </span>
                    </div>
                  </div>

                  {/* 3. सरकारी कुल प्याकेज */}
                  <div className="px-3.5 py-2.5 rounded-2xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-300 dark:border-purple-800 text-purple-900 dark:text-purple-200 flex flex-col justify-center">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400 leading-tight">
                      {isNp ? 'सरकारी कुल प्याकेज' : 'Total Govt Package'}
                    </span>
                    <div className="mt-0.5 flex items-baseline flex-nowrap font-black text-purple-600 dark:text-purple-300 tracking-tight">
                      <span
                        className={`font-black tabular-nums tracking-tight whitespace-nowrap ${
                          policePeriodView === 'yearly'
                            ? 'text-base sm:text-base lg:text-lg xl:text-xl'
                            : 'text-lg sm:text-xl md:text-2xl'
                        }`}
                      >
                        {formatCurrency(calcResult.governmentPackage)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* SALARY BREAKDOWN TABLE */}
                <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {/* Earnings */}
                  <div className="p-4 bg-slate-50/60 dark:bg-slate-800/40 space-y-2">
                    <div className="font-extrabold text-slate-900 dark:text-white pb-1 border-b border-slate-200 dark:border-slate-700 flex justify-between">
                      <span>➕ {isNp ? 'आम्दानी तथा भत्ता' : 'Earnings & Allowances'}</span>
                      <span>{formatCurrency(calcResult.periodGross)}</span>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>{isNp ? 'सुरु आधारभूत तलब:' : 'Base Starting Salary:'}</span>
                        <span className="font-bold">
                          {formatCurrency(calcResult.baseSalary * calcResult.multiplier)}
                        </span>
                      </div>

                      {calcResult.gradeAllowance > 0 && (
                        <div className="flex justify-between text-slate-600 dark:text-slate-300">
                          <span>
                            {isNp
                              ? `ग्रेड रकम (${formatNumber(calcResult.grades)} वर्ष):`
                              : `Grade Allowance (${calcResult.grades} Yrs):`}
                          </span>
                          <span className="font-bold text-emerald-600 dark:text-emerald-400">
                            +{formatCurrency(calcResult.gradeAllowance * calcResult.multiplier)}
                          </span>
                        </div>
                      )}

                      {calcResult.inflationAllowance > 0 && (
                        <div className="flex justify-between text-slate-600 dark:text-slate-300">
                          <span>{isNp ? 'महँगी भत्ता:' : 'Dearness Allowance:'}</span>
                          <span className="font-bold">
                            +{formatCurrency(calcResult.inflationAllowance * calcResult.multiplier)}
                          </span>
                        </div>
                      )}

                      {calcResult.rationAllowance > 0 && (
                        <div className="flex justify-between text-slate-600 dark:text-slate-300">
                          <span>{isNp ? 'रासन भत्ता (नगद):' : 'Ration Allowance:'}</span>
                          <span className="font-bold">
                            +{formatCurrency(calcResult.rationAllowance * calcResult.multiplier)}
                          </span>
                        </div>
                      )}

                      {calcResult.remoteAllowance > 0 && (
                        <div className="flex justify-between text-slate-600 dark:text-slate-300">
                          <span>{isNp ? 'दुर्गम क्षेत्र भत्ता:' : 'Remote Hardship Allowance:'}</span>
                          <span className="font-bold">
                            +{formatCurrency(calcResult.remoteAllowance * calcResult.multiplier)}
                          </span>
                        </div>
                      )}

                      {calcResult.riskAllowance > 0 && (
                        <div className="flex justify-between text-slate-600 dark:text-slate-300">
                          <span>{isNp ? 'जोखिम तथा सुरक्षा भत्ता:' : 'Risk Allowance:'}</span>
                          <span className="font-bold">
                            +{formatCurrency(calcResult.riskAllowance * calcResult.multiplier)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Deductions */}
                  <div className="p-4 bg-white dark:bg-slate-900 space-y-2">
                    <div className="font-extrabold text-slate-900 dark:text-white pb-1 border-b border-slate-200 dark:border-slate-700 flex justify-between">
                      <span>➖ {isNp ? 'कट्टीहरू' : 'Deductions'}</span>
                      <span className="text-rose-600 font-bold">
                        -{formatCurrency(calcResult.periodTotalDeductions)}
                      </span>
                    </div>

                    <div className="space-y-1.5 pt-1 text-slate-600 dark:text-slate-300">
                      {calcResult.periodPF > 0 && (
                        <div className="flex justify-between">
                          <span>{isNp ? 'कर्मचारी सञ्चय कोष (१०%):' : 'Provident Fund (10%):'}</span>
                          <span className="font-bold">-{formatCurrency(calcResult.periodPF)}</span>
                        </div>
                      )}

                      {calcResult.periodWelfare > 0 && (
                        <div className="flex justify-between">
                          <span>{isNp ? 'प्रहरी कल्याणकारी कोष:' : 'Police Welfare Fund:'}</span>
                          <span className="font-bold">-{formatCurrency(calcResult.periodWelfare)}</span>
                        </div>
                      )}

                      {calcResult.periodInsurance > 0 && (
                        <div className="flex justify-between">
                          <span>{isNp ? 'सावधिक जीवन बीमा:' : 'Life Insurance:'}</span>
                          <span className="font-bold">-{formatCurrency(calcResult.periodInsurance)}</span>
                        </div>
                      )}

                      {calcResult.periodTax > 0 && (
                        <div className="flex justify-between">
                          <span>{isNp ? 'प्रगतिशील आयकर:' : 'Income Tax:'}</span>
                          <span className="font-bold text-rose-600">
                            -{formatCurrency(calcResult.periodTax)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* BOTTOM ACTION BAR */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopySlip}
                      className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isNp ? 'स्लिप कपी' : 'Copy Slip'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (typeof window !== 'undefined') window.print();
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>{isNp ? 'प्रिन्ट' : 'Print'}</span>
                    </button>
                  </div>

                  {/* Social Share Icons (SVG Brand Icons matching Civil Service template) */}
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {/* 1. WhatsApp */}
                    <button
                      type="button"
                      onClick={() => handleShare('whatsapp')}
                      title="WhatsApp"
                      aria-label="Share on WhatsApp"
                      className="w-8 h-8 rounded-lg bg-[#25D366] text-white hover:opacity-90 flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer shadow-xs"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.969.587 1.761.859 2.796.859 3.179 0 5.767-2.587 5.767-5.766.001-3.187-2.575-5.77-5.767-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.634.053-1.077-.089-.413-.133-.951-.318-1.637-.616-1.542-.669-2.544-2.228-2.621-2.33-.077-.103-.624-.83-.624-1.583 0-.754.394-1.126.534-1.282.141-.157.308-.196.411-.196.103 0 .205.001.296.006.096.005.225-.036.352.27.13.313.444 1.082.483 1.161.039.078.065.17.013.273-.052.103-.078.167-.156.257-.078.09-.164.2-.234.269-.078.077-.16.16-.069.317.091.156.404.667.868 1.08.597.532 1.101.697 1.258.775.156.078.248.068.34-.038.092-.105.394-.458.499-.615.105-.157.21-.131.352-.078.143.052.909.428 1.066.507.157.078.261.117.299.183.039.065.039.379-.105.784z"/>
                      </svg>
                    </button>

                    {/* 2. Facebook */}
                    <button
                      type="button"
                      onClick={() => handleShare('facebook')}
                      title="Facebook"
                      aria-label="Share on Facebook"
                      className="w-8 h-8 rounded-lg bg-[#1877F2] text-white hover:opacity-90 flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer shadow-xs"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </button>

                    {/* 3. Messenger */}
                    <button
                      type="button"
                      onClick={() => handleShare('messenger')}
                      title="Messenger"
                      aria-label="Share on Messenger"
                      className="w-8 h-8 rounded-lg bg-[#0084FF] text-white hover:opacity-90 flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer shadow-xs"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.745 6.615 4.473 8.652v4.237l4.086-2.242c1.085.3 2.235.464 3.441.464 6.627 0 12-4.974 12-11.111S18.627 0 12 0zm1.192 14.963l-3.056-3.26-5.962 3.26 6.557-6.963 3.13 3.26 5.888-3.26-6.557 6.963z"/>
                      </svg>
                    </button>

                    {/* 4. Viber */}
                    <button
                      type="button"
                      onClick={() => handleShare('viber')}
                      title="Viber"
                      aria-label="Share on Viber"
                      className="w-8 h-8 rounded-lg bg-[#7360F2] text-white hover:opacity-90 flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer shadow-xs"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M19.78 4.22A11.02 11.02 0 0 0 12 .98C5.93.98 1 5.91 1 11.98c0 2.12.6 4.14 1.74 5.88L1.1 22.9l5.24-1.61a10.96 10.96 0 0 0 5.66 1.57c6.07 0 11-4.93 11-11 0-2.94-1.14-5.71-3.22-7.64zm-2.07 11.18c-.28.78-1.4 1.45-2.29 1.63-.61.12-1.41.22-4.08-.88-3.42-1.41-5.63-4.88-5.8-5.11-.17-.23-1.39-1.85-1.39-3.53 0-1.68.88-2.51 1.19-2.85.31-.34.68-.43.91-.43.23 0 .46 0 .66.01.21.01.49-.08.77.58.28.68.96 2.34 1.05 2.51.09.17.15.37.03.6-.12.23-.18.37-.35.58-.17.2-.36.45-.51.61-.17.17-.35.36-.15.7.2.34.89 1.46 1.91 2.37 1.31 1.17 2.42 1.53 2.76 1.7.34.17.54.14.74-.09.2-.23.86-1 1.09-1.34.23-.34.46-.28.77-.17.31.11 1.98.93 2.32 1.1.34.17.57.26.66.4.09.14.09.82-.19 1.6z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* 3. HOW TO USE THIS CALCULATOR & WITH THE VIDEO GUIDE                */}
      {/* ------------------------------------------------------------------- */}
      <section id="police-video-guide" className="space-y-10 pt-4">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800 shadow-2xs">
            <Video className="w-3.5 h-3.5" />
            <span>{isNp ? 'भिडियो गाइड र प्रयोग विधि' : 'Video Tutorial & Walkthrough'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isNp ? 'क्याल्कुलेटर कसरी प्रयोग गर्ने र भिडियो निर्देशिका' : 'How to Use this Calculator & Video Guide'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            {isNp
              ? 'तलको भिडियो ट्युटोरियल हेरेर र ४ सरल चरणहरू पछ्याएर आफ्नो तलब स्लिप, सञ्चय कोष, रासन भत्ता र कर कट्टीको हिसाब बुझ्नुहोस्।'
              : 'Watch the official video tutorial and follow the 4 simple steps below to understand your police salary slip, grades, and deductions.'}
          </p>
        </div>

        {/* 1. EMBEDDED OFFICIAL YOUTUBE VIDEO GUIDE */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-slate-950 text-white overflow-hidden shadow-2xl border border-slate-800 transition-all hover:border-slate-700">
          <div className="relative aspect-video w-full bg-black overflow-hidden">
            <iframe
              src="https://www.youtube.com/embed/UnSrBpLHXqs"
              title="Nepal Police Salary Calculator Tutorial"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>

        {/* 2. HOW TO USE THE CALCULATOR - 4 STEPS BELOW */}
        <div className="space-y-4 pt-2">
          <div className="text-center space-y-2 pb-2 flex flex-col items-center justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800">
              <Lightbulb className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>{isNp ? 'चरणबद्ध कार्यप्रणाली' : 'Step-by-Step Walkthrough'}</span>
            </div>
            <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {isNp ? 'क्याल्कुलेटर प्रयोग गर्ने ४ सरल चरणहरू' : '4 Simple Steps to Use the Calculator'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              {isNp ? 'क्रमशः तलका चरणहरू पूरा गरी आधिकारिक नेपाल प्रहरी तलब स्लिप तयार गर्नुहोस्:' : 'Follow these 4 simple steps sequentially to compute your police take-home pay:'}
            </p>
          </div>

          {/* 4 Steps Cards Grid Below */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                step: '१',
                stepEn: '1',
                icon: ShieldCheck,
                accentColor: 'border-blue-500 bg-blue-500',
                badgeBg: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
                titleNp: 'प्रहरी दर्जा / पद छान्नुहोस्',
                titleEn: '1. Select Police Rank',
                descNp: 'प्रहरी महानिरीक्षक (IGP) देखि जवान र फलोअर्ससम्म आफ्नो दर्जा ड्रपडाउनबाट छनोट गर्नुहोस्। सुरु तलब र अधिकतम ग्रेड स्वतः लोड हुन्छ।',
                descEn: 'Select your rank from IGP to Constable/Follower. Base salary and max grades load automatically.',
              },
              {
                step: '२',
                stepEn: '2',
                icon: TrendingUp,
                accentColor: 'border-emerald-500 bg-emerald-500',
                badgeBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
                titleNp: 'सञ्चित ग्रेड संख्या राख्नुहोस्',
                titleEn: '2. Enter Seniority Grades',
                descNp: 'सेवा अवधि अनुसार प्राप्त वार्षिक ग्रेड संख्या प्रविष्ट गर्नुहोस् (प्रति ग्रेड दर स्वतः गणना भएर तलबमा थपिन्छ)।',
                descEn: 'Input accumulated service grades. The increment rate is automatically added to the base pay.',
              },
              {
                step: '३',
                stepEn: '3',
                icon: MapPin,
                accentColor: 'border-amber-500 bg-amber-500',
                badgeBg: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
                titleNp: 'जिल्ला र भत्ताहरू छान्नुहोस्',
                titleEn: '3. District & Allowances',
                descNp: 'कार्यरत जिल्ला अनुसार दुर्गम भत्ता, मासिक रासन भत्ता, महँगी भत्ता (रु २,०००) र प्रहरी जोखिम सुरक्षा भत्ता छनोट गर्नुहोस्।',
                descEn: 'Select posting district for remote allowance, monthly cash ration, dearness pay, and risk security pay.',
              },
              {
                step: '४',
                stepEn: '4',
                icon: Receipt,
                accentColor: 'border-purple-500 bg-purple-500',
                badgeBg: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300',
                titleNp: 'खुद तलब स्लिप र कट्टी हेर्नुहोस्',
                titleEn: '4. Instant Pay Slip & Print',
                descNp: 'सञ्चय कोष (१०%), प्रहरी कल्याणकारी कोष, बीमा र कर कट्टी सहितको आधिकारिक तलब स्लिप तुरुन्त हेर्नुहोस्, प्रिन्ट गर्नुहोस् वा सेयर गर्नुहोस्।',
                descEn: 'Get instant itemized take-home pay, police welfare fund, insurance, tax deductions, and printable slip.',
              },
            ].map((s, idx) => {
              const IconComp = s.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 hover:border-blue-400 dark:hover:border-blue-600 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-1 rounded-lg font-black text-xs inline-flex items-center gap-1.5 ${s.badgeBg}`}>
                        <span>{isNp ? `चरण ${s.step}` : `Step ${s.stepEn}`}</span>
                      </span>
                      <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <IconComp className="w-4 h-4" />
                      </div>
                    </div>

                    <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                      {isNp ? s.titleNp : s.titleEn}
                    </h4>

                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {isNp ? s.descNp : s.descEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------------- */}
      {/* 4. OFFICIAL COMPLETE RANK-WISE SALARY TABLE (#police-salary-table)      */}
      {/* ----------------------------------------------------------------------- */}
      <section id="police-salary-table" className="space-y-6 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isNp ? 'आधिकारिक राजपत्र तलबमान' : 'Official Gazetted Scale'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
              {isNp
                ? 'नेपाल प्रहरीका सबै १५ दर्जाको तलबमान तालिका २०८३/२०८४'
                : 'Complete Nepal Police 15 Ranks Salary Scale 2083/2084'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {isNp
                ? 'सुरुवाती आधारभूत तलब, अधिकतम ग्रेड संख्या, प्रति ग्रेड दर र अधिकतम तलबमान'
                : 'Initial basic pay, maximum grades, increment rate, and maximum salary ceiling'}
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={isNp ? 'दर्जा वा पद खोज्नुहोस्...' : 'Search rank...'}
              value={tableSearch}
              onChange={(e) => setTableSearch(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-white font-extrabold border-b border-slate-200 dark:border-slate-700">
                <th className="p-4 sm:p-5">{isNp ? 'दर्जा / पद' : 'Rank / Position'}</th>
                <th className="p-4 sm:p-5">{isNp ? 'श्रेणी / वर्ग' : 'Category'}</th>
                <th className="p-4 sm:p-5">{isNp ? 'सुरु तलब' : 'Starting Base'}</th>
                <th className="p-4 sm:p-5">{isNp ? 'ग्रेड दर' : 'Grade Rate'}</th>
                <th className="p-4 sm:p-5">{isNp ? 'अधिकतम ग्रेड' : 'Max Grades'}</th>
                <th className="p-4 sm:p-5">{isNp ? 'अधिकतम तलब' : 'Max Base'}</th>
                <th className="p-4 sm:p-5 text-right">{isNp ? 'कार्य' : 'Action'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredPositions.map((pos) => {
                const isSelected = pos.id === policePosId;
                const maxBasic = pos.base + pos.gmax * pos.grate;
                return (
                  <tr
                    key={pos.id}
                    className={`transition-colors ${
                      isSelected
                        ? 'bg-blue-50/80 dark:bg-blue-950/40 font-bold'
                        : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="p-4 sm:p-5">
                      <div className="font-extrabold text-slate-900 dark:text-white">{pos.label}</div>
                      <div className="text-[11px] text-slate-400 font-medium">{pos.labelEn}</div>
                    </td>
                    <td className="p-4 sm:p-5 text-slate-600 dark:text-slate-300 font-medium">
                      {pos.cat}
                    </td>
                    <td className="p-4 sm:p-5 font-black text-blue-600 dark:text-blue-400 tabular-nums">
                      रु. {pos.base.toLocaleString('ne-NP')}
                    </td>
                    <td className="p-4 sm:p-5 text-slate-500 tabular-nums font-medium">
                      रु. {pos.grate.toLocaleString('ne-NP')}
                    </td>
                    <td className="p-4 sm:p-5 text-slate-700 dark:text-slate-300 font-bold tabular-nums">
                      {pos.gmax} {isNp ? 'ग्रेड' : 'Grades'}
                    </td>
                    <td className="p-4 sm:p-5 font-black text-slate-900 dark:text-white tabular-nums">
                      रु. {maxBasic.toLocaleString('ne-NP')}
                    </td>
                    <td className="p-4 sm:p-5 text-right">
                      <button
                        onClick={() => {
                          handlePositionChange(pos.id);
                          handleScrollToCalculator();
                        }}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all cursor-pointer shadow-2xs hover:scale-105"
                      >
                        {isNp ? 'हिसाब हेर्नुहोस्' : 'Calculate'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* ----------------------------------------------------------------------- */}
      {/* 5. LEAVE & BENEFITS SECTION (बिदा तथा प्रहरी कल्याणकारी सुविधा)         */}
      {/* ----------------------------------------------------------------------- */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="text-center flex flex-col items-center border-b border-slate-100 dark:border-slate-800 pb-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800">
            <Award className="w-3.5 h-3.5" />
            <span>{isNp ? 'प्रहरी ऐन तथा नियमावली' : 'Nepal Police Regulations'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
            {isNp
              ? 'नेपाल प्रहरीको बिदा सुविधा, रासन तथा पेन्सन नियमहरू'
              : 'Leave, Ration & Pension Rules in Nepal Police'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mt-1">
            {isNp
              ? 'प्रहरी कर्मचारीले पाउने विविध बिदाहरू, मासिक रासन भत्ता, कल्याणकारी सुविधा र पेन्सन अधिकार।'
              : 'Details on leaves, ration allowances, UN peacekeeping, and welfare privileges.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 space-y-2">
            <span className="text-2xl">🌴</span>
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
              {isNp ? 'बिदा सुविधा (Leave Entitlements)' : 'Leave Entitlements'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {isNp
                ? 'वार्षिक ३० दिन घर बिदा (सञ्चित गर्न मिल्ने), १२ दिन बिरामी बिदा, ६ दिन भैपरी बिदा तथा १५ दिन किरिया बिदा प्राप्त हुन्छ। महिला प्रहरीका लागि ९८ दिन प्रसूति बिदाको व्यवस्था छ।'
                : '30 days annual home leave (accumulable), 12 days sick leave, 6 days casual leave, and 98 days maternity leave.'}
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 space-y-2">
            <span className="text-2xl">🍲</span>
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
              {isNp ? 'रासन भत्ता सुविधा (Ration Allowance)' : 'Rations Allowance'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {isNp
                ? 'सम्बन्धित जिल्लाको भौगोलिक दररेट अनुसार प्रत्येक महिनाको तलबसँगै मासिक करिब रु ६,५०० देखि ९,००० सम्म नगद रासन भत्ता सिधै बैंक खातामा भुक्तानी हुन्छ।'
                : 'Monthly cash ration allowance (approx. NPR 6,500 - 9,000 based on district rate) credited directly to bank account with salary.'}
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 space-y-2">
            <span className="text-2xl">🎖️</span>
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
              {isNp ? 'पेन्सन तथा युएन मिसन (Pension & UN FPU)' : 'Pension & Missions'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {isNp
                ? 'जवान र हवल्दार तहमा १६ वर्ष, असई र सई तहमा १८ वर्ष र अधिकृत तहमा २० वर्ष सेवापछि आजीवन मासिक पेन्सन। साथै एफपियु तथा युएन मिसनमा १५ देखि २० लाख रुपैयाँसम्म बचत अवसर।'
                : 'Lifetime pension after 16 years for Constables, 18 years for ASI/SI, and 20 years for Officers.'}
            </p>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------------- */}
      {/* 6. FAQS ACCORDION SECTION                                              */}
      {/* ----------------------------------------------------------------------- */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{isNp ? 'प्रायः सोधिने प्रश्नहरू' : 'Frequently Asked Questions'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {isNp ? 'नेपाल प्रहरी तलब तथा सेवा सुविधासम्बन्धी प्रश्नोत्तर' : 'Nepal Police Salary & Benefits FAQs'}
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-3">
          {POLICE_FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-2xs transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-4.5 sm:p-5 text-left flex items-start sm:items-center justify-between gap-3 hover:bg-slate-50/50 dark:hover:bg-slate-850 transition-colors cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                    {isNp ? faq.qNp : faq.qEn}
                  </span>
                  {isOpen ? (
                    <Minus className="w-4 h-4 text-blue-600 shrink-0 mt-1 sm:mt-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-slate-400 shrink-0 mt-1 sm:mt-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 space-y-3 border-t border-slate-100 dark:border-slate-800/80 animate-in fade-in duration-150">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200 text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>{isNp ? faq.highlightNp : faq.highlightEn}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {isNp ? faq.aNp : faq.aEn}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ----------------------------------------------------------------------- */}
      {/* 7. INTERLINKING BAR (MINIMAL HEIGHT, SAME AS NIZAMATI)                  */}
      {/* ----------------------------------------------------------------------- */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-2.5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-base">💼</span>
            <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
              {isNp ? 'अन्य सरकारी तथा सार्वजनिक क्षेत्रको तलबमान हेर्नुहोस्:' : 'Explore Salaries in Other Public Sectors:'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onSwitchSpoke('overview')}
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>{isNp ? 'सबै क्षेत्रहरू' : 'All Sectors'}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-2.5">
          {[
            {
              spoke: 'civil-service' as SalarySubSpoke,
              icon: Building2,
              color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-400',
              border: 'hover:border-blue-500',
              titleNp: 'निजामती सेवा',
              titleEn: 'Civil Service',
              subNp: 'खरिदार देखि सचिव',
              subEn: 'Officer to Secy',
            },
            {
              spoke: 'army' as SalarySubSpoke,
              icon: Award,
              color: 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400',
              border: 'hover:border-emerald-500',
              titleNp: 'नेपाली सेना',
              titleEn: 'Nepal Army',
              subNp: 'सिपाही देखि जर्नेल',
              subEn: 'Soldier to General',
            },
            {
              spoke: 'teacher' as SalarySubSpoke,
              icon: GraduationCap,
              color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/60 dark:text-teal-400',
              border: 'hover:border-teal-500',
              titleNp: 'शिक्षक सेवा',
              titleEn: 'Teacher Salary',
              subNp: 'प्रावि, निमावि, मावि',
              subEn: 'Primary to Sec',
            },
            {
              spoke: 'health' as SalarySubSpoke,
              icon: HeartPulse,
              color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/60 dark:text-rose-400',
              border: 'hover:border-rose-500',
              titleNp: 'स्वास्थ्य सेवा',
              titleEn: 'Health Service',
              subNp: 'अहेव देखि डाक्टर',
              subEn: 'Staff to Doctor',
            },
            {
              spoke: 'judiciary' as SalarySubSpoke,
              icon: Scale,
              color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/60 dark:text-purple-400',
              border: 'hover:border-purple-500',
              titleNp: 'न्याय सेवा',
              titleEn: 'Judiciary',
              subNp: 'अधिकृत र न्यायाधीश',
              subEn: 'Officers & Judges',
            },
            {
              spoke: 'vip' as SalarySubSpoke,
              icon: Crown,
              color: 'text-amber-700 bg-amber-100/70 dark:bg-amber-950/70 dark:text-amber-300',
              border: 'hover:border-amber-500',
              titleNp: 'जनप्रतिनिधि',
              titleEn: 'VIP / Elected',
              subNp: 'मेयर, मन्त्री, प्रधानमन्त्री',
              subEn: 'Mayor to PM',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.spoke}
                type="button"
                onClick={() => onSwitchSpoke(item.spoke)}
                className={`p-2 sm:p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 hover:bg-white dark:hover:bg-slate-800 ${item.border} transition-all text-left flex items-center gap-2 sm:gap-2.5 cursor-pointer group shadow-2xs`}
              >
                <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 ${item.color} group-hover:scale-105 transition-transform`}>
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] sm:text-xs font-extrabold text-slate-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {isNp ? item.titleNp : item.titleEn}
                  </p>
                  <p className="text-[9px] sm:text-[10px] text-slate-500 dark:text-slate-400 truncate leading-tight">
                    {isNp ? item.subNp : item.subEn}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ----------------------------------------------------------------------- */}
      {/* 8. FLOATING MOBILE NET PAY BAR (VISIBLE ON SCROLL)                      */}
      {/* ----------------------------------------------------------------------- */}
      {showMobileFloatingBar && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 shadow-[0_-4px_25px_rgba(0,0,0,0.12)] px-4 py-3 sm:px-6 lg:hidden flex items-center justify-between transition-all duration-300 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
              {isNp ? 'हातमा आउने (NET PAY)' : 'Take-Home (NET PAY)'}
            </span>
            <span className="text-xl sm:text-2xl font-black text-blue-600 dark:text-blue-400 tracking-tight tabular-nums">
              रु. {calcResult.netSalary.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          <button
            type="button"
            onClick={handleScrollToCalculator}
            className="px-4 py-2.5 sm:px-5 sm:py-3 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-black text-xs sm:text-sm rounded-xl shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <span>{isNp ? 'विवरण हेर्नुहोस्' : 'View Breakdown'}</span>
            <span className="text-sm font-black">↓</span>
          </button>
        </div>
      )}
    </div>
  );
};
