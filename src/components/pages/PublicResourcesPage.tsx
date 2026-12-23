import React, { useState, useMemo, useEffect } from 'react';
import {
  BookOpen,
  Calendar,
  CheckSquare,
  Award,
  FileText,
  GraduationCap,
  Layers,
  Search,
  Download,
  Eye,
  Copy,
  Check,
  X,
  Sparkles,
  ArrowRight,
  Filter,
  CheckCircle2,
  FileSpreadsheet,
  FileCheck,
  Star,
  Clock,
  HelpCircle,
  Calculator,
  Building2,
  TrendingUp,
  ExternalLink,
  ChevronRight,
  FileCheck2,
  Share2,
  Users,
  ShieldCheck,
  RotateCcw,
  SlidersHorizontal,
  BookmarkPlus,
  Send,
  MessageSquare,
  Phone,
  Mail
} from 'lucide-react';
import {
  TEACHING_PHASES,
  TEACHING_RESOURCES,
  TeachingPhaseId,
  TeachingResource,
} from '../../data/teachingResourcesData';
import { CDC_CURRICULUM_DATABASE, CDCCurriculumItem } from '../../data/cdcCurriculumData';
import {
  OLD_QUESTIONS_LIST,
  DOCUMENTS_LIST,
  DocumentItem,
  OldQuestionItem,
} from '../../data/resourcesData';
import { Language } from '../../data/translations';
import { WebsiteView } from '../../types';
import { SyllabusView } from '../resources/SyllabusView';
import { OldQuestionsView } from '../resources/OldQuestionsView';
import { DocumentsView } from '../resources/DocumentsView';
import { SPECIFIC_RESOURCES_LIST, SpecificResourceItem } from '../../data/specificResourcesData';
import { SpecificResourceDetailPage } from './SpecificResourceDetailPage';
import { ResourceRequestCtaForm } from '../resources/ResourceRequestCtaForm';

export type ResourceMainTab =
  | 'all'
  | 'tsc'
  | 'school-admin'
  | 'curriculum'
  | 'lesson-plans'
  | 'old-questions'
  | 'acts-rules'
  | 'tools';

interface PublicResourcesPageProps {
  language: Language;
  onNavigate: (view: WebsiteView) => void;
  initialPhase?: TeachingPhaseId;
  initialTab?: ResourceMainTab;
}

