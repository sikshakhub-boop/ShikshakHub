import React, { useState, useMemo } from 'react';
import {
  TEACHING_PHASE_RESOURCES,
  TEACHING_PHASE_CONFIG,
  TEACHING_CATEGORY_CONFIG,
  TeachingPhase,
  TeachingCategory,
  TeachingPhaseResource
} from '../../data/teachingPhasesData';
import {
  Layers,
  Download,
  Search,
  Copy,
  Check,
  FileText,
  CheckCircle2,
  Calendar,
  Users,
  Building,
  Sparkles,
  Smile,
  X,
  Eye,
  Send,
  Filter,
  BookOpen,
  ArrowRight
} from 'lucide-react';

interface TeachingPhasesViewProps {
  language?: 'np' | 'en';
  onToast: (msg: string) => void;
  onNavigateTab?: (tab: string) => void;
}

export const TeachingPhasesView: React.FC<TeachingPhasesViewProps> = ({
  language = 'np',
  onToast,
  onNavigateTab
}) => {
  const [selectedPhase, setSelectedPhase] = useState<TeachingPhase | 'ALL'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<TeachingCategory | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewItem, setPreviewItem] = useState<TeachingPhaseResource | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filter items based on phase, category, and search query
  const filteredResources = useMemo(() => {
    return TEACHING_PHASE_RESOURCES.filter((item) => {
      if (selectedPhase !== 'ALL' && item.phase !== selectedPhase) return false;
      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = item.title.toLowerCase().includes(q) || item.titleEn.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        const matchTags = item.tags.some((t) => t.toLowerCase().includes(q));
        const matchGrade = item.gradeLevel.toLowerCase().includes(q);
        return matchTitle || matchDesc || matchTags || matchGrade;
      }
      return true;
    });
  }, [selectedPhase, selectedCategory, searchQuery]);

  const handleDownload = (item: TeachingPhaseResource) => {
    onToast(
      language === 'np'
        ? `${item.title} (${item.format}) सफलतापूर्वक डाउनलोड भयो!`
        : `${item.titleEn} (${item.format}) downloaded successfully!`
    );
  };

  const handleCopySnippet = (item: TeachingPhaseResource) => {
    if (item.templateSnippet) {
      navigator.clipboard.writeText(item.templateSnippet);
      setCopiedId(item.id);
      onToast(
        language === 'np'
          ? 'ढाँचा क्लिपबोर्डमा कपी भयो! अब Word वा नोटप्याडमा टाँस्न सक्नुहुन्छ।'
          : 'Template snippet copied to clipboard!'
      );
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  const handleGoToLessonPlanner = () => {
    if (onNavigateTab) {
      onNavigateTab('free-tools');
    }
    onToast(
      language === 'np'
        ? 'दैनिक पाठ योजना निर्माता (Lesson Plan Generator) मा लगिँदै...'
        : 'Navigating to Lesson Plan Generator...'
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 bg-gradient-to-r from-teal-900 via-emerald-900 to-slate-900 text-white rounded-2xl p-6 shadow-sm border border-emerald-700/40">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-bold border border-emerald-400/30">
            <Layers className="w-3.5 h-3.5" />
            <span>
              {language === 'np'
                ? 'शिक्षणका विभिन्न चरण अनुसारका स्रोत सामग्री (Teaching Phases)'
                : 'Pedagogical Resources Structured by Phases of Teaching'}
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            {language === 'np'
              ? 'शिक्षणका ४ मुख्य चरणहरू: योजना, कक्षा सञ्चालन, मूल्याङ्कन र प्रशासन'
              : 'The 4 Phases of Teaching: Planning, Execution, Evaluation & Governance'}
          </h2>
          <p className="text-xs md:text-sm text-emerald-100/90 leading-relaxed">
            {language === 'np'
              ? 'कक्षाकोठा प्रवेश गर्नुअघिको पूर्वतयारी (Pre-Active), कक्षाकोठाको अन्तरक्रियात्मक सहजीकरण (Interactive), शिक्षण पश्चात्को विद्यार्थी मूल्याङ्कन (Post-Active), र शिक्षकको कानुनी तथा प्रशासनिक अभिलेखीकरणका लागि सम्पूर्ण आधिकारिक ढाँचाहरू।'
              : 'A pedagogical repository covering lesson preparation, child-centered classroom methods, continuous assessment (CAS), and teacher compliance forms.'}
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xs px-4 py-3 rounded-xl border border-white/10 shrink-0 self-start lg:self-auto">
          <div className="text-center">
            <span className="block text-2xl font-black text-amber-300 font-mono">४ चरण</span>
            <span className="text-[10px] text-emerald-200 uppercase font-semibold tracking-wider">
              {language === 'np' ? 'शिक्षण प्रक्रिया' : 'Phases'}
            </span>
          </div>
          <div className="w-px h-8 bg-white/20"></div>
          <div className="text-center">
            <span className="block text-2xl font-black text-white font-mono">
              {TEACHING_PHASE_RESOURCES.length}
            </span>
            <span className="text-[10px] text-emerald-200 uppercase font-semibold tracking-wider">
              {language === 'np' ? 'उपलब्ध सामग्री' : 'Materials'}
            </span>
          </div>
        </div>
      </div>

      {/* 4 Phases Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[
          {
            phase: 'pre_active' as TeachingPhase,
            num: '१',
            titleNp: 'शिक्षण पूर्व (तयारी)',
            titleEn: '1. Pre-Active Phase',
            descNp: 'पाठ योजना, शैक्षिक सामग्री, एकाइ योजना, क्यालेन्डर',
            icon: Calendar,
            color: 'from-emerald-500/10 to-teal-500/5 border-emerald-300 text-emerald-800'
          },
          {
            phase: 'interactive' as TeachingPhase,
            num: '२',
            titleNp: 'शिक्षण प्रक्रिया (कक्षा)',
            titleEn: '2. Interactive Phase',
            descNp: 'सक्रिय विधि, आचारसंहिता, आईसीटी, आइसब्रेकर',
            icon: Users,
            color: 'from-blue-500/10 to-cyan-500/5 border-blue-300 text-blue-800'
          },
          {
            phase: 'post_active' as TeachingPhase,
            num: '३',
            titleNp: 'शिक्षण पश्चात् (मूल्याङ्कन)',
            titleEn: '3. Post-Active Phase',
            descNp: 'निरन्तर मूल्याङ्कन (CAS), कार्यमूलक अनुसन्धान, रिपोर्ट',
            icon: CheckCircle2,
            color: 'from-purple-500/10 to-indigo-500/5 border-purple-300 text-purple-800'
          },
          {
            phase: 'administrative' as TeachingPhase,
            num: '४',
            titleNp: 'प्रशासनिक तथा पेशागत',
            titleEn: '4. Administrative Phase',
            descNp: 'कासमु (TPE), सम्पत्ति विवरण, बिदा, सरुवा',
            icon: Building,
            color: 'from-amber-500/10 to-orange-500/5 border-amber-300 text-amber-800'
          }
        ].map((card) => {
          const Icon = card.icon;
          const isSelected = selectedPhase === card.phase;
          return (
            <button
              key={card.phase}
              onClick={() => setSelectedPhase(isSelected ? 'ALL' : card.phase)}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer bg-gradient-to-br ${
                card.color
              } ${
                isSelected
                  ? 'ring-2 ring-emerald-600 shadow-sm border-transparent'
                  : 'hover:shadow-xs hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-lg bg-white shadow-2xs flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono font-black px-2 py-0.5 rounded-full bg-white/80 shadow-2xs">
                  चरण {card.num}
                </span>
              </div>
              <h4 className="font-extrabold text-sm text-slate-900 leading-snug">
                {language === 'np' ? card.titleNp : card.titleEn}
              </h4>
              <p className="text-[11px] text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                {card.descNp}
              </p>
            </button>
          );
        })}
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3.5">
        {/* Phase Tabs */}
        <div className="flex items-center justify-between gap-2 flex-wrap border-b border-slate-100 pb-3">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 scrollbar-none">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-emerald-600" />
              {language === 'np' ? 'चरण फिल्टर:' : 'Filter Phase:'}
            </span>

            <button
              onClick={() => setSelectedPhase('ALL')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedPhase === 'ALL'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {language === 'np' ? 'सबै चरणहरू' : 'All Phases'}
            </button>

            {(Object.keys(TEACHING_PHASE_CONFIG) as TeachingPhase[]).map((phaseKey) => (
              <button
                key={phaseKey}
                onClick={() => setSelectedPhase(phaseKey)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  selectedPhase === phaseKey
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {language === 'np'
                  ? TEACHING_PHASE_CONFIG[phaseKey].labelNp.split(' (')[0]
                  : TEACHING_PHASE_CONFIG[phaseKey].labelEn.split(' (')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-0.5">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('ALL')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors shrink-0 cursor-pointer ${
                selectedCategory === 'ALL'
                  ? 'bg-teal-700 text-white shadow-2xs font-extrabold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {language === 'np' ? 'सबै विधा' : 'All Categories'}
            </button>

            {(Object.keys(TEACHING_CATEGORY_CONFIG) as TeachingCategory[]).map((catKey) => (
              <button
                key={catKey}
                onClick={() => setSelectedCategory(catKey)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors shrink-0 cursor-pointer ${
                  selectedCategory === catKey
                    ? 'bg-emerald-600 text-white font-bold shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {language === 'np'
                  ? TEACHING_CATEGORY_CONFIG[catKey].labelNp
                  : TEACHING_CATEGORY_CONFIG[catKey].labelEn}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'np'
                  ? 'सामग्री, ढाँचा वा ट्याग खोज्नुहोस्...'
                  : 'Search materials, tags...'
              }
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500 text-slate-800"
            />
          </div>
        </div>
      </div>

      {/* Results Count & Quick Helper Link */}
      <div className="flex items-center justify-between px-1 text-xs text-slate-500 font-medium">
        <span>
          {language === 'np' ? 'सामग्री संख्या: ' : 'Resources Found: '}
          <strong className="text-slate-900 font-mono text-sm">{filteredResources.length}</strong>
        </span>

        <button
          onClick={handleGoToLessonPlanner}
          className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-bold hover:underline cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {language === 'np'
              ? 'अनलाइन दैनिक पाठ योजना निर्माण गर्नुहोस्'
              : 'Launch Online Daily Lesson Plan Generator'}
          </span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Resources Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredResources.map((item) => {
          const phaseMeta = TEACHING_PHASE_CONFIG[item.phase];
          const catMeta = TEACHING_CATEGORY_CONFIG[item.category];

          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:border-emerald-300 hover:shadow-sm transition-all p-5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Header Badges */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider border ${phaseMeta.badgeColor}`}
                    >
                      {language === 'np' ? item.phaseLabel : item.phaseLabelEn}
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700">
                      {language === 'np' ? catMeta.labelNp : catMeta.labelEn}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-50 text-amber-800 border border-amber-200">
                      {item.format}
                    </span>
                  </div>

                  <span className="text-[11px] text-slate-400 font-mono">{item.fileSize}</span>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {item.gradeLevel} {item.subject && `• ${item.subject}`}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>

                {/* Objectives */}
                {item.objectives && item.objectives.length > 0 && (
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      {language === 'np' ? 'मुख्य उद्देश्य / उपयोगिता:' : 'Key Objectives & Utility:'}
                    </span>
                    <ul className="space-y-1">
                      {item.objectives.map((obj, i) => (
                        <li
                          key={i}
                          className="text-[11px] text-slate-700 flex items-start gap-1.5 leading-tight"
                        >
                          <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {item.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[10px] bg-slate-100 text-slate-600 font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-400 font-medium">
                  {item.downloads.toLocaleString()} downloads
                </span>

                <div className="flex items-center gap-2">
                  {item.templateSnippet && (
                    <button
                      onClick={() => setPreviewItem(item)}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{language === 'np' ? 'ढाँचा हेर्नुहोस्' : 'Preview'}</span>
                    </button>
                  )}

                  <button
                    onClick={() => handleDownload(item)}
                    className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{language === 'np' ? 'डाउनलोड' : 'Download'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Template Preview Modal */}
      {previewItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="space-y-0.5 pr-4">
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider bg-emerald-100 text-emerald-800">
                  {previewItem.phaseLabel}
                </span>
                <h3 className="font-extrabold text-sm text-slate-900 line-clamp-1">
                  {previewItem.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewItem(null)}
                className="w-8 h-8 rounded-lg hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-4 overflow-y-auto flex-1 font-mono text-xs bg-slate-950 text-emerald-300 leading-relaxed whitespace-pre-wrap selection:bg-emerald-600 selection:text-white rounded-b-none">
              {previewItem.templateSnippet}
            </div>

            {/* Modal Footer */}
            <div className="p-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                {language === 'np'
                  ? 'यो ढाँचा सिधै कपी गरेर प्रयोग गर्न सक्नुहुन्छ।'
                  : 'You can copy this template directly for your classroom.'}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopySnippet(previewItem)}
                  className="px-3.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 font-bold text-xs rounded-xl shadow-2xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedId === previewItem.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">
                        {language === 'np' ? 'कपी भयो' : 'Copied'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{language === 'np' ? 'ढाँचा कपी गर्नुहोस्' : 'Copy Template'}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    handleDownload(previewItem);
                    setPreviewItem(null);
                  }}
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{language === 'np' ? 'डाउनलोड फाइल' : 'Download File'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
