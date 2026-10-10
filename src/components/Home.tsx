import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Download,
  GraduationCap,
  Play,
  Sparkles,
  Star,
  Users,
  Video,
  FileText,
  Search,
  School,
  MapPin,
  ShieldCheck,
  Award,
  Wrench,
} from 'lucide-react';
import { User, ResourceItem, WebsiteView } from '../types';
import { INITIAL_RESOURCES, INITIAL_COURSES } from '../data/mockData';
import { BLOG_POSTS } from '../data/blogData';
import { Language, TRANSLATIONS } from '../data/translations';

interface HomeProps {
  onNavigate: (view: WebsiteView) => void;
  currentUser: User | null;
  onQuickDemoLogin: () => void;
  language: Language;
}

export const Home: React.FC<HomeProps> = ({
  onNavigate,
  currentUser,
  onQuickDemoLogin,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const [selectedCurriculum, setSelectedCurriculum] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewNotification, setPreviewNotification] = useState<string | null>(null);

  const curriculums = [
    { id: 'All', label: language === 'np' ? 'सबै सामग्री' : 'All Resources' },
    { id: 'Tools', label: language === 'np' ? '🛠️ निःशुल्क औजारहरू' : '🛠️ Free Tools' },
    { id: 'TSC', label: language === 'np' ? 'शिक्षक सेवा आयोग' : 'Teacher Service Commission' },
    { id: 'SEE', label: language === 'np' ? 'कक्षा १० एसईई' : 'SEE Class 10' },
    { id: 'NEB', label: language === 'np' ? 'कक्षा ११–१२' : 'NEB Class 11-12' },
    { id: 'CDC', label: language === 'np' ? 'दैनिक पाठ योजना' : 'Daily Lesson Plans' },
  ];

  const FREE_TOOLS_LIST: ResourceItem[] = [
    {
      id: 'tool-lesson-plan',
      title: language === 'np' ? 'दैनिक पाठ योजना निर्माता' : 'Daily Lesson Plan Builder',
      curriculum: 'TOOLS',
      grade: 'कक्षा १ - १२',
      format: 'TOOL',
      subject: language === 'np' ? 'शिक्षण पद्धति' : 'Pedagogy',
      uploaderName: 'SikshakHub CDC Matrix',
      rating: 4.9,
      fileSize: 'Online Generator',
      downloads: 14200,
      tag: language === 'np' ? 'निःशुल्क औजार' : 'Free Tool',
      dateAdded: '2081/06/10',
      description: language === 'np' ? 'विशिष्ट उद्देश्य, शैक्षिक सामग्री, क्रियाकलाप र मूल्याङ्कन सहितको पाठ योजना।' : 'Instant competency-aligned lesson plan generator for Nepal curriculum.',
    },
    {
      id: 'tool-gpa-calc',
      title: language === 'np' ? 'अक्षराङ्कन जीपीए क्याल्कुलेटर' : 'Letter Grading GPA Calculator',
      curriculum: 'TOOLS',
      grade: 'कक्षा १०, ११ र १२',
      format: 'CALC',
      subject: language === 'np' ? 'मूल्याङ्कन' : 'Grading',
      uploaderName: 'NEB Examination Cell',
      rating: 5.0,
      fileSize: 'Instant Calc',
      downloads: 28500,
      tag: language === 'np' ? 'निःशुल्क औजार' : 'Free Tool',
      dateAdded: '2081/06/12',
      description: language === 'np' ? '३५% सैद्धान्तिक र ४०% प्रयोगात्मक न्यूनतम अङ्क प्रमाणीकरण सहितको GPA गणना।' : 'Official Nepal letter grading system GPA calculation tool with NG check.',
    },
    {
      id: 'tool-cas-sheet',
      title: language === 'np' ? 'निरन्तर विद्यार्थी मूल्याङ्कन सहयोगी' : 'Continuous Assessment Helper',
      curriculum: 'TOOLS',
      grade: 'कक्षा १ - ८',
      format: 'DOCX',
      subject: language === 'np' ? 'आन्तरिक मूल्याङ्कन' : 'Internal Assessment',
      uploaderName: 'Sanothimi Bhaktapur',
      rating: 4.8,
      fileSize: '1.2 MB',
      downloads: 9800,
      tag: 'निःशुल्क टुल्स',
      dateAdded: '2081/06/15',
      description: language === 'np' ? 'सहभागिता, परियोजना कार्य र त्रैमासिक परीक्षा अङ्क प्रविष्टि ढाँचा।' : 'Student quarterly CAS records, project rubrics, and gradebook.',
    },
  ];

  const filteredResources = selectedCurriculum === 'Tools'
    ? FREE_TOOLS_LIST.filter((tool) =>
        tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.subject.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : INITIAL_RESOURCES.filter((res) => {
        const matchesCurriculum =
          selectedCurriculum === 'All' ||
          res.curriculum === selectedCurriculum ||
          (selectedCurriculum === 'CDC' && res.tag.includes('पाठ योजना'));
        const matchesSearch =
          res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          res.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
          res.tag.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCurriculum && matchesSearch;
      });

  const handleDownload = (res: ResourceItem) => {
    const msg =
      language === 'np'
        ? `"${res.title}" डाउनलोड सुरु भयो (${res.fileSize})`
        : `Downloaded "${res.title}" (${res.fileSize})`;
    setPreviewNotification(msg);
    setTimeout(() => setPreviewNotification(null), 3500);
  };

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen transition-colors">
      {/* Toast notification */}
      {previewNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 dark:bg-slate-800 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-slate-700 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{previewNotification}</span>
        </div>
      )}

      {/* HERO SECTION - NEPAL FOCUSED */}
      <section className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24 border-b border-slate-200/60 dark:border-slate-800 bg-gradient-to-b from-emerald-50/50 via-white to-slate-50 dark:from-emerald-950/30 dark:via-slate-950 dark:to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* Pill badge with Nepal Flag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold shadow-2xs">
              <span className="text-sm">🇳🇵</span>
              <span>{t.hero.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
              {t.hero.titleStart}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400">
                {t.hero.titleHighlight}
              </span>
              , {t.hero.titleEnd}
            </h1>

            {/* Subhead with Nepal specifics */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto">
              {t.hero.subtitle}
            </p>

            {/* Target Audience Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span className="px-3 py-1 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 rounded-full border border-slate-200 dark:border-slate-800 shadow-2xs">
                {language === 'np' ? '✅ सरकारी तथा सामुदायिक शिक्षक' : '✅ Government & Community Teachers'}
              </span>
              <span className="px-3 py-1 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 rounded-full border border-slate-200 dark:border-slate-800 shadow-2xs">
                {language === 'np' ? '✅ संस्थागत तथा निजी शिक्षक' : '✅ Institutional & Private School Teachers'}
              </span>
              <span className="px-3 py-1 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 rounded-full border border-slate-200 dark:border-slate-800 shadow-2xs">
                {language === 'np' ? '✅ शिक्षक सेवा आयोग परीक्षार्थी' : '✅ TSC Candidates & Aspirants'}
              </span>
              <span className="px-3 py-1 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 rounded-full border border-slate-200 dark:border-slate-800 shadow-2xs">
                {language === 'np' ? '✅ विद्यालय तथा माध्यमिक विद्यार्थी' : '✅ School & Secondary Students'}
              </span>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
              {currentUser ? (
                <button
                  id="hero-go-to-dashboard-btn"
                  onClick={() => onNavigate('dashboard')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <GraduationCap className="w-5 h-5" />
                  <span>
                    {language === 'np'
                      ? 'शिक्षक ड्यासबोर्ड खोल्नुहोस्'
                      : 'Enter Educator Dashboard'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <>
                  <button
                    id="hero-register-btn"
                    onClick={() => onNavigate('register')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>{t.hero.getStarted}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    id="hero-demo-login-btn"
                    onClick={onQuickDemoLogin}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xs transition-all hover:border-slate-300 dark:hover:border-slate-600 cursor-pointer"
                  >
                    <Play className="w-4 h-4 text-emerald-600 dark:text-emerald-400 fill-emerald-600 dark:fill-emerald-400" />
                    <span>{t.hero.exploreDemo}</span>
                  </button>
                </>
              )}
            </div>

            {/* Metrics ticker for Nepal */}
            <div className="pt-8 border-t border-slate-200/80 dark:border-slate-800 mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">२४,०००+</p>
                <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.hero.stats.teachers}
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">६५०+</p>
                <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.hero.stats.schools}
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">१२,५००+</p>
                <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.hero.stats.resources}
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">७७ वटै</p>
                <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  {language === 'np' ? 'जिल्लाहरूमा पहुँच' : 'All 77 Districts'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Preview Card - Nepal Model */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-200/60 dark:shadow-none border border-slate-200 dark:border-slate-800 overflow-hidden">
            {/* Header bar */}
            <div className="bg-slate-900 dark:bg-slate-950 text-slate-300 px-4 py-3 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
                <span className="ml-3 text-xs text-slate-400 font-mono hidden sm:inline">
                  https://sikshakhub.com/dashboard • Nepal
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 font-medium border border-emerald-800">
                  नेपाली शिक्षक पोर्टल (Live)
                </span>
              </div>
            </div>

            {/* Dashboard snippet */}
            <div className="p-6 bg-slate-50/50 dark:bg-slate-950/50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                    <span>शिक्षक सेवा आयोग (TSC) तयारी ब्याच</span>
                    <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">८४ परीक्षार्थी</p>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                    प्रथम पत्र दैनिक बिहान ६:३० बजे
                  </p>
                </div>

                <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                    <span>दैनिक पाठ योजना (Daily Lesson Plans)</span>
                    <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">CDC Model Plans</p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-1">
                    कक्षा १०, ११ र १२ का सबै विषय
                  </p>
                </div>

                <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                    <span>SEE & NEB नमुना प्रश्नपत्र</span>
                    <Award className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">५०+ नमुना सेट</p>
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mt-1">
                    उत्तरपुस्तिका तथा ग्रिड सहित
                  </p>
                </div>
              </div>

              {/* Action Banner inside preview */}
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold text-xs shrink-0 border border-emerald-200 dark:border-emerald-800">
                    TSC-01
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                      शिक्षक सेवा आयोग (TSC) प्रथम पत्र - सामान्य ज्ञान तथा शिक्षा ऐन
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      मा.वि. र नि.मा.वि. खुला परीक्षा तयारी • ८४ जना अनलाइन
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('dashboard')}
                  className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-2xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>
                    {language === 'np' ? 'ड्यासबोर्डमा कक्षा हेर्नुहोस्' : 'Open in Dashboard'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE NEPAL PILLARS */}
      <section id="features" className="py-20 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">
              {t.features.tag}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
              {t.features.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
              {t.features.sub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1: TSC */}
            <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-700 transition-all hover:shadow-md">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-6 shadow-xs">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {t.features.f1_title}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {t.features.f1_desc}
              </p>
              <ul className="mt-4 space-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>शिक्षा ऐन २०२८ तथा नियमावली २०५९</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>प्रा.वि., नि.मा.वि. र मा.वि. नमुना प्रश्नोत्तर</span>
                </li>
              </ul>
            </div>

            {/* Pillar 2: CDC Lesson Plans */}
            <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-700 transition-all hover:shadow-md">
              <div className="w-12 h-12 rounded-xl bg-teal-600 text-white flex items-center justify-center mb-6 shadow-xs">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {t.features.f2_title}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {t.features.f2_desc}
              </p>
              <ul className="mt-4 space-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span>दैनिक पाठ योजना (Editable Word & PDF)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span>शिक्षक निर्देशिका र विशिष्टीकरण तालिका</span>
                </li>
              </ul>
            </div>

            {/* Pillar 3: Live Classrooms & Attendance */}
            <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-700 transition-all hover:shadow-md">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-6 shadow-xs">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {t.features.f3_title}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {t.features.f3_desc}
              </p>
              <ul className="mt-4 space-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>विद्यार्थी डिजिटल हाजिरी र प्रगति रेकर्ड</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>SEE र NEB बोर्ड परीक्षा परामर्श कक्षाहरू</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* STUDY HUB SECTION */}
      <section id="resources" className="py-20 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400 tracking-wider">
                {language === 'np' ? 'नेपाली शैक्षिक सामग्री भण्डार' : 'Academic Library for Nepal'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                {language === 'np'
                  ? 'पाठ योजना, नमुना प्रश्नपत्र तथा अध्ययन सामग्री'
                  : 'Lesson Plans, TSC Model Sets & Study Guides'}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">
                {language === 'np'
                  ? 'नेपालका शिक्षकहरूद्वारा प्रमाणित निःशुल्क सामग्रीहरू डाउनलोड गर्नुहोस्।'
                  : 'Verified educational resources shared by teachers across Nepal.'}
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full md:w-80 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'np'
                    ? 'TSC नमुना सेट, पाठ योजना खोज्नुहोस्...'
                    : 'Search TSC, SEE, lesson plans...'
                }
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl focus:outline-hidden focus:border-emerald-500 shadow-2xs"
              />
            </div>
          </div>

          {/* Curriculum Filter Pills & Link to Resources Page */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 overflow-x-auto">
              {curriculums.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCurriculum(c.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                    selectedCurriculum === c.id
                      ? 'bg-emerald-600 text-white shadow-2xs'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                onNavigate('resources');
                window.location.hash = 'resources';
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/80 hover:bg-emerald-100 dark:hover:bg-emerald-900 border border-emerald-300 dark:border-emerald-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>
                {language === 'np'
                  ? 'सबै शिक्षण चरणका स्रोत सामग्रीहरू हेर्नुहोस्'
                  : 'Browse All Phase-Wise Resources'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Resources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((res) => (
              <div
                key={res.id}
                className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {res.curriculum} • {res.grade}
                    </span>
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                      {res.format}
                    </span>
                  </div>

                  <h4 className="font-bold text-slate-900 dark:text-white text-base leading-snug line-clamp-2">
                    {res.title}
                  </h4>

                  <div className="mt-3 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between">
                    <span className="truncate max-w-[180px]">द्वारा: {res.uploaderName}</span>
                    <span className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {res.rating}
                    </span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400">
                    {res.fileSize} • {res.downloads.toLocaleString()} डाउनलोड
                  </span>

                  <button
                    onClick={() => handleDownload(res)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/80 hover:bg-emerald-100 dark:hover:bg-emerald-900 border border-emerald-200 dark:border-emerald-800 rounded-lg transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{language === 'np' ? 'डाउनलोड' : 'Download'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Dedicated Tools Callout Box */}
          <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 dark:from-emerald-700 dark:to-teal-800 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-emerald-100 text-xs font-bold uppercase tracking-wider">
                <Wrench className="w-3.5 h-3.5" />
                {language === 'np' ? 'निःशुल्क शिक्षक डिजिटल औजारहरू' : 'Interactive Educator Utilities'}
              </span>
              <h3 className="text-xl font-bold tracking-tight text-white">
                {language === 'np'
                  ? 'शिक्षक तलब क्याल्कुलेटर, EDCU ७७ जिल्ला निर्देशिका र पेन्सन हिसाब'
                  : 'Teacher Salary Calculator, EDCU 77 Directory & Pension Estimator'}
              </h3>
              <p className="text-sm text-emerald-100 max-w-2xl">
                {language === 'np'
                  ? 'नेपाल सरकारको नयाँ तलबमान २०८१, शिक्षक सेवा आयोग योग्यता, र ७७ वटै जिल्लाका शिक्षा विकास तथा समन्वय इकाईको आधिकारिक सम्पर्क विवरण।'
                  : 'Calculate basic salary, check TSC eligibility criteria, and find contact info for all 77 education offices across Nepal.'}
              </p>
            </div>
            <button
              onClick={() => {
                onNavigate('tools');
                window.location.hash = 'tools';
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-emerald-800 font-bold text-sm shadow-md hover:bg-emerald-50 transition-all hover:scale-105 cursor-pointer whitespace-nowrap"
            >
              <span>{language === 'np' ? 'सबै औजारहरू खोल्नुहोस्' : 'Explore All Tools'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* FOR EDUCATORS / NEPAL TEACHER SECTION */}
      <section id="for-educators" className="py-20 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400 tracking-wider">
                {language === 'np' ? 'शिक्षक सेवा र विद्यालय व्यवस्थापन' : 'Empowering Nepal Educators'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
                {language === 'np'
                  ? 'नेपालका शिक्षक र विद्यालयका लागि समर्पित'
                  : 'Designed Specifically for Nepal Schools & Educators'}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-base mt-4 leading-relaxed">
                {language === 'np'
                  ? 'सरकारी विद्यालयको हाजिरी र पाठ योजनादेखि निजी विद्यालयको कक्षा व्यवस्थापन र शिक्षक सेवा आयोगको तयारीसम्म सबै कार्यहरू सहज बनाउनुहोस्।'
                  : 'From daily lesson planning and student rosters to national TSC preparation, SikshakHub centralizes everything in one secure hub.'}
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold text-sm shrink-0 mt-0.5 border border-emerald-200 dark:border-emerald-800">
                    १
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base">
                      {language === 'np' ? 'दैनिक पाठ योजनाको सहज ढाँचा' : 'Standard CDC Lesson Plan Templates'}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                      {language === 'np'
                        ? 'पाठ्यक्रम विकास केन्द्रको मापदण्ड अनुसार सजिलै दैनिक पाठ योजना बनाउनुहोस् र प्रिन्ट गर्नुहोस्।'
                        : 'Generate, edit, and print daily lesson plans matching CDC guidelines.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold text-sm shrink-0 mt-0.5 border border-emerald-200 dark:border-emerald-800">
                    २
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base">
                      {language === 'np' ? 'शिक्षक सेवा आयोग नमुना परीक्षा' : 'TSC Licensing & Open Competition Sets'}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                      {language === 'np'
                        ? 'शिक्षा ऐन, नियमावली, सामान्य ज्ञान र शिक्षण विधिका बहुवैकल्पिक प्रश्नहरूको अनलाइन अभ्यास।'
                        : 'Real-time practice for General Knowledge, Education Act 2028, and pedagogical MCQs.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold text-sm shrink-0 mt-0.5 border border-emerald-200 dark:border-emerald-800">
                    ३
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base">
                      {language === 'np' ? 'सामुदायिक तथा संस्थागत विद्यालय सहकार्य' : 'School Administration & Batch Management'}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                      {language === 'np'
                        ? 'प्रधानाध्यापक र शिक्षकहरू बीच विषयगत शिक्षण सामग्री र विद्यार्थी नतिजा आदानप्रदान।'
                        : 'Collaborate between headmasters, department coordinators, and subject teachers.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => onNavigate('register')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md transition-all cursor-pointer"
                >
                  <span>
                    {language === 'np' ? 'शिक्षक खाता खोल्नुहोस्' : 'Create Educator Account'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Testimonial Quote Card from Nepal */}
            <div className="bg-slate-900 text-slate-100 rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-xl border border-slate-800">
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <blockquote className="text-lg sm:text-xl font-medium text-slate-100 leading-relaxed italic">
                  "शिक्षक सेवा आयोगको तयारी गर्दा ऐन र नियमावलीका प्रश्नहरू खोज्न धेरै समय खेर जान्थ्यो। शिक्षक हबले दैनिक पाठ योजना र आयोगका नमुना सेटहरू एकै ठाउँमा उपलब्ध गराएर हामी जस्ता शिक्षकहरूलाई ठूलो राहत दिएको छ।"
                </blockquote>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120"
                    alt="Narayan Sharma"
                    className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500"
                  />
                  <div>
                    <p className="font-bold text-white text-base">नारायण प्रसाद शर्मा</p>
                    <p className="text-xs text-emerald-400">माध्यमिक शिक्षक • काठमाडौँ</p>
                    <p className="text-xs text-slate-400">SikshakHub प्रयोगकर्ता (२०८० देखि)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATIONAL BLOG & INSIGHTS PREVIEW SECTION */}
      <section id="blog-preview" className="py-20 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400 tracking-wider">
                {language === 'np' ? 'शैक्षिक लेख तथा नीतिगत जानकारी' : 'Educational Blog & Policy Insights'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
                {language === 'np'
                  ? 'शिक्षा र शिक्षक ब्लग'
                  : 'Teacher Guides & Educational Blog'}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2 max-w-2xl">
                {language === 'np'
                  ? 'कासमू फाराम, शिक्षक सेवा आयोग तयारी, पेन्सन नियमावली र कक्षाकोठा शिक्षण सम्बन्धी उपयोगी विश्लेषणात्मक लेखहरू।'
                  : 'Actionable guidance on teacher evaluation (KASAMU), TSC exam preparation, pension formulas, and classroom methodologies.'}
              </p>
            </div>

            <button
              onClick={() => {
                onNavigate('blog');
                window.location.hash = 'blog';
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all hover:scale-105 cursor-pointer self-start md:self-auto shrink-0"
            >
              <span>{language === 'np' ? 'सबै लेखहरू हेर्नुहोस्' : 'Explore All Articles'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <div
                key={post.id}
                onClick={() => {
                  onNavigate('blog');
                  window.location.hash = `blog?post=${post.slug}`;
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden cursor-pointer"
              >
                <div>
                  <div className="h-44 relative overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <span>{language === 'np' ? post.categoryNp : post.categoryEn}</span>
                      <span className="text-slate-300 dark:text-slate-700">•</span>
                      <span className="text-slate-500 dark:text-slate-400">{language === 'np' ? post.readTimeNp : post.readTimeEn}</span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2 leading-snug">
                      {language === 'np' ? post.title : post.titleEn}
                    </h3>

                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                      {language === 'np' ? post.summary : post.summaryEn}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('author');
                        window.location.hash = 'author';
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer group/author"
                      title={language === 'np' ? 'लेखकको प्रोफाइल हेर्नुहोस्' : 'View author profile'}
                    >
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="w-6 h-6 rounded-full object-cover ring-1 ring-slate-200 dark:ring-slate-700 group-hover/author:ring-emerald-500"
                      />
                      <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 group-hover/author:text-emerald-600 transition-colors truncate max-w-[130px]">
                        {post.author.name}
                      </span>
                    </div>

                    <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>{language === 'np' ? 'पढ्नुहोस्' : 'Read'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-16 bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {language === 'np'
              ? 'आजै शिक्षक हबमा जोडिनुहोस्'
              : 'Join ShikshakHub Nepal Today'}
          </h2>
          <p className="text-emerald-100 text-base max-w-2xl mx-auto leading-relaxed">
            {language === 'np'
              ? 'नेपालभरिका ५०,०००+ शिक्षक, प्राध्यापक र विद्यार्थीहरूसँग जोडिनुहोस्। निःशुल्क अध्ययन सामग्री, तलब क्याल्कुलेटर र परीक्षा तयारी एकै ठाउँमा।'
              : 'Join 50,000+ educators and students across Nepal. Access free study materials, salary & pension calculators, and exam prep in one place.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('register')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-emerald-900 font-extrabold hover:bg-emerald-50 transition-all shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer text-sm"
            >
              {language === 'np' ? 'निःशुल्क दर्ता गर्नुहोस्' : 'Register for Free'}
            </button>
            <button
              onClick={() => onNavigate('tools')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-700/60 hover:bg-emerald-700 text-white font-bold transition-all border border-emerald-500/40 cursor-pointer text-sm"
            >
              {language === 'np' ? 'सबै औजारहरू हेर्नुहोस्' : 'Explore All Free Tools'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