export const PublicResourcesPage: React.FC<PublicResourcesPageProps> = ({
  language,
  onNavigate,
  initialTab = 'all',
}) => {
  // Check if URL directly points to a specific resource slug (e.g., /resources/license-correction-application)
  const getSpecificResourceFromUrl = (): SpecificResourceItem | null => {
    if (typeof window === 'undefined') return null;
    const loc = (window.location.pathname + ' ' + window.location.hash + ' ' + window.location.search).toLowerCase();

    for (const item of SPECIFIC_RESOURCES_LIST) {
      if (loc.includes(item.slug)) {
        return item;
      }
    }
    return null;
  };

  // In-app selected specific resource (fixes issue with opening broken target="_blank" URLs)
  const [selectedSpecificResource, setSelectedSpecificResource] = useState<SpecificResourceItem | null>(() => {
    return getSpecificResourceFromUrl();
  });

  // Main Tab Navigation with backward-compatibility for legacy hash values
  const [activeTab, setActiveTab] = useState<ResourceMainTab>(() => {
    if (typeof window !== 'undefined' && window.location.hash.includes('tab=')) {
      const match = window.location.hash.match(/tab=([a-z-]+)/);
      if (match) {
        const val = match[1];
        if (val === 'overview') return 'all';
        if (val === 'syllabus') return 'curriculum';
        if (val === 'documents') return 'school-admin';
        if (['all', 'tsc', 'school-admin', 'curriculum', 'lesson-plans', 'old-questions', 'acts-rules', 'tools'].includes(val)) {
          return val as ResourceMainTab;
        }
      }
    }
    return initialTab;
  });

  // Global & Tab Specific Search
  const [searchQuery, setSearchQuery] = useState('');

  // Interactive Filters
  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');
  const [selectedFormat, setSelectedFormat] = useState<'ALL' | 'DOCX' | 'PDF' | 'XLSX'>('ALL');
  const [onlyEditable, setOnlyEditable] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'grid' | 'compact'>('grid');

  // Preview modals
  const [previewTeachingResource, setPreviewTeachingResource] = useState<TeachingResource | null>(null);
  const [previewDocument, setPreviewDocument] = useState<DocumentItem | null>(null);

  // Notifications
  const [copiedNotification, setCopiedNotification] = useState(false);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  // Sync hash when tab changes
  const handleTabChange = (tab: ResourceMainTab) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      window.location.hash = tab === 'all' ? 'resources' : `resources?tab=${tab}`;
    }
  };

  // Sync popstate / back button
  useEffect(() => {
    const handlePopState = () => {
      const res = getSpecificResourceFromUrl();
      setSelectedSpecificResource(res);

      if (window.location.hash.includes('tab=')) {
        const match = window.location.hash.match(/tab=([a-z-]+)/);
        if (match) {
          const val = match[1];
          if (val === 'overview') setActiveTab('all');
          else if (val === 'syllabus') setActiveTab('curriculum');
          else if (val === 'documents') setActiveTab('school-admin');
          else if (['all', 'tsc', 'school-admin', 'curriculum', 'lesson-plans', 'old-questions', 'acts-rules', 'tools'].includes(val)) {
            setActiveTab(val as ResourceMainTab);
          }
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  // Helper to open specific resource detail page in-app safely
  const openSpecificResource = (item: SpecificResourceItem) => {
    setSelectedSpecificResource(item);
    if (typeof window !== 'undefined') {
      window.history.pushState({ slug: item.slug }, '', item.urlPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const closeSpecificResource = () => {
    setSelectedSpecificResource(null);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/resources');
      window.scrollTo({ top: 100, behavior: 'smooth' });
    }
  };

  const showToast = (msg: string) => {
    setDownloadToast(msg);
    setTimeout(() => setDownloadToast(null), 3800);
  };

  const handleCopyContent = (content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedNotification(true);
    showToast(language === 'np' ? 'सामग्री क्लिपबोर्डमा कपी भयो!' : 'Content copied to clipboard!');
    setTimeout(() => setCopiedNotification(false), 2200);
  };

  // Download Handler for Teaching Resources
  const handleDownloadTeaching = (resource: TeachingResource) => {
    const text = resource.previewContent || resource.title;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${resource.id}-${resource.title.slice(0, 30)}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    const msg =
      language === 'np'
        ? `"${resource.title}" को फाइल डाउनलोड भयो (${resource.fileSize})`
        : `Downloaded "${resource.titleEn}" (${resource.fileSize})`;
    showToast(msg);
  };

  // Download Handler for Specific Official Forms
  const handleDownloadSpecific = (resource: SpecificResourceItem) => {
    const text = resource.fullContentMarkdownNp || resource.summaryNp;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = resource.downloadFileName || `${resource.slug}.docx`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    const msg =
      language === 'np'
        ? `"${resource.titleNp}" को आधिकारिक फाराम डाउनलोड भयो (${resource.fileSizeMb})`
        : `Downloaded "${resource.titleEn}" (${resource.fileSizeMb})`;
    showToast(msg);
  };

  // Filtered Specific Resources
  const filteredSpecificResources = useMemo(() => {
    return SPECIFIC_RESOURCES_LIST.filter((item) => {
      if (selectedFormat !== 'ALL' && item.fileFormat !== selectedFormat) return false;
      if (onlyEditable && !item.isEditable) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle =
          item.titleNp.toLowerCase().includes(q) || item.titleEn.toLowerCase().includes(q);
        const matchSummary =
          item.summaryNp.toLowerCase().includes(q) || item.summaryEn.toLowerCase().includes(q);
        const matchCategory =
          item.categoryNp.toLowerCase().includes(q) || item.categoryEn.toLowerCase().includes(q);
        const matchIssued =
          item.issuedByNp.toLowerCase().includes(q) || item.issuedByEn.toLowerCase().includes(q);
        if (!matchTitle && !matchSummary && !matchCategory && !matchIssued) return false;
      }
      return true;
    });
  }, [searchQuery, selectedFormat, onlyEditable]);

  // Filtered Teaching Resources (Lesson plans etc.)
  const filteredTeachingResources = useMemo(() => {
    return TEACHING_RESOURCES.filter((item) => {
      if (selectedFormat !== 'ALL' && item.fileFormat !== selectedFormat) return false;
      if (selectedLevel !== 'ALL' && !item.level.includes(selectedLevel)) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle =
          item.title.toLowerCase().includes(q) || item.titleEn.toLowerCase().includes(q);
        const matchDesc =
          item.description.toLowerCase().includes(q) || item.descriptionEn.toLowerCase().includes(q);
        const matchCategory =
          item.category.toLowerCase().includes(q) || item.categoryEn.toLowerCase().includes(q);
        const matchTags = item.tags.some((t) => t.toLowerCase().includes(q));
        const matchSubject = item.subject.toLowerCase().includes(q);
        if (!matchTitle && !matchDesc && !matchCategory && !matchTags && !matchSubject) {
          return false;
        }
      }
      return true;
    });
  }, [searchQuery, selectedFormat, selectedLevel]);

  // Tab Item Counts for badges
  const categoryCounts = useMemo(() => {
    const tscCount =
      SPECIFIC_RESOURCES_LIST.filter((s) => s.categoryNp.includes('लाइसेन्स') || s.categoryNp.includes('TSC')).length +
      OLD_QUESTIONS_LIST.filter((q) => q.level === 'TSC').length;

    const schoolAdminCount =
      SPECIFIC_RESOURCES_LIST.filter(
        (s) =>
          s.slug === 'shikshak-karya-sampadan-mulyankan-form' ||
          s.slug === 'shikshak-sampati-bibaran' ||
          s.slug === 'nirogita-praman-patra' ||
          s.slug === 'nepal-government-school-database'
      ).length + DOCUMENTS_LIST.length;

    return {
      all: SPECIFIC_RESOURCES_LIST.length + TEACHING_RESOURCES.length + DOCUMENTS_LIST.length,
      tsc: tscCount,
      schoolAdmin: schoolAdminCount,
      curriculum: CDC_CURRICULUM_DATABASE.length,
      lessonPlans: TEACHING_RESOURCES.length,
      oldQuestions: OLD_QUESTIONS_LIST.length,
      actsRules: DOCUMENTS_LIST.filter((d) => d.category === 'act_rule' || d.category === 'circular').length + 3,
      tools: 5,
    };
  }, []);

  // Reset all filters helper
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedLevel('ALL');
    setSelectedFormat('ALL');
    setOnlyEditable(false);
  };

  const hasActiveFilters = searchQuery.trim() !== '' || selectedLevel !== 'ALL' || selectedFormat !== 'ALL' || onlyEditable;

  // If a specific resource is active, render its detail page seamlessly
  if (selectedSpecificResource) {
    return (
      <SpecificResourceDetailPage
        resource={selectedSpecificResource}
        language={language}
        onSelectResource={openSpecificResource}
        onNavigate={(view) => {
          if (view === 'resources') {
            closeSpecificResource();
          } else {
            onNavigate(view);
          }
        }}
      />
    );
  }

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-24 text-slate-800 dark:text-slate-100 transition-colors">
      {/* Toast Notification */}
      {downloadToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700 dark:border-slate-300 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 dark:text-emerald-600 shrink-0" />
          <span className="text-sm font-semibold">{downloadToast}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 1. HERO BANNER & SEARCH                                                   */}
      {/* ========================================================================= */}
      <section className="bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/3 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{language === 'np' ? 'प्रमाणित शैक्षिक स्रोत भण्डार' : 'Verified Educator Resource Portal'}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
            {language === 'np'
              ? 'शिक्षक तथा विद्यार्थी स्रोत केन्द्र (Resources)'
              : 'Educator & Student Resource Center'}
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {language === 'np'
              ? 'पाठ योजना, कासमू फाराम, लाइसेन्स दरखास्त, CDC पाठ्यक्रम, पुराना प्रश्नपत्र र ऐन नियमहरू—सम्बन्धित विधागत ट्याबहरूमा सहजै फेला पार्नुहोस् र डाउनलोड गर्नुहोस्।'
              : 'Browse structured category tabs for daily lesson plans, performance forms, CDC curricula, TSC license guides, and exam archives.'}
          </p>

          {/* Quick Search Input */}
          <div className="mt-6 w-full max-w-2xl mx-auto relative text-left">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'np'
                  ? 'कुनै पनि पाठ योजना, कासमू, सम्पत्ति विवरण, लाइसेन्स वा विषय खोज्नुहोस्...'
                  : 'Search by title, subject, grade, license form, or keyword...'
              }
              className="w-full pl-11 pr-10 py-3 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-xs sm:text-sm font-medium shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 border border-transparent"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                title="खाली गर्नुहोस्"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Jump Buttons to Request Form & WhatsApp */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
            <button
              onClick={() => {
                const el = document.getElementById('resource-request-desk');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white font-bold transition-all shadow-xs cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{language === 'np' ? 'नभेटिएको स्रोत माग गर्नुहोस् (Request)' : 'Request a Resource'}</span>
            </button>

            <a
              href="https://wa.me/9779851024820"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-emerald-400 font-bold border border-slate-700 transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{language === 'np' ? 'ह्वाट्सएप हेल्पलाइन' : 'WhatsApp Desk'}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. CATEGORY TABS BAR (DECLUTTERED & RELEVANT TABS)                         */}
      {/* ========================================================================= */}
      <div className="sticky top-16 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1.5 overflow-x-auto py-2.5 scrollbar-none">
            {[
              {
                id: 'all' as ResourceMainTab,
                icon: Layers,
                labelNp: 'सबै स्रोतहरू',
                labelEn: 'All Resources',
                count: categoryCounts.all,
              },
              {
                id: 'tsc' as ResourceMainTab,
                icon: GraduationCap,
                labelNp: 'TSC लाइसेन्स र दरखास्त',
                labelEn: 'TSC License & Forms',
                count: categoryCounts.tsc,
              },
              {
                id: 'school-admin' as ResourceMainTab,
                icon: FileText,
                labelNp: 'कासमू र विद्यालय फाराम',
                labelEn: 'School & Performance Forms',
                count: categoryCounts.schoolAdmin,
              },
              {
                id: 'lesson-plans' as ResourceMainTab,
                icon: Calendar,
                labelNp: 'पाठ योजना र शिक्षण विधि',
                labelEn: 'Lesson Plans & Guides',
                count: categoryCounts.lessonPlans,
              },
              {
                id: 'curriculum' as ResourceMainTab,
                icon: BookOpen,
                labelNp: 'CDC पाठ्यक्रम र ग्रिड',
                labelEn: 'CDC Curriculum & Grids',
                count: categoryCounts.curriculum,
              },
              {
                id: 'old-questions' as ResourceMainTab,
                icon: FileCheck,
                labelNp: 'पुराना प्रश्नपत्र र समाधान',
                labelEn: 'Past Exam Papers',
                count: categoryCounts.oldQuestions,
              },
              {
                id: 'acts-rules' as ResourceMainTab,
                icon: ShieldCheck,
                labelNp: 'ऐन, नियम र निर्देशिका',
                labelEn: 'Acts & Rules',
                count: categoryCounts.actsRules,
              },
              {
                id: 'tools' as ResourceMainTab,
                icon: Calculator,
                labelNp: 'शिक्षक क्याल्कुलेटर',
                labelEn: 'Teacher Tools',
                count: 'Hot',
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'}`} />
                  <span>{language === 'np' ? tab.labelNp : tab.labelEn}</span>
                  {tab.count !== null && (
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                        isActive
                          ? 'bg-emerald-800 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. INTERACTIVE FILTER SECTION (DECLUTTERED)                               */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-wrap items-center justify-between gap-3">
          {/* Level Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
            <span className="text-xs font-bold text-slate-400 flex items-center gap-1 mr-1 shrink-0">
              <Filter className="w-3.5 h-3.5 text-emerald-600" />
              <span>{language === 'np' ? 'तह:' : 'Level:'}</span>
            </span>

            {[
              { id: 'ALL', label: language === 'np' ? 'सबै तह' : 'All Levels' },
              { id: 'आधारभूत', label: language === 'np' ? 'आधारभूत (१-८)' : 'Basic (1-8)' },
              { id: 'माध्यमिक', label: language === 'np' ? 'माध्यमिक (९-१२)' : 'Secondary (9-12)' },
              { id: 'शिक्षक', label: language === 'np' ? 'शिक्षक सेवा (TSC)' : 'TSC Prep' },
            ].map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => setSelectedLevel(lvl.id)}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer shrink-0 ${
                  selectedLevel === lvl.id
                    ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>

          {/* Format & Options Filter */}
          <div className="flex items-center gap-2 ml-auto shrink-0">
            {/* Format Dropdown */}
            <select
              value={selectedFormat}
              onChange={(e) => setSelectedFormat(e.target.value as any)}
              className="px-2.5 py-1 text-xs font-bold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 focus:outline-none cursor-pointer"
            >
              <option value="ALL">{language === 'np' ? 'सबै फाइल ढाँचा' : 'All Formats'}</option>
              <option value="DOCX">Word (.DOCX)</option>
              <option value="PDF">PDF (.PDF)</option>
              <option value="XLSX">Excel (.XLSX)</option>
            </select>

            {/* Editable Only Toggle */}
            <button
              onClick={() => setOnlyEditable(!onlyEditable)}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1 ${
                onlyEditable
                  ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              <Check className={`w-3 h-3 ${onlyEditable ? 'opacity-100' : 'opacity-30'}`} />
              <span>{language === 'np' ? 'सम्पादनयोग्य मात्र' : 'Editable Only'}</span>
            </button>

            {/* Reset Filter Button if active */}
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="px-2.5 py-1 text-xs font-bold rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 hover:bg-rose-100 transition-colors cursor-pointer flex items-center gap-1"
                title="सबै फिल्टर रिसेट गर्नुहोस्"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{language === 'np' ? 'रिसेट' : 'Reset'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. MAIN CONTENT AREA (BY CATEGORY TABS)                                    */}
      {/* ========================================================================= */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        {/* TAB 1: ALL RESOURCES DIRECTORY */}
        {activeTab === 'all' && (
          <div className="space-y-8 animate-in fade-in duration-150">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-emerald-600" />
                  <span>{language === 'np' ? 'सबै आधिकारिक शैक्षिक स्रोत सामग्रीहरू' : 'All Educational Resources'}</span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {language === 'np'
                    ? 'तलका कार्डहरूबाट सिधै पूर्वावलोकन, वर्ड/पिडिएफ डाउनलोड वा विस्तृत विवरण हेर्नुहोस्।'
                    : 'Preview, download in Word/PDF, or inspect verified application templates.'}
                </p>
              </div>

              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800 self-start sm:self-auto">
                {filteredSpecificResources.length + filteredTeachingResources.length} {language === 'np' ? 'सामग्री फेला परे' : 'Documents Found'}
              </span>
            </div>

            {/* Official Forms Cards Section */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>{language === 'np' ? 'आधिकारिक सरकारी फाराम तथा दरखास्त' : 'Official Forms & Applications'}</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSpecificResources.map((res) => (
                  <div
                    key={res.slug}
                    className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-500 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-3 group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                          {res.categoryNp}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-200">
                          {res.fileFormat}
                        </span>
                      </div>

                      <h3
                        onClick={() => openSpecificResource(res)}
                        className="text-sm font-extrabold text-slate-900 dark:text-white mt-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug line-clamp-2 cursor-pointer"
                      >
                        {res.titleNp}
                      </h3>

                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                        {res.summaryNp}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold gap-2">
                      <button
                        onClick={() => openSpecificResource(res)}
                        className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <span>{language === 'np' ? 'विस्तृत हेर्नुहोस्' : 'Details'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleDownloadSpecific(res)}
                          className="px-2.5 py-1 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-2xs cursor-pointer flex items-center gap-1"
                        >
                          <Download className="w-3 h-3" />
                          <span>{language === 'np' ? 'डाउनलोड' : 'DL'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Lesson Plans & Teaching Guides Section */}
            <div className="pt-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  <span>{language === 'np' ? 'दैनिक पाठ योजना तथा शिक्षण सामग्रीहरू' : 'Lesson Plans & Guides'}</span>
                </h3>

                <button
                  onClick={() => handleTabChange('lesson-plans')}
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  {language === 'np' ? 'सबै पाठ योजनाहरू हेर्नुहोस् →' : 'View All Lesson Plans →'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTeachingResources.slice(0, 6).map((res) => (
                  <div
                    key={res.id}
                    className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-500 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-3 group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
                          {res.category}
                        </span>
                        <span className="text-[10px] font-mono font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                          {res.fileFormat}
                        </span>
                      </div>

                      <h4 className="text-sm font-extrabold text-slate-900 dark:text-white mt-2 leading-snug line-clamp-2">
                        {res.title}
                      </h4>

                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                        {res.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold gap-2">
                      <span className="text-[11px] text-slate-400">{res.level}</span>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setPreviewTeachingResource(res)}
                          className="px-2.5 py-1 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-lg cursor-pointer"
                        >
                          {language === 'np' ? 'हेर्नुहोस्' : 'Preview'}
                        </button>
                        <button
                          onClick={() => handleDownloadTeaching(res)}
                          className="px-2.5 py-1 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-2xs cursor-pointer flex items-center gap-1"
                        >
                          <Download className="w-3 h-3" />
                          <span>{language === 'np' ? 'डाउनलोड' : 'DL'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TSC LICENSE & FORMS */}
        {activeTab === 'tsc' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-slate-900 text-white p-6 rounded-2xl border border-blue-800/40">
              <span className="text-[10px] font-bold text-blue-300 bg-blue-500/20 px-2.5 py-0.5 rounded-full border border-blue-400/30 uppercase tracking-wider">
                {language === 'np' ? 'शिक्षक सेवा आयोग (TSC सानोठिमी)' : 'TSC License & Application Forms'}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-2">
                {language === 'np'
                  ? 'शिक्षक अध्यापन अनुमति पत्र (लाइसेन्स) तथा आयोग फारामहरू'
                  : 'Teacher Licensing & TSC Competition Forms'}
              </h2>
              <p className="text-xs sm:text-sm text-blue-100/80 mt-1 max-w-3xl">
                {language === 'np'
                  ? 'मावि र निमावि लाइसेन्स दरखास्त, विवरण सच्याउने आधिकारिक निवेदन, प्रवेशपत्र तथा परीक्षा केन्द्र निर्देशनहरू।'
                  : 'Secondary & lower secondary license application guides, detail correction petition templates, and TSC examination regulations.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SPECIFIC_RESOURCES_LIST.filter(
                (item) =>
                  item.slug === 'mabi-license-application' ||
                  item.slug === 'nimabi-license-application' ||
                  item.slug === 'license-correction-application'
              ).map((res) => (
                <div
                  key={res.slug}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">
                        {res.categoryNp}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                        {res.fileFormat} • {res.fileSizeMb}
                      </span>
                    </div>

                    <h3
                      onClick={() => openSpecificResource(res)}
                      className="text-base font-extrabold text-slate-900 dark:text-white mt-2.5 leading-snug hover:text-blue-600 cursor-pointer"
                    >
                      {res.titleNp}
                    </h3>

                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      {res.summaryNp}
                    </p>

                    <div className="mt-3 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-100 dark:border-slate-700 space-y-1 text-xs">
                      {res.formFieldsOrKeyPointsNp.slice(0, 2).map((pt, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-slate-700 dark:text-slate-300 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                          <span>
                            <strong className="text-slate-900 dark:text-white">{pt.labelNp}:</strong> {pt.valueNp}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold">
                    <button
                      onClick={() => openSpecificResource(res)}
                      className="text-xs font-extrabold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>{language === 'np' ? 'फाराम विवरण खोल्नुहोस्' : 'Open Details'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleDownloadSpecific(res)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold cursor-pointer transition-colors shadow-2xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{language === 'np' ? 'डाउनलोड' : 'Download'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: SCHOOL & TEACHER ADMINISTRATIVE FORMS */}
        {activeTab === 'school-admin' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 text-white p-6 rounded-2xl border border-emerald-800/40">
              <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-400/30 uppercase tracking-wider">
                {language === 'np' ? 'विद्यालय प्रशासन तथा शिक्षक सेवा' : 'School Administration & Teacher Appraisal'}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-2">
                {language === 'np'
                  ? 'कासमू, सम्पत्ति विवरण, निरोगिता प्रमाण पत्र र प्रशासनिक फारामहरू'
                  : 'Teacher Appraisal (KASAMU), Property Declaration & Medical Forms'}
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/80 mt-1 max-w-3xl">
                {language === 'np'
                  ? 'वार्षिक कार्यसम्पादन मूल्याङ्कन (कासमू) १०० अङ्क ढाँचा, भ्रष्टाचार निवारण ऐन अनुसार सम्पत्ति विवरण, र नयाँ नियुक्ति निरोगिता प्रमाण पत्र।'
                  : 'Official editable formats for teacher promotion, annual assets declaration, medical fitness, and school transfer applications.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SPECIFIC_RESOURCES_LIST.filter(
                (item) =>
                  item.slug === 'shikshak-karya-sampadan-mulyankan-form' ||
                  item.slug === 'shikshak-sampati-bibaran' ||
                  item.slug === 'nirogita-praman-patra' ||
                  item.slug === 'nepal-government-school-database' ||
                  item.slug === 'doc-template-leave' ||
                  item.slug === 'doc-transfer-form' ||
                  item.slug === 'doc-template-cas' ||
                  item.slug === 'doc-salary-scale-2081'
              ).map((res) => (
                <div
                  key={res.slug}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                        {res.categoryNp}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                        {res.fileFormat} • {res.fileSizeMb}
                      </span>
                    </div>

                    <h3
                      onClick={() => openSpecificResource(res)}
                      className="text-base font-extrabold text-slate-900 dark:text-white mt-2.5 leading-snug hover:text-emerald-600 cursor-pointer"
                    >
                      {res.titleNp}
                    </h3>

                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      {res.summaryNp}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold">
                    <button
                      onClick={() => openSpecificResource(res)}
                      className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>{language === 'np' ? 'विस्तृत विवरण हेर्नुहोस्' : 'Details'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleDownloadSpecific(res)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer transition-colors shadow-2xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{language === 'np' ? 'डाउनलोड' : 'Download'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Administrative Documents List */}
            <div className="mt-8">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                {language === 'np' ? 'थप विदा, सरुवा तथा CAS लेजर फारामहरू' : 'More Transfer, Leave & CAS Forms'}
              </h3>
              <DocumentsView language={language} onToast={showToast} onSelectResource={openSpecificResource} />
            </div>
          </div>
        )}

        {/* TAB 4: LESSON PLANS & TEACHING PHASES */}
        {activeTab === 'lesson-plans' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-slate-900 text-white p-6 rounded-2xl border border-teal-800/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold text-teal-300 bg-teal-500/20 px-2.5 py-0.5 rounded-full border border-teal-400/30 uppercase tracking-wider">
                  {language === 'np' ? 'दैनिक तथा वार्षिक पाठ योजना' : 'Pedagogy & Lesson Frameworks'}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-2">
                  {language === 'np'
                    ? 'शिक्षण चरण र विषयगत दैनिक पाठ योजना ढाँचाहरू'
                    : 'Classroom Lesson Plans & Pedagogical Delivery'}
                </h2>
                <p className="text-xs sm:text-sm text-teal-100/80 mt-1 max-w-2xl">
                  {language === 'np'
                    ? 'योजना, सहजीकरण, मूल्याङ्कन र आत्म-चिन्तन चरणका १६+ प्रमाणित पाठ योजना ढाँचाहरू (वर्ड तथा प्रिन्ट ढाँचा)।'
                    : 'Editable lesson plans with objectives, learning activities, evaluation rubrics, and reflections.'}
                </p>
              </div>

              <span className="text-xs font-bold text-teal-300 bg-teal-900/50 px-3 py-1.5 rounded-xl border border-teal-700 self-start md:self-auto shrink-0">
                {filteredTeachingResources.length} पाठ योजना उपलब्ध
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTeachingResources.map((res) => (
                <div
                  key={res.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:border-emerald-500 transition-all flex flex-col justify-between shadow-2xs hover:shadow-md"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 px-2.5 py-0.5 rounded">
                        {res.category}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                        {res.fileFormat} • {res.fileSize}
                      </span>
                    </div>

                    <h4 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                      {res.title}
                    </h4>

                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                      {res.description}
                    </p>

                    <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{res.level}</span>
                      <span>•</span>
                      <span>{res.subject}</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <span className="text-[10px] text-slate-400">
                      {res.downloads.toLocaleString()} पटक डाउनलोड
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setPreviewTeachingResource(res)}
                        className="px-2.5 py-1 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-lg cursor-pointer flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{language === 'np' ? 'हेर्नुहोस्' : 'Preview'}</span>
                      </button>

                      <button
                        onClick={() => handleDownloadTeaching(res)}
                        className="px-3 py-1 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg cursor-pointer flex items-center gap-1 shadow-2xs"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{language === 'np' ? 'डाउनलोड' : 'DL'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: CDC CURRICULUM & SPECIFICATION GRIDS */}
        {activeTab === 'curriculum' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="bg-gradient-to-r from-sky-950 via-slate-900 to-slate-900 text-white p-6 rounded-2xl border border-sky-800/40">
              <span className="text-[10px] font-bold text-sky-300 bg-sky-500/20 px-2.5 py-0.5 rounded-full border border-sky-400/30 uppercase tracking-wider">
                {language === 'np' ? 'पाठ्यक्रम विकास केन्द्र (CDC सानोठिमी)' : 'National Curriculum & Grids'}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-2">
                {language === 'np'
                  ? 'कक्षा १ देखि १२ सम्मको आधिकारिक पाठ्यक्रम तथा विशिष्टीकरण तालिका'
                  : 'CDC Curriculum & Examination Specification Grids'}
              </h2>
              <p className="text-xs sm:text-sm text-sky-100/80 mt-1 max-w-3xl">
                {language === 'np'
                  ? 'क्रेडिट घण्टा, पाठ्यभार, एकाइगत शीर्षकहरू, सिकाइ उपलब्धि र आन्तरिक (CAS) तथा सैद्धान्तिक अङ्क विभाजन।'
                  : 'Official credit hours, working periods, chapter units, learning outcomes, and CAS internal assessment weightages.'}
              </p>
            </div>

            <SyllabusView language={language} onToast={showToast} />
          </div>
        )}

        {/* TAB 6: PAST EXAM QUESTIONS & MODEL PAPERS */}
        {activeTab === 'old-questions' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <OldQuestionsView language={language} onToast={showToast} />
          </div>
        )}

        {/* TAB 7: ACTS, RULES & CIRCULARS */}
        {activeTab === 'acts-rules' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <DocumentsView language={language} onToast={showToast} onSelectResource={openSpecificResource} />
          </div>
        )}

        {/* TAB 8: TEACHER TOOLS & CALCULATORS */}
        {activeTab === 'tools' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-emerald-800/40 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-400/30 uppercase tracking-wider">
                  {language === 'np' ? 'इन्टर्‍याक्टिभ शिक्षक औजारहरू' : 'Interactive Teacher Utilities'}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {language === 'np'
                    ? 'निःशुल्क शिक्षक डिजिटल क्याल्कुलेटर तथा निर्देशिका'
                    : 'Free Teacher Calculators & District Directory'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300">
                  {language === 'np'
                    ? 'शिक्षक तलब क्याल्कुलेटर, पेन्सन हिसाब, ७७ जिल्लाका शिक्षा समन्वय इकाई निर्देशिका, शिक्षक लाइसेन्स योग्यता परीक्षक र GPA क्याल्कुलेटर।'
                    : 'Real net salary calculations, pension estimators, EDCU 77 contacts, license eligibility checker, and GPA tools.'}
                </p>
              </div>

              <button
                onClick={() => {
                  onNavigate('tools');
                  window.location.hash = 'tools';
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-xl transition-all shadow-lg cursor-pointer whitespace-nowrap self-start md:self-auto"
              >
                <span>{language === 'np' ? 'पूर्ण औजार पृष्ठ खोल्नुहोस्' : 'Open Tools Hub'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: Calculator,
                  title: 'शिक्षक तलब क्याल्कुलेटर (२०८१/८२)',
                  desc: 'ग्रेड, महंगी भत्ता, सञ्चय कोष, बीमा र खुद तलब गणना।',
                  cta: 'तलब हिसाब गर्नुहोस्',
                  route: 'teacher-salary-calculator',
                },
                {
                  icon: Building2,
                  title: 'EDCU ७७ जिल्ला निर्देशिका',
                  desc: 'सबै जिल्लाका शिक्षा विकास इकाईका प्रमुख, फोन र इमेल ठेगाना।',
                  cta: 'निर्देशिका हेर्नुहोस्',
                  route: 'edcu-directory',
                },
                {
                  icon: TrendingUp,
                  title: 'पेन्सन तथा उपदान क्याल्कुलेटर',
                  desc: '२० वर्षे स्थायी सेवा अनुसार मासिक निवृत्तिभरण हिसाब।',
                  cta: 'पेन्सन हिसाब गर्नुहोस्',
                  route: 'teacher-salary-calculator',
                },
              ].map((tool, idx) => {
                const ToolIcon = tool.icon;
                return (
                  <div
                    key={idx}
                    onClick={() => {
                      onNavigate('tools');
                      window.location.hash = tool.route;
                    }}
                    className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                        <ToolIcon className="w-6 h-6" />
                      </div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                        {tool.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        {tool.desc}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      <span>{tool.cta}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* 5. FOOTER CTA & RESOURCE REQUEST FORM                                  */}
        {/* ===================================================================== */}
        <ResourceRequestCtaForm
          language={language}
          onToast={showToast}
          defaultCategory={activeTab === 'lesson-plans' ? 'lesson_plan' : activeTab === 'school-admin' ? 'school_forms' : 'curriculum'}
        />
      </main>

      {/* ========================================================================= */}
      {/* 6. PREVIEW / READ TEMPLATE MODAL (TEACHING RESOURCES)                     */}
      {/* ========================================================================= */}
      {previewTeachingResource && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden my-auto">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between bg-slate-50 dark:bg-slate-950">
              <div className="pr-4">
                <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                  {language === 'np' ? previewTeachingResource.phaseLabel : previewTeachingResource.phaseLabelEn} •{' '}
                  {previewTeachingResource.fileFormat}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-2 leading-snug">
                  {language === 'np' ? previewTeachingResource.title : previewTeachingResource.titleEn}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {previewTeachingResource.level} • {previewTeachingResource.subject} • अद्यावधिक:{' '}
                  {previewTeachingResource.updatedDate}
                </p>
              </div>

              <button
                onClick={() => setPreviewTeachingResource(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Template Preview */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-900 dark:text-emerald-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>
                    {language === 'np'
                      ? 'यो प्रमाणित ढाँचा कपी गरेर वर्ड (Word) वा विद्यालयको पत्रमा प्रयोग गर्न सक्नुहुन्छ।'
                      : 'Copy this verified template to Word or school documents.'}
                  </span>
                </div>
                <button
                  onClick={() => handleCopyContent(previewTeachingResource.previewContent)}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-700 dark:bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-800 transition-colors cursor-pointer"
                >
                  {copiedNotification ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span>{language === 'np' ? 'कपी भयो!' : 'Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{language === 'np' ? 'प्रतिलिपि (Copy)' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-900 text-slate-100 p-5 rounded-xl font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap border border-slate-800 select-all">
                {previewTeachingResource.previewContent}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center justify-between">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                साइज: {previewTeachingResource.fileSize} • {previewTeachingResource.downloads.toLocaleString()} पटक डाउनलोड
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPreviewTeachingResource(null)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
                >
                  {language === 'np' ? 'बन्द गर्नुहोस्' : 'Close'}
                </button>

                <button
                  onClick={() => handleDownloadTeaching(previewTeachingResource)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{language === 'np' ? 'डाउनलोड गर्नुहोस्' : 'Download File'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
