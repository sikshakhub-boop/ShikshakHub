import React, { useState, useMemo } from 'react';
import {
  Wallet,
  Calculator,
  Check,
  Copy,
  Printer,
  ChevronDown,
  Info,
  Building2,
  FileText,
  CheckCircle2,
  HelpCircle,
  Award,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { TEACHER_SALARY_TIERS } from '../../data/resourcesData';

interface TeacherSalaryCalculatorPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

export const TeacherSalaryCalculatorPage: React.FC<TeacherSalaryCalculatorPageProps> = ({
  language,
  onNavigate,
}) => {
  const [selectedLevelKey, setSelectedLevelKey] = useState<'secondary' | 'lower_secondary' | 'primary'>('secondary');
  const [selectedRankKey, setSelectedRankKey] = useState<'first' | 'second' | 'third'>('third');
  const [gradeCount, setGradeCount] = useState<number>(3);
  const [remoteAllowanceType, setRemoteAllowanceType] = useState<number>(0);
  const [citDeduction, setCitDeduction] = useState<number>(2000);
  const [principalAllowance, setPrincipalAllowance] = useState<number>(0);
  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const currentLevelTier = useMemo(
    () => TEACHER_SALARY_TIERS.find((t) => t.levelKey === selectedLevelKey) || TEACHER_SALARY_TIERS[0],
    [selectedLevelKey]
  );
  const currentRankTier = useMemo(
    () => currentLevelTier.ranks.find((r) => r.rankKey === selectedRankKey) || currentLevelTier.ranks[2],
    [currentLevelTier, selectedRankKey]
  );

  const basicSalary = currentRankTier.baseSalary;
  const gradeRate = currentRankTier.gradeRate;
  const totalGradeAmount = gradeCount * gradeRate;
  const basicPlusGrade = basicSalary + totalGradeAmount;
  const dearnessAllowance = 2000;
  const grossSalary = basicPlusGrade + dearnessAllowance + remoteAllowanceType + principalAllowance;

  const pfDeduction = Math.round(basicSalary * 0.1);
  const insuranceDeduction = 400;
  const socialSecurityTax = Math.round(grossSalary > 50000 ? (grossSalary - 50000) * 0.01 + 417 : 417);
  const totalDeductions = pfDeduction + insuranceDeduction + citDeduction + socialSecurityTax;
  const netSalary = grossSalary - totalDeductions;

  const showCopyToast = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedNotification(label);
    setTimeout(() => setCopiedNotification(null), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const salarySlipText = `
=== शिक्षक मासिक तलब विवरण २०८१/८२ (SikshakHub) ===
तह: ${currentLevelTier.levelName} (${currentRankTier.rankName})
न्यूनतम सुरु तलब: रु ${basicSalary.toLocaleString()}
ग्रेड सङ्ख्या: ${gradeCount} (रु ${totalGradeAmount.toLocaleString()})
शुरु स्केल + ग्रेड: रु ${basicPlusGrade.toLocaleString()}
महंगी भत्ता: रु ${dearnessAllowance.toLocaleString()}
दुर्गम/प्र.अ. भत्ता: रु ${(remoteAllowanceType + principalAllowance).toLocaleString()}
-----------------------------------------------
कुल जम्मा तलब (Gross): रु ${grossSalary.toLocaleString()}
कट्टीहरू (PF + Insurance + CIT + Tax): रु ${totalDeductions.toLocaleString()}
-----------------------------------------------
खातामा आउने खुद तलब (Net Pay): रु ${netSalary.toLocaleString()}
`.trim();

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-900 dark:text-slate-100 font-sans">
      {/* Hero Banner Header */}
      <section className="bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Breadcrumb Navigation Bar */}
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
                {language === 'np' ? 'शिक्षक तलब क्याल्कुलेटर २०८१/८२' : 'Teacher Salary Calculator'}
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
                <span>नेपाल सरकार शिक्षक तलब स्केल २०८१/८२ (आधिकारिक)</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {language === 'np'
                  ? 'नेपालका सरकारी शिक्षकहरूको तलब क्याल्कुलेटर'
                  : 'Nepal Government Teacher Salary Calculator'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
                {language === 'np'
                  ? 'माध्यमिक, निम्न माध्यमिक र प्राथमिक तहका शिक्षकहरूको सुरु तलब, ग्रेड, महंगी भत्ता, सञ्चय कोष, CIT कट्टी र खुद तलब (Net Salary) हिसाब गर्नुहोस्।'
                  : 'Calculate base salary, grade increments, dearness allowance, provident fund, tax deductions, and net monthly take-home salary for Nepal teachers.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{language === 'np' ? 'तलब विवरण प्रिन्ट / PDF' : 'Print Salary Slip'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Tool Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                १. शिक्षक तलब र कट्टी गणना फारम (Salary Inputs)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                आफ्नो तह, श्रेणी, ग्रेड र कट्टी रकम छनोट गरी खुद मासिक तलब पत्ता लगाउनुहोस्
              </p>
            </div>
            <button
              onClick={() => showCopyToast(salarySlipText, 'slip')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-bold hover:bg-blue-100 transition-colors cursor-pointer"
            >
              {copiedNotification === 'slip' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copiedNotification === 'slip' ? 'तलब विवरण कपी भयो!' : 'तलब स्लिप कपी गर्नुहोस्'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Inputs */}
            <div className="lg:col-span-2 space-y-5 bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    शिक्षक तह (Teacher Level)
                  </label>
                  <select
                    value={selectedLevelKey}
                    onChange={(e) => setSelectedLevelKey(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 font-semibold"
                  >
                    <option value="secondary">माध्यमिक तह (Secondary Level 9-12)</option>
                    <option value="lower_secondary">निम्न माध्यमिक तह (Lower Secondary 6-8)</option>
                    <option value="primary">प्राथमिक तह (Primary Level 1-5)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    श्रेणी (Rank / Class)
                  </label>
                  <select
                    value={selectedRankKey}
                    onChange={(e) => setSelectedRankKey(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 font-semibold"
                  >
                    <option value="first">प्रथम श्रेणी (First Class / विशिष्ट)</option>
                    <option value="second">द्वितीय श्रेणी (Second Class)</option>
                    <option value="third">तृतीय श्रेणी (Third Class / प्रवेश तह)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      ग्रेड सङ्ख्या (Grade Increment)
                    </label>
                    <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                      {gradeCount} ग्रेड (रु {totalGradeAmount.toLocaleString()})
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="8"
                    value={gradeCount}
                    onChange={(e) => setGradeCount(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    स्थानीय / दुर्गम भत्ता (Remote Allowance)
                  </label>
                  <select
                    value={remoteAllowanceType}
                    onChange={(e) => setRemoteAllowanceType(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold"
                  >
                    <option value={0}>सुगम क्षेत्र (रु ०)</option>
                    <option value={1000}>मध्यम क्षेत्र (रु १,०००)</option>
                    <option value={2000}>दुर्गम क्षेत्र 'ख' (रु २,०००)</option>
                    <option value={3500}>अति दुर्गम क्षेत्र 'क' (रु ३,५००)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    नागरिक लगानी कोष (CIT Contribution)
                  </label>
                  <input
                    type="number"
                    step="500"
                    value={citDeduction}
                    onChange={(e) => setCitDeduction(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold"
                    placeholder="रु २०००"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    प्रधानाध्यापक / विशेष भत्ता (Headteacher)
                  </label>
                  <input
                    type="number"
                    step="500"
                    value={principalAllowance}
                    onChange={(e) => setPrincipalAllowance(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold"
                    placeholder="रु ०"
                  />
                </div>
              </div>
            </div>

            {/* Live Pay Slip Card */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 text-white p-6 sm:p-7 rounded-2xl shadow-xl border border-slate-800 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-xs uppercase tracking-wider text-emerald-400 font-extrabold flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span>मासिक खुद तलब (Net Salary)</span>
                  </span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-bold">
                    २०८१/८२
                  </span>
                </div>

                <div className="mt-4 text-4xl sm:text-5xl font-black text-emerald-400 tracking-tight">
                  रु {netSalary.toLocaleString()}
                </div>
                <p className="text-xs text-slate-300 mt-1">प्रत्येक महिना बैंक खातामा जम्मा हुने रकम</p>

                <div className="mt-6 space-y-2 text-xs text-slate-200 border-t border-white/10 pt-4 font-medium">
                  <div className="flex justify-between">
                    <span>न्यूनतम सुरु तलब:</span>
                    <span className="font-bold">रु {basicSalary.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>ग्रेड रकम ({gradeCount} वटा):</span>
                    <span className="font-bold">रु {totalGradeAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>महंगी भत्ता:</span>
                    <span className="font-bold">रु {dearnessAllowance.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-emerald-300 font-bold border-t border-white/10 pt-2">
                    <span>जम्मा तलब (Gross):</span>
                    <span>रु {grossSalary.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-rose-300 pt-1">
                    <span>जम्मा कट्टी (Deductions):</span>
                    <span>- रु {totalDeductions.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 text-[11px] text-slate-400 leading-snug">
                सञ्चय कोष (PF १०%): रु {pfDeduction.toLocaleString()} | बीमा: रु {insuranceDeduction} | CIT: रु {citDeduction.toLocaleString()}
              </div>
            </div>
          </div>
        </section>

        {/* Content Section 2: Official Salary Table 2081/82 */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                २. नेपाल सरकार शिक्षक तलब स्केल तालिका (Official Salary Table 2081/82)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                सबै तह र श्रेणीका शिक्षकहरूको सुरु तलब र ग्रेड दर
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-extrabold uppercase border-b-2 border-slate-300 dark:border-slate-700">
                  <th className="py-3 px-3">शिक्षक तह</th>
                  <th className="py-3 px-3">श्रेणी (Rank)</th>
                  <th className="py-3 px-3">सुरु तलब (Base)</th>
                  <th className="py-3 px-3">प्रति ग्रेड दर</th>
                  <th className="py-3 px-3">अधिकतम ग्रेड सङ्ख्या</th>
                  <th className="py-3 px-3">अधिकतम ग्रेड रकम</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-semibold text-slate-800 dark:text-slate-200">
                {TEACHER_SALARY_TIERS.flatMap((level) =>
                  level.ranks.map((rank) => (
                    <tr key={`${level.levelKey}-${rank.rankKey}`} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="py-3 px-3 font-bold">{level.levelName}</td>
                      <td className="py-3 px-3">{rank.rankName}</td>
                      <td className="py-3 px-3 font-bold text-emerald-700 dark:text-emerald-400">रु {rank.baseSalary.toLocaleString()}</td>
                      <td className="py-3 px-3">रु {rank.gradeRate.toLocaleString()}</td>
                      <td className="py-3 px-3 font-bold">{rank.maxGrades} वटा</td>
                      <td className="py-3 px-3">रु {(rank.gradeRate * rank.maxGrades).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Content Section 3: Educational Rules & Guides */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
              <Info className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                ३. शिक्षक तलब allowance र कट्टी सम्बन्धी महत्वपूर्ण जानकारी
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                शिक्षक सेवा नियमावली र अर्थ मन्त्रालयको नियम अनुसार
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>कर्मचारी सञ्चय कोष (Provident Fund - १०%)</span>
              </h3>
              <p>
                सरकारी तथा सामुदायिक विद्यालयका शिक्षकहरूको सुरु तलबको १० प्रतिशत रकम कर्मचारी सञ्चय कोषमा कट्टा हुन्छ। उत्ति नै रकम (१०%) सरकारले थप गरी शिक्षकको कोषमा जम्मा गरिदिन्छ।
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>महंगी भत्ता (Dearness Allowance - रु २,०००)</span>
              </h3>
              <p>
                नेपाल सरकारले सबै स्थायी तथा राहत शिक्षकहरूलाई मासिक रु २,००० एकमुष्ट महंगी भत्ता प्रदान गर्दै आएको छ।
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>चाडपर्व खर्च (Dashain Bonus - १ महिनाको तलब)</span>
              </h3>
              <p>
                प्रत्येक वर्ष बडादशैँको अवसरमा शिक्षकहरूले १ महिनाको सुरु तलब र ग्रेड बराबरको रकम चाडपर्व खर्च बापत प्राप्त गर्दछन्।
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>नागरिक लगानी कोष (CIT Tax Benefit)</span>
              </h3>
              <p>
                शिक्षकहरूले आफ्नो इच्छा अनुसार CIT मा बचत गर्न सक्दछन्। यसरी बचत गरिएको रकममा वार्षिक रु ३ लाखसम्म आयकर छुटको सुविधा पाइन्छ।
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
