import React, { useState, useMemo, useEffect } from 'react';
import {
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
  Shield,
  ShieldCheck,
  Video,
  Lightbulb,
  Receipt,
  Stethoscope
} from 'lucide-react';
import { Language } from '../../data/translations';
import { EDCU_OFFICES } from '../../data/edcuDirectoryData';
import {
  HEALTH_POSITIONS,
  HEALTH_CATEGORIES,
  HEALTH_PRESETS,
  HealthPosition,
  HealthCategory,
  HealthSalaryCalculationInput,
  computeHealthSalary,
  getSelectedHealthPosition,
  getHealthPositionSlug,
  getHealthPositionBySlug,
  getHealthPositionSeoMeta,
  HEALTH_FAQS
} from '../../utils/healthSalaryEngine';
import {
  getCleanDistrictName,
  getDistrictRemoteInfo,
  DisplayPeriod,
  EmploymentType
} from '../../utils/civilSalaryEngine';
import { SalarySubSpoke } from '../pages/SalaryInNepalHubPage';

interface HealthSalarySectionProps {
  language: Language;
  onNavigate: (view: any) => void;
  onSwitchSpoke: (spoke: SalarySubSpoke) => void;
  onCopy: (text: string) => void;
  showMobileFloatingBar: boolean;
  initialSlug?: string | null;
}

