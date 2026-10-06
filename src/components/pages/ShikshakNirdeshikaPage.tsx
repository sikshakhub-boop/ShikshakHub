import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Search,
  Download,
  FileText,
  Award,
  CheckCircle2,
  HelpCircle,
  Printer,
  ChevronDown,
  X,
  ExternalLink,
  Copy,
  Check,
  Building2,
  Sparkles,
  Layers,
  GraduationCap,
  ShieldCheck,
  Share2,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { SHIKSHAK_NIRDESHIKA_DATA, CDC_USAGE_GUIDELINES, ShikshakNirdeshikaItem } from '../../data/shikshakNirdeshikaData';
import { ToolsInternalNav } from '../ToolsInternalNav';

interface ShikshakNirdeshikaPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

export const ShikshakNirdeshikaPage: React.FC<ShikshakNirdeshikaPageProps> = ({
  language,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const [activeGuideModal, setActiveGuideModal] = useState<ShikshakNirdeshikaItem | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SHIKSHAK_NIRDESHIKA_DATA.filter((guide) => {
      const matchGroup = selectedGroup === 'all' || guide.categoryGroup === selectedGroup;

      const matchSearch =
        !q ||
        guide.subjectNp.toLowerCase().includes(q) ||
        guide.subjectEn.toLowerCase().includes(q) ||
        guide.gradeLevelNp.toLowerCase().includes(q) ||
        guide.gradeLevelEn.toLowerCase().includes(q) ||
        guide.descriptionNp.toLowerCase().includes(q) ||
        guide.keyFeaturesNp.some((f) => f.toLowerCase().includes(q));

      return matchGroup && matchSearch;
    });
  }, [searchQuery, selectedGroup]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const CATEGORY_GROUPS = [
    { id: 'all', labelNp: 'सबै निर्देशिका', labelEn: 'All Guides' },
    { id: 'secondary', labelNp: 'कक्षा ९-१० (SEE)', labelEn: 'Class 9-10 (SEE)' },
    { id: 'lower_sec', labelNp: 'कक्षा ६-८ (आधारभूत)', labelEn: 'Class 6-8 (BLE)' },
    { id: 'higher_sec', labelNp: 'कक्षा ११-१२ (NEB)', labelEn: 'Class 11-12 (NEB)' },
    { id: 'primary', labelNp: 'कक्षा १-५ (प्राथमिक)', labelEn: 'Class 1-5 (Primary)' },
  ];

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-900 dark:text-slate-100 font-sans">
      {/* Hero Header Section */}
      <section className="bg-gradient-to-b from-teal-950 via-slate-900 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        {/* Background Subtle Gradient Blobs */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/3 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-teal-300">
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
              <span className="text-teal-400 font-bold">
                {language === 'np' ? 'शिक्षक निर्देशिका' : 'Shikshak Nirdeshika Directory'}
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30 text-xs font-bold mb-3">
                <BookOpen className="w-4 h-4 text-teal-400" />
                <span>नेपाल सरकार, पाठ्यक्रम विकास केन्द्र (CDC) स्वीकृत निर्देशिका</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {language === 'np'
                  ? 'शिक्षक निर्देशिका (Teacher Guide Directory)'
                  : 'Teacher Guide Directory (Shikshak Nirdeshika CDC)'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                {language === 'np'
                  ? 'कक्षा १ देखि १२ सम्मका सबै विषयका आधिकारिक शिक्षक निर्देशिका (Teacher Guides), दैनिक पाठ योजना, सिकाइ क्रियाकलाप, उत्तर कुञ्जी र मूल्याङ्कन रुब्रिक्स।'
                  : 'Official CDC Nepal Teacher Guides (Shikshak Nirdeshika) for Grades 1-12 covering lesson plans, pedagogy, answer keys, and continuous assessment rubrics.'}
              </p>
            </div>

            {/* Quick Stats Banner */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 shrink-0 text-center">
              <div className="px-2 py-1">
                <p className="text-2xl font-black text-teal-400">१-१२</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'कक्षा कभरेज' : 'Grades 1-12'}
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="text-2xl font-black text-emerald-400">CDC</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'आधिकारिक' : 'Approved'}
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="text-2xl font-black text-amber-400">PDF</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'डाउनलोड' : 'Download'}
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="text-2xl font-black text-sky-400">१००%</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'निःशुल्क' : 'Free Access'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Search Bar & Category Tabs */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'np'
                  ? 'कक्षा वा विषयबाट खोज्नुहोस्… (जस्तै: गणित, विज्ञान, कक्षा १०, SEE, कक्षा ८, नेपाली)'
                  : 'Search by subject name, grade level, or topic...'
              }
              className="w-full min-h-[52px] pl-12 pr-12 text-sm sm:text-base text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl outline-none focus:ring-4 focus:ring-teal-500/20 focus:border-teal-600 transition-all"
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

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
            {CATEGORY_GROUPS.map((cat) => {
              const isSelected = selectedGroup === cat.id;
              const count =
                cat.id === 'all'
                  ? SHIKSHAK_NIRDESHIKA_DATA.length
                  : SHIKSHAK_NIRDESHIKA_DATA.filter((g) => g.categoryGroup === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedGroup(cat.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-teal-800 dark:bg-teal-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <span>{language === 'np' ? cat.labelNp : cat.labelEn}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Info Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            जम्मा भेटिएका शिक्षक निर्देशिका (Teacher Guides):{' '}
            <strong className="text-teal-600 dark:text-teal-400 font-extrabold text-base">
              {filteredGuides.length} वटा
            </strong>
          </p>

          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold border border-slate-200 dark:border-slate-800 transition-colors self-start sm:self-auto cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-slate-500" />
            <span>निर्देशिका प्रिन्ट / PDF</span>
          </button>
        </div>

        {/* Teacher Guide Cards Grid */}
        {filteredGuides.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredGuides.map((guide) => (
              <div
                key={guide.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/50 rounded-3xl p-6 shadow-xs hover:shadow-xl transition-all duration-200 flex flex-col justify-between space-y-5"
              >
                <div>
                  {/* Top Header */}
                  <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                        {guide.gradeLevelNp}
                      </span>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-2 leading-snug">
                        {guide.subjectNp}
                      </h3>
                    </div>

                    <span className="text-xs font-bold text-slate-400 shrink-0 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                      {guide.curriculumYearNp}
                    </span>
                  </div>

                  {/* Summary & Key Features */}
                  <div className="mt-4 space-y-3">
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                      {guide.descriptionNp}
                    </p>

                    {/* Book Metadata Bar */}
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                        <span className="text-slate-400 text-[11px]">प्रकाशक</span>
                        <p className="font-extrabold text-slate-800 dark:text-slate-200 mt-0.5 text-[11px] truncate">
                          CDC Nepal
                        </p>
                      </div>

                      <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                        <span className="text-slate-400 text-[11px]">कुल पृष्ठ</span>
                        <p className="font-extrabold text-teal-600 dark:text-teal-400 mt-0.5">
                          {guide.totalPages} पृष्ठ
                        </p>
                      </div>

                      <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                        <span className="text-slate-400 text-[11px]">फाइल साइज</span>
                        <p className="font-extrabold text-amber-600 dark:text-amber-400 mt-0.5">
                          {guide.pdfSizeMb}
                        </p>
                      </div>
                    </div>

                    {/* Key Pedagogical Highlights */}
                    <div className="space-y-1.5 pt-1">
                      <p className="font-extrabold text-slate-700 dark:text-slate-300 text-[11px] uppercase tracking-wide">
                        मुख्य सहजीकरण सुविधाहरू (Features):
                      </p>
                      <div className="space-y-1">
                        {guide.keyFeaturesNp.slice(0, 3).map((feat, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                            <span className="truncate">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Action Bar */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => copyToClipboard(guide.subjectNp, `sn-${guide.id}`)}
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-950 text-slate-700 dark:text-slate-300 hover:text-teal-600 transition-colors cursor-pointer"
                      title="कपी गर्नुहोस्"
                    >
                      {copiedKey === `sn-${guide.id}` ? (
                        <Check className="w-4 h-4 text-teal-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>

                    <a
                      href={guide.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-xs font-extrabold border border-teal-200 dark:border-teal-800 hover:bg-teal-100 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </a>
                  </div>

                  <button
                    onClick={() => setActiveGuideModal(guide)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1c273b] dark:bg-teal-600 hover:bg-teal-700 text-white text-xs font-extrabold shadow-2xs transition-all cursor-pointer"
                  >
                    <span>निर्देशिका विवरण र क्रियाकलाप</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-3">
            <HelpCircle className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              मिल्दो शिक्षक निर्देशिका भेटिएन
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              अर्को कक्षा वा विषय नाम प्रयोग गरी खोज्नुहोस्।
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedGroup('all');
              }}
              className="mt-2 px-4 py-2 bg-teal-600 text-white rounded-xl text-xs font-bold hover:bg-teal-700 cursor-pointer"
            >
              सबै निर्देशिका हेर्नुहोस्
            </button>
          </div>
        )}

        {/* CDC Teacher Guidelines Section */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="p-2.5 rounded-2xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                शिक्षक निर्देशिका (Shikshak Nirdeshika) प्रयोग सम्बन्धी ४ चरणहरू
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                कक्षाकोठामा बालकेन्द्रित तथा नतिजामुखी सहजीकरणका लागि पाठ्यक्रम विकास केन्द्रको मार्गदर्शन
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            {CDC_USAGE_GUIDELINES.map((g) => (
              <div
                key={g.stepNp}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 space-y-2"
              >
                <div className="w-8 h-8 rounded-xl bg-teal-600 text-white font-black flex items-center justify-center">
                  {g.stepNp}
                </div>
                <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">
                  {g.titleNp}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {g.descNp}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Tools Internal Navigation */}
        <ToolsInternalNav currentToolId="shikshak-nirdeshika" language={language} />
      </main>

      {/* Guide Detail Modal */}
      {activeGuideModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl animate-in fade-in zoom-in-95">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wide">
                  {activeGuideModal.gradeLevelNp} · {activeGuideModal.curriculumYearNp}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                  {activeGuideModal.subjectNp} - शिक्षक निर्देशिका
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  प्रकाशक: {activeGuideModal.publisherNp}
                </p>
              </div>
              <button
                onClick={() => setActiveGuideModal(null)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-4 text-xs sm:text-sm">
              <p className="p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/40 text-slate-800 dark:text-slate-200 border border-teal-200 dark:border-teal-800/60 leading-relaxed font-medium">
                {activeGuideModal.descriptionNp}
              </p>

              <div className="space-y-2">
                <h4 className="font-extrabold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                  निर्देशिकाका प्रमुख सहजीकरण सुविधाहरू:
                </h4>
                <div className="space-y-2">
                  {activeGuideModal.keyFeaturesNp.map((feat, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span className="text-slate-800 dark:text-slate-200 font-semibold">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={activeGuideModal.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-teal-600 text-white font-extrabold text-xs hover:bg-teal-700 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>CDC पोर्टलबाट आधिकारिक PDF डाउनलोड गर्नुहोस्</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-80" />
                </a>

                <span className="text-xs text-slate-400 font-bold">
                  साइज: {activeGuideModal.pdfSizeMb} ({activeGuideModal.totalPages} पृष्ठ)
                </span>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setActiveGuideModal(null)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-teal-600 text-white font-extrabold text-xs cursor-pointer hover:bg-slate-800"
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
