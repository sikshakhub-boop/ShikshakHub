import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  Printer,
  Download,
  Image as ImageIcon,
  CheckCircle2,
  Clock,
  Search,
  Filter,
  Eye,
  X,
  Maximize2,
  ArrowRight,
  BookOpen,
  Award,
  GraduationCap,
  Sparkles,
  Info,
  Building2,
  FileCheck2,
  Home,
  ChevronRight,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { WebsiteView } from '../../types';
import {
  TSC_CALENDAR_DATA,
  TSC_CALENDAR_APPROVED_DATE,
  TSC_CALENDAR_LAST_UPDATED,
  TSC_CALENDAR_FISCAL_YEAR,
  TscCalendarItem,
} from '../../data/tscCalendarData';

interface TscAnnualCalendarPageProps {
  language: Language;
  onNavigate: (view: WebsiteView) => void;
}

export const TscAnnualCalendarPage: React.FC<TscAnnualCalendarPageProps> = ({
  language,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showImageModal, setShowImageModal] = useState<boolean>(false);

  // Filtered Calendar Entries
  const filteredItems = TSC_CALENDAR_DATA.filter((item) => {
    if (selectedCategory !== 'all') {
      if (selectedCategory === 'pending' && !item.isPastYearPending) return false;
      if (selectedCategory !== 'pending' && item.category !== selectedCategory) return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchLevel = item.level.toLowerCase().includes(q) || item.levelEn.toLowerCase().includes(q);
      const matchType = item.type.toLowerCase().includes(q) || item.typeEn.toLowerCase().includes(q);
      const matchRemarks = item.remarks?.toLowerCase().includes(q) || item.remarksEn?.toLowerCase().includes(q);
      return matchLevel || matchType || matchRemarks;
    }

    return true;
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-800 dark:text-slate-100 transition-colors">
      {/* Print Styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-calendar-container, #printable-calendar-container * {
            visibility: visible;
          }
          #printable-calendar-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white !important;
            color: black !important;
            padding: 15px;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Hero Header */}
      <section className="no-print bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden text-center flex flex-col items-center justify-center">
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center justify-center text-center w-full">
          {/* Breadcrumb & Centered Last Updated Date */}
          <div className="flex flex-col sm:flex-row items-center justify-center text-center gap-3 mb-6 w-full mx-auto">
            <nav aria-label="Breadcrumb" className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-medium text-slate-300 backdrop-blur-md shadow-xs mx-auto">
              <button
                onClick={() => onNavigate('home')}
                className="hover:text-emerald-400 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Home className="w-3.5 h-3.5 text-slate-400" />
                <span>{language === 'np' ? 'गृहपृष्ठ' : 'Home'}</span>
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
              <button
                onClick={() => onNavigate('resources')}
                className="hover:text-emerald-400 transition-colors cursor-pointer"
              >
                {language === 'np' ? 'स्रोत सामग्री' : 'Resources'}
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
              <span className="text-emerald-400 font-bold truncate">
                {language === 'np' ? 'TSC कार्यतालिका' : 'TSC Calendar'}
              </span>
            </nav>

            <span className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-semibold backdrop-blur-sm shadow-xs mx-auto">
              <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>अन्तिम अद्यावधिक: {TSC_CALENDAR_LAST_UPDATED}</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-3xl text-center mx-auto leading-tight">
            {language === 'np'
              ? `शिक्षक सेवा आयोग (TSC) वार्षिक कार्यतालिका ${TSC_CALENDAR_FISCAL_YEAR}`
              : `TSC Annual Calendar Fiscal Year ${TSC_CALENDAR_FISCAL_YEAR}`}
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl text-center mx-auto">
            {language === 'np'
              ? 'नेपाल सरकार शिक्षक सेवा आयोगद्वारा स्वीकृत अध्यापन अनुमतिपत्र (मा.वि./नि.मा.वि.), खुला पदपूर्ति र प्राथमिक, नि.मा.वि. र मा.वि. तहको शिक्षक बढुवा सम्बन्धी आधिकारिक डिजिटल कार्यतालिका।'
              : 'Official digital annual timeline approved by Teacher Service Commission (TSC Nepal) for Teaching License, Open Competition, and Teacher Promotions.'}
          </p>

          {/* Action Toolbar - Centered */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 w-full mx-auto text-center">
            <button
              onClick={() => setShowImageModal(true)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
            >
              <ImageIcon className="w-4 h-4" />
              <span>{language === 'np' ? 'आधिकारिक सूचना फोटो हेर्नुहोस्' : 'View Official Notice Photo'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{language === 'np' ? 'कार्यतालिका प्रिन्ट / PDF डाउनलोड' : 'Print / Download PDF Calendar'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* ========================================================================= */}
        {/* 1. SEARCH, CATEGORY FILTERS & TIMELINE MICROCOPY (no-print) */}
        {/* ========================================================================= */}
        <div className="no-print bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Search Bar */}
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'np'
                    ? 'तह, श्रेणी, विज्ञापन वा महिना खोज्नुहोस्...'
                    : 'Search level, exam month, or notice...'
                }
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs font-semibold border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
              {[
                { id: 'all', labelNp: 'सबै (All)', labelEn: 'All' },
                { id: 'license', labelNp: 'अध्यापन अनुमतिपत्र', labelEn: 'License' },
                { id: 'open', labelNp: 'खुला पदपूर्ति', labelEn: 'Open Exam' },
                { id: 'promotion', labelNp: 'बढुवा (Promotion)', labelEn: 'Promotion' },
                { id: 'contract', labelNp: 'करार सूची', labelEn: 'Contract List' },
                { id: 'pending', labelNp: 'गत आ.व.को बाँकी', labelEn: 'Last FY Pending' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {language === 'np' ? cat.labelNp : cat.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Timeline Quick Microcopy Section Under Search Form */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-[11px] text-slate-600 dark:text-slate-300">
            <span className="font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-1 shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>{language === 'np' ? 'मुख्य परीक्षा समयरेखा:' : 'Key Exam Timelines:'}</span>
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800/50">
              {language === 'np' ? '📢 मा.वि. लाइसेन्स: कात्तिक (परीक्षा: माघ)' : '📢 Secondary License: Kartik (Exam: Magh)'}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 font-bold border border-sky-200 dark:border-sky-800/50">
              {language === 'np' ? '📢 नि.मा.वि. लाइसेन्स: मंसिर (परीक्षा: माघ)' : '📢 Lower Sec License: Mangsir (Exam: Magh)'}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold border border-amber-200 dark:border-amber-800/50">
              {language === 'np' ? '📢 मा.वि. खुला: फागुन (सामान्य: वैशाख)' : '📢 Sec Open: Falgun (General Exam: Baishakh)'}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-800 dark:text-purple-300 font-bold border border-purple-200 dark:border-purple-800/50">
              {language === 'np' ? '📢 नि.मा.वि. खुला: चैत्र (सामान्य: जेठ)' : '📢 Lower Sec Open: Chaitra (General Exam: Jestha)'}
            </span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. DIGITAL ANNUAL CALENDAR TABLE (PRINTABLE) */}
        {/* ========================================================================= */}
        <section id="printable-calendar-container" className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          {/* Official Calendar Header */}
          <div className="text-center space-y-2 border-b-2 border-slate-900 dark:border-slate-100 pb-6">
            <div className="flex items-center justify-center gap-2 text-emerald-700 dark:text-emerald-400 font-extrabold text-xs uppercase tracking-wider">
              <Building2 className="w-5 h-5" />
              <span>नेपाल सरकार • शिक्षक सेवा आयोग (TEACHER SERVICE COMMISSION)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
              आ.व. {TSC_CALENDAR_FISCAL_YEAR} को अध्यापन अनुमतिपत्र र शिक्षक पदपूर्तिसम्बन्धी वार्षिक कार्यतालिका
            </h2>
            <div className="flex items-center justify-center gap-4 text-xs font-bold text-slate-600 dark:text-slate-400 pt-1">
              <span>स्वीकृत मिति: {TSC_CALENDAR_APPROVED_DATE}</span>
              <span>•</span>
              <span>सानोठिमी, भक्तपुर, नेपाल</span>
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-white font-extrabold uppercase border-y-2 border-slate-900 dark:border-slate-200">
                  <th className="py-3 px-2 border-r border-slate-300 dark:border-slate-700 text-center w-12">क्र.सं.</th>
                  <th className="py-3 px-3 border-r border-slate-300 dark:border-slate-700 min-w-[180px]">तह / श्रेणी</th>
                  <th className="py-3 px-3 border-r border-slate-300 dark:border-slate-700 min-w-[130px]">पदपूर्तिको किसिम</th>
                  <th className="py-3 px-2 border-r border-slate-300 dark:border-slate-700 text-center min-w-[90px]">प्रतिशत निर्धारण</th>
                  <th className="py-3 px-2 border-r border-slate-300 dark:border-slate-700 text-center min-w-[90px]">विज्ञापन / सूचना</th>
                  <th className="py-3 px-2 border-r border-slate-300 dark:border-slate-700 text-center min-w-[110px]" colSpan={2}>
                    परीक्षा सञ्चालन
                    <div className="grid grid-cols-2 text-[10px] font-bold border-t border-slate-300 dark:border-slate-700 mt-1 pt-1">
                      <span>सामान्य</span>
                      <span>विषयगत</span>
                    </div>
                  </th>
                  <th className="py-3 px-2 border-r border-slate-300 dark:border-slate-700 text-center min-w-[110px]" colSpan={2}>
                    नतिजा प्रकाशन
                    <div className="grid grid-cols-2 text-[10px] font-bold border-t border-slate-300 dark:border-slate-700 mt-1 pt-1">
                      <span>सामान्य</span>
                      <span>विषयगत</span>
                    </div>
                  </th>
                  <th className="py-3 px-2 border-r border-slate-300 dark:border-slate-700 text-center min-w-[85px]">अन्तर्वार्ता</th>
                  <th className="py-3 px-2 border-r border-slate-300 dark:border-slate-700 text-center min-w-[85px]">सिफारिस</th>
                  <th className="py-3 px-3 min-w-[150px]">कैफियत</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-800 dark:text-slate-200 font-medium">
                {filteredItems.map((item) => (
                  <tr
                    key={item.sn}
                    className={`hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors ${
                      item.isPastYearPending ? 'bg-amber-50/40 dark:bg-amber-950/20' : ''
                    }`}
                  >
                    <td className="py-3 px-2 text-center font-bold font-mono border-r border-slate-200 dark:border-slate-800">
                      {item.sn}
                    </td>
                    <td className="py-3 px-3 font-bold border-r border-slate-200 dark:border-slate-800">
                      {item.level}
                      {item.isPastYearPending && (
                        <span className="block text-[10px] font-bold text-amber-700 dark:text-amber-400 mt-0.5">
                          (गत आ.व.को बाँकी)
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 font-semibold border-r border-slate-200 dark:border-slate-800">
                      {item.type}
                    </td>
                    <td className="py-3 px-2 text-center border-r border-slate-200 dark:border-slate-800 font-bold">
                      {item.quotaPercent || '-'}
                    </td>
                    <td className="py-3 px-2 text-center border-r border-slate-200 dark:border-slate-800 font-bold text-emerald-700 dark:text-emerald-400">
                      {item.noticeMonth || '-'}
                    </td>

                    {/* Exams: General & Subjective */}
                    <td className="py-3 px-2 text-center border-r border-slate-200 dark:border-slate-800 font-bold">
                      {item.examGeneralMonth || '-'}
                    </td>
                    <td className="py-3 px-2 text-center border-r border-slate-200 dark:border-slate-800 font-bold">
                      {item.examSubjectiveMonth || '-'}
                    </td>

                    {/* Results: General & Subjective */}
                    <td className="py-3 px-2 text-center border-r border-slate-200 dark:border-slate-800 font-bold">
                      {item.resultGeneralMonth || '-'}
                    </td>
                    <td className="py-3 px-2 text-center border-r border-slate-200 dark:border-slate-800 font-bold">
                      {item.resultSubjectiveMonth || '-'}
                    </td>

                    {/* Interview & Recommendation */}
                    <td className="py-3 px-2 text-center border-r border-slate-200 dark:border-slate-800 font-bold">
                      {item.interviewMonth || '-'}
                    </td>
                    <td className="py-3 px-2 text-center border-r border-slate-200 dark:border-slate-800 font-bold text-purple-700 dark:text-purple-400">
                      {item.recommendationMonth || '-'}
                    </td>

                    {/* Remarks */}
                    <td className="py-3 px-3 text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                      {item.remarks || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Official Footnote */}
          <div className="pt-4 border-t border-slate-300 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
            <p>
              नोट: १. शिक्षा विभागबाट तहगत पदपूर्तिका लागि विवरण प्राप्त भएपछि कार्यतालिका बमोजिम पदपूर्तिका कामकारबाही गरिनेछ।
            </p>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. OFFICIAL NOTICE PHOTO SECTION & MODAL (no-print) */}
        {/* ========================================================================= */}
        <section className="no-print bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                <ImageIcon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {language === 'np' ? 'शिक्षक सेवा आयोगको आधिकारिक सूचना फोटो' : 'Official TSC Calendar Notice Photo'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {language === 'np' ? 'सानोठिमी भक्तपुरद्वारा प्रकाशित आधिकारिक कार्यतालिका पत्र' : 'Published by Teacher Service Commission Sanothimi, Bhaktapur'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowImageModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
              <span>{language === 'np' ? 'ठूलो फोटो हेर्नुहोस्' : 'Full Screen Zoom'}</span>
            </button>
          </div>

          {/* Photo Preview Frame */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-slate-800 bg-slate-900 group">
            <img
              src="/image.png"
              alt="शिक्षक सेवा आयोग आधिकारिक वार्षिक कार्यतालिका सूचना २०८३/०८४"
              className="w-full h-auto object-contain max-h-[500px] group-hover:scale-101 transition-transform"
              onError={(e) => {
                // Fallback to absolute or uploaded image
                e.currentTarget.src = 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1200';
              }}
            />
            <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button
                onClick={() => setShowImageModal(true)}
                className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-sm shadow-xl flex items-center gap-2 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>{language === 'np' ? 'आधिकारिक सूचना फोटो जूम गर्नुहोस्' : 'Zoom Official Notice'}</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Full Screen Image Modal */}
      {showImageModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="relative max-w-5xl w-full bg-slate-900 rounded-3xl p-4 border border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-white">
              <div className="flex items-center gap-2 text-xs font-bold">
                <ImageIcon className="w-4 h-4 text-amber-400" />
                <span>शिक्षक सेवा आयोग वार्षिक कार्यतालिका आधिकारिक सूचना (स्वीकृत: २०८३/६/१)</span>
              </div>
              <button
                onClick={() => setShowImageModal(false)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-auto max-h-[80vh] flex items-center justify-center p-2">
              <img
                src="/image.png"
                alt="TSC Official Annual Calendar Notice"
                className="max-w-full h-auto object-contain rounded-xl"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1200';
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
