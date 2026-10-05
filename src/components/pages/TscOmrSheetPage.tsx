import React, { useState } from 'react';
import {
  Printer,
  Download,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  HelpCircle,
  BookOpen,
  Info,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  GraduationCap,
  Award,
  Video,
  Play,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { WebsiteView } from '../../types';

interface TscOmrSheetPageProps {
  language: Language;
  onNavigate: (view: WebsiteView) => void;
}

export const TscOmrSheetPage: React.FC<TscOmrSheetPageProps> = ({ language, onNavigate }) => {
  // Practice interactive OMR state for 50 questions
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [selectedSet, setSelectedSet] = useState<string>('A');
  const [rollNumber, setRollNumber] = useState<string>('1234567');
  const [candidateName, setCandidateName] = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [level, setLevel] = useState<string>('Primary');

  const handleOptionClick = (questionNo: number, option: string) => {
    setAnswers((prev) => {
      if (prev[questionNo] === option) {
        const next = { ...prev };
        delete next[questionNo];
        return next;
      }
      return { ...prev, [questionNo]: option };
    });
  };

  const handleResetPractice = () => {
    setAnswers({});
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-800 dark:text-slate-100 transition-colors">
      {/* Print-Only Style Overlay */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-omr-container, #printable-omr-container * {
            visibility: visible;
          }
          #printable-omr-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white !important;
            color: black !important;
            padding: 10px;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Hero Banner (Hidden during print) */}
      <section className="no-print bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <button
              onClick={() => onNavigate('resources')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
            >
              ← {language === 'np' ? 'स्रोत सामग्रीमा फर्कनुहोस्' : 'Back to Resources'}
            </button>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
              <Award className="w-3.5 h-3.5" />
              <span>TSC Official Format 2081/82</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            {language === 'np'
              ? 'शिक्षक सेवा आयोग (TSC) OMR Sheet & गाइड'
              : 'TSC OMR Sheet & Complete Filling Guide'}
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-3xl">
            {language === 'np'
              ? 'शिक्षक सेवा आयोगको प्रा.वि., नि.मा.वि. र मा.वि. तहको परीक्षाका लागि आधिकारिक OMR उत्तरपुस्तिका डाउनलोड गर्नुहोस्, प्रिन्ट गर्नुहोस् र भर्ने तरिका सिक्नुहोस्।'
              : 'Download, practice, and print official A4 Teacher Service Commission (TSC) OMR Answer Sheets along with expert guidelines to avoid exam rejection.'}
          </p>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{language === 'np' ? 'OMR शिट प्रिन्ट / PDF डाउनलोड' : 'Print / Download PDF OMR Sheet'}</span>
            </button>

            <a
              href="#omr-guide-section"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm border border-slate-700 transition-all cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>{language === 'np' ? 'OMR भर्ने सम्पूर्ण नियमहरू' : 'Read Complete Filling Rules'}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* ========================================================================= */}
        {/* 0. VIDEO TUTORIAL SECTION (no-print) */}
        {/* ========================================================================= */}
        <section className="no-print bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold">
              <Video className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {language === 'np' ? 'TSC OMR Sheet भर्ने भिडियो ट्यूटोरियल' : 'TSC OMR Sheet Filling Video Tutorial'}
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-[10px] font-black uppercase">
                  <Play className="w-3 h-3 fill-rose-600 dark:fill-rose-400" />
                  <span>HD Video</span>
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'np'
                  ? 'भिडियो हेरेर OMR शिटमा रोल नम्बर, प्रश्न सेट A/B/C/D र गोलो लगाउने सही तरिका सिक्नुहोस्।'
                  : 'Watch this step-by-step video guide to learn proper roll number, set code, and circle shading techniques.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            {/* Embedded YouTube Video Container */}
            <div className="lg:col-span-2 relative aspect-video w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800 bg-slate-950">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0"
                title="TSC OMR Sheet Filling Guide Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Key Video Highlights & Timestamps */}
            <div className="space-y-3 bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-700/60 text-xs">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{language === 'np' ? 'भिडियोका मुख्य विषयहरू' : 'Video Key Highlights'}</span>
              </h3>

              <ul className="space-y-2.5 font-medium text-slate-700 dark:text-slate-300">
                <li className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                  <span>१. OMR शिट परिचय तथा कालो पेन</span>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded text-[10px]">0:00</span>
                </li>
                <li className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                  <span>२. रोल नम्बर ग्रिड भर्ने सही तरिका</span>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded text-[10px]">1:15</span>
                </li>
                <li className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                  <span>३. प्रश्नपत्र सेट (Set A/B/C/D) अनिवार्य</span>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded text-[10px]">2:45</span>
                </li>
                <li className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                  <span>४. ५० प्रश्न गोलो लगाउने र २०% कट्टा</span>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded text-[10px]">4:10</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 1. OMR FILLING GUIDANCE & COMMON MISTAKES (no-print) */}
        {/* ========================================================================= */}
        <section id="omr-guide-section" className="no-print space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <Info className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {language === 'np' ? 'TSC OMR उत्तरपुस्तिका भर्ने अनिवार्य नियमहरू' : 'Essential Rules for Filling TSC OMR Sheets'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'np' ? 'सानो गल्तीले पनि उत्तरपुस्तिका रद्द हुन सक्छ' : 'Avoid small mistakes that lead to automatic rejection'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Rule Card 1: Pen Choice */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <h3>{language === 'np' ? '१. कालो मसी भएको पेन मात्र (Black Pen Only)' : '1. Black Pen Requirement'}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {language === 'np'
                  ? 'OMR शिटमा वृत्त (Circle) भर्दा कालो मसी भएको बलपेन वा जेल पेन (Black Gel/Ballpoint Pen) मात्र प्रयोग गर्नुहोस्। नीलो मसी, पेन्सिल वा स्केच पेन प्रयोग नगर्नुहोस्।'
                  : 'Use ONLY a Black Ballpoint or Black Gel Pen to shade the circles. Do NOT use blue ink, pencils, or highlighters as optical readers will fail to scan them.'}
              </p>
            </div>

            {/* Rule Card 2: Question Set (A, B, C, D) */}
            <div className="bg-amber-50 dark:bg-amber-950/40 p-6 rounded-2xl border border-amber-200 dark:border-amber-800/60 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <h3>{language === 'np' ? '२. सेट कोड (Question Set A/B/C/D) अनिवार्य' : '2. Question Set Code Warning'}</h3>
              </div>
              <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-200 leading-relaxed font-medium">
                {language === 'np'
                  ? 'तपाईंलाई प्राप्त प्रश्नपत्रको सेट (A, B, C वा D) OMR शिटमा अनिवार्य रूपमा गोलो घेरा लगाउनुहोस्। सेट कोड नजनाएमा वा गलत गरेमा परीक्षा रद्द हुनेछ।'
                  : 'Failing to shade or incorrectly shading your Question Set Code (Set A, B, C, or D) will lead to immediate cancellation of your answer sheet!'}
              </p>
            </div>

            {/* Rule Card 3: Proper Circle Bubbling */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <h3>{language === 'np' ? '३. गोलो घेरा पूरा भर्ने (Darken Completely)' : '3. Proper Bubbling Method'}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {language === 'np'
                  ? 'वृत्तलाई पूरै कालो हुने गरी भर्नुहोस्। आधा भरेको, बीचमा थोप्लो मात्र पारेको, वा ठीक (✓) / बेठिक (✗) चिन्ह लगाएको कम्प्युटरले मान्दैन।'
                  : 'Shade the entire circle dark and clean. Partial filling, center dotting, ticking (✓), or crossing (✗) inside circles are counted as invalid.'}
              </p>
            </div>

            {/* Rule Card 4: Negative Marking Rules */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold">
                <ShieldAlert className="w-5 h-5 shrink-0" />
                <h3>{language === 'np' ? '४. नेगेटिभ मार्किङ (२०% अङ्क कट्टा)' : '4. 20% Negative Marking'}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {language === 'np'
                  ? 'वस्तुगत बहुवैकल्पिक प्रश्नको गलत उत्तर दिएमा २०% अङ्क (अर्थात प्रति गलत उत्तर ०.४ अङ्क) कट्टा गरिनेछ। उत्तर नदिएमा अङ्क कट्टा हुँदैन।'
                  : 'TSC objective exams enforce a 20% negative mark deduction for incorrect answers (0.4 marks lost per wrong answer). Unanswered questions suffer no penalty.'}
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 2. PRINTABLE & INTERACTIVE OMR SHEET CONTAINER */}
        {/* ========================================================================= */}
        <section id="printable-omr-container" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-3xl p-6 sm:p-10 border-2 border-slate-300 dark:border-slate-700 shadow-md transition-colors">
          {/* OMR Header */}
          <div className="border-b-2 border-slate-900 dark:border-slate-100 pb-6 text-center space-y-2">
            <div className="flex items-center justify-center gap-2 text-emerald-800 dark:text-emerald-400 font-black tracking-wider text-xs uppercase">
              <GraduationCap className="w-5 h-5" />
              <span>शिक्षक सेवा आयोग (TEACHER SERVICE COMMISSION - TSC)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
              अध्यापन अनुमतिपत्र / खुला प्रतियोगिता - नमुना OMR उत्तरपुस्तिका
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold">
              (Objective Competitive Examination - Sample Optical Mark Reader Sheet)
            </p>
          </div>

          {/* Top Form Metadata & Roll Number Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-b border-slate-300 dark:border-slate-800">
            {/* Candidate Details Inputs */}
            <div className="md:col-span-2 space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1 text-slate-700 dark:text-slate-300">
                    परीक्षार्थीको नाम (Candidate Name):
                  </label>
                  <input
                    type="text"
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder="उदा: RAM BAHADUR THAPA"
                    className="w-full px-3 py-1.5 border border-slate-400 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 font-semibold uppercase text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1 text-slate-700 dark:text-slate-300">
                    विज्ञापन नं. (Advt No.):
                  </label>
                  <input
                    type="text"
                    defaultValue="01/2081/82"
                    className="w-full px-3 py-1.5 border border-slate-400 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 font-semibold text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1 text-slate-700 dark:text-slate-300">
                    तह (Level):
                  </label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-400 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 font-bold text-xs"
                  >
                    <option value="Primary">प्राथमिक तह (Primary Level)</option>
                    <option value="Lower Secondary">निम्न माध्यमिक तह (Lower Secondary)</option>
                    <option value="Secondary">माध्यमिक तह (Secondary Level)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold mb-1 text-slate-700 dark:text-slate-300">
                    विषय (Subject):
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="उदा: नेपाली / विज्ञान / सामान्य ज्ञान"
                    className="w-full px-3 py-1.5 border border-slate-400 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 font-semibold text-xs"
                  />
                </div>
              </div>

              {/* Question Set Selection Box */}
              <div className="bg-amber-100 dark:bg-amber-950/80 p-3 rounded-lg border-2 border-amber-500/80 mt-2">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-black text-amber-900 dark:text-amber-200 uppercase text-xs">
                    प्रश्नपत्र सेट (QUESTION SET CODE):
                  </span>
                  <span className="text-[10px] text-rose-700 dark:text-rose-300 font-bold">
                    *अनिवार्य गोलो लगाउनुहोस्
                  </span>
                </div>
                <div className="flex items-center justify-around gap-4">
                  {['A', 'B', 'C', 'D'].map((setCode) => (
                    <button
                      key={setCode}
                      type="button"
                      onClick={() => setSelectedSet(setCode)}
                      className="flex items-center gap-1.5 cursor-pointer"
                    >
                      <div
                        className={`w-6 h-6 rounded-full border-2 border-slate-900 dark:border-slate-100 flex items-center justify-center font-black text-xs transition-colors ${
                          selectedSet === setCode
                            ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                            : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {setCode}
                      </div>
                      <span className="font-extrabold text-xs">Set {setCode}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Roll Number Grid Section */}
            <div className="border-2 border-slate-800 dark:border-slate-200 p-3 rounded-lg bg-slate-50 dark:bg-slate-900">
              <label className="block text-center font-extrabold text-xs mb-2 uppercase tracking-wide">
                रोल नम्बर (ROLL NUMBER)
              </label>
              <input
                type="text"
                maxLength={7}
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value.replace(/[^0-9]/g, ''))}
                className="w-full text-center tracking-[0.4em] font-mono font-black text-sm py-1 border-2 border-slate-800 rounded bg-white text-slate-900 mb-3"
              />

              {/* Grid representation */}
              <div className="grid grid-cols-7 gap-1 text-[9px] text-center font-mono font-bold">
                {Array.from({ length: 10 }).map((_, digit) => (
                  <React.Fragment key={digit}>
                    {Array.from({ length: 7 }).map((_, col) => {
                      const charVal = rollNumber[col] || '';
                      const isMatch = charVal === digit.toString();
                      return (
                        <div
                          key={col}
                          className={`w-4 h-4 rounded-full border border-slate-700 mx-auto flex items-center justify-center cursor-pointer ${
                            isMatch
                              ? 'bg-slate-900 text-white font-black'
                              : 'bg-white text-slate-800 hover:bg-slate-200'
                          }`}
                        >
                          {digit}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Practice Toolbar (no-print) */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 my-4 p-3 bg-emerald-50 dark:bg-emerald-950/60 rounded-xl border border-emerald-200 dark:border-emerald-800 text-xs">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="font-bold text-emerald-900 dark:text-emerald-200">
                {language === 'np'
                  ? `अभ्यास उत्तरहरू भरिएका प्रश्न: ${Object.keys(answers).length} / ५०`
                  : `Online Practice Bubbled: ${Object.keys(answers).length} / 50 Questions`}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetPractice}
                className="inline-flex items-center gap-1 px-3 py-1 rounded bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{language === 'np' ? 'रिसेट गर्नुहोस्' : 'Reset Bubbles'}</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{language === 'np' ? 'प्रिन्ट OMR' : 'Print OMR Sheet'}</span>
              </button>
            </div>
          </div>

          {/* 50 Questions Grid (4 Columns of 12-13 questions) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4">
            {[
              Array.from({ length: 13 }, (_, i) => i + 1),
              Array.from({ length: 12 }, (_, i) => i + 14),
              Array.from({ length: 13 }, (_, i) => i + 26),
              Array.from({ length: 12 }, (_, i) => i + 39),
            ].map((colQuestions, colIdx) => (
              <div
                key={colIdx}
                className="border border-slate-300 dark:border-slate-800 rounded-lg p-2.5 space-y-2 bg-slate-50/50 dark:bg-slate-950/40"
              >
                <div className="text-[11px] font-black text-center text-slate-600 dark:text-slate-400 border-b border-slate-300 dark:border-slate-800 pb-1">
                  प्रश्न {colQuestions[0]} - {colQuestions[colQuestions.length - 1]}
                </div>

                {colQuestions.map((qNum) => (
                  <div key={qNum} className="flex items-center justify-between gap-1 text-xs">
                    <span className="font-mono font-bold w-6 text-right text-slate-700 dark:text-slate-300">
                      {qNum}.
                    </span>

                    <div className="flex items-center gap-1.5">
                      {['A', 'B', 'C', 'D'].map((opt) => {
                        const isFilled = answers[qNum] === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleOptionClick(qNum, opt)}
                            className={`w-5 h-5 rounded-full border border-slate-800 dark:border-slate-200 flex items-center justify-center font-mono text-[10px] font-bold transition-all cursor-pointer ${
                              isFilled
                                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950 font-black shadow-xs'
                                : 'bg-white text-slate-800 dark:bg-slate-800 dark:text-slate-200 hover:bg-slate-200'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Bottom Signatures Block */}
          <div className="pt-8 border-t-2 border-slate-900 dark:border-slate-100 grid grid-cols-2 gap-8 text-center text-xs font-bold mt-4">
            <div className="space-y-8">
              <div className="border-b-2 border-slate-800 dark:border-slate-200 w-3/4 mx-auto" />
              <p>परीक्षार्थीको दस्तखत (Candidate Signature)</p>
            </div>

            <div className="space-y-8">
              <div className="border-b-2 border-slate-800 dark:border-slate-200 w-3/4 mx-auto" />
              <p>केन्द्राध्यक्ष / निरीक्षकको दस्तखत (Invigilator Signature)</p>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. FREQUENTLY ASKED QUESTIONS (FAQ) SECTION (no-print) */}
        {/* ========================================================================= */}
        <section className="no-print bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {language === 'np' ? 'OMR शिट सम्बन्धी धेरै सोधिने प्रश्नहरू (FAQ)' : 'Frequently Asked Questions (FAQ)'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'np' ? 'शिक्षक सेवा आयोग परीक्षा तयारी' : 'TSC Exam Preparation Help'}
              </p>
            </div>
          </div>

          <div className="space-y-4 text-xs sm:text-sm">
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/80 space-y-1">
              <h3 className="font-bold text-slate-900 dark:text-white">
                {language === 'np'
                  ? 'प्रश्न: OMR शिटमा नीलो पेन प्रयोग गर्न पाइन्छ कि पाइँदैन?'
                  : 'Q: Can I use a blue pen on the OMR sheet?'}
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                {language === 'np'
                  ? 'उत्तर: पाइँदैन। शिक्षक सेवा आयोगले केवल कालो मसी भएको पेन (Black Gel or Ballpoint Pen) प्रयोग गर्न निर्देशन दिएको छ।'
                  : 'A: No. TSC explicitly mandates Black Ink Gel or Ballpoint Pens for proper optical reader scanning.'}
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/80 space-y-1">
              <h3 className="font-bold text-slate-900 dark:text-white">
                {language === 'np'
                  ? 'प्रश्न: यदि मैले प्रश्न सेट A/B/C/D को गोलो भर्न बिर्सिएँ भने के हुन्छ?'
                  : 'Q: What happens if I forget to shade the Question Set Code?'}
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                {language === 'np'
                  ? 'उत्तर: प्रश्नपत्र सेट कोड नजनाएमा वा गलत गोलो लगाएमा तपाईंको उत्तरपुस्तिका कम्प्युटरले रद्द गर्दछ र नतिजा प्रकाशित हुँदैन।'
                  : 'A: Your answer sheet will be automatically rejected during machine processing and no marks will be awarded.'}
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/80 space-y-1">
              <h3 className="font-bold text-slate-900 dark:text-white">
                {language === 'np'
                  ? 'प्रश्न: गलत उत्तर दिँदा कति अङ्क कट्टा हुन्छ?'
                  : 'Q: How much negative mark is deducted for wrong answers?'}
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                {language === 'np'
                  ? 'उत्तर: वस्तुगत (Objective) परीक्षामा गलत उत्तर दिएमा प्रत्येक गलत प्रश्न बापत २०% अङ्क (अर्थात ०.४ अङ्क) कट्टा हुन्छ।'
                  : 'A: A 20% negative mark deduction applies for wrong answers (0.4 marks deducted per incorrect answer).'}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
