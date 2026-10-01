import React, { useState } from 'react';
import { CDCCurriculumItem, CDCUnit } from '../../data/cdcCurriculumData';
import {
  CLASS_1_NEPALI_BOOK_METADATA,
  CLASS_1_NEPALI_LESSONS,
  TextbookLesson
} from '../../data/class1NepaliBookData';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Clock,
  Award,
  CheckCircle2,
  Download,
  Send,
  Printer,
  Search,
  Sparkles,
  Layers,
  FileText,
  Target,
  Users,
  Lightbulb,
  HelpCircle,
  FolderOpen,
  ChevronRight,
  Share2,
  Check,
  Music,
  Eye,
  Info,
  BookMarked
} from 'lucide-react';

interface SyllabusLmsViewProps {
  item: CDCCurriculumItem;
  language?: 'np' | 'en';
  onBack: () => void;
  onToast: (msg: string) => void;
}

// Helper for Devanagari numerals
const toDevanagari = (num: number | string): string => {
  const nepaliDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  return String(num).replace(/\d/g, (d) => nepaliDigits[parseInt(d, 10)] || d);
};

export const SyllabusLmsView: React.FC<SyllabusLmsViewProps> = ({
  item,
  language = 'np',
  onBack,
  onToast,
}) => {
  const isClass1Nepali = item.grade === 1 && (item.subject.includes('नेपाली') || item.id === 'cdc-g1-nepali');

  const [activeTab, setActiveTab] = useState<'units' | 'textbook' | 'spec-grid' | 'cas'>('units');
  const [selectedUnitNumber, setSelectedUnitNumber] = useState<number>(
    item.units[0]?.unitNumber || 1
  );
  const [selectedLessonNumber, setSelectedLessonNumber] = useState<number>(
    CLASS_1_NEPALI_LESSONS[0]?.lessonNumber || 1
  );
  const [unitSearch, setUnitSearch] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  // Active unit
  const activeUnit = item.units.find((u) => u.unitNumber === selectedUnitNumber) || item.units[0];

  // Lessons associated with the active unit
  const activeUnitLessons = isClass1Nepali
    ? CLASS_1_NEPALI_LESSONS.filter((l) => l.themeNumber === selectedUnitNumber)
    : [];

  // Active textbook lesson
  const activeLesson =
    CLASS_1_NEPALI_LESSONS.find((l) => l.lessonNumber === selectedLessonNumber) ||
    CLASS_1_NEPALI_LESSONS[0];

  // Filtered units in sidebar
  const filteredUnits = item.units.filter((u) =>
    unitSearch
      ? u.unitName.toLowerCase().includes(unitSearch.toLowerCase()) ||
        u.keyTopics.some((t) => t.toLowerCase().includes(unitSearch.toLowerCase()))
      : true
  );

  // Download Action
  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      onToast(
        language === 'np'
          ? `कक्षा ${toDevanagari(item.grade)} ${item.subject} आधिकारिक CDC पाठ्यपुस्तक/पाठ्यक्रम PDF डाउनलोड भयो!`
          : `Class ${item.grade} ${item.subject} Official CDC Book/Syllabus downloaded!`
      );
    }, 500);
  };

  // Create Lesson Plan
  const handleCreateLessonPlan = (unit?: CDCUnit) => {
    const targetUnit = unit || activeUnit;
    onToast(
      language === 'np'
        ? `कक्षा ${toDevanagari(item.grade)}: ${targetUnit?.unitName || item.subject} को दैनिक पाठ योजना निर्माणमा पठाइयो!`
        : `Sent ${targetUnit?.unitName || item.subject} to Daily Lesson Planner!`
    );
  };

  // Share Link
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setIsCopied(true);
    onToast(
      language === 'np'
        ? 'पाठ्यक्रम लिङ्क क्लिपबोर्डमा कपी गरियो!'
        : 'Syllabus URL copied to clipboard!'
    );
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Print view
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* ============================================================== */}
      {/* 1. EXTENDED BREADCRUMB & BACK ACTION BAR                       */}
      {/* ============================================================== */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/90 dark:border-slate-800 p-3.5 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        {/* Left: Interactive Extended Breadcrumbs */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <button
            onClick={onBack}
            className="p-1.5 -ml-1 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer flex items-center gap-1 font-bold mr-1"
            title="पछाडि फर्कनुहोस्"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">सबै पाठ्यक्रम</span>
          </button>

          <span className="text-slate-300 dark:text-slate-600">/</span>
          <span className="text-slate-600 dark:text-slate-400">स्रोत सामग्री</span>
          <span className="text-slate-300 dark:text-slate-600">/</span>
          <button
            onClick={onBack}
            className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors cursor-pointer"
          >
            पाठ्यक्रम (Syllabus)
          </button>
          <span className="text-slate-300 dark:text-slate-600">/</span>
          <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
            कक्षा {toDevanagari(item.grade)}
          </span>
          <span className="text-slate-300 dark:text-slate-600">/</span>
          <span className="font-extrabold text-blue-700 dark:text-blue-400 truncate max-w-[200px] sm:max-w-none">
            {isClass1Nepali ? 'मेरो नेपाली (पाठ १-३०)' : item.subject}
          </span>
        </div>

        {/* Right: Quick actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
            title="Share"
          >
            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isCopied ? 'कपी भयो' : 'साझा गर्नुहोस्'}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
            title="Print"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">प्रिन्ट</span>
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. LMS CURRICULUM HERO BANNER & KPI STATS                      */}
      {/* ============================================================== */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-2xl p-6 sm:p-7 text-white shadow-lg relative overflow-hidden">
        {/* Background glow decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-white/10 backdrop-blur-xs border border-white/20 text-blue-200">
              कक्षा {toDevanagari(item.grade)} ({item.gradeLabel})
            </span>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/20 border border-emerald-400/40 text-emerald-300">
              नेपाल सरकार • पाठ्यक्रम विकास केन्द्र (CDC) स्वीकृत
            </span>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-500/20 border border-purple-400/40 text-purple-200">
              बहुविषयक एकीकृत पाठ्यक्रम प्रारूप २०७६ (परिमार्जित २०८२)
            </span>
            <span className="text-xs text-slate-300 font-mono">
              वर्ष: {item.publishedYear}
            </span>
          </div>

          <div className="space-y-2 max-w-4xl">
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight">
              {isClass1Nepali ? 'कक्षा १ "मेरो नेपाली" आधिकारिक पाठ्यपुस्तक तथा पाठ्यक्रम' : `कक्षा ${toDevanagari(item.grade)} ${item.subject} पाठ्यक्रम`}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {item.description}
            </p>

            {/* Official Textbook Credits Box */}
            {isClass1Nepali && (
              <div className="pt-2 text-xs text-slate-300 bg-white/5 rounded-xl p-3 border border-white/10 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>
                  <strong className="text-white">प्रकाशक:</strong> {CLASS_1_NEPALI_BOOK_METADATA.publisher}, {CLASS_1_NEPALI_BOOK_METADATA.location}
                </span>
                <span>•</span>
                <span>
                  <strong className="text-white">लेखक समूह:</strong> डा. रामप्रसाद ज्ञवाली, डा. देवी नेपाल, श्री हरिहर तिमिल्सिना, पुरुषोत्तम घिमिरे, गणेशप्रसाद भट्टराई
                </span>
                <span>•</span>
                <span>
                  <strong className="text-white">चित्राङ्कन:</strong> श्री उज्ज्वल तामाङ र सोनाम तामाङ
                </span>
              </div>
            )}
          </div>

          {/* KPI Stat Cards in Hero */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10">
              <span className="text-[11px] text-slate-300 block">पूर्णाङ्क (Full Marks)</span>
              <span className="text-lg font-extrabold text-white mt-0.5 block">
                {toDevanagari(item.fullMarks)} अङ्क
              </span>
            </div>

            <div className="p-3 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10">
              <span className="text-[11px] text-slate-300 block">सैद्धान्तिक / आन्तरिक</span>
              <span className="text-lg font-extrabold text-emerald-300 mt-0.5 block">
                {toDevanagari(item.theoryMarks)} + {toDevanagari(item.practicalMarks)} (CAS)
              </span>
            </div>

            <div className="p-3 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10">
              <span className="text-[11px] text-slate-300 block">क्रेडिट घण्टा (CH)</span>
              <span className="text-lg font-extrabold text-white mt-0.5 block">
                {toDevanagari(item.creditHours)} CH
              </span>
            </div>

            <div className="p-3 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10">
              <span className="text-[11px] text-slate-300 block">वार्षिक कार्यघण्टा</span>
              <span className="text-lg font-extrabold text-white mt-0.5 block">
                {toDevanagari(item.annualWorkingHours)} घण्टा
              </span>
            </div>

            <div className="p-3 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10 col-span-2 sm:col-span-1">
              <span className="text-[11px] text-slate-300 block">जम्मा विषयक्षेत्र (Units)</span>
              <span className="text-lg font-extrabold text-blue-300 mt-0.5 block">
                {toDevanagari(item.units.length)} एकाइ (३० पाठ)
              </span>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <button
              type="button"
              disabled={downloading}
              onClick={handleDownload}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold text-xs rounded-xl inline-flex items-center gap-2 shadow-md transition-colors cursor-pointer"
            >
              {downloading ? <Check className="w-4 h-4 animate-pulse" /> : <Download className="w-4 h-4" />}
              <span>{downloading ? 'डाउनलोड हुँदैछ...' : 'आधिकारिक पाठ्यपुस्तक तथा पाठ्यक्रम PDF डाउनलोड'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleCreateLessonPlan()}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl inline-flex items-center gap-2 shadow-md transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>यस विषयको दैनिक पाठ योजना बनाउनुहोस्</span>
            </button>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 3. LMS TAB NAVIGATION                                         */}
      {/* ============================================================== */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('units')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'units'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>११ वटा विषयक्षेत्रहरू (Thematic Units)</span>
          <span
            className={`text-[10px] px-1.5 py-0.5 rounded-full ${
              activeTab === 'units' ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
            }`}
          >
            {toDevanagari(item.units.length)}
          </span>
        </button>

        {isClass1Nepali && (
          <button
            onClick={() => setActiveTab('textbook')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'textbook'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <BookMarked className="w-4 h-4 text-amber-500" />
            <span>पाठ्यपुस्तकका पाठहरू र गीत (Textbook Reader)</span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                activeTab === 'textbook' ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-800 font-bold'
              }`}
            >
              पाठ १-३०
            </span>
          </button>
        )}

        <button
          onClick={() => setActiveTab('spec-grid')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'spec-grid'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>विशिष्टीकरण तालिका (Specification Grid)</span>
        </button>

        <button
          onClick={() => setActiveTab('cas')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'cas'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>निरन्तर विद्यार्थी मूल्याङ्कन (CAS Rubrics)</span>
        </button>
      </div>

      {/* ============================================================== */}
      {/* 4. TAB 1: UNITS & THEMES (2-COLUMN LMS PLAYER)                 */}
      {/* ============================================================== */}
      {activeTab === 'units' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Units Navigator Sidebar (lg:col-span-4) */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-4 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-blue-600" />
                <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                  ११ विषयक्षेत्रहरू (Units Outline)
                </h3>
              </div>
              <span className="text-[11px] text-slate-500 font-mono">
                {toDevanagari(filteredUnits.length)}/{toDevanagari(item.units.length)}
              </span>
            </div>

            {/* Quick unit search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={unitSearch}
                onChange={(e) => setUnitSearch(e.target.value)}
                placeholder="विषयक्षेत्र वा पाठ खोज्नुहोस्..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:border-blue-500"
              />
            </div>

            {/* Units sequential list */}
            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
              {filteredUnits.map((unit) => {
                const isSelected = unit.unitNumber === selectedUnitNumber;
                return (
                  <div
                    key={unit.unitNumber}
                    onClick={() => setSelectedUnitNumber(unit.unitNumber)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-300 dark:border-blue-800 shadow-2xs'
                        : 'bg-white dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-700/80 hover:border-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {toDevanagari(unit.unitNumber)}
                        </span>
                        <h4
                          className={`text-xs font-bold line-clamp-1 ${
                            isSelected
                              ? 'text-blue-900 dark:text-blue-200'
                              : 'text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {unit.unitName}
                        </h4>
                      </div>
                    </div>

                    <div className="mt-2 pl-8 flex items-center gap-2 text-[11px]">
                      <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60 font-semibold font-mono">
                        {toDevanagari(unit.weightageMarks)} अङ्कभार
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-500 dark:text-slate-400 font-mono">
                        {toDevanagari(unit.periods)} कार्यघण्टा
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Detailed Active Unit Content (lg:col-span-8) */}
          <div className="lg:col-span-8 space-y-6">
            {activeUnit ? (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-2xs space-y-6">
                {/* Active Unit Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300">
                        विषयक्षेत्र {toDevanagari(activeUnit.unitNumber)}
                      </span>
                      <span className="text-xs text-slate-500 font-mono">
                        वार्षिक कार्यघण्टा: {toDevanagari(activeUnit.periods)} घण्टी
                      </span>
                    </div>
                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                      {activeUnit.unitName}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-extrabold text-xs">
                      अङ्कभार: {toDevanagari(activeUnit.weightageMarks)} अङ्क
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCreateLessonPlan(activeUnit)}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>यस एकाइको पाठ योजना</span>
                    </button>
                  </div>
                </div>

                {/* Section 1: पाठ्यपुस्तकका सम्बन्धित पाठहरू (Textbook Lessons in this Theme) */}
                {activeUnitLessons.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <BookMarked className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          यस विषयक्षेत्रका आधिकारिक पाठहरू (Textbook Lessons)
                        </h3>
                      </div>
                      <span className="text-xs text-slate-500">
                        {toDevanagari(activeUnitLessons.length)} वटा पाठहरू
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeUnitLessons.map((les) => (
                        <div
                          key={les.lessonNumber}
                          className="p-4 rounded-xl border border-amber-200/80 dark:border-amber-900/60 bg-amber-50/40 dark:bg-amber-950/20 space-y-2 hover:border-amber-400 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200">
                              पाठ {toDevanagari(les.lessonNumber)} ({les.pageRange})
                            </span>
                            <span className="text-[11px] font-semibold text-slate-500">
                              {les.genre}
                            </span>
                          </div>

                          <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                            {les.title}
                          </h4>

                          {les.poem && (
                            <p className="text-[11px] text-amber-900 dark:text-amber-300 font-serif italic line-clamp-2">
                              "{les.poem.lines[0]}..."
                            </p>
                          )}

                          <div className="flex flex-wrap gap-1 pt-1">
                            {les.focusLetters.map((ltr, idx) => (
                              <span
                                key={idx}
                                className="px-1.5 py-0.5 text-[10px] rounded bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-bold"
                              >
                                {ltr}
                              </span>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setSelectedLessonNumber(les.lessonNumber);
                              setActiveTab('textbook');
                            }}
                            className="w-full mt-2 py-1.5 px-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold text-[11px] transition-colors cursor-pointer flex items-center justify-center gap-1"
                          >
                            <Eye className="w-3 h-3" />
                            <span>पाठ्यपुस्तकमा पाठ हेर्नुहोस्</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Section 2: सक्षमता तथा सिकाइ उपलब्धिहरू (Expected Learning Outcomes) */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      सिकाइ उपलब्धि तथा सक्षमताहरू (Expected Learning Outcomes)
                    </h3>
                  </div>
                  <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <p className="font-semibold text-blue-950 dark:text-blue-200">
                      पाठ्यक्रम विकास केन्द्रको मापदण्ड अनुसार यस एकाइ पूरा गर्दा विद्यार्थीहरू निम्न सक्षमता हासिल गर्न समर्थ हुनेछन्:
                    </p>
                    <ul className="space-y-1.5 list-disc pl-5">
                      <li>
                        {activeUnit.unitName} अन्तर्गतका शब्द तथा सरल वाक्यहरू स्पष्ट आवाज र सही लवजमा उच्चारण गर्न।
                      </li>
                      <li>
                        पाठ्यक्रममा निर्दिष्ट मुख्य वर्ण, मात्रा तथा शब्दहरू पहिचान गरी शुद्धसँग लेख्न।
                      </li>
                      <li>
                        चित्र हेरी आफ्ना मौलिक विचार प्रकट गर्न तथा सरल बोध प्रश्नहरूको मौखिक/लिखित उत्तर दिन।
                      </li>
                      <li>
                        दैनिक जीवन, वातावरण र सामाजिक व्यवहारमा सिकेका मूल्य तथा आनीबानी लागू गर्न।
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Section 3: मुख्य विषयवस्तु तथा उप-शीर्षकहरू (Key Topics) */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      मुख्य विषयवस्तु तथा पाठ्यक्रम क्षेत्र (Curriculum Scope & Lessons)
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeUnit.keyTopics.map((topic, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-start gap-2.5"
                      >
                        <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {toDevanagari(idx + 1)}
                        </span>
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                            {topic}
                          </h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            CDC निर्धारित सिकाइ क्षेत्र तथा कक्षागत क्रियाकलाप।
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 4: सिफारिस गरिएका शिक्षण सिकाइ क्रियाकलाप */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      सिफारिस गरिएका शिक्षण सिकाइ क्रियाकलाप (Recommended Pedagogical Activities)
                    </h3>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold text-xs flex items-center justify-center shrink-0">
                        १
                      </span>
                      <div>
                        <span className="font-bold text-slate-900 dark:text-slate-100 block">
                          लय हालेर बालगीत तथा कविता वाचन (Rhythmic Singing & Recitation)
                        </span>
                        <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                          विद्यार्थीहरूलाई अभिनय र तालीको तालमा बालगीत गाउन लगाई ध्वन्यात्मक सचेतना (Phonological Awareness) विकास गराउने।
                        </p>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold text-xs flex items-center justify-center shrink-0">
                        २
                      </span>
                      <div>
                        <span className="font-bold text-slate-900 dark:text-slate-100 block">
                          चित्र वर्णन र अन्तर्क्रियात्मक संवाद (Picture Reading & Inquiry)
                        </span>
                        <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                          पाठ्यपुस्तकमा दिइएका रङ्गीन चित्र देखाएर विद्यार्थीहरूलाई "यसमा के के देख्नुहुन्छ ?", "कसले के गर्दैछ ?" भनी प्रश्न सोधी बोल्ने अवसर दिने।
                        </p>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold text-xs flex items-center justify-center shrink-0">
                        ३
                      </span>
                      <div>
                        <span className="font-bold text-slate-900 dark:text-slate-100 block">
                          वर्ण पहिचान, थोप्ला जोड्ने र शब्द निर्माण (Letter Tracing & Word Game)
                        </span>
                        <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                          थोप्ला जोड्ने अभ्यास, वर्ण कार्ड मिलाउने खेल र खाली ठाउँमा मिल्ने वर्ण राखी नयाँ शब्द बनाउने अभ्यास गराउने।
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 5: विद्यार्थी मूल्याङ्कन तथा CAS अभिलेख */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-emerald-600" />
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      यस एकाइको विद्यार्थी मूल्याङ्कन तथा CAS अभिलेख आधार
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    विद्यार्थीको दैनिक कक्षा सहभागिता, कार्यपुस्तक (Workbook) अभ्यास, वर्ण उच्चारण शुद्धता, र पठनबोधको अभिलेख निरन्तर विद्यार्थी मूल्याङ्कन (CAS) फारममा प्रविष्टि गरी स्तर निर्धारण (Grade A+, A, B...) गरिनेछ।
                  </p>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 5. TAB 2: OFFICIAL TEXTBOOK LESSONS & STORIES READER           */}
      {/* ============================================================== */}
      {activeTab === 'textbook' && isClass1Nepali && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Lesson Selector */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <BookMarked className="w-4 h-4 text-amber-600" />
                <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                  पाठ सूची (Lessons List)
                </h3>
              </div>
              <span className="text-[11px] font-bold text-amber-600 font-mono">
                {CLASS_1_NEPALI_LESSONS.length} पाठ
              </span>
            </div>

            <div className="space-y-1.5 max-h-[600px] overflow-y-auto pr-1">
              {CLASS_1_NEPALI_LESSONS.map((les) => {
                const isSelected = les.lessonNumber === selectedLessonNumber;
                return (
                  <button
                    key={les.lessonNumber}
                    onClick={() => setSelectedLessonNumber(les.lessonNumber)}
                    className={`w-full p-2.5 rounded-xl text-left transition-all cursor-pointer flex items-center justify-between gap-2 border ${
                      isSelected
                        ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800 shadow-2xs'
                        : 'bg-white dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-700/80 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <span
                        className={`w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-amber-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {toDevanagari(les.lessonNumber)}
                      </span>
                      <div className="truncate">
                        <h4
                          className={`text-xs font-bold truncate ${
                            isSelected
                              ? 'text-amber-900 dark:text-amber-200'
                              : 'text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {les.title}
                        </h4>
                        <span className="text-[10px] text-slate-500">
                          {les.themeName} • {les.pageRange}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 shrink-0">
                      {les.genre}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive Lesson Player */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-2xs space-y-6">
            {activeLesson && (
              <>
                {/* Lesson Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        पाठ {toDevanagari(activeLesson.lessonNumber)}
                      </span>
                      <span className="text-xs text-slate-500">
                        {activeLesson.themeName} ({activeLesson.pageRange})
                      </span>
                    </div>
                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                      {activeLesson.title}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToast(`"पाठ ${toDevanagari(activeLesson.lessonNumber)}" अडियो वाचन सुरु भयो!`)}
                      className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                    >
                      <Music className="w-3.5 h-3.5" />
                      <span>लय हालेर गाउने (Sing Rhyme)</span>
                    </button>
                  </div>
                </div>

                {/* Poem / Rhyme Card if present */}
                {activeLesson.poem && (
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-50 via-orange-50/50 to-white dark:from-amber-950/30 dark:via-slate-900 dark:to-slate-900 border border-amber-200 dark:border-amber-900/60 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Music className="w-4 h-4 text-amber-600" />
                        <h4 className="text-sm font-extrabold text-amber-900 dark:text-amber-200">
                          {activeLesson.poem.title} (सुन्नुहोस् र लय मिलाई गाउनुहोस्)
                        </h4>
                      </div>
                      <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/60 px-2 py-0.5 rounded">
                        बालगीत / कविता
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-white dark:bg-slate-800/80 border border-amber-100 dark:border-amber-900/40 text-center space-y-2 font-serif text-sm sm:text-base leading-loose text-slate-800 dark:text-slate-200 shadow-2xs">
                      {activeLesson.poem.lines.map((line, idx) => (
                        <p key={idx} className="tracking-wide">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {/* Story / Text if present */}
                {activeLesson.story && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-blue-600" />
                      <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {activeLesson.story.title} (सुन्नुहोस् र उत्तर भन्नुहोस्)
                      </h4>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      <p>{activeLesson.story.text}</p>
                    </div>

                    {/* Comprehension Questions */}
                    <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 space-y-2">
                      <h5 className="text-xs font-bold text-blue-950 dark:text-blue-200 flex items-center gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
                        <span>कक्षागत बोध प्रश्नहरू (Comprehension Questions):</span>
                      </h5>
                      <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 list-decimal pl-5">
                        {activeLesson.story.questions.map((q, idx) => (
                          <li key={idx}>{q}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Focus Letters & Vocabulary Chips */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100 block">
                      प्रमुख वर्ण तथा मात्रा पहिचान (Focus Letters & Matras)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeLesson.focusLetters.map((ltr, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 text-xs font-bold rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                        >
                          {ltr}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100 block">
                      मुख्य शब्दावली (Key Vocabulary Words)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeLesson.keyVocabulary.map((word, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                        >
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Learning Skills */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 block">
                    यस पाठबाट हासिल हुने मुख्य सिकाइ सीपहरू:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
                    {activeLesson.learningSkills.map((sk, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{sk}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 6. TAB 3: SPECIFICATION GRID                                  */}
      {/* ============================================================== */}
      {activeTab === 'spec-grid' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                पाठ्यक्रम विशिष्टीकरण तालिका (Specification Grid)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {isClass1Nepali ? 'कक्षा १ "मेरो नेपाली" को ११ वटा विषयक्षेत्रको वार्षिक कार्यघण्टा, अङ्कभार तथा पाठ विभाजन' : `कक्षा ${toDevanagari(item.grade)} ${item.subject} को एकाइगत अङ्कभार, घण्टी तथा प्रश्न ढाँचा।`}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              कुल पूर्णाङ्क: {toDevanagari(item.fullMarks)} अङ्क (वार्षिक {toDevanagari(item.annualWorkingHours)} कार्यघण्टा)
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-3 w-12 text-center">क्र.सं.</th>
                  <th className="p-3">विषयक्षेत्र / एकाइ</th>
                  <th className="p-3 text-center">कार्यघण्टा (पिरियड)</th>
                  <th className="p-3 text-center">अङ्कभार (Weightage)</th>
                  <th className="p-3">मुख्य पाठहरू तथा विषयवस्तु</th>
                  <th className="p-3 text-right">कार्य</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {item.units.map((unit) => (
                  <tr key={unit.unitNumber} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 text-center font-mono font-bold text-slate-500">
                      {toDevanagari(unit.unitNumber)}
                    </td>
                    <td className="p-3 font-bold text-slate-900 dark:text-slate-100">
                      {unit.unitName}
                    </td>
                    <td className="p-3 text-center font-mono text-slate-600 dark:text-slate-300">
                      {toDevanagari(unit.periods)} घण्टा
                    </td>
                    <td className="p-3 text-center">
                      <span className="px-2.5 py-1 rounded-md font-mono font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                        {toDevanagari(unit.weightageMarks)} अङ्क
                      </span>
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">
                      <div className="flex flex-wrap gap-1">
                        {unit.keyTopics.slice(0, 3).map((topic, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedUnitNumber(unit.unitNumber);
                          setActiveTab('units');
                        }}
                        className="px-2.5 py-1 text-[11px] font-bold text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950/60 rounded-md transition-colors cursor-pointer"
                      >
                        हेर्नुहोस् →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 7. TAB 4: CAS RUBRICS & EVALUATION GUIDELINES                  */}
      {/* ============================================================== */}
      {activeTab === 'cas' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-2xs space-y-6">
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
              निरन्तर विद्यार्थी मूल्याङ्कन (CAS) तथा आन्तरिक मूल्याङ्कन ढाँचा
            </h3>
            <p className="text-xs text-slate-500">
              पाठ्यक्रम विकास केन्द्र (CDC) को राष्ट्रिय मापदण्ड अनुसार कक्षा {toDevanagari(item.grade)} को १००% निरन्तर विद्यार्थी मूल्याङ्कन (५० अङ्क आन्तरिक + ५० अङ्क प्रयोगात्मक कार्य)।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20 space-y-2">
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider block">
                १. कक्षा सहभागिता (Participation)
              </span>
              <span className="text-xl font-extrabold text-slate-900 dark:text-slate-100 block">
                ५ अङ्क (१०%)
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                नियमित हाजिरी, कक्षामा सक्रियता, बालगीत वाचनमा सहभागिता, शिष्टता तथा सरसफाइको आधारमा शिक्षकद्वारा मूल्याङ्कन।
              </p>
            </div>

            <div className="p-4 rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/20 space-y-2">
              <span className="text-xs font-bold text-blue-800 dark:text-blue-300 uppercase tracking-wider block">
                २. कार्यपुस्तक तथा परियोजना कार्य (Workbook & Practical)
              </span>
              <span className="text-xl font-extrabold text-slate-900 dark:text-slate-100 block">
                ३५ अङ्क (७०%)
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                पाठ्यपुस्तकका थोप्ला जोड्ने रेखाङ्कन, वर्ण तथा शब्द लेखन शुद्धता, चित्र वर्णन, र परियोजना कार्य पुस्तिका।
              </p>
            </div>

            <div className="p-4 rounded-xl border border-purple-200 dark:border-purple-800 bg-purple-50/50 dark:bg-purple-950/20 space-y-2">
              <span className="text-xs font-bold text-purple-800 dark:text-purple-300 uppercase tracking-wider block">
                ३. त्रैमासिक परीक्षा (Terminal Assessment)
              </span>
              <span className="text-xl font-extrabold text-slate-900 dark:text-slate-100 block">
                १० अङ्क (२०%)
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                पहिलो, दोस्रो र तेस्रो त्रैमासिकमा मौखिक तथा वर्ण पहिचान र पठन प्रवाहको आधारमा परीक्षा अभिलेख रूपान्तरण।
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 flex items-start gap-3 text-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 dark:text-slate-100 block">
                विद्यार्थी पोर्टफोलियो अभिलेख (Student Portfolio Management):
              </span>
              <span className="text-slate-600 dark:text-slate-400">
                प्रत्येक विद्यार्थीको "मेरो नेपाली" कार्यपुस्तकका पाना, रेखाङ्कन सिर्जना र मूल्याङ्कन फारम शिक्षकले सुरक्षित राख्नुपर्दछ। कुनै विद्यार्थी कमजोर देखिएमा सुधारात्मक शिक्षण (Remedial Teaching) तत्काल प्रदान गर्नुपर्दछ।
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
