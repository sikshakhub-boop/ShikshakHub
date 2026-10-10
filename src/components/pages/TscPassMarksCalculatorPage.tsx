import React, { useState } from 'react';
import { Target, Printer, Sparkles, CheckCircle2 } from 'lucide-react';
import { Language } from '../../data/translations';
import { ToolsInternalNav } from '../ToolsInternalNav';

interface TscPassMarksCalculatorPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

export const TscPassMarksCalculatorPage: React.FC<TscPassMarksCalculatorPageProps> = ({
  language,
  onNavigate,
}) => {
  const [correct, setCorrect] = useState<number>(30);
  const [wrong, setWrong] = useState<number>(10);

  const totalQuestions = 50;
  const unattempted = Math.max(0, totalQuestions - correct - wrong);
  const grossScore = correct * 2;
  const negativeDeduction = Number((wrong * 0.4).toFixed(1));
  const netScore = Number((grossScore - negativeDeduction).toFixed(1));
  const isPassed = netScore >= 50;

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
              <span className="text-emerald-400 font-bold">{language === 'np' ? 'TSC प्रथम पत्र पास मार्क्स क्याल्कुलेटर' : 'TSC First Paper Calculator'}</span>
            </nav>
            <button onClick={() => onNavigate('tools')} className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 cursor-pointer">
              ← {language === 'np' ? 'सबै औजारहरूमा फर्कनुहोस्' : 'Back to All Tools'}
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-3">
                <Target className="w-4 h-4" />
                <span>{language === 'np' ? '२०% ऋणात्मक अंक कट्टी नियम (०.४ अङ्क कट्टी)' : '20% Negative Marking Penalty (0.4 Marks)'}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                {language === 'np' ? 'शिक्षक सेवा आयोग प्रथम पत्र उत्तीर्णाङ्क क्याल्कुलेटर' : 'TSC First Paper Pass Marks Calculator'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
                {language === 'np'
                  ? 'शिक्षक सेवा आयोगको वस्तुगत ५० प्रश्नको २०% ऋणात्मक अंक कट्टी सहित यथार्थ प्राप्ताङ्क हिसाब गर्नुहोस्।'
                  : 'Calculate your exact net score for 50 objective questions with 20% negative marking deduction.'}
              </p>
            </div>
            <button onClick={() => window.print()} className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-lg cursor-pointer shrink-0">
              <Printer className="w-4 h-4 inline mr-2" />
              <span>{language === 'np' ? 'प्रिन्ट गर्नुहोस्' : 'Print / Save PDF'}</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-5 bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'np' ? 'प्रश्न हल विवरण' : 'Question Attempt Inputs'}
              </h2>

              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span>{language === 'np' ? 'सही उत्तर संख्या (प्रत्येक २ अङ्क)' : 'Correct Answers (2 Marks Each)'}</span>
                  <span className="text-emerald-600 font-extrabold">{correct} {language === 'np' ? 'प्रश्न' : 'Questions'}</span>
                </div>
                <input type="range" min="0" max="50" value={correct} onChange={(e) => setCorrect(Number(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span>{language === 'np' ? 'गलत उत्तर संख्या (प्रत्येक ०.४ कट्टी)' : 'Wrong Answers (0.4 Marks Penalty)'}</span>
                  <span className="text-rose-600 font-extrabold">{wrong} {language === 'np' ? 'प्रश्न' : 'Questions'}</span>
                </div>
                <input type="range" min="0" max={50 - correct} value={wrong} onChange={(e) => setWrong(Number(e.target.value))} className="w-full accent-rose-600 cursor-pointer" />
              </div>

              <p className="text-xs text-slate-500">
                {language === 'np' ? 'नछोएका प्रश्न:' : 'Unattempted Questions:'} <strong>{unattempted} {language === 'np' ? 'प्रश्न' : 'Questions'}</strong> ({language === 'np' ? 'कुनै अङ्क नकाटिने' : 'No marks deducted'})
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-7 rounded-2xl shadow-xl flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs uppercase tracking-wider text-emerald-400 font-extrabold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>{language === 'np' ? 'परीक्षा नतिजा प्रक्षेपण' : 'Net Score Projection'}</span>
                </span>
                <div className="mt-4 text-4xl sm:text-5xl font-black text-emerald-400">
                  {netScore} <span className="text-lg text-white font-normal">/ १००</span>
                </div>

                <div className="mt-4">
                  {isPassed ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      {language === 'np' ? '✓ उत्तीर्ण (न्यूनतम ५० अङ्क प्राप्त)' : '✓ Passed (Minimum 50 Marks Reached)'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-500/30">
                      {language === 'np' ? '! अनुत्तीर्ण (न्यूनतम ५० अङ्क आवश्यक)' : '! Not Passed (Minimum 50 Marks Required)'}
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs text-slate-300 space-y-1">
                <p>{language === 'np' ? 'सहि उत्तर बापत अङ्क:' : 'Gross Score:'} <strong>{grossScore} {language === 'np' ? 'अङ्क' : 'marks'}</strong></p>
                <p className="text-rose-300">{language === 'np' ? 'ऋणात्मक कट्टी:' : 'Negative Deduction:'} <strong>-{negativeDeduction} {language === 'np' ? 'अङ्क' : 'marks'}</strong></p>
              </div>
            </div>
          </div>
        </section>

        {/* Internal Cross-Linking to Other Tools */}
        <ToolsInternalNav currentToolId="pass-marks" language={language} />
      </div>
    </div>
  );
};
