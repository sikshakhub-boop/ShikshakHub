import React, { useState } from 'react';
import {
  Wallet,
  Calculator,
  Printer,
  Info,
  CheckCircle2,
  Sparkles,
  Award,
  HelpCircle,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { ToolsInternalNav } from '../ToolsInternalNav';

interface TeacherPensionCalculatorPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

export const TeacherPensionCalculatorPage: React.FC<TeacherPensionCalculatorPageProps> = ({
  language,
  onNavigate,
}) => {
  const [serviceYears, setServiceYears] = useState<number>(25);
  const [lastBasicSalary, setLastBasicSalary] = useState<number>(43680);
  const [gradeAmount, setGradeAmount] = useState<number>(2620);

  const totalLastSalary = lastBasicSalary + gradeAmount;
  const isEligibleForPension = serviceYears >= 20;

  // Formula: (जम्मा अन्तिम तलब × सेवा वर्ष) / ५०
  const monthlyPension = isEligibleForPension
    ? Math.round((totalLastSalary * serviceYears) / 50)
    : 0;

  // Gratuity if service < 20 years
  // 5-10 yrs: 1/2 month salary per year
  // 10-15 yrs: 1 month salary per year
  // 15-20 yrs: 1.5 month salary per year
  let gratuityMultiplier = 0;
  if (serviceYears >= 5 && serviceYears < 10) gratuityMultiplier = 0.5;
  else if (serviceYears >= 10 && serviceYears < 15) gratuityMultiplier = 1.0;
  else if (serviceYears >= 15 && serviceYears < 20) gratuityMultiplier = 1.5;

  const totalGratuity = !isEligibleForPension
    ? Math.round(totalLastSalary * serviceYears * gratuityMultiplier)
    : 0;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-900 dark:text-slate-100 font-sans">
      <section className="bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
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
              <span className="text-emerald-400 font-bold">
                {language === 'np' ? 'शिक्षक पेन्सन तथा उपदान हिसाब' : 'Teacher Pension Estimator'}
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
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-3">
                <Wallet className="w-4 h-4" />
                <span>शिक्षा नियमावली २०५९ बमोजिम पेन्सन सूत्र</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {language === 'np'
                  ? 'शिक्षक पेन्सन तथा उपदान क्याल्कुलेटर'
                  : 'Teacher Pension & Gratuity Calculator'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
                {language === 'np'
                  ? 'स्थायी सेवा अवधि र अन्तिम खाईपाइ आएको तलबका आधारमा मासिक निवृत्तिभरण वा एकमुष्ट उपदान हिसाब गर्नुहोस्।'
                  : 'Calculate monthly retirement pension or lump-sum gratuity based on permanent service duration and final salary.'}
              </p>
            </div>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/30 transition-all cursor-pointer shrink-0"
            >
              <Printer className="w-4 h-4" />
              <span>{language === 'np' ? 'पेन्सन विवरण प्रिन्ट गर्नुहोस्' : 'Print Calculation'}</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-5 bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'np' ? 'पेन्सन गणना विवरण' : 'Pension Calculation Inputs'}
              </h2>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  {language === 'np' ? 'जम्मा स्थायी सेवा वर्ष' : 'Total Permanent Service Years'}
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="1"
                    max="40"
                    value={serviceYears}
                    onChange={(e) => setServiceYears(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                  <span className="text-sm font-extrabold px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded-lg">
                    {serviceYears} {language === 'np' ? 'वर्ष' : 'Years'}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  {language === 'np' ? 'अन्तिम महिनाको सुरु तलब' : 'Last Basic Salary'}
                </label>
                <input
                  type="number"
                  step="500"
                  value={lastBasicSalary}
                  onChange={(e) => setLastBasicSalary(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  {language === 'np' ? 'अन्तिम महिनाको ग्रेड रकम' : 'Grade Amount'}
                </label>
                <input
                  type="number"
                  step="100"
                  value={gradeAmount}
                  onChange={(e) => setGradeAmount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold"
                />
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-7 rounded-2xl shadow-xl flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs uppercase tracking-wider text-emerald-400 font-extrabold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>{language === 'np' ? 'पेन्सन तथा उपदान नतिजा' : 'Pension & Gratuity Calculation'}</span>
                </span>

                {isEligibleForPension ? (
                  <div className="mt-4 space-y-2">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                      {language === 'np' ? '✓ मासिक पेन्सनका लागि योग्य (२० वर्षभन्दा बढी)' : '✓ Eligible for Monthly Pension (20+ Years)'}
                    </span>
                    <div className="text-4xl sm:text-5xl font-black text-emerald-400 mt-2">
                      रु {monthlyPension.toLocaleString()}
                    </div>
                    <p className="text-xs text-slate-300">
                      {language === 'np'
                        ? 'प्रस्तावित मासिक पेन्सन रकम (सूत्र: [खाईपाइ आएको तलब × सेवा वर्ष] ÷ ५०)'
                        : 'Proposed Monthly Pension (Formula: [Total Salary × Service Years] / 50)'}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 space-y-2">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                      {language === 'np' ? '! उपदान बापत एकमुष्ट रकम' : '! Lump-sum Gratuity Amount'}
                    </span>
                    <div className="text-4xl font-black text-amber-400 mt-2">
                      रु {totalGratuity.toLocaleString()}
                    </div>
                    <p className="text-xs text-slate-300">
                      {language === 'np'
                        ? '२० वर्ष सेवा नपुगेको अवस्थामा एकमुष्ट पाइने उपदान रकम'
                        : 'Lump-sum gratuity for service under 20 years'}
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-white/10 text-xs text-slate-300 space-y-1">
                <p>कुल खाईपाइ आएको अन्तिम तलब: <strong>रु {totalLastSalary.toLocaleString()}</strong></p>
                <p>स्थायी सेवा अवधि: <strong>{serviceYears} वर्ष</strong></p>
              </div>
            </div>
          </div>
        </section>

        {/* Internal Cross-Linking to Other Tools */}
        <ToolsInternalNav currentToolId="pension" language={language} />
      </div>
    </div>
  );
};
