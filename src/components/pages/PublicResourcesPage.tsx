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
  ChevronDown,
  ChevronUp,
  FileCheck2,
  Printer,
  Share2,
  Users,
  Compass,
  ShieldCheck,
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
  OldQuestionItem,
  DocumentItem,
} from '../../data/resourcesData';
import { Language } from '../../data/translations';
import { WebsiteView } from '../../types';
import { SyllabusView } from '../resources/SyllabusView';
import { OldQuestionsView } from '../resources/OldQuestionsView';
import { DocumentsView } from '../resources/DocumentsView';
import { SPECIFIC_RESOURCES_LIST, SpecificResourceItem } from '../../data/specificResourcesData';
import { SpecificResourceDetailPage } from './SpecificResourceDetailPage';

export type ResourceMainTab =
  | 'overview'
  | 'lesson-plans'
  | 'syllabus'
  | 'old-questions'
  | 'documents'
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
  initialPhase = 'all',
  initialTab = 'overview',
}) => {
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

  const activeSpecificResource = getSpecificResourceFromUrl();

  // Main Tab Navigation
  const [activeTab, setActiveTab] = useState<ResourceMainTab>(() => {
    // Check if URL hash has a specific resource tab e.g. #resources?tab=syllabus
    if (typeof window !== 'undefined' && window.location.hash.includes('tab=')) {
      const match = window.location.hash.match(/tab=([a-z-]+)/);
      if (
        match &&
        ['overview', 'lesson-plans', 'syllabus', 'old-questions', 'documents', 'tools'].includes(
          match[1]
        )
      ) {
        return match[1] as ResourceMainTab;
      }
    }
    return initialTab;
  });

  // Global & Tab Specific Search
  const [searchQuery, setSearchQuery] = useState('');

  // Teaching Phases Sub-State
  const [selectedPhase, setSelectedPhase] = useState<TeachingPhaseId>(initialPhase);
  const [selectedFormat, setSelectedFormat] = useState<'ALL' | 'DOCX' | 'PDF' | 'XLSX'>('ALL');
  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');

  // Preview modals
  const [previewResource, setPreviewResource] = useState<TeachingResource | null>(null);

  // Specific Resources Category Sub-State
  const [selectedSpecificCategory, setSelectedSpecificCategory] = useState<string>('ALL');

  const filteredSpecificResources = useMemo(() => {
    return SPECIFIC_RESOURCES_LIST.filter((item) => {
      if (selectedSpecificCategory === 'ALL') return true;
      if (selectedSpecificCategory === 'tsc_license') {
        return (
          item.slug === 'mabi-license-application' ||
          item.slug === 'nimabi-license-application' ||
          item.slug === 'license-correction-application'
        );
      }
      if (selectedSpecificCategory === 'appraisal') {
        return item.slug === 'shikshak-karya-sampadan-mulyankan-form';
      }
      if (selectedSpecificCategory === 'compliance') {
        return item.slug === 'shikshak-sampati-bibaran';
      }
      if (selectedSpecificCategory === 'forms') {
        return item.slug === 'nirogita-praman-patra' || item.slug === 'license-correction-application';
      }
      if (selectedSpecificCategory === 'database') {
        return item.slug === 'nepal-government-school-database';
      }
      return true;
    });
  }, [selectedSpecificCategory]);
  const [copiedNotification, setCopiedNotification] = useState(false);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  // Sync hash when tab changes
  const handleTabChange = (tab: ResourceMainTab) => {
    setActiveTab(tab);
    window.location.hash = tab === 'overview' ? 'resources' : `resources?tab=${tab}`;
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  // Listen to hashchange if navigated while already on resources page
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash.includes('tab=')) {
        const match = window.location.hash.match(/tab=([a-z-]+)/);
        if (
          match &&
          ['overview', 'lesson-plans', 'syllabus', 'old-questions', 'documents', 'tools'].includes(
            match[1]
          )
        ) {
          setActiveTab(match[1] as ResourceMainTab);
        }
      } else if (window.location.hash === '#resources' || window.location.hash === '') {
        setActiveTab('overview');
      }
    };

    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Phase Icons mapping
  const phaseIcons: Record<TeachingPhaseId, any> = {
    all: Layers,
    planning: Calendar,
    delivery: BookOpen,
    assessment: CheckSquare,
    reflection: Award,
    official_forms: FileText,
    tsc_prep: GraduationCap,
  };

  // Filtered Teaching Phase Resources
  const filteredPhaseResources = useMemo(() => {
    return TEACHING_RESOURCES.filter((item) => {
      if (selectedPhase !== 'all' && item.phase !== selectedPhase) return false;
      if (selectedFormat !== 'ALL' && item.fileFormat !== selectedFormat) return false;
      if (selectedLevel !== 'ALL' && !item.level.includes(selectedLevel)) return false;

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle =
          item.title.toLowerCase().includes(query) || item.titleEn.toLowerCase().includes(query);
        const matchesDesc =
          item.description.toLowerCase().includes(query) ||
          item.descriptionEn.toLowerCase().includes(query);
        const matchesCategory =
          item.category.toLowerCase().includes(query) ||
          item.categoryEn.toLowerCase().includes(query);
        const matchesTags = item.tags.some((t) => t.toLowerCase().includes(query));
        const matchesSubject = item.subject.toLowerCase().includes(query);

        if (!matchesTitle && !matchesDesc && !matchesCategory && !matchesTags && !matchesSubject) {
          return false;
        }
      }
      return true;
    });
  }, [selectedPhase, selectedFormat, selectedLevel, searchQuery]);

  // Global search counts for tabs
  const globalSearchCounts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        phaseCount: TEACHING_RESOURCES.length,
        syllabusCount: CDC_CURRICULUM_DATABASE.length,
        questionCount: OLD_QUESTIONS_LIST.length,
        documentCount: DOCUMENTS_LIST.length,
      };
    }
    const phaseMatch = TEACHING_RESOURCES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.titleEn.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.subject.toLowerCase().includes(q)
    ).length;

    const syllabusMatch = CDC_CURRICULUM_DATABASE.filter(
      (c) =>
        c.subject.toLowerCase().includes(q) ||
        c.subjectEn.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.units.some((u) => u.unitName.toLowerCase().includes(q))
    ).length;

    const questionMatch = OLD_QUESTIONS_LIST.filter(
      (oq) =>
        oq.title.toLowerCase().includes(q) ||
        oq.subject.toLowerCase().includes(q) ||
        oq.examYearBS.includes(q)
    ).length;

    const documentMatch = DOCUMENTS_LIST.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.issuedBy.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
    ).length;

    return {
      phaseCount: phaseMatch,
      syllabusCount: syllabusMatch,
      questionCount: questionMatch,
      documentCount: documentMatch,
    };
  }, [searchQuery]);

  // Download Handler for Teaching Resources
  const handleDownload = (resource: TeachingResource) => {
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

  const showToast = (msg: string) => {
    setDownloadToast(msg);
    setTimeout(() => setDownloadToast(null), 3800);
  };

  const handleCopyContent = (content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2200);
  };

  if (activeSpecificResource) {
    return (
      <SpecificResourceDetailPage
        resource={activeSpecificResource}
        language={language}
        onNavigate={(view) => {
          if (view === 'resources') {
            window.history.pushState({}, '', '/resources');
            window.location.reload();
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
      {/* 1. HERO BANNER & GLOBAL SEARCH                                            */}
      {/* ========================================================================= */}
      <section className="bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        {/* Background Subtle Gradient Blobs */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/3 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb Bar */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-300 mb-3">
            <button
              onClick={() => onNavigate('home')}
              className="hover:underline text-slate-300 hover:text-white cursor-pointer"
            >
              {language === 'np' ? 'गृहपृष्ठ' : 'Home'}
            </button>
            <span>/</span>
            <span className="text-emerald-400 font-bold">
              {language === 'np' ? 'शैक्षिक स्रोत केन्द्र (Resource Hub)' : 'Resource Hub'}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider mb-3">
                <BookOpen className="w-3.5 h-3.5" />
                {language === 'np'
                  ? 'नेपालको राष्ट्रिय खुला शैक्षिक स्रोत भण्डार'
                  : 'Nepal National Open Educational Resource Repository'}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {language === 'np'
                  ? 'शिक्षक तथा विद्यार्थी स्रोत केन्द्र'
                  : 'Educator & Student Resource Center'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                {language === 'np'
                  ? 'पाठ्यक्रम विकास केन्द्र (CDC) को नयाँ पाठ्यक्रम, दैनिक पाठ योजना, शिक्षक सेवा आयोग (TSC) र बोर्ड परीक्षाका पुराना प्रश्नपत्र, शिक्षा ऐन नियम र सम्पादनयोग्य प्रशासनिक फारामहरू।'
                  : 'Official CDC curricula (Grades 1-12), daily lesson plans, past solved exam sets (TSC/SEE/NEB), statutory education acts, and editable teacher forms.'}
              </p>
            </div>

            {/* Hub Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/15 shrink-0 text-center">
              <div className="px-3 py-1">
                <p className="text-2xl font-black text-emerald-400">१६+</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'पाठ योजना ढाँचा' : 'Lesson Plans'}
                </p>
              </div>
              <div className="px-3 py-1">
                <p className="text-2xl font-black text-sky-400">५००+</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'CDC एकाइहरू' : 'Curriculum Units'}
                </p>
              </div>
              <div className="px-3 py-1">
                <p className="text-2xl font-black text-rose-400">५०+</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'हल प्रश्नपत्र' : 'Solved Papers'}
                </p>
              </div>
              <div className="px-3 py-1">
                <p className="text-2xl font-black text-amber-400">१००%</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'निःशुल्क पहुँच' : 'Free Access'}
                </p>
              </div>
            </div>
          </div>

          {/* Unified Global Search Bar */}
          <div className="mt-8 max-w-3xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'np'
                  ? 'पाठ योजना, CDC पाठ्यक्रम, पुराना प्रश्नपत्र, सरुवा निवेदन, CAS फाराम खोज्नुहोस्...'
                  : 'Search lesson plans, CDC curriculum, old questions, transfer forms, CAS...'
              }
              className="w-full pl-12 pr-10 py-3.5 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm font-medium shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 border border-transparent"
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
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. MAIN TABS BAR                                                          */}
      {/* ========================================================================= */}
      <div className="sticky top-16 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-2.5 scrollbar-none">
            {[
              {
                id: 'overview' as ResourceMainTab,
                icon: Layers,
                labelNp: 'मुख्य स्रोत पृष्ठ',
                labelEn: 'Hub Overview',
                badge: null,
              },
              {
                id: 'lesson-plans' as ResourceMainTab,
                icon: Calendar,
                labelNp: 'शिक्षण चरण र पाठ योजना',
                labelEn: 'Lesson Plans & Phases',
                badge: globalSearchCounts.phaseCount,
              },
              {
                id: 'syllabus' as ResourceMainTab,
                icon: BookOpen,
                labelNp: 'CDC पाठ्यक्रम तथा विशिष्टीकरण',
                labelEn: 'CDC Syllabus & Grids',
                badge: globalSearchCounts.syllabusCount,
              },
              {
                id: 'old-questions' as ResourceMainTab,
                icon: FileCheck,
                labelNp: 'पुराना प्रश्नपत्र र समाधान',
                labelEn: 'Past Exam Papers',
                badge: globalSearchCounts.questionCount,
              },
              {
                id: 'documents' as ResourceMainTab,
                icon: FileText,
                labelNp: 'ऐन, नियम तथा सरकारी फाराम',
                labelEn: 'Acts & Official Forms',
                badge: globalSearchCounts.documentCount,
              },
              {
                id: 'tools' as ResourceMainTab,
                icon: Calculator,
                labelNp: 'शिक्षक डिजिटल औजारहरू',
                labelEn: 'Free Teacher Tools',
                badge: 'Hot',
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'}`} />
                  <span>{language === 'np' ? tab.labelNp : tab.labelEn}</span>
                  {tab.badge !== null && (
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                        isActive
                          ? 'bg-emerald-800 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. TAB 1: HUB OVERVIEW                                                    */}
      {/* ========================================================================= */}
      {activeTab === 'overview' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-12 animate-in fade-in duration-150">
          {/* Real-time Global Search Summary if query exists */}
          {searchQuery.trim() && (
            <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider">
                  {language === 'np' ? 'खोज नतिजा सारांश' : 'Search Result Summary'}
                </p>
                <p className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                  "{searchQuery}" को लागि:{' '}
                  <span className="text-emerald-700 dark:text-emerald-400">
                    {globalSearchCounts.phaseCount} पाठ योजना
                  </span>
                  ,{' '}
                  <span className="text-sky-700 dark:text-sky-400">
                    {globalSearchCounts.syllabusCount} CDC पाठ्यक्रम
                  </span>
                  ,{' '}
                  <span className="text-rose-700 dark:text-rose-400">
                    {globalSearchCounts.questionCount} पुराना प्रश्नपत्र
                  </span>
                  ,{' '}
                  <span className="text-amber-700 dark:text-amber-400">
                    {globalSearchCounts.documentCount} सरकारी फाराम
                  </span>
                </p>
              </div>
              <button
                onClick={() => setSearchQuery('')}
                className="px-3.5 py-1.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 cursor-pointer self-start sm:self-auto shrink-0"
              >
                {language === 'np' ? 'खोज रिसेट गर्नुहोस्' : 'Reset Search'}
              </button>
            </div>
          )}

          {/* 5 Primary Category Portal Cards */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {language === 'np' ? 'शैक्षिक स्रोत विधा चयन गर्नुहोस्' : 'Explore Resource Categories'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {language === 'np'
                    ? 'आफ्नो आवश्यकता अनुसार सिधै सम्बन्धित स्रोत खण्डमा जानुहोस्'
                    : 'Jump directly to the category you need'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Card 1: Lesson Plans & Phases */}
              <div
                onClick={() => handleTabChange('lesson-plans')}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded">
                    {language === 'np' ? '१६+ ढाँचा' : '16+ Templates'}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2 group-hover:text-emerald-600 transition-colors">
                    {language === 'np'
                      ? 'शिक्षण चरण तथा दैनिक पाठ योजना'
                      : 'Teaching Phases & Lesson Plans'}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {language === 'np'
                      ? 'सक्षमतामा आधारित दैनिक पाठ योजना, वार्षिक कार्यतालिका, CAS-५० निरन्तर मूल्याङ्कन, कार्यमूलक अनुसन्धान (Action Research) र सरुवा निवेदन।'
                      : 'Daily lesson plans, annual schedules, CAS-50 evaluation rubrics, action research templates, and official forms.'}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  <span>{language === 'np' ? 'पाठ योजनाहरू हेर्नुहोस्' : 'Explore Lesson Plans'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Card 2: CDC Syllabus */}
              <div
                onClick={() => handleTabChange('syllabus')}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs hover:border-sky-500 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/50 px-2 py-0.5 rounded">
                    {language === 'np' ? 'कक्षा १-१२ र TSC' : 'Grades 1-12 & TSC'}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2 group-hover:text-sky-600 transition-colors">
                    {language === 'np'
                      ? 'CDC पाठ्यक्रम तथा विशिष्टीकरण तालिका'
                      : 'CDC Curriculum & Specification Grids'}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {language === 'np'
                      ? 'पाठ्यक्रम विकास केन्द्रको आधिकारिक पाठ्यक्रम, क्रेडिट घण्टा, पाठ्यभार, सिकाइ उपलब्धि र बोर्ड परीक्षा विशिष्टीकरण तालिका (Specification Grid)।'
                      : 'CDC national curriculum, credit hours, period allocation, learning outcomes, and board exam specification grids.'}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-sky-700 dark:text-sky-400">
                  <span>{language === 'np' ? 'पाठ्यक्रम खोज्नुहोस्' : 'Browse Syllabus'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Card 3: Old Questions */}
              <div
                onClick={() => handleTabChange('old-questions')}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs hover:border-rose-500 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <FileCheck className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 px-2 py-0.5 rounded">
                    {language === 'np' ? 'हल सहितका ५०+ सेट' : '50+ Solved Sets'}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2 group-hover:text-rose-600 transition-colors">
                    {language === 'np'
                      ? 'पुराना प्रश्नपत्रहरू र समाधान'
                      : 'Past Exam Papers & Solutions'}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {language === 'np'
                      ? 'शिक्षक सेवा आयोग (मा.वि./नि.मा.वि.), SEE कक्षा १०, र NEB कक्षा ११-१२ का विगतका प्रश्नपत्रहरू, अङ्कभार र उत्तरकुञ्जिका सहित डाउनलोड गर्नुहोस्।'
                      : 'TSC, SEE Class 10, and NEB solved question sets with answer hints, mark breakdown, and PDF download.'}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-rose-700 dark:text-rose-400">
                  <span>{language === 'np' ? 'प्रश्नपत्रहरू हेर्नुहोस्' : 'Explore Exam Papers'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Card 4: Official Documents & Acts */}
              <div
                onClick={() => handleTabChange('documents')}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs hover:border-amber-500 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <FileText className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 px-2 py-0.5 rounded">
                    {language === 'np' ? 'Word / PDF फाराम' : 'Word / PDF Forms'}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2 group-hover:text-amber-700 transition-colors">
                    {language === 'np'
                      ? 'शिक्षा ऐन, नियम तथा सरकारी फाराम'
                      : 'Education Acts, Rules & Official Forms'}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {language === 'np'
                      ? 'शिक्षा ऐन २०२८, शिक्षा नियमावली २०५९, शिक्षक सरुवा निवेदन, कार्यसम्पादन मूल्याङ्कन (कासमू) फाराम र विदा निवेदन ढाँचा।'
                      : 'Education Act 2028, Education Rules 2059, teacher transfer requests, leave letters, and appraisal forms.'}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-amber-800 dark:text-amber-400">
                  <span>{language === 'np' ? 'फारामहरू हेर्नुहोस्' : 'Explore Documents'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Card 5: TSC OMR Sheet & Printable Guide */}
              <div
                onClick={() => onNavigate('tsc-omr-sheet')}
                className="bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-900 text-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between border border-emerald-700/50"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <Printer className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300 bg-emerald-950/80 border border-emerald-700 px-2 py-0.5 rounded">
                    {language === 'np' ? 'प्रिन्ट तथा गाइड' : 'A4 PDF Printable'}
                  </span>
                  <h3 className="text-lg font-extrabold text-white mt-2 group-hover:text-emerald-400 transition-colors">
                    {language === 'np'
                      ? 'शिक्षक सेवा आयोग (TSC) OMR Sheet'
                      : 'TSC Official OMR Answer Sheet'}
                  </h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                    {language === 'np'
                      ? 'प्रा.वि., नि.मा.वि. र मा.वि. लाइसेन्स तथा खुला परीक्षाको आधिकारिक नमुना OMR शिट डाउनलोड, प्रिन्ट र भर्ने सम्पूर्ण गाइड।'
                      : 'Official 50-question TSC OMR sheet with Roll No. grid, Set A/B/C/D selection, online bubbling practice, and PDF printing.'}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-emerald-800/80 flex items-center justify-between text-xs font-bold text-emerald-300">
                  <span>{language === 'np' ? 'OMR शिट खोल्नुहोस् र प्रिन्ट गर्नुहोस्' : 'Open OMR Sheet & Print'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Card 5: Free Teacher Tools */}
              <div
                onClick={() => {
                  onNavigate('tools');
                  window.location.hash = 'tools';
                }}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between md:col-span-2 lg:col-span-2"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Calculator className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded">
                        {language === 'np' ? 'निःशुल्क डिजिटल औजारहरू' : 'Interactive Utilities'}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                        {language === 'np'
                          ? 'शिक्षक तलब क्याल्कुलेटर, EDCU ७७ निर्देशिका र पेन्सन हिसाब'
                          : 'Teacher Salary, EDCU 77 Directory & Pension Calculator'}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {language === 'np'
                      ? 'नेपाल सरकारको आधिकारिक तलबमान अनुसार ग्रेड, महंगी भत्ता र कर कट्टी सहितको खुद तलब हिसाब गर्नुहोस्। ७७ वटै जिल्लाका शिक्षा विकास तथा समन्वय इकाईका फोन नम्बर र ठेगाना तुरुन्त पाउनुहोस्।'
                      : 'Calculate net monthly salary as per official scales, estimate pension, verify TSC license eligibility, and lookup verified contact details for all 77 district education offices.'}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  <span>{language === 'np' ? 'औजारहरू खोल्नुहोस्' : 'Launch Free Tools'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>

          {/* Official Forms, License Applications & School Database Direct Links Section */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold mb-2">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>आधिकारिक सरकारी फाराम तथा दरखास्त निर्देशिका</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  शिक्षक सेवा आयोग तथा विद्यालय आधिकारिक फारामहरू
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  लाइसेन्स दरखास्त, कासमू फाराम, सम्पत्ति विवरण, निरोगिताको प्रमाण पत्र र विद्यालय तथ्याङ्क
                </p>
              </div>

              <button
                onClick={() => handleTabChange('documents')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors shrink-0 cursor-pointer"
              >
                <span>सबै फारामहरू हेर्नुहोस्</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Category Filter Pills for Specific Resources */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {[
                { id: 'ALL', labelNp: 'सबै (७ वटा)', labelEn: 'All (7)' },
                { id: 'tsc_license', labelNp: 'TSC लाइसेन्स फाराम', labelEn: 'TSC License' },
                { id: 'appraisal', labelNp: 'कासमू मूल्याङ्कन', labelEn: 'Performance & Kasamu' },
                { id: 'compliance', labelNp: 'सम्पत्ति विवरण', labelEn: 'Property Declaration' },
                { id: 'forms', labelNp: 'निरोगिता र निवेदन', labelEn: 'Medical & Requests' },
                { id: 'database', labelNp: 'विद्यालय तथ्याङ्क', labelEn: 'School Database' },
              ].map((cat) => {
                const isActive = selectedSpecificCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedSpecificCategory(cat.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {language === 'np' ? cat.labelNp : cat.labelEn}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSpecificResources.map((res) => (
                <a
                  key={res.slug}
                  href={res.urlPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 hover:bg-blue-50/80 dark:hover:bg-blue-950/50 border border-slate-200/80 dark:border-slate-700/80 hover:border-blue-400 transition-all flex flex-col justify-between space-y-3 cursor-pointer shadow-2xs hover:shadow-md"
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

                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mt-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug line-clamp-2">
                      {res.titleNp}
                    </h3>

                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                      {res.summaryNp}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-xs font-bold text-slate-500 group-hover:text-blue-600">
                    <span className="text-[11px] font-medium text-slate-400">आधिकारिक ढाँचा</span>
                    <span className="flex items-center gap-1 font-extrabold text-blue-600 dark:text-blue-400">
                      <span>खोल्नुहोस्</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Trending & Most Downloaded Resources */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 text-xs font-bold border border-amber-200 dark:border-amber-800/80 mb-2">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{language === 'np' ? 'अत्यधिक डाउनलोड गरिएका' : 'Trending Downloads'}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {language === 'np'
                    ? 'नेपालका शिक्षकहरूले अत्यधिक रुचाएका सामग्रीहरू'
                    : 'Most Downloaded Teaching Resources'}
                </h3>
              </div>
              <button
                onClick={() => handleTabChange('lesson-plans')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer self-start sm:self-auto"
              >
                <span>{language === 'np' ? 'सबै सामग्री हेर्नुहोस्' : 'View All'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {TEACHING_RESOURCES.slice(0, 6).map((res) => (
                <div
                  key={res.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 hover:border-emerald-400 dark:hover:border-emerald-600 transition-all flex flex-col justify-between bg-slate-50/50 dark:bg-slate-950/40"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 truncate max-w-[160px]">
                        {res.category}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                        {res.fileFormat}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug line-clamp-2">
                      {res.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {res.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between gap-2">
                    <span className="text-[10px] text-slate-400">
                      {res.downloads.toLocaleString()} DLs • {res.fileSize}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setPreviewResource(res)}
                        className="px-2.5 py-1 text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer"
                      >
                        {language === 'np' ? 'हेर्नुहोस्' : 'View'}
                      </button>
                      <button
                        onClick={() => handleDownload(res)}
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

          {/* Level-Wise Quick Navigation */}
          <div>
            <div className="mb-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {language === 'np' ? 'तहगत स्रोत सामग्री खोजी' : 'Browse by Teaching Level'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'np'
                  ? 'आफ्नो अध्यापन तह अनुसार आवश्यक पाठ्यक्रम र पाठ योजना छान्नुहोस्'
                  : 'Select your level to access tailored curricula and plans'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {[
                {
                  id: 'grade-1-5',
                  title: 'आधारभूत (१–५)',
                  titleEn: 'Basic Level (1-5)',
                  desc: 'एकीकृत पाठ्यक्रम, सेरोफेरो र पाठ योजना',
                  tab: 'syllabus' as ResourceMainTab,
                  levelFilter: 'आधारभूत',
                },
                {
                  id: 'grade-6-8',
                  title: 'आधारभूत (६–८)',
                  titleEn: 'Basic Level (6-8)',
                  desc: 'विषयगत योजना र BLE नमुना प्रश्नपत्र',
                  tab: 'lesson-plans' as ResourceMainTab,
                  levelFilter: 'आधारभूत',
                },
                {
                  id: 'grade-9-10',
                  title: 'माध्यमिक (९–१०)',
                  titleEn: 'Secondary Level (9-10)',
                  desc: 'SEE विशिष्टीकरण तालिका र प्रश्न बैंक',
                  tab: 'old-questions' as ResourceMainTab,
                  levelFilter: 'माध्यमिक',
                },
                {
                  id: 'grade-11-12',
                  title: 'उच्च माध्यमिक (११–१२)',
                  titleEn: 'Higher Secondary (11-12)',
                  desc: 'NEB विज्ञान तथा व्यवस्थापन पाठ्यक्रम',
                  tab: 'syllabus' as ResourceMainTab,
                  levelFilter: 'माध्यमिक',
                },
                {
                  id: 'tsc-aayog',
                  title: 'शिक्षक सेवा आयोग (TSC)',
                  titleEn: 'TSC Exam Prep',
                  desc: 'लाइसेन्स, खुला प्रतियोगिता र सामान्य ज्ञान',
                  tab: 'old-questions' as ResourceMainTab,
                  levelFilter: 'शिक्षक',
                },
              ].map((lvl) => (
                <div
                  key={lvl.id}
                  onClick={() => {
                    setSelectedLevel(lvl.levelFilter);
                    handleTabChange(lvl.tab);
                  }}
                  className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition-all cursor-pointer group shadow-2xs"
                >
                  <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                    {language === 'np' ? lvl.title : lvl.titleEn}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-snug">
                    {lvl.desc}
                  </p>
                  <div className="mt-3 flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                    <span>{language === 'np' ? 'खोल्नुहोस्' : 'Explore'}</span>
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Official Government Portals & Authentic External Links */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-emerald-400" />
                  <span>
                    {language === 'np'
                      ? 'आधिकारिक सरकारी शैक्षिक निकायहरू (Official Portals)'
                      : 'Official Government Education Portals'}
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {language === 'np'
                    ? 'नेपाल सरकारका शिक्षा मन्त्रालय मातहतका आधिकारिक वेबसाइटहरू'
                    : 'Authentic Nepal Government regulatory bodies and portals'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {[
                {
                  name: 'पाठ्यक्रम विकास केन्द्र',
                  nameEn: 'CDC Sanothimi',
                  url: 'https://moe-cdc.gov.np',
                  badge: 'CDC सानोठिमी',
                },
                {
                  name: 'शिक्षक सेवा आयोग',
                  nameEn: 'TSC Sanothimi',
                  url: 'https://tsc.gov.np',
                  badge: 'TSC परीक्षा',
                },
                {
                  name: 'शिक्षा तथा मानव स्रोत',
                  nameEn: 'CEHRD Sanothimi',
                  url: 'https://cehrd.gov.np',
                  badge: 'CEHRD योजना',
                },
                {
                  name: 'राष्ट्रिय परीक्षा बोर्ड',
                  nameEn: 'NEB Board',
                  url: 'https://neb.gov.np',
                  badge: 'SEE & NEB',
                },
                {
                  name: 'शिक्षा मन्त्रालय',
                  nameEn: 'MOEST Nepal',
                  url: 'https://moest.gov.np',
                  badge: 'सिंहदरबार',
                },
              ].map((site, idx) => (
                <a
                  key={idx}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-800/80 hover:bg-slate-800 p-3.5 rounded-xl border border-slate-700/80 hover:border-emerald-500 transition-all block group"
                >
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/50">
                    {site.badge}
                  </span>
                  <p className="text-xs font-bold text-white mt-2 group-hover:text-emerald-300 transition-colors flex items-center justify-between">
                    <span>{site.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-300 shrink-0" />
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. TAB 2: TEACHING PHASES & LESSON PLANS                                  */}
      {/* ========================================================================= */}
      {activeTab === 'lesson-plans' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6 animate-in fade-in duration-150">
          {/* Phase Navigation Tabs */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {language === 'np' ? 'शिक्षण चरण अनुसार छान्नुहोस्' : 'Filter by Teaching Phase'}
              </h2>
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                {filteredPhaseResources.length} {language === 'np' ? 'सामग्री भेटियो' : 'Resources Found'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2">
              {TEACHING_PHASES.map((phase) => {
                const IconComp = phaseIcons[phase.id];
                const isSelected = selectedPhase === phase.id;
                return (
                  <button
                    key={phase.id}
                    onClick={() => setSelectedPhase(phase.id)}
                    className={`flex flex-col items-center text-center p-3 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-700 text-white border-emerald-800 shadow-xs ring-2 ring-emerald-600/30'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <IconComp
                      className={`w-5 h-5 mb-1.5 shrink-0 ${isSelected ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'}`}
                    />
                    <span className="text-xs font-bold leading-snug line-clamp-2">
                      {language === 'np' ? phase.nameNp : phase.nameEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Secondary Filter Badges (Format & Level) */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1 mr-1">
                <Filter className="w-3.5 h-3.5" />
                {language === 'np' ? 'फर्म्याट:' : 'Format:'}
              </span>
              {(['ALL', 'DOCX', 'PDF', 'XLSX'] as const).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setSelectedFormat(fmt)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    selectedFormat === fmt
                      ? 'bg-slate-900 dark:bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {fmt === 'ALL' ? (language === 'np' ? 'सबै' : 'All') : fmt}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mr-1">
                {language === 'np' ? 'तह:' : 'Level:'}
              </span>
              {[
                { id: 'ALL', label: language === 'np' ? 'सबै तह' : 'All Levels' },
                { id: 'आधारभूत', label: language === 'np' ? 'आधारभूत (१-८)' : 'Basic (1-8)' },
                { id: 'माध्यमिक', label: language === 'np' ? 'माध्यमिक (९-१२)' : 'Secondary (9-12)' },
                { id: 'शिक्षक', label: language === 'np' ? 'शिक्षक प्रशासनिक' : 'Administrative' },
              ].map((lvl) => (
                <button
                  key={lvl.id}
                  onClick={() => setSelectedLevel(lvl.id)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    selectedLevel === lvl.id
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>

          {/* Resources Cards Grid */}
          {filteredPhaseResources.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center max-w-lg mx-auto my-12">
              <HelpCircle className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
                {language === 'np' ? 'कुनै सामग्री भेटिएन' : 'No Resources Found'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'np'
                  ? 'खोज शब्द परिवर्तन गर्नुहोस् वा फिल्टर हटाउनुहोस्।'
                  : 'Try adjusting your search terms or reset the filters.'}
              </p>
              <button
                onClick={() => {
                  setSelectedPhase('all');
                  setSelectedFormat('ALL');
                  setSelectedLevel('ALL');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                {language === 'np' ? 'सबै फिल्टर हटाउनुहोस्' : 'Reset All Filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPhaseResources.map((res) => {
                const formatColor =
                  res.fileFormat === 'DOCX'
                    ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800'
                    : res.fileFormat === 'PDF'
                    ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800'
                    : 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';

                return (
                  <div
                    key={res.id}
                    className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:border-emerald-400 dark:hover:border-emerald-500 hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between mb-3 gap-2">
                        <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-md truncate max-w-[200px]">
                          {language === 'np' ? res.phaseLabel : res.phaseLabelEn}
                        </span>
                        <span
                          className={`text-[11px] font-extrabold px-2 py-0.5 rounded border uppercase tracking-wider ${formatColor}`}
                        >
                          {res.fileFormat}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug line-clamp-2">
                        {language === 'np' ? res.title : res.titleEn}
                      </h3>

                      {/* Category & Subject */}
                      <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold mt-2">
                        {language === 'np' ? res.category : res.categoryEn} • {res.level}
                      </p>

                      {/* Description */}
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                        {language === 'np' ? res.description : res.descriptionEn}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {res.tags.slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-700"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                      <div className="text-[11px] text-slate-400">
                        <span>{res.fileSize}</span>
                        <span className="mx-1.5">•</span>
                        <span>{res.downloads.toLocaleString()} डाउनलोड</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setPreviewResource(res)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                          title="हेर्नुहोस् र कपी गर्नुहोस्"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{language === 'np' ? 'हेर्नुहोस्' : 'Preview'}</span>
                        </button>

                        <button
                          onClick={() => handleDownload(res)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors shadow-2xs cursor-pointer"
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
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. TAB 3: CDC SYLLABUS & CURRICULUM EXPLORER                              */}
      {/* ========================================================================= */}
      {activeTab === 'syllabus' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6 animate-in fade-in duration-150">
          <div className="bg-gradient-to-r from-sky-950 via-slate-900 to-slate-900 text-white p-6 rounded-2xl border border-sky-800/40">
            <span className="text-[10px] font-bold text-sky-300 bg-sky-500/20 px-2.5 py-0.5 rounded-full border border-sky-400/30 uppercase tracking-wider">
              {language === 'np' ? 'पाठ्यक्रम विकास केन्द्र (सानोठिमी)' : 'CDC Curriculum Bank'}
            </span>
            <h2 className="text-2xl font-extrabold text-white mt-2">
              {language === 'np'
                ? 'कक्षा १ देखि १२ सम्मको आधिकारिक पाठ्यक्रम तथा विशिष्टीकरण तालिका'
                : 'National Curriculum & Specification Grids (Grades 1-12)'}
            </h2>
            <p className="text-xs sm:text-sm text-sky-100/80 mt-1 max-w-3xl">
              {language === 'np'
                ? 'क्रेडिट घण्टा, पाठ्यभार, एकाइगत शीर्षकहरू, सिकाइ उपलब्धि र आन्तरिक (CAS) तथा सैद्धान्तिक अङ्क विभाजन।'
                : 'Comprehensive credit hours, working periods, chapter units, learning outcomes, and CAS internal assessment marks.'}
            </p>
          </div>

          <SyllabusView language={language} onToast={showToast} />
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. TAB 4: OLD QUESTIONS & MODEL PAPERS                                    */}
      {/* ========================================================================= */}
      {activeTab === 'old-questions' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6 animate-in fade-in duration-150">
          <OldQuestionsView language={language} onToast={showToast} />
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. TAB 5: ACTS, RULES & OFFICIAL FORMS                                    */}
      {/* ========================================================================= */}
      {activeTab === 'documents' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6 animate-in fade-in duration-150">
          <DocumentsView language={language} onToast={showToast} />
        </div>
      )}

      {/* ========================================================================= */}
      {/* 8. TAB 6: FREE TEACHER TOOLS JUMP SECTION                                */}
      {/* ========================================================================= */}
      {activeTab === 'tools' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6 animate-in fade-in duration-150">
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
              },
              {
                icon: Building2,
                title: 'EDCU ७७ जिल्ला निर्देशिका',
                desc: 'सबै जिल्लाका शिक्षा विकास इकाईका प्रमुख, फोन र इमेल ठेगाना।',
                cta: 'निर्देशिका हेर्नुहोस्',
              },
              {
                icon: TrendingUp,
                title: 'पेन्सन तथा उपदान क्याल्कुलेटर',
                desc: '२० वर्षे स्थायी सेवा अनुसार मासिक निवृत्तिभरण हिसाब।',
                cta: 'पेन्सन हिसाब गर्नुहोस्',
              },
            ].map((tool, idx) => {
              const ToolIcon = tool.icon;
              return (
                <div
                  key={idx}
                  onClick={() => {
                    onNavigate('tools');
                    window.location.hash = 'tools';
                  }}
                  className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition-all cursor-pointer group shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                      <ToolIcon className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                      {tool.title}
                    </h3>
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

      {/* ========================================================================= */}
      {/* PREVIEW / READ TEMPLATE MODAL (TEACHING RESOURCES)                        */}
      {/* ========================================================================= */}
      {previewResource && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden my-auto">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between bg-slate-50 dark:bg-slate-950">
              <div className="pr-4">
                <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                  {language === 'np' ? previewResource.phaseLabel : previewResource.phaseLabelEn} •{' '}
                  {previewResource.fileFormat}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-2 leading-snug">
                  {language === 'np' ? previewResource.title : previewResource.titleEn}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {previewResource.level} • {previewResource.subject} • अद्यावधिक:{' '}
                  {previewResource.updatedDate}
                </p>
              </div>

              <button
                onClick={() => setPreviewResource(null)}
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
                      ? 'तपाईं यो आधिकारिक ढाँचा सिधै कपी गरेर वर्ड (Word) वा विद्यालयको पत्रमा प्रयोग गर्न सक्नुहुन्छ।'
                      : 'You can directly copy this verified text into Word or school letterhead.'}
                  </span>
                </div>
                <button
                  onClick={() => handleCopyContent(previewResource.previewContent)}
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
                {previewResource.previewContent}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center justify-between">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                साइज: {previewResource.fileSize} • {previewResource.downloads.toLocaleString()} पटक डाउनलोड
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPreviewResource(null)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
                >
                  {language === 'np' ? 'बन्द गर्नुहोस्' : 'Close'}
                </button>

                <button
                  onClick={() => handleDownload(previewResource)}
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
