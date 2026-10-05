import React, { useState } from 'react';
import { FileText, Printer, Copy, Check, Sparkles } from 'lucide-react';
import { Language } from '../../data/translations';
import { ToolsInternalNav } from '../ToolsInternalNav';

interface LessonPlanGeneratorPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

export const LessonPlanGeneratorPage: React.FC<LessonPlanGeneratorPageProps> = ({
  language,
  onNavigate,
}) => {
  const [subject, setSubject] = useState('नेपाली');
  const [grade, setGrade] = useState('कक्षा ९');
  const [topic, setTopic] = useState('हाम्रो संस्कृति (पाठ १)');
  const [period, setGradePeriod] = useState('तेस्रो घण्टी (४५ मिनेट)');
  const [objectives, setObjectives] = useState('पाठ पढेर शब्दभण्डार र विषयवस्तु बुझी आफ्ना शब्दमा वर्णन गर्न सक्नेछन्।');
  const [materials, setMaterials] = useState('पाठ्यपुस्तक, चित्र कार्ड, शब्दपत्ति, ह्वाइटबोर्ड र मार्कर।');
  const [copied, setCopied] = useState(false);

  const lessonPlanText = `
=== दैनिक पाठ योजना (Daily Lesson Plan) ===
विषय: ${subject} | कक्षा: ${grade} | समय: ${period}
पाठ/शीर्षक: ${topic}
--------------------------------------------------
१. विशिष्ट उद्देश्यहरू (Specific Objectives):
   - ${objectives}

२. शैक्षिक सामग्रीहरू (Teaching Materials):
   - ${materials}

३. शिक्षण-सिकाइ क्रियाकलाप (Teaching Learning Activities):
   - प्रवेश/पुनरावलोकन (५ मिनेट): अघिल्लो पाठका आधारमा उत्प्रेरणा जगाउने।
   - प्रस्तुतीकरण (२५ मिनेट): पाठको सस्वर वाचन, व्याख्या र समूह कार्य गराउने।
   - अभ्यास र पृष्ठपोषण (१० मिनेट): विद्यार्थीबाट प्रश्न उत्तर गराउने।

४. मूल्यांकन (Evaluation - ५ मिनेट):
   - पाठका मुख्य बुँदा सोध्ने र प्रतिक्रिया लिने।
`.trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(lessonPlanText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-900 dark:text-slate-100 font-sans">
      <section className="bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <button onClick={() => onNavigate('home')} className="hover:underline text-slate-300 cursor-pointer">
                {language === 'np' ? 'गृहपृष्ठ' : 'Home'}
              </button>
              <span>/</span>
              <button onClick={() => onNavigate('tools')} className="hover:underline text-slate-300 cursor-pointer">
                {language === 'np' ? 'निःशुल्क औजारहरू' : 'Free Tools'}
              </button>
              <span>/</span>
              <span className="text-emerald-400 font-bold">{language === 'np' ? 'दैनिक पाठ योजना ढाँचा' : 'Lesson Plan Generator'}</span>
            </nav>
            <button onClick={() => onNavigate('tools')} className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 cursor-pointer">
              ← {language === 'np' ? 'सबै औजारहरूमा फर्कनुहोस्' : 'Back to All Tools'}
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-3">
                <FileText className="w-4 h-4" />
                <span>CDC पाठ्यक्रम ढाँचा अनुकूल</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                {language === 'np' ? 'डिजिटल दैनिक पाठ योजना ढाँचा (Lesson Plan)' : 'Daily Lesson Plan Template Generator'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
                शिक्षकहरूका लागि कक्षाकोठामा प्रयोग हुने स्तरीय पाठ योजना सहजै तयार गरी प्रिन्ट वा कपी गर्नुहोस्।
              </p>
            </div>
            <button onClick={() => window.print()} className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-lg cursor-pointer shrink-0">
              <Printer className="w-4 h-4 inline mr-2" />
              <span>प्रिन्ट / PDF</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4 bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">पाठ योजना विवरण (Lesson Details)</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">विषय (Subject)</label>
                  <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">कक्षा (Grade)</label>
                  <input type="text" value={grade} onChange={(e) => setGrade(e.target.value)} className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">पाठको शीर्षक (Topic)</label>
                <input type="text" value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">विशिष्ट उद्देश्य (Specific Objectives)</label>
                <textarea rows={2} value={objectives} onChange={(e) => setObjectives(e.target.value)} className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">शैक्षिक सामग्री (Teaching Materials)</label>
                <textarea rows={2} value={materials} onChange={(e) => setMaterials(e.target.value)} className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
              </div>
            </div>

            <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-xs uppercase font-extrabold text-emerald-400 flex items-center gap-1">
                    <Sparkles className="w-4 h-4" />
                    <span>पाठ योजना आउटपुट</span>
                  </span>
                  <button onClick={handleCopy} className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-xs font-bold cursor-pointer">
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'कपी भयो!' : 'कपी गर्नुस्'}</span>
                  </button>
                </div>
                <pre className="mt-4 text-xs font-mono text-emerald-300 leading-relaxed whitespace-pre-wrap">
                  {lessonPlanText}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Internal Cross-Linking to Other Tools */}
        <ToolsInternalNav currentToolId="lesson-plan" language={language} />
      </div>
    </div>
  );
};