export const HealthSalarySection: React.FC<HealthSalarySectionProps> = ({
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
      const pos = getHealthPositionBySlug(initialSlug);
      if (pos) return pos.id;
    }
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      const match = path.match(/\/(?:nepal-health|health|swasthya|salary-in-nepal\/health)\/([a-z0-9-]+)/);
      if (match && match[1]) {
        const pos = getHealthPositionBySlug(match[1]);
        if (pos) return pos.id;
      }
      const params = new URLSearchParams(window.location.search);
      const postParam = params.get('post') || params.get('pos') || params.get('slug');
      if (postParam) {
        const pos = getHealthPositionBySlug(postParam);
        if (pos) return pos.id;
      }
    }
    return 'h05'; // Default 8th Level Doctor (h05)
  };

  const initialPosId = resolveInitialPosId();
  const initialPos = getSelectedHealthPosition(initialPosId);

  // Component State
  const [healthPosId, setHealthPosId] = useState<string>(initialPosId);
  const [healthCategory, setHealthCategory] = useState<HealthCategory>(initialPos.cat);
  const [healthGradeYears, setHealthGradeYears] = useState<number>(3);
  const [healthActivePreset, setHealthActivePreset] = useState<string>('doctor-3g');
  const [healthEmploymentType, setHealthEmploymentType] = useState<EmploymentType>('permanent');
  const [healthSelectedDistrict, setHealthSelectedDistrict] = useState<string>('जुम्ला');
  const [healthPeriodView, setHealthPeriodView] = useState<DisplayPeriod>('monthly');

  // Allowances toggles
  const [healthHasDearness, setHealthHasDearness] = useState<boolean>(true);
  const [healthHasRisk, setHealthHasRisk] = useState<boolean>(true);
  const [healthHasNpa, setHealthHasNpa] = useState<boolean>(true);
  const [healthHasRemote, setHealthHasRemote] = useState<boolean>(true);
  const [healthHasFestival, setHealthHasFestival] = useState<boolean>(true);
  const [healthHasDress, setHealthHasDress] = useState<boolean>(true);

  // Deductions
  const [healthCitAmount, setHealthCitAmount] = useState<number>(2000);

  // Table search & FAQs
  const [healthTableSearch, setHealthTableSearch] = useState<string>('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [faqCategoryFilter, setFaqCategoryFilter] = useState<'all' | 'grades' | 'allowance' | 'deduction' | 'pension'>('all');

  const selectedPos = useMemo(() => getSelectedHealthPosition(healthPosId), [healthPosId]);

  // Synchronize dynamic SEO metadata
  const healthSeoMeta = useMemo(() => {
    return getHealthPositionSeoMeta(healthPosId, isNp);
  }, [healthPosId, isNp]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = healthSeoMeta.title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', healthSeoMeta.metaDesc);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', healthSeoMeta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', healthSeoMeta.metaDesc);
  }, [healthSeoMeta]);

  // Handle position change & URL pushState
  const handlePositionChange = (id: string, grades?: number) => {
    setHealthPosId(id);
    const pos = getSelectedHealthPosition(id);
    setHealthCategory(pos.cat);
    if (grades !== undefined) {
      setHealthGradeYears(grades);
    } else {
      setHealthGradeYears((prev) => Math.min(prev, pos.gmax));
    }
    if (typeof window !== 'undefined') {
      const slug = getHealthPositionSlug(id);
      const isHubPath = window.location.pathname.includes('/salary-in-nepal');
      const targetUrl = isHubPath ? `/salary-in-nepal/health/${slug}` : `/nepal-health/${slug}`;
      window.history.pushState({ posId: id, slug }, '', targetUrl);
    }
  };

  // Salary calculation output
  const calcResult = useMemo(() => {
    const input: HealthSalaryCalculationInput = {
      posId: healthPosId,
      grades: healthGradeYears,
      employmentType: healthEmploymentType,
      district: healthSelectedDistrict,
      hasDearness: healthHasDearness,
      hasRisk: healthHasRisk,
      hasNpa: healthHasNpa,
      hasRemote: healthHasRemote,
      hasFestival: healthHasFestival,
      hasDress: healthHasDress,
      citAmount: healthCitAmount,
      period: healthPeriodView
    };
    return computeHealthSalary(input);
  }, [
    healthPosId,
    healthGradeYears,
    healthEmploymentType,
    healthSelectedDistrict,
    healthHasDearness,
    healthHasRisk,
    healthHasNpa,
    healthHasRemote,
    healthHasFestival,
    healthHasDress,
    healthCitAmount,
    healthPeriodView
  ]);

  const handleCopySlip = () => {
    if (typeof window === 'undefined') return;
    const periodLabel =
      healthPeriodView === 'half-monthly'
        ? (isNp ? 'अर्धमासिक' : 'Half-Monthly')
        : healthPeriodView === 'yearly'
        ? (isNp ? 'वार्षिक' : 'Yearly')
        : (isNp ? 'मासिक' : 'Monthly');

    const slip = `
🏥 नेपाल स्वास्थ्य सेवा तलब स्लिप २०८३/२०८४ (${periodLabel})
------------------------------------------------
तह: ${selectedPos.label} (${selectedPos.cat})
कार्यरत जिल्ला: ${healthSelectedDistrict}
सेवा अवधि (ग्रेड): ${formatNumber(calcResult.grades)} ग्रेड
------------------------------------------------
${isNp ? 'सुरु आधारभूत तलब' : 'Base Salary'}: ${formatCurrency(calcResult.baseSalary * calcResult.multiplier)}
${calcResult.grades > 0 ? `${isNp ? 'ग्रेड रकम' : 'Grade Allowance'} (${calcResult.grades}): +${formatCurrency(calcResult.gradeAllowance * calcResult.multiplier)}\n` : ''}${calcResult.dearnessAllowance > 0 ? `${isNp ? 'महँगी भत्ता' : 'Dearness Allowance'}: +${formatCurrency(calcResult.dearnessAllowance * calcResult.multiplier)}\n` : ''}${calcResult.riskAllowance > 0 ? `${isNp ? 'स्वास्थ्य जोखिम भत्ता' : 'Risk Allowance'}: +${formatCurrency(calcResult.riskAllowance * calcResult.multiplier)}\n` : ''}${calcResult.npaAllowance > 0 ? `${isNp ? 'नन-प्राक्टिसिङ भत्ता (NPA)' : 'NPA Allowance'}: +${formatCurrency(calcResult.npaAllowance * calcResult.multiplier)}\n` : ''}${calcResult.remoteAllowance > 0 ? `${isNp ? 'दुर्गम क्षेत्र भत्ता' : 'Remote Allowance'}: +${formatCurrency(calcResult.remoteAllowance * calcResult.multiplier)}\n` : ''}------------------------------------------------
${isNp ? 'कुल सकल आम्दानी' : 'Gross Earnings'}: ${formatCurrency(calcResult.periodGross)}
${isNp ? 'कर्मचारी सञ्चय कोष (१०%)' : 'Provident Fund (EPF)'}: -${formatCurrency(calcResult.periodPF)}
${isNp ? 'स्वास्थ्य कल्याण कोष' : 'Health Welfare Fund'}: -${formatCurrency(calcResult.periodWelfare)}
${isNp ? 'सावधिक जीवन बीमा' : 'Life Insurance'}: -${formatCurrency(calcResult.periodInsurance)}
${calcResult.periodCIT > 0 ? `${isNp ? 'नागरिक लगानी कोष' : 'CIT'}: -${formatCurrency(calcResult.periodCIT)}\n` : ''}${isNp ? 'प्रगतिशील आयकर' : 'Income Tax'}: -${formatCurrency(calcResult.periodTax)}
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
      healthPeriodView === 'half-monthly'
        ? (isNp ? 'अर्धमासिक' : 'Half-Monthly')
        : healthPeriodView === 'yearly'
        ? (isNp ? 'वार्षिक' : 'Yearly')
        : (isNp ? 'मासिक' : 'Monthly');

    const shareUrl = window.location.href;
    const shareText = `🏥 नेपाल स्वास्थ्य सेवा तलब स्लिप २०८३/२०८४\nतह: ${selectedPos.label}\nकार्यरत जिल्ला: ${healthSelectedDistrict}\nखुद तलब (${periodLabel}): ${formatCurrency(calcResult.netSalary)}\nसकल तलब: ${formatCurrency(calcResult.periodGross)}\n\nआफ्नो तलब हिसाब गर्नुहोस्: ${shareUrl}`;

    switch (platform) {
      case 'whatsapp':
        window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
        break;
      case 'messenger':
        window.open(`fb-messenger://share/?link=${encodeURIComponent(shareUrl)}`, '_blank');
        break;
      case 'viber':
        window.open(`viber://forward?text=${encodeURIComponent(shareText)}`, '_blank');
        break;
    }
  };

  // Filter positions for table
  const filteredPositions = useMemo(() => {
    return HEALTH_POSITIONS.filter((p) => {
      const q = healthTableSearch.trim().toLowerCase();
      if (!q) return true;
      return (
        p.label.toLowerCase().includes(q) ||
        p.labelEn.toLowerCase().includes(q) ||
        p.cat.toLowerCase().includes(q)
      );
    });
  }, [healthTableSearch]);

  // Filter FAQs
  const filteredFaqs = useMemo(() => {
    if (faqCategoryFilter === 'all') return HEALTH_FAQS;
    return HEALTH_FAQS.filter((f) => f.category === faqCategoryFilter);
  }, [faqCategoryFilter]);

  return (
    <div className="space-y-16 animate-in fade-in duration-200 pb-20 lg:pb-0">
      {/* ----------------------------------------------------------------------- */}
      {/* TOP NAVIGATION BANNER & HERO (FULL WIDTH DESIGN)                        */}
      {/* ----------------------------------------------------------------------- */}
      <div className="relative left-1/2 -translate-x-1/2 w-screen -mt-10 bg-gradient-to-b from-rose-950 via-slate-900 to-slate-900 text-white py-10 border-b border-slate-800 shadow-xl overflow-hidden">
        {/* Decorative radial glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
          {/* Breadcrumb Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-rose-300">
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
                {isNp ? 'तलबमान हब' : 'Salary Hub'}
              </button>
              <span>/</span>
              <span className="text-white font-bold">
                {isNp ? 'नेपाल स्वास्थ्य सेवा तलबमान' : 'Health Service Pay Scales'}
              </span>
            </nav>

            <button
              onClick={() => onSwitchSpoke('overview')}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all border border-slate-700 cursor-pointer shadow-xs"
            >
              <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              <span>{isNp ? 'सबै सेवा तुलना हब' : 'All Sectors Hub'}</span>
            </button>
          </div>

          {/* Hero Main Content */}
          <div className="space-y-4 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-black tracking-wider uppercase">
              <HeartPulse className="w-4 h-4 text-rose-400" />
              <span>{isNp ? 'नेपाल स्वास्थ्य सेवा तहगत नयाँ तलबमान २०८३' : 'Health Service Pay Scale 2083/2084'}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              {healthSeoMeta.h1}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
              {healthSeoMeta.heroDesc}
            </p>
          </div>

          {/* Service Statistics / Highlights Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80 backdrop-blur-xs">
              <span className="text-xs text-slate-400 block font-semibold">{isNp ? '१२ औं तह (महानिर्देशक)' : '12th Level DG'}</span>
              <span className="text-lg font-black text-white">{formatCurrency(62680)}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80 backdrop-blur-xs">
              <span className="text-xs text-slate-400 block font-semibold">{isNp ? '८ औं तह (एमबीबीएस डाक्टर)' : '8th Level Doctor'}</span>
              <span className="text-lg font-black text-white">{formatCurrency(43688)}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80 backdrop-blur-xs">
              <span className="text-xs text-slate-400 block font-semibold">{isNp ? '५ औं तह (HA / स्टाफ नर्स)' : '5th Level HA/Nurse'}</span>
              <span className="text-lg font-black text-white">{formatCurrency(34730)}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80 backdrop-blur-xs">
              <span className="text-xs text-slate-400 block font-semibold">{isNp ? 'नन-प्राक्टिसिङ (NPA)' : 'NPA Allowance'}</span>
              <span className="text-lg font-black text-rose-400">२०% - ५०%</span>
            </div>
          </div>
        </div>
      </div>

      {/* ----------------------------------------------------------------------- */}
      {/* 1. DEDICATED HEALTH INTERACTIVE SALARY CALCULATOR                       */}
      {/* ----------------------------------------------------------------------- */}
      <section id="health-calculator" className="space-y-6">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-8">
          {/* Header Title */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-xs font-extrabold uppercase border border-rose-200 dark:border-rose-800">
                  {isNp ? 'द्रुत तलब क्यालकुलेटर' : 'Health Pay Calculator'}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                  {isNp ? 'नेपाल स्वास्थ्य सेवा ऐन २०५३ र राजपत्र' : 'Health Service Act 2053'}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {isNp ? 'स्वास्थ्य सेवा तलब तथा खुद पारिश्रमिक क्यालकुलेटर' : 'Health Service Net Salary Calculator'}
              </h2>
            </div>

            {/* Presets Bar */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-bold text-slate-500 mr-1">{isNp ? 'पपुलर तह:' : 'Presets:'}</span>
              {HEALTH_PRESETS.map((preset) => {
                const isActive = healthActivePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setHealthActivePreset(preset.id);
                      handlePositionChange(preset.posId, preset.grades);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {isNp ? preset.labelNp : preset.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main 2-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Inputs Column (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Category Tabs */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                  {isNp ? '१. स्वास्थ्य सेवा तहगत श्रेणी छान्नुहोस्' : '1. Select Health Service Tier'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {HEALTH_CATEGORIES.map((cat) => {
                    const isCatActive = healthCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setHealthCategory(cat);
                          const firstPos = HEALTH_POSITIONS.find((p) => p.cat === cat);
                          if (firstPos) handlePositionChange(firstPos.id);
                        }}
                        className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                          isCatActive
                            ? 'bg-rose-50/70 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200 shadow-xs'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <span className="block text-xs font-bold leading-tight">{cat.split('(')[0]}</span>
                        <span className="text-[10px] text-slate-500 block truncate mt-0.5">
                          {cat.includes('(') ? cat.split('(')[1].replace(')', '') : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Specific Rank / Position Dropdown */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                    {isNp ? '२. स्वास्थ्यकर्मीको पद / तह' : '2. Exact Health Position / Rank'}
                  </label>
                  <span className="text-xs font-bold text-rose-600 dark:text-rose-400">
                    {selectedPos.cat}
                  </span>
                </div>
                <select
                  value={healthPosId}
                  onChange={(e) => handlePositionChange(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-extrabold text-sm focus:ring-2 focus:ring-rose-500 focus:outline-hidden transition-all shadow-xs cursor-pointer"
                >
                  {HEALTH_POSITIONS.map((pos) => (
                    <option key={pos.id} value={pos.id}>
                      {pos.label} - (सुरु तलब: {formatCurrency(pos.base)})
                    </option>
                  ))}
                </select>
              </div>

              {/* 3. Grades & Employment Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Grade Years */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {isNp ? '३. सञ्चित ग्रेड संख्या' : '3. Service Grade Years'}
                    </label>
                    <span className="text-xs font-bold text-slate-500">
                      {isNp ? `अधिकतम: ${selectedPos.gmax}` : `Max: ${selectedPos.gmax}`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setHealthGradeYears((g) => Math.max(0, g - 1))}
                      disabled={healthGradeYears <= 0}
                      className="w-12 h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-white flex items-center justify-center font-black text-lg hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <div className="flex-1 text-center py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-black text-base text-slate-900 dark:text-white">
                      {formatNumber(healthGradeYears)} {isNp ? 'ग्रेड' : 'Grades'}
                      <span className="block text-[10px] text-slate-500 font-normal">
                        (+{formatCurrency(calcResult.gradeAllowance)})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setHealthGradeYears((g) => Math.min(selectedPos.gmax, g + 1))}
                      disabled={healthGradeYears >= selectedPos.gmax}
                      className="w-12 h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-white flex items-center justify-center font-black text-lg hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* District Selection (for Remote Category) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {isNp ? '४. खटिएको जिल्ला / अस्पताल' : '4. Posted District / Hospital'}
                    </label>
                    <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400">
                      {calcResult.remoteInfo.cat !== 'none'
                        ? (isNp ? calcResult.remoteInfo.labelNp : calcResult.remoteInfo.labelEn)
                        : (isNp ? 'सुगम' : 'Accessible')}
                    </span>
                  </div>
                  <select
                    value={healthSelectedDistrict}
                    onChange={(e) => setHealthSelectedDistrict(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold text-sm focus:ring-2 focus:ring-rose-500 cursor-pointer"
                  >
                    {EDCU_OFFICES.map((office) => {
                      const cleanDistrict = getCleanDistrictName(office.districtNp);
                      return (
                        <option key={cleanDistrict} value={cleanDistrict}>
                          {cleanDistrict} ({isNp ? office.provinceNp : office.provinceEn})
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              {/* 4. Allowances Checklist (Text Only! Numbers calculate in backend) */}
              <div className="space-y-3 pt-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                  {isNp ? '५. लागू हुने भत्ता तथा सुविधाहरू' : '5. Applicable Allowances & Perks'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Dearness */}
                  <label className="flex items-center gap-3 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 hover:bg-slate-100/50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={healthHasDearness}
                      onChange={(e) => setHealthHasDearness(e.target.checked)}
                      className="w-4 h-4 rounded text-rose-600 focus:ring-rose-500"
                    />
                    <div className="space-y-0.5">
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white block">
                        {isNp ? 'महँगी भत्ता' : 'Dearness Allowance'}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                        {isNp ? 'नेपाल सरकारको नियमित मासिक भत्ता' : 'Standard monthly inflation allowance'}
                      </span>
                    </div>
                  </label>

                  {/* Health Hazard / Risk Allowance */}
                  <label className="flex items-center gap-3 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 hover:bg-slate-100/50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={healthHasRisk}
                      onChange={(e) => setHealthHasRisk(e.target.checked)}
                      className="w-4 h-4 rounded text-rose-600 focus:ring-rose-500"
                    />
                    <div className="space-y-0.5">
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white block">
                        {isNp ? 'स्वास्थ्य जोखिम भत्ता' : 'Health Hazard Allowance'}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                        {isNp ? 'अस्पताल / ल्याब जोखिम अनुसार' : 'Hospital hazard & frontline duty perk'}
                      </span>
                    </div>
                  </label>

                  {/* Non Practicing Allowance (NPA) */}
                  <label className="flex items-center gap-3 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 hover:bg-slate-100/50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={healthHasNpa}
                      onChange={(e) => setHealthHasNpa(e.target.checked)}
                      className="w-4 h-4 rounded text-rose-600 focus:ring-rose-500"
                    />
                    <div className="space-y-0.5">
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white block">
                        {isNp ? 'नन-प्राक्टिसिङ भत्ता (NPA)' : 'Non-Practicing (NPA)'}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                        {isNp ? 'सरकारी अस्पताल पूर्णकालीन डाक्टर' : '20% to 50% for full-time doctors'}
                      </span>
                    </div>
                  </label>

                  {/* Remote Area Allowance */}
                  <label className="flex items-center gap-3 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 hover:bg-slate-100/50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={healthHasRemote}
                      onChange={(e) => setHealthHasRemote(e.target.checked)}
                      className="w-4 h-4 rounded text-rose-600 focus:ring-rose-500"
                    />
                    <div className="space-y-0.5">
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white block">
                        {isNp ? 'दुर्गम क्षेत्र भत्ता' : 'Remote Area Allowance'}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                        {isNp ? 'जिल्ला भौगोलिक वर्ग अनुसार' : 'According to district class rate'}
                      </span>
                    </div>
                  </label>

                  {/* Dress Allowance */}
                  <label className="flex items-center gap-3 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 hover:bg-slate-100/50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={healthHasDress}
                      onChange={(e) => setHealthHasDress(e.target.checked)}
                      className="w-4 h-4 rounded text-rose-600 focus:ring-rose-500"
                    />
                    <div className="space-y-0.5">
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white block">
                        {isNp ? 'पोशाक भत्ता' : 'Dress Allowance'}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                        {isNp ? 'वार्षिक एकमुष्ट एप्रोन / पोशाक' : 'Annual medical uniform allowance'}
                      </span>
                    </div>
                  </label>

                  {/* Festival Allowance */}
                  <label className="flex items-center gap-3 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 hover:bg-slate-100/50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={healthHasFestival}
                      onChange={(e) => setHealthHasFestival(e.target.checked)}
                      className="w-4 h-4 rounded text-rose-600 focus:ring-rose-500"
                    />
                    <div className="space-y-0.5">
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white block">
                        {isNp ? 'चाडपर्व खर्च (दशैं)' : 'Festival Bonus (Dashain)'}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                        {isNp ? 'वार्षिक १ महिनाको सुरु तलब बराबर' : '1 month basic pay bonus'}
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              {/* 5. Deductions & Voluntary CIT */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {isNp ? 'नागरिक लगानी कोष (CIT स्वेच्छिक कट्टी):' : 'Voluntary CIT Monthly Deduction:'}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">रु</span>
                    <input
                      type="number"
                      step={500}
                      min={0}
                      value={healthCitAmount}
                      onChange={(e) => setHealthCitAmount(Math.max(0, Number(e.target.value) || 0))}
                      className="w-28 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-right"
                    />
                  </div>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
                  <span>{isNp ? 'कर्मचारी सञ्चय कोष (१०%) र बीमा (रु ४००)' : 'EPF (10%) and Insurance (NPR 400)'}</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">{isNp ? 'स्वतः कट्टी हुन्छ' : 'Auto Deducted'}</span>
                </div>
              </div>
            </div>

            {/* Right Payslip Card Column (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 sm:p-7 rounded-3xl bg-slate-900 text-white shadow-2xl border border-slate-800 relative overflow-hidden space-y-6">
                <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

                {/* Period View Pill Switcher */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {isNp ? 'भुक्तानी चक्र' : 'Payment Cycle'}
                  </span>
                  <div className="flex items-center p-1 rounded-xl bg-slate-800 border border-slate-700">
                    {(['monthly', 'yearly', 'half-monthly'] as DisplayPeriod[]).map((period) => (
                      <button
                        key={period}
                        type="button"
                        onClick={() => setHealthPeriodView(period)}
                        className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                          healthPeriodView === period
                            ? 'bg-rose-500 text-white shadow-xs'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {period === 'monthly' ? (isNp ? 'मासिक' : 'Monthly') : period === 'yearly' ? (isNp ? 'वार्षिक' : 'Annual') : (isNp ? 'अर्धमासिक' : 'Half-Mo')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grand Net Take-home Highlight */}
                <div className="space-y-1.5 text-center py-2">
                  <span className="text-xs font-bold text-rose-300 uppercase tracking-wider block">
                    {isNp ? 'बैंक खातामा जम्मा हुने खुद तलब' : 'Estimated Net Take-Home Pay'}
                  </span>
                  <div className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                    {formatCurrency(calcResult.netSalary)}
                  </div>
                  <span className="text-xs text-slate-400 block">
                    {isNp ? `सकल आम्दानी: ${formatCurrency(calcResult.periodGross)}` : `Gross: ${formatCurrency(calcResult.periodGross)}`}
                  </span>
                </div>

                {/* Itemized Breakdown Accordion/List */}
                <div className="space-y-3 pt-2 text-xs border-t border-slate-800">
                  <div className="flex justify-between items-center text-slate-300">
                    <span>{isNp ? 'सुरु आधारभूत तलब' : 'Basic Scale'}:</span>
                    <span className="font-bold text-white">{formatCurrency(calcResult.baseSalary * calcResult.multiplier)}</span>
                  </div>

                  {calcResult.grades > 0 && (
                    <div className="flex justify-between items-center text-rose-300">
                      <span>{isNp ? `सञ्चित ग्रेड (${calcResult.grades})` : `Grade Pay (${calcResult.grades})`}:</span>
                      <span className="font-bold">+{formatCurrency(calcResult.gradeAllowance * calcResult.multiplier)}</span>
                    </div>
                  )}

                  {calcResult.dearnessAllowance > 0 && (
                    <div className="flex justify-between items-center text-slate-300">
                      <span>{isNp ? 'महँगी भत्ता' : 'Dearness Allowance'}:</span>
                      <span className="font-bold text-white">+{formatCurrency(calcResult.dearnessAllowance * calcResult.multiplier)}</span>
                    </div>
                  )}

                  {calcResult.riskAllowance > 0 && (
                    <div className="flex justify-between items-center text-rose-300">
                      <span>{isNp ? 'स्वास्थ्य जोखिम भत्ता' : 'Risk Allowance'}:</span>
                      <span className="font-bold">+{formatCurrency(calcResult.riskAllowance * calcResult.multiplier)}</span>
                    </div>
                  )}

                  {calcResult.npaAllowance > 0 && (
                    <div className="flex justify-between items-center text-rose-300">
                      <span>{isNp ? 'नन-प्राक्टिसिङ भत्ता (NPA)' : 'NPA Allowance'}:</span>
                      <span className="font-bold">+{formatCurrency(calcResult.npaAllowance * calcResult.multiplier)}</span>
                    </div>
                  )}

                  {calcResult.remoteAllowance > 0 && (
                    <div className="flex justify-between items-center text-rose-300">
                      <span>{isNp ? 'दुर्गम क्षेत्र भत्ता' : 'Remote Allowance'}:</span>
                      <span className="font-bold">+{formatCurrency(calcResult.remoteAllowance * calcResult.multiplier)}</span>
                    </div>
                  )}

                  <div className="border-t border-slate-800 pt-3 space-y-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-400 block">
                      {isNp ? 'मासिक अनिवार्य कट्टीहरू' : 'Mandatory Deductions'}
                    </span>
                    <div className="flex justify-between items-center text-slate-400">
                      <span>{isNp ? 'कर्मचारी सञ्चय कोष (१०%)' : 'Provident Fund (10%)'}:</span>
                      <span className="font-bold text-rose-300">-{formatCurrency(calcResult.periodPF)}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-400">
                      <span>{isNp ? 'सावधिक जीवन बीमा' : 'Term Life Insurance'}:</span>
                      <span className="font-bold text-rose-300">-{formatCurrency(calcResult.periodInsurance)}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-400">
                      <span>{isNp ? 'स्वास्थ्य कल्याण कोष' : 'Health Welfare Fund'}:</span>
                      <span className="font-bold text-rose-300">-{formatCurrency(calcResult.periodWelfare)}</span>
                    </div>
                    {calcResult.periodCIT > 0 && (
                      <div className="flex justify-between items-center text-slate-400">
                        <span>{isNp ? 'नागरिक लगानी कोष (CIT)' : 'CIT Voluntary'}:</span>
                        <span className="font-bold text-rose-300">-{formatCurrency(calcResult.periodCIT)}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center text-slate-400">
                      <span>{isNp ? 'प्रगतिशील आयकर (अनुमानित)' : 'Income Tax (TDS)'}:</span>
                      <span className="font-bold text-rose-300">-{formatCurrency(calcResult.periodTax)}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-200 font-extrabold border-t border-slate-800 pt-2">
                      <span>{isNp ? 'कुल कट्टी रकम' : 'Total Deductions'}:</span>
                      <span className="text-rose-400">-{formatCurrency(calcResult.periodTotalDeductions)}</span>
                    </div>
                  </div>

                  {/* Government Package */}
                  <div className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700/80 space-y-1 mt-4">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300">{isNp ? 'सरकारी कुल योगदान प्याकेज:' : 'Total Govt Package:'}</span>
                      <span className="font-bold text-rose-400">{formatCurrency(calcResult.governmentPackage)}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 block leading-tight">
                      {isNp ? '*सञ्चय कोषमा सरकारको १०% थप र वार्षिक पोशाक/दशैं खर्च समेत समावेश।' : '*Includes 10% govt matching PF and annual perks.'}
                    </span>
                  </div>
                </div>

                {/* Quick Action & Social Sharing Buttons */}
                <div className="space-y-4 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={handleCopySlip}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs active:scale-95"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isNp ? 'स्लिप कपी' : 'Copy Slip'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (typeof window !== 'undefined') window.print();
                      }}
                      className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer border border-slate-700"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>{isNp ? 'प्रिन्ट' : 'Print'}</span>
                    </button>
                  </div>

                  {/* Social Share Icons (Official SVG Brand Icons matching master template) */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-bold text-slate-400">{isNp ? 'सेयर गर्नुहोस्:' : 'Share:'}</span>
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      {/* WhatsApp */}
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

                      {/* Facebook */}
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

                      {/* Messenger */}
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

                      {/* Viber */}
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
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* 2. HOW TO USE THIS CALCULATOR & WITH THE VIDEO GUIDE                */}
      {/* ------------------------------------------------------------------- */}
      <section id="health-video-guide" className="space-y-10 pt-4">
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
              ? 'तलको भिडियो ट्युटोरियल हेरेर र ४ सरल चरणहरू पछ्याएर आफ्नो स्वास्थ्य सेवा तलब स्लिप, जोखिम भत्ता, NPA र कर कट्टीको हिसाब बुझ्नुहोस्।'
              : 'Watch the official video tutorial and follow the 4 simple steps below to understand your health salary slip, grades, and deductions.'}
          </p>
        </div>

        {/* 1. EMBEDDED OFFICIAL YOUTUBE VIDEO GUIDE */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-slate-950 text-white overflow-hidden shadow-2xl border border-slate-800 transition-all hover:border-slate-700">
          <div className="relative aspect-video w-full bg-black overflow-hidden">
            <iframe
              src="https://www.youtube.com/embed/UnSrBpLHXqs"
              title="Health Service Salary Calculator Tutorial Nepal"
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
              {isNp ? 'क्रमशः तलका चरणहरू पूरा गरी आधिकारिक स्वास्थ्य सेवा तलब स्लिप तयार गर्नुहोस्:' : 'Follow these 4 simple steps sequentially to compute your health service take-home pay:'}
            </p>
          </div>

          {/* 4 Steps Cards Grid Below */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                step: '१',
                stepEn: '1',
                icon: Stethoscope,
                accentColor: 'border-rose-500 bg-rose-500',
                badgeBg: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
                titleNp: 'स्वास्थ्य सेवा तह छान्नुहोस्',
                titleEn: '1. Select Health Level',
                descNp: '१२ औं तह (महानिर्देशक) देखि डाक्टर (८ औं), स्टाफ नर्स (५ औं) र अहेब (४ औं) सम्म आफ्नो तह छनोट गर्नुहोस्।',
                descEn: 'Select your level from 12th Level DG to 8th Level Doctor, 5th Level Nurse, or 4th Level AHW. Base salary loads automatically.',
              },
              {
                step: '२',
                stepEn: '2',
                icon: TrendingUp,
                accentColor: 'border-blue-500 bg-blue-500',
                badgeBg: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
                titleNp: 'सञ्चित ग्रेड संख्या राख्नुहोस्',
                titleEn: '2. Enter Seniority Grades',
                descNp: 'सेवा अवधि अनुसार प्राप्त वार्षिक ग्रेड संख्या प्रविष्ट गर्नुहोस् (तहगत ग्रेड दर स्वतः थपिन्छ)।',
                descEn: 'Input accumulated service grades. The increment rate is automatically added to the base pay.',
              },
              {
                step: '३',
                stepEn: '3',
                icon: HeartPulse,
                accentColor: 'border-amber-500 bg-amber-500',
                badgeBg: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
                titleNp: 'जोखिम भत्ता र NPA छान्नुहोस्',
                titleEn: '3. Choose Risk & NPA Perks',
                descNp: 'कार्यरत अस्पताल जिल्ला, स्वास्थ्य जोखिम भत्ता, डाक्टरहरूको नन-प्राक्टिसिङ भत्ता र दुर्गम भत्ता सक्रिय गर्नुहोस्।',
                descEn: 'Select hospital location, medical risk perks, non-practicing allowance (NPA), and remote allowances.',
              },
              {
                step: '४',
                stepEn: '4',
                icon: Receipt,
                accentColor: 'border-indigo-500 bg-indigo-500',
                badgeBg: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300',
                titleNp: 'स्लिप हेर्नुहोस् र सेयर गर्नुहोस्',
                titleEn: '4. View Slip & Share',
                descNp: 'दायाँ प्यानलमा खुद तलब (Take-home Pay), सञ्चय कोष, बीमा र कर कट्टीको पूर्ण विवरण हेरी सेयर वा प्रिन्ट गर्नुहोस्।',
                descEn: 'Review net pay, EPF, insurance, and tax deductions in the payslip, then copy, print, or share directly.',
              },
            ].map((st) => {
              const StepIcon = st.icon;
              return (
                <div
                  key={st.stepEn}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-3 relative overflow-hidden group"
                >
                  <div className={`absolute top-0 left-0 right-0 h-1 ${st.accentColor}`} />
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-black ${st.badgeBg}`}>
                      {isNp ? st.step : st.stepEn}
                    </span>
                    <StepIcon className="w-5 h-5 text-slate-400 group-hover:text-rose-600 transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                      {isNp ? st.titleNp : st.titleEn}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {isNp ? st.descNp : st.descEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------------- */}
      {/* 3. OFFICIAL SALARY SCALE TABLE (HEALTH SERVICE)                         */}
      {/* ----------------------------------------------------------------------- */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              {isNp ? 'नेपाल स्वास्थ्य सेवा तहगत तलबमान तालिका २०८३' : 'Official Health Service Salary Scale Table'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {isNp
                ? 'चौथो तह देखि बाह्रौं तहसम्मका स्वास्थ्यकर्मीहरूको सुरु तलब र अधिकतम स्केल।'
                : 'Complete pay matrix for 4th to 12th level health professionals.'}
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={healthTableSearch}
              onChange={(e) => setHealthTableSearch(e.target.value)}
              placeholder={isNp ? 'पद वा तह खोज्नुहोस्...' : 'Search health rank...'}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-slate-700 dark:text-slate-300 font-extrabold">
                <th className="py-3 px-4">{isNp ? 'स्वास्थ्य सेवा तह र पद' : 'Health Level & Rank'}</th>
                <th className="py-3 px-4">{isNp ? 'सुरु आधारभूत तलब' : 'Starting Base'}</th>
                <th className="py-3 px-4">{isNp ? 'ग्रेड दर' : 'Grade Rate'}</th>
                <th className="py-3 px-4">{isNp ? 'अधिकतम ग्रेड' : 'Max Grades'}</th>
                <th className="py-3 px-4">{isNp ? 'अधिकतम आधारभूत तलब' : 'Max Base Pay'}</th>
                <th className="py-3 px-4 text-right">{isNp ? 'कार्य' : 'Action'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredPositions.map((pos) => {
                const maxPay = pos.base + pos.gmax * pos.grate;
                const isSelected = healthPosId === pos.id;
                return (
                  <tr
                    key={pos.id}
                    className={`hover:bg-slate-50/70 dark:hover:bg-slate-850/60 transition-colors ${
                      isSelected ? 'bg-rose-50/40 dark:bg-rose-950/20' : ''
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <span className="font-extrabold text-slate-900 dark:text-white block">{pos.label}</span>
                      <span className="text-[11px] text-slate-500 block">{pos.cat}</span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                      {formatCurrency(pos.base)}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                      {formatCurrency(pos.grate)}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                      {formatNumber(pos.gmax)} {isNp ? 'ग्रेड' : 'Grades'}
                    </td>
                    <td className="py-3.5 px-4 font-black text-rose-600 dark:text-rose-400">
                      {formatCurrency(maxPay)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          handlePositionChange(pos.id);
                          const el = document.getElementById('health-calculator');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {isSelected ? (isNp ? 'छानिएको' : 'Selected') : (isNp ? 'हिसाब गर्नुहोस्' : 'Calculate')}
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
      {/* 4. FAQS ACCORDION SECTION                                              */}
      {/* ----------------------------------------------------------------------- */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{isNp ? 'प्रायः सोधिने प्रश्नहरू' : 'Frequently Asked Questions'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {isNp ? 'स्वास्थ्य सेवा तलब तथा भत्तासम्बन्धी प्रश्नोत्तर' : 'Health Service Salary & Perks FAQs'}
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-3">
          {filteredFaqs.map((faq, idx) => {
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
                    <Minus className="w-4 h-4 text-rose-600 shrink-0 mt-1 sm:mt-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-slate-400 shrink-0 mt-1 sm:mt-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 space-y-3 border-t border-slate-100 dark:border-slate-800/80 animate-in fade-in duration-150">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-rose-600 shrink-0" />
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
      {/* 5. INTERLINKING BAR (MINIMAL HEIGHT, SAME AS NIZAMATI)                  */}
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
            className="text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <span>{isNp ? 'सबै क्षेत्र तुलना हब' : 'All Sectors Hub'}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-2.5">
          {[
            {
              spoke: 'civil-service' as SalarySubSpoke,
              icon: Building2,
              color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400',
              border: 'hover:border-emerald-500',
              titleNp: 'निजामती सेवा',
              titleEn: 'Civil Service',
              subNp: 'खरिदार देखि सचिव',
              subEn: 'Kharidar to Sec',
            },
            {
              spoke: 'army' as SalarySubSpoke,
              icon: Shield,
              color: 'text-green-700 bg-green-50 dark:bg-green-950/60 dark:text-green-400',
              border: 'hover:border-green-500',
              titleNp: 'नेपाली सेना',
              titleEn: 'Nepal Army',
              subNp: 'सिपाही देखि प्रधानसेनापति',
              subEn: 'Soldier to COAS',
            },
            {
              spoke: 'police' as SalarySubSpoke,
              icon: ShieldCheck,
              color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-400',
              border: 'hover:border-blue-500',
              titleNp: 'नेपाल प्रहरी',
              titleEn: 'Nepal Police',
              subNp: 'जवान देखि आईजीपी',
              subEn: 'Constable to IGP',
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
            const ItemIcon = item.icon;
            return (
              <button
                key={item.spoke}
                type="button"
                onClick={() => onSwitchSpoke(item.spoke)}
                className={`p-2.5 sm:p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 ${item.border} text-left transition-all hover:shadow-xs group cursor-pointer flex items-center gap-2.5`}
              >
                <div className={`w-8 h-8 rounded-lg ${item.color} flex items-center justify-center shrink-0`}>
                  <ItemIcon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-900 dark:text-white block truncate leading-tight group-hover:text-rose-600 transition-colors">
                    {isNp ? item.titleNp : item.titleEn}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block truncate">
                    {isNp ? item.subNp : item.subEn}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
