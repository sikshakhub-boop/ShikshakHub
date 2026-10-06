import React, { useState, useMemo } from 'react';
import {
  FileText,
  Search,
  BookOpen,
  Award,
  CheckCircle2,
  HelpCircle,
  Printer,
  ChevronDown,
  X,
  ExternalLink,
  Copy,
  Check,
  BarChart3,
  Brain,
  Sparkles,
  Clock,
  Layers,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { SPECIFICATION_GRIDS_DATA, SpecificationGridItem } from '../../data/specificationGridData';
import { ToolsInternalNav } from '../ToolsInternalNav';

interface SpecificationGridDirectoryPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

export const SpecificationGridDirectoryPage: React.FC<SpecificationGridDirectoryPageProps> = ({
  language,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeGridModal, setActiveGridModal] = useState<SpecificationGridItem | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredGrids = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SPECIFICATION_GRIDS_DATA.filter((grid) => {
      const matchCat = selectedCategory === 'all' || grid.levelCategory === selectedCategory;

      const matchSearch =
        !q ||
        grid.subjectNp.toLowerCase().includes(q) ||
        grid.subjectEn.toLowerCase().includes(q) ||
        grid.classLevelNp.toLowerCase().includes(q) ||
        grid.classLevelEn.toLowerCase().includes(q) ||
        grid.instructionsNp.toLowerCase().includes(q) ||
        grid.unitBreakdown.some((u) => u.unitTitleNp.toLowerCase().includes(q));

      return matchCat && matchSearch;
    });
  }, [searchQuery, selectedCategory]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const CATEGORIES = [
    { id: 'all', labelNp: 'सबै तह र विषय', labelEn: 'All Grids' },
    { id: 'see', labelNp: 'कक्षा १० (SEE)', labelEn: 'Class 10 (SEE)' },
    { id: 'neb12', labelNp: 'कक्षा १२ (NEB)', labelEn: 'Class 12 (NEB)' },
    { id: 'class8', labelNp: 'कक्षा ८ (आधारभूत)', labelEn: 'Class 8 (BLE)' },
    { id: 'tsc', labelNp: 'शिक्षक सेवा (TSC)', labelEn: 'TSC Exams' },
  ];

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-900 dark:text-slate-100 font-sans">
      {/* Hero Header Section */}
      <section className="bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/3 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-300">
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
              <span className="text-blue-400 font-bold">
                {language === 'np' ? 'विशिष्टीकरण तालिका निर्देशिका' : 'Specification Grid Directory'}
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold mb-3">
                <Layers className="w-4 h-4 text-blue-400" />
                <span>पाठ्यक्रम विकास केन्द्र (CDC) तथा NEB/TSC मापदण्ड</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {language === 'np'
                  ? 'विशिष्टीकरण तालिका निर्देशिका (Specification Grid Directory)'
                  : 'Specification Grid Directory (CDC Nepal)'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                {language === 'np'
                  ? 'SEE कक्षा १०, कक्षा १२, कक्षा ८ र शिक्षक सेवा आयोगका प्रश्नपत्र निर्माणको अङ्कभार, प्रश्न स्वरूप, र संज्ञानात्मक तह (ज्ञान, बोध, प्रयोग र उच्च दक्षता) विशिष्टीकरण तालिका।'
                  : 'Question paper design, chapter-wise weightage, and cognitive domain distribution for SEE Class 10, Class 12, Class 8, and TSC Exams.'}
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 shrink-0 text-center">
              <div className="px-2 py-1">
                <p className="text-2xl font-black text-blue-400">CDC</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'प्रमाणित मापदण्ड' : 'Approved Grid'}
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="text-2xl font-black text-emerald-400">SEE/12</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'नयाँ पाठ्यक्रम' : 'New Curriculum'}
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="text-2xl font-black text-amber-400">४ तह</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'संज्ञानात्मक दक्षता' : 'Cognitive Levels'}
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="text-2xl font-black text-teal-400">१००%</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'निःशुल्क पहुँच' : 'Free Access'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Search & Category Tabs */}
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
                  ? 'विषय वा कक्षाबाट खोज्नुहोस्… (जस्तै: गणित, विज्ञान, अङ्ग्रेजी, SEE, कक्षा १२, TSC)'
                  : 'Search by subject name, class level, or chapter name...'
              }
              className="w-full min-h-[52px] pl-12 pr-12 text-sm sm:text-base text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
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
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const count =
                cat.id === 'all'
                  ? SPECIFICATION_GRIDS_DATA.length
                  : SPECIFICATION_GRIDS_DATA.filter((g) => g.levelCategory === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-blue-800 dark:bg-blue-600 text-white shadow-xs'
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
            जम्मा भेटिएका विशिष्टीकरण तालिका (Specification Grids):{' '}
            <strong className="text-blue-600 dark:text-blue-400 font-extrabold text-base">
              {filteredGrids.length} वटा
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

        {/* Grid Cards List */}
        {filteredGrids.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredGrids.map((grid) => (
              <div
                key={grid.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 rounded-3xl p-6 shadow-xs hover:shadow-xl transition-all duration-200 flex flex-col justify-between space-y-5"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                        {grid.classLevelNp}
                      </span>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-2 leading-snug">
                        {grid.subjectNp}
                      </h3>
                    </div>

                    <span className="text-xs font-bold text-slate-400 shrink-0 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                      {grid.curriculumYearNp}
                    </span>
                  </div>

                  {/* Marks & Cognitive Domain Info */}
                  <div className="mt-4 space-y-3">
                    {/* Summary Row */}
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                        <span className="text-slate-400 text-[11px]">पूर्णाङ्क (Full Marks)</span>
                        <p className="text-base font-black text-blue-600 dark:text-blue-400 mt-0.5">
                          {grid.fullMarks} अङ्क
                        </p>
                      </div>

                      <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                        <span className="text-slate-400 text-[11px]">उत्तीर्णाङ्क (Pass)</span>
                        <p className="text-base font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
                          {grid.passMarks} अङ्क
                        </p>
                      </div>

                      <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                        <span className="text-slate-400 text-[11px]">समय (Time)</span>
                        <p className="text-base font-black text-amber-600 dark:text-amber-400 mt-0.5">
                          {grid.examTimeNp}
                        </p>
                      </div>
                    </div>

                    {/* Cognitive Domain Distribution */}
                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                        <span className="flex items-center gap-1.5">
                          <Brain className="w-4 h-4 text-blue-500" />
                          संज्ञानात्मक तह (Cognitive Level Distribution):
                        </span>
                      </div>

                      <div className="grid grid-cols-4 gap-1 text-[11px] text-center pt-1">
                        <div className="bg-blue-100 dark:bg-blue-900/60 p-1.5 rounded-lg text-blue-900 dark:text-blue-200">
                          <p className="font-extrabold">{grid.cognitiveWeight.knowledgePct}%</p>
                          <p className="text-[10px]">ज्ञान (Know)</p>
                        </div>
                        <div className="bg-emerald-100 dark:bg-emerald-900/60 p-1.5 rounded-lg text-emerald-900 dark:text-emerald-200">
                          <p className="font-extrabold">{grid.cognitiveWeight.understandingPct}%</p>
                          <p className="text-[10px]">बोध (Understand)</p>
                        </div>
                        <div className="bg-amber-100 dark:bg-amber-900/60 p-1.5 rounded-lg text-amber-900 dark:text-amber-200">
                          <p className="font-extrabold">{grid.cognitiveWeight.applicationPct}%</p>
                          <p className="text-[10px]">प्रयोग (Apply)</p>
                        </div>
                        <div className="bg-purple-100 dark:bg-purple-900/60 p-1.5 rounded-lg text-purple-900 dark:text-purple-200">
                          <p className="font-extrabold">{grid.cognitiveWeight.higherAbilityPct}%</p>
                          <p className="text-[10px]">उच्च दक्षता (Higher)</p>
                        </div>
                      </div>
                    </div>

                    {/* First 2 Units Preview */}
                    <div className="space-y-1.5 text-xs">
                      <p className="font-extrabold text-slate-700 dark:text-slate-300 text-[11px] uppercase tracking-wide">
                        एकाईगत अङ्कभार झलक (Chapter Weightage):
                      </p>
                      {grid.unitBreakdown.slice(0, 3).map((u, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-slate-800/30 text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800"
                        >
                          <span className="font-medium truncate max-w-[70%]">
                            {u.unitNo}. {u.unitTitleNp}
                          </span>
                          <span className="font-bold text-blue-600 dark:text-blue-400 shrink-0">
                            {u.weightMarks} अङ्क
                          </span>
                        </div>
                      ))}
                      {grid.unitBreakdown.length > 3 && (
                        <p className="text-[11px] text-slate-400 text-right pt-0.5">
                          + थप {grid.unitBreakdown.length - 3} वटा एकाईहरू तालिकामा उपलब्ध...
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Action Bar */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                  <button
                    onClick={() => copyToClipboard(grid.subjectNp, `grid-${grid.id}`)}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950 text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-bold"
                    title="विवरण कपी गर्नुहोस्"
                  >
                    {copiedKey === `grid-${grid.id}` ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>कपी भयो</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>कपी</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setActiveGridModal(grid)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1c273b] dark:bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-2xs transition-all cursor-pointer"
                  >
                    <span>पूरा विशिष्टीकरण तालिका हेर्नुहोस्</span>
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
              मिल्दो विशिष्टीकरण तालिका भेटिएन
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              अर्को शब्द वा 'सबै तह र विषय' छनौट गरी पुनः खोज्नुहोस्।
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 cursor-pointer"
            >
              सबै तालिका हेर्नुहोस्
            </button>
          </div>
        )}

        {/* CDC Question Setter Guidelines Section */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="p-2.5 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                शिक्षक तथा प्रश्नपत्र निर्माणकर्ताका लागि पाठ्यक्रमीय मार्गदर्शन
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                पाठ्यक्रम विकास केन्द्र (CDC) द्वारा निर्धारित प्रश्न निर्माण सिद्धान्त तथा सन्तुलन
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
              <div className="w-8 h-8 rounded-xl bg-blue-600 text-white font-black flex items-center justify-center">
                २०%
              </div>
              <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">१. ज्ञान तह (Knowledge)</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                परिभाषा, मिति, सुत्र, र तथ्य सम्झना सम्बन्धी सीधा प्रश्नहरू समावेश गरिन्छ।
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-black flex items-center justify-center">
                ३०%
              </div>
              <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">२. बोध तह (Understanding)</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                उदाहरण, तुलना, वर्गीकरण, अर्थ खुलाउने तथा व्याख्या गर्ने प्रश्नहरू।
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
              <div className="w-8 h-8 rounded-xl bg-amber-600 text-white font-black flex items-center justify-center">
                ३०%
              </div>
              <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">३. प्रयोग तह (Application)</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                व्यावहारिक हिसाब, गणितीय हल, चित्र निर्माण र नयाँ अवस्थामा नियम प्रयोग।
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
              <div className="w-8 h-8 rounded-xl bg-purple-600 text-white font-black flex items-center justify-center">
                २०%
              </div>
              <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">४. उच्च दक्षता (Higher)</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                विश्लेषण, मूल्यांकन, समस्या समाधान र रचनात्मक निर्णय क्षमता जाँच्ने प्रश्न।
              </p>
            </div>
          </div>
        </section>

        {/* Related Tools Internal Navigation */}
        <ToolsInternalNav currentToolId="specification-grid" language={language} />
      </main>

      {/* Grid Detail Modal */}
      {activeGridModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl animate-in fade-in zoom-in-95">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                  {activeGridModal.classLevelNp} · {activeGridModal.curriculumYearNp}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                  {activeGridModal.subjectNp}
                </h3>
              </div>
              <button
                onClick={() => setActiveGridModal(null)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-5 text-xs sm:text-sm">
              {/* Quick Summary Strip */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800">
                  <span className="text-slate-500 text-xs">पूर्णाङ्क (Full Marks)</span>
                  <p className="text-lg font-black text-blue-700 dark:text-blue-300 mt-0.5">
                    {activeGridModal.fullMarks} अङ्क
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800">
                  <span className="text-slate-500 text-xs">उत्तीर्णाङ्क (Pass)</span>
                  <p className="text-lg font-black text-emerald-700 dark:text-emerald-300 mt-0.5">
                    {activeGridModal.passMarks} अङ्क
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800">
                  <span className="text-slate-500 text-xs">समय (Time)</span>
                  <p className="text-lg font-black text-amber-700 dark:text-amber-300 mt-0.5">
                    {activeGridModal.examTimeNp}
                  </p>
                </div>
              </div>

              {/* Full Chapter/Unit Matrix Table */}
              <div className="space-y-2">
                <h4 className="font-extrabold text-slate-900 dark:text-white text-xs uppercase tracking-wider flex items-center justify-between">
                  <span>एकाईगत अङ्कभार तथा प्रश्न ढाँचा (Unit-wise Weightage Table):</span>
                </h4>

                <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                      <tr>
                        <th className="p-3 border-b border-slate-200 dark:border-slate-700 w-12 text-center">क्र.सं.</th>
                        <th className="p-3 border-b border-slate-200 dark:border-slate-700">एकाई / पाठ (Unit Name)</th>
                        <th className="p-3 border-b border-slate-200 dark:border-slate-700 text-center w-24">अङ्कभार</th>
                        <th className="p-3 border-b border-slate-200 dark:border-slate-700">संभावित प्रश्न प्रकार</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
                      {activeGridModal.unitBreakdown.map((unit, idx) => (
                        <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="p-3 text-center font-bold text-slate-400">{unit.unitNo}</td>
                          <td className="p-3 font-semibold">{unit.unitTitleNp}</td>
                          <td className="p-3 text-center font-extrabold text-blue-600 dark:text-blue-400">
                            {unit.weightMarks} अङ्क
                          </td>
                          <td className="p-3 text-slate-500 dark:text-slate-400">{unit.questionTypesNp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Instructions */}
              <div className="space-y-1.5 p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80">
                <h5 className="font-extrabold text-slate-900 dark:text-white text-xs">
                  विशेष निर्देशनहरू (Instructions):
                </h5>
                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                  {activeGridModal.instructionsNp}
                </p>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>प्रिन्ट गर्नुहोस्</span>
              </button>

              <button
                onClick={() => setActiveGridModal(null)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-blue-600 text-white font-extrabold text-xs cursor-pointer hover:bg-slate-800"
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
