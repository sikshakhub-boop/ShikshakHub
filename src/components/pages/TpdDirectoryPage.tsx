import React, { useState, useMemo } from 'react';
import {
  Award,
  Search,
  Building2,
  Phone,
  Mail,
  MapPin,
  Calendar,
  CheckCircle2,
  Clock,
  User,
  Users,
  Copy,
  Check,
  Printer,
  ExternalLink,
  BookOpen,
  Info,
  ChevronDown,
  X,
  FileText,
  ShieldCheck,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { TPD_TRAINING_HUBS, TPD_GUIDE_STEPS, TpdTrainingHub } from '../../data/tpdDirectoryData';
import { ToolsInternalNav } from '../ToolsInternalNav';

interface TpdDirectoryPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

export const TpdDirectoryPage: React.FC<TpdDirectoryPageProps> = ({
  language,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvince, setSelectedProvince] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [activeHubModal, setActiveHubModal] = useState<TpdTrainingHub | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredHubs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TPD_TRAINING_HUBS.filter((hub) => {
      const matchProv =
        selectedProvince === 'all' ||
        hub.provinceEn.toLowerCase().includes(selectedProvince) ||
        hub.provinceNp.includes(selectedProvince);

      const matchLevel =
        selectedLevel === 'all' ||
        hub.targetLevelNp.includes(selectedLevel) ||
        hub.targetLevelEn.toLowerCase().includes(selectedLevel);

      const matchStatus = selectedStatus === 'all' || hub.status === selectedStatus;

      const matchSearch =
        !q ||
        hub.centerNameNp.toLowerCase().includes(q) ||
        hub.centerNameEn.toLowerCase().includes(q) ||
        hub.districtNp.toLowerCase().includes(q) ||
        hub.districtEn.toLowerCase().includes(q) ||
        hub.subjectNp.toLowerCase().includes(q) ||
        hub.subjectEn.toLowerCase().includes(q) ||
        hub.chiefTrainerNp.toLowerCase().includes(q) ||
        hub.batchCode.toLowerCase().includes(q);

      return matchProv && matchLevel && matchStatus && matchSearch;
    });
  }, [searchQuery, selectedProvince, selectedLevel, selectedStatus]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const PROVINCES = [
    { id: 'all', labelNp: 'सबै प्रदेश', labelEn: 'All Provinces' },
    { id: 'bagmati', labelNp: 'बागमती प्रदेश', labelEn: 'Bagmati' },
    { id: 'lumbini', labelNp: 'लुम्बिनी प्रदेश', labelEn: 'Lumbini' },
    { id: 'gandaki', labelNp: 'गण्डकी प्रदेश', labelEn: 'Gandaki' },
    { id: 'karnali', labelNp: 'कर्णाली प्रदेश', labelEn: 'Karnali' },
    { id: 'koshi', labelNp: 'कोशी प्रदेश', labelEn: 'Koshi' },
    { id: 'sudurpashchim', labelNp: 'सुदूरपश्चिम', labelEn: 'Sudurpashchim' },
    { id: 'madhesh', labelNp: 'मधेश प्रदेश', labelEn: 'Madhesh' },
  ];

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-900 dark:text-slate-100 font-sans">
      {/* Hero Header Section */}
      <section className="bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/3 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb Navigation */}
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
                {language === 'np' ? 'TPD तालिम निर्देशिका' : 'TPD Directory'}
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
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-3">
                <Award className="w-4 h-4 text-emerald-400" />
                <span>शिक्षक पेसागत विकास (Teacher Professional Development - TPD)</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {language === 'np'
                  ? 'शिक्षक पेसागत विकास (TPD) तालिम केन्द्र तथा ब्याच निर्देशिका'
                  : 'Teacher Professional Development (TPD) Training Hub Directory'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                {language === 'np'
                  ? 'नेपाल सरकार शिक्षा तथा मानव स्रोत विकास केन्द्र (CEHRD) र प्रदेश शिक्षा तालिम केन्द्रहरूद्वारा सञ्चालित १० दिने प्रमाणीकरण, पुनर्ताजगी, ICT तथा प्रअ नेतृत्व तालिम तालिका।'
                  : 'Find 10-day certification TPD modules, refreshment, ICT in Education, and Headmaster leadership training hubs across Nepal.'}
              </p>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 shrink-0 text-center">
              <div className="px-2 py-1">
                <p className="text-2xl font-black text-emerald-400">१०+</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'तालिम केन्द्रहरू' : 'Training Hubs'}
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="text-2xl font-black text-amber-400">१० दिने</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'प्रमाणीकरण' : 'Certification'}
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="text-2xl font-black text-teal-400">७७</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'जिल्ला कभरेज' : 'Districts'}
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="text-2xl font-black text-sky-400">१००%</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'सरकारी अनुदान' : 'Free / Govt'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Filters and Search Bar */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
          {/* Search Bar Input */}
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'np'
                  ? 'तालिम केन्द्र, जिल्ला, विषय, वा प्रशिक्षकको नामबाट खोज्नुहोस्… (जस्तै: काभ्रे, अङ्ग्रेजी, ICT, धुलिखेल)'
                  : 'Search by center name, district, subject, batch or trainer name...'
              }
              className="w-full min-h-[52px] pl-12 pr-12 text-sm sm:text-base text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Dropdowns & Category Chips */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
            {/* Province Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin max-w-full">
              {PROVINCES.map((p) => {
                const isSelected = selectedProvince === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedProvince(p.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-800 dark:bg-emerald-600 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {language === 'np' ? p.labelNp : p.labelEn}
                  </button>
                );
              })}
            </div>

            {/* Level & Status Filters */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Level Filter */}
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
                <span className="text-slate-500 pl-2 text-[11px]">तह:</span>
                <button
                  onClick={() => setSelectedLevel('all')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    selectedLevel === 'all'
                      ? 'bg-white dark:bg-slate-900 text-emerald-600 font-extrabold shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  सबै
                </button>
                <button
                  onClick={() => setSelectedLevel('प्रावि')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    selectedLevel === 'प्रावि'
                      ? 'bg-white dark:bg-slate-900 text-emerald-600 font-extrabold shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  प्रावि
                </button>
                <button
                  onClick={() => setSelectedLevel('निमावि')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    selectedLevel === 'निमावि'
                      ? 'bg-white dark:bg-slate-900 text-emerald-600 font-extrabold shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  निमावि
                </button>
                <button
                  onClick={() => setSelectedLevel('मावि')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    selectedLevel === 'मावि'
                      ? 'bg-white dark:bg-slate-900 text-emerald-600 font-extrabold shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  मावि
                </button>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
                <span className="text-slate-500 pl-2 text-[11px]">अवस्था:</span>
                <button
                  onClick={() => setSelectedStatus('all')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    selectedStatus === 'all'
                      ? 'bg-white dark:bg-slate-900 text-emerald-600 font-extrabold shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  सबै
                </button>
                <button
                  onClick={() => setSelectedStatus('ongoing')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    selectedStatus === 'ongoing'
                      ? 'bg-emerald-600 text-white font-extrabold'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  सञ्चालनमा
                </button>
                <button
                  onClick={() => setSelectedStatus('upcoming')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    selectedStatus === 'upcoming'
                      ? 'bg-amber-600 text-white font-extrabold'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  आगामी
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            जम्मा भेटिएका TPD तालिम केन्द्र तथा ब्याच: {' '}
            <strong className="text-emerald-600 font-extrabold text-base">
              {filteredHubs.length} वटा
            </strong>
          </p>

          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold border border-slate-200 dark:border-slate-800 transition-colors self-start sm:self-auto cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-slate-500" />
            <span>तालिका प्रिन्ट / PDF</span>
          </button>
        </div>

        {/* TPD Hub Cards Grid */}
        {filteredHubs.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredHubs.map((hub) => {
              const isOngoing = hub.status === 'ongoing';
              const isUpcoming = hub.status === 'upcoming';

              return (
                <div
                  key={hub.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 rounded-3xl p-6 shadow-xs hover:shadow-xl transition-all duration-200 flex flex-col justify-between space-y-5"
                >
                  <div>
                    {/* Top Row: Province, District, Status Badge */}
                    <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                          <span className="text-emerald-600 font-extrabold">{hub.provinceNp}</span>
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            {hub.districtNp}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1.5 leading-snug">
                          {hub.centerNameNp}
                        </h3>
                      </div>

                      {isOngoing ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 shrink-0">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          सञ्चालन भइरहेको
                        </span>
                      ) : isUpcoming ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 shrink-0">
                          <Clock className="w-3 h-3 text-amber-500" />
                          आगामी ब्याच
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 shrink-0">
                          सम्पन्न
                        </span>
                      )}
                    </div>

                    {/* Training Details Grid */}
                    <div className="mt-4 space-y-3">
                      {/* Training Type & Subject */}
                      <div className="p-3.5 bg-emerald-50/60 dark:bg-slate-800/50 rounded-2xl border border-emerald-100 dark:border-slate-700/60">
                        <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wide">
                          {hub.trainingTypeNp}
                        </p>
                        <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">
                          विषय: {hub.subjectNp}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                          <span className="text-slate-400 text-[11px]">लक्षित शिक्षक तह:</span>
                          <p className="font-extrabold text-slate-800 dark:text-slate-200 mt-0.5">
                            {hub.targetLevelNp}
                          </p>
                        </div>

                        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                          <span className="text-slate-400 text-[11px]">अवधि र कोटा:</span>
                          <p className="font-extrabold text-slate-800 dark:text-slate-200 mt-0.5">
                            {hub.durationDays} दिन ({hub.totalSeats} सिट)
                          </p>
                        </div>

                        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                          <span className="text-slate-400 text-[11px]">सञ्चालन मिति:</span>
                          <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                            {hub.startDate} देखि
                          </p>
                        </div>

                        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                          <span className="text-slate-400 text-[11px]">प्रशिक्षक/सम्पर्क:</span>
                          <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5 truncate">
                            {hub.chiefTrainerNp}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Action Bar */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => copyToClipboard(hub.phone, `phone-${hub.id}`)}
                        className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950 text-slate-700 dark:text-slate-300 hover:text-emerald-600 transition-colors cursor-pointer"
                        title="फोन नम्बर कपी गर्नुहोस्"
                      >
                        {copiedKey === `phone-${hub.id}` ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Phone className="w-4 h-4" />
                        )}
                      </button>

                      <button
                        onClick={() => copyToClipboard(hub.email, `email-${hub.id}`)}
                        className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950 text-slate-700 dark:text-slate-300 hover:text-emerald-600 transition-colors cursor-pointer"
                        title="इमेल कपी गर्नुहोस्"
                      >
                        {copiedKey === `email-${hub.id}` ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Mail className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <button
                      onClick={() => setActiveHubModal(hub)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1c273b] dark:bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-2xs transition-all cursor-pointer"
                    >
                      <span>पूरा विवरण र मापदण्ड हेर्नुहोस्</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-3">
            <HelpCircle className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              मिल्दो TPD तालिम केन्द्र भेटिएन
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              अर्को जिल्ला वा 'सबै प्रदेश' छनौट गरी पुनः खोज्नुहोस्।
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedProvince('all');
                setSelectedLevel('all');
                setSelectedStatus('all');
              }}
              className="mt-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 cursor-pointer"
            >
              सबै TPD केन्द्रहरू हेर्नुहोस्
            </button>
          </div>
        )}

        {/* TPD Guide Steps Section */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                शिक्षक पेसागत विकास (TPD) तालिम आवेदन प्रक्रिया तथा ६ चरणहरू
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                नेपाल सरकारको नियमावली अनुसार ३० दिन बराबरको TPD अंक प्राप्त गर्ने प्रक्रिया
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TPD_GUIDE_STEPS.map((step) => (
              <div
                key={step.stepNo}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 relative space-y-2"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white text-xs font-black flex items-center justify-center">
                  {step.stepNo}
                </div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {step.titleNp}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {step.descNp}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Tools Internal Navigation */}
        <ToolsInternalNav currentToolId="tpd" language={language} />
      </main>

      {/* TPD Detail Modal */}
      {activeHubModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl animate-in fade-in zoom-in-95">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wide">
                  {activeHubModal.provinceNp} · {activeHubModal.districtNp}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                  {activeHubModal.centerNameNp}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {activeHubModal.locationNp}
                </p>
              </div>
              <button
                onClick={() => setActiveHubModal(null)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body Info */}
            <div className="space-y-4 text-xs sm:text-sm">
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200 dark:border-emerald-800/60 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  <span>ब्याच कोड: {activeHubModal.batchCode}</span>
                  <span>अनुदान: {activeHubModal.fundedBy}</span>
                </div>
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {activeHubModal.trainingTypeNp}
                </h4>
                <p className="text-slate-700 dark:text-slate-300 font-semibold">
                  मुख्य विषय: {activeHubModal.subjectNp}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-400 text-xs">लक्षित तह:</span>
                  <p className="font-extrabold text-slate-900 dark:text-white mt-0.5">
                    {activeHubModal.targetLevelNp} ({activeHubModal.targetLevelEn})
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-400 text-xs">तालिम अवधि र सिट:</span>
                  <p className="font-extrabold text-slate-900 dark:text-white mt-0.5">
                    {activeHubModal.durationDays} दिन · जम्मा {activeHubModal.totalSeats} सिट
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-400 text-xs">सुरु तथा सम्पन्न मिति:</span>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">
                    {activeHubModal.startDate} देखि {activeHubModal.endDate}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-400 text-xs">मुख्य प्रशिक्षक (Roster Trainer):</span>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">
                    {activeHubModal.chiefTrainerNp}
                  </p>
                </div>
              </div>

              {/* Requirements */}
              <div className="space-y-2 pt-2">
                <h4 className="font-extrabold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                  आवश्यक कागजात तथा योग्यता (Requirements):
                </h4>
                <p className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 text-xs leading-relaxed">
                  {activeHubModal.requirementsNp}
                </p>
              </div>

              {/* Contacts */}
              <div className="pt-2 space-y-2">
                <h4 className="font-extrabold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                  सम्पर्क तथा दर्ता (Contact Office):
                </h4>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`tel:${activeHubModal.phone.split('/')[0].trim()}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{activeHubModal.phone}</span>
                  </a>

                  <a
                    href={`mailto:${activeHubModal.email}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs hover:bg-slate-200 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-emerald-600" />
                    <span>{activeHubModal.email}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setActiveHubModal(null)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white font-extrabold text-xs cursor-pointer hover:bg-slate-800"
              >
                बन्द गर्नुहोस् (Close)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
