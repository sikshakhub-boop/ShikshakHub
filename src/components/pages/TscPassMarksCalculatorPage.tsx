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
                <span>२०% नेगेटिभ मार्किङ नियम (०.४ अङ्क कट्टी)</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                {language === 'np' ? 'TSC प्रथम पत्र पास मार्क्स क्याल्कुलेटर (५० प्रश्न / १०० अङ्क)' : 'TSC First Paper Pass Marks Calculator'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
                शिक्षक सेवा आयोगको वस्तुगत ५० प्रश्नको २०% नेगेटिभ मार्किङ सहित यथार्थ अङ्क हिसाब गर्नुहोस्।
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
            <div className="space-y-5 bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">प्रश्न हल विवरण (Question Inputs)</h2>

              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span>सहि उत्तर संख्या (Correct Answers - २ अङ्क)</span>
                  <span className="text-emerald-600 font-extrabold">{correct} प्रश्न</span>
                </div>
                <input type="range" min="0" max="50" value={correct} onChange={(e) => setCorrect(Number(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span>गलत उत्तर संख्या (Wrong Answers - ०.४ कट्टी)</span>
                  <span className="text-rose-600 font-extrabold">{wrong} प्रश्न</span>
                </div>
                <input type="range" min="0" max={50 - correct} value={wrong} onChange={(e) => setWrong(Number(e.target.value))} className="w-full accent-rose-600 cursor-pointer" />
              </div>

              <p className="text-xs text-slate-500">
                नछुने प्रश्न: <strong>{unattempted} प्रश्न</strong> (कुनै अङ्क नकाटिने)
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-7 rounded-2xl shadow-xl flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs uppercase tracking-wider text-emerald-400 font-extrabold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>परीक्षा नतिजा प्रक्षेपण (Net Score)</span>
                </span>
                <div className="mt-4 text-4xl sm:text-5xl font-black text-emerald-400">
                  {netScore} <span className="text-lg text-white font-normal">/ १००</span>
                </div>

                <div className="mt-4">
                  {isPassed ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ✓ उत्तीर्ण (Passed - 50+ Marks)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-500/30">
                      ! अनुत्तीर्ण (Need minimum 50 marks)
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs text-slate-300 space-y-1">
                <p>सहि अङ्क: <strong>रु {grossScore} अङ्क</strong></p>
                <p className="text-rose-300">नेगेटिभ मार्किङ कट्टी: <strong>-{negativeDeduction} अङ्क</strong></p>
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
