import React, { useState } from 'react';
import { Calendar, Printer, Sparkles, CheckCircle2 } from 'lucide-react';
import { Language } from '../../data/translations';
import { ToolsInternalNav } from '../ToolsInternalNav';

interface NepaliAgeCalculatorPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

export const NepaliAgeCalculatorPage: React.FC<NepaliAgeCalculatorPageProps> = ({
  language,
  onNavigate,
}) => {
  const [birthYearBs, setBirthYearBs] = useState<number>(2055);
  const [birthMonthBs, setBirthMonthBs] = useState<number>(6);
  const [birthDayBs, setBirthDayBs] = useState<number>(15);

  const currentYearBs = 2081;
  const currentMonthBs = 12;
  const currentDayBs = 15;

  let years = currentYearBs - birthYearBs;
  let months = currentMonthBs - birthMonthBs;
  let days = currentDayBs - birthDayBs;

  if (days < 0) {
    months -= 1;
    days += 30;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const isTscEligible = years >= 18 && years <= 40;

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
              <span className="text-emerald-400 font-bold">{language === 'np' ? 'नेपाली उमेर क्याल्कुलेटर' : 'Nepali BS Age Calculator'}</span>
            </nav>
            <button onClick={() => onNavigate('tools')} className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 cursor-pointer">
              ← {language === 'np' ? 'सबै औजारहरूमा फर्कनुहोस्' : 'Back to All Tools'}
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-3">
                <Calendar className="w-4 h-4" />
                <span>नेपाली विक्रम संवत् (BS) मापदण्ड</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                {language === 'np' ? 'नेपाली उमेर क्याल्कुलेटर (Nepali BS Age Calculator)' : 'Nepali BS Age Calculator'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
                शिक्षक सेवा आयोग, लोकसेवा र निजामती परीक्षाका लागि जन्ममिति अनुसार यथार्थ उमेर गणना।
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
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">जन्ममिति छान्नुहोस् (Birth Date BS)</h2>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">वर्ष (Year)</label>
                  <input type="number" min="2000" max="2081" value={birthYearBs} onChange={(e) => setBirthYearBs(Number(e.target.value))} className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border rounded-xl font-bold" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">महिना (Month)</label>
                  <input type="number" min="1" max="12" value={birthMonthBs} onChange={(e) => setBirthMonthBs(Number(e.target.value))} className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border rounded-xl font-bold" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">दिन (Day)</label>
                  <input type="number" min="1" max="32" value={birthDayBs} onChange={(e) => setBirthDayBs(Number(e.target.value))} className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border rounded-xl font-bold" />
                </div>
              </div>

              <p className="text-xs text-slate-500 pt-2">
                आजको मिति: <strong>२०८१ चैत १५ गते (2081/12/15 BS)</strong>
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-7 rounded-2xl shadow-xl flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs uppercase tracking-wider text-emerald-400 font-extrabold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>गणना गरिएको उमेर (Calculated Age)</span>
                </span>
                <div className="mt-4 text-3xl sm:text-4xl font-black text-emerald-400">
                  {years} वर्ष, {months} महिना, {days} दिन
                </div>
                <div className="mt-4 pt-3 border-t border-white/20">
                  {isTscEligible ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      ✓ शिक्षक सेवा आयोगका लागि उमेर योग्य (१८ देखि ४० वर्षभित्र)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold">
                      ! खुला पदपूर्तिका लागि उमेर सीमा बाहिर
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Internal Cross-Linking to Other Tools */}
        <ToolsInternalNav currentToolId="age-calculator" language={language} />
      </div>
    </div>
  );
};
