import React, { useState } from 'react';
import { Calculator, Printer, Sparkles, Plus, Trash2, HelpCircle } from 'lucide-react';
import { Language } from '../../data/translations';
import { ToolsInternalNav } from '../ToolsInternalNav';

interface SubjectRow {
  id: string;
  name: string;
  creditHour: number;
  gradePoint: number;
}

interface GpaCalculatorPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

export const GpaCalculatorPage: React.FC<GpaCalculatorPageProps> = ({ language, onNavigate }) => {
  const [subjects, setSubjects] = useState<SubjectRow[]>([
    { id: '1', name: 'नेपाली (Nepali)', creditHour: 4, gradePoint: 3.6 },
    { id: '2', name: 'अंग्रेजी (English)', creditHour: 4, gradePoint: 3.2 },
    { id: '3', name: 'गणित (Mathematics)', creditHour: 5, gradePoint: 4.0 },
    { id: '4', name: 'विज्ञान (Science & Tech)', creditHour: 5, gradePoint: 3.6 },
    { id: '5', name: 'सामाजिक अध्ययन (Social Studies)', creditHour: 4, gradePoint: 3.2 },
  ]);

  const addSubject = () => {
    setSubjects((prev) => [
      ...prev,
      { id: Date.now().toString(), name: `विषय ${prev.length + 1}`, creditHour: 4, gradePoint: 3.2 },
    ]);
  };

  const removeSubject = (id: string) => {
    if (subjects.length > 1) {
      setSubjects((prev) => prev.filter((s) => s.id !== id));
    }
  };

  const updateSubject = (id: string, field: keyof SubjectRow, value: any) => {
    setSubjects((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const totalCreditHours = subjects.reduce((acc, s) => acc + Number(s.creditHour || 0), 0);
  const totalGradePoints = subjects.reduce(
    (acc, s) => acc + Number(s.creditHour || 0) * Number(s.gradePoint || 0),
    0
  );
  const calculatedGpa = totalCreditHours > 0 ? (totalGradePoints / totalCreditHours).toFixed(2) : '0.00';

  let letterGrade = 'NG';
  const gpaNum = Number(calculatedGpa);
  if (gpaNum >= 3.6) letterGrade = 'A+ (Outstanding)';
  else if (gpaNum >= 3.2) letterGrade = 'A (Excellent)';
  else if (gpaNum >= 2.8) letterGrade = 'B+ (Very Good)';
  else if (gpaNum >= 2.4) letterGrade = 'B (Good)';
  else if (gpaNum >= 2.0) letterGrade = 'C+ (Satisfactory)';
  else if (gpaNum >= 1.6) letterGrade = 'C (Acceptable)';

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-900 dark:text-slate-100 font-sans">
      <section className="bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <button onClick={() => onNavigate('home')} className="hover:underline text-slate-300 hover:text-white cursor-pointer">
                {language === 'np' ? 'गृहपृष्ठ' : 'Home'}
              </button>
              <span>/</span>
              <button onClick={() => onNavigate('tools')} className="hover:underline text-slate-300 hover:text-white cursor-pointer">
                {language === 'np' ? 'निःशुल्क औजारहरू' : 'Free Tools'}
              </button>
              <span>/</span>
              <span className="text-emerald-400 font-bold">{language === 'np' ? 'अक्षराङ्कन GPA क्याल्कुलेटर' : 'GPA Calculator'}</span>
            </nav>
            <button onClick={() => onNavigate('tools')} className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 cursor-pointer">
              ← {language === 'np' ? 'सबै औजारहरूमा फर्कनुहोस्' : 'Back to All Tools'}
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-3">
                <Calculator className="w-4 h-4" />
                <span>CDC लेटर ग्रेडिङ निर्देशिका २०७८</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                {language === 'np' ? 'अक्षराङ्कन पद्धति GPA क्याल्कुलेटर (Grade 1-12)' : 'Nepal Letter Grading GPA Calculator'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
                SEE, कक्षा ११ र १२ का विद्यार्थी तथा शिक्षकहरूका लागि नयाँ अक्षराङ्कन निर्देशिका अनुसारको GPA गणना।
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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">विषयगत ग्रेड प्रविष्टि (Subject Grades)</h2>
                <button onClick={addSubject} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer">
                  <Plus className="w-4 h-4" />
                  <span>विषय थप्नुहोस्</span>
                </button>
              </div>

              <div className="space-y-3">
                {subjects.map((sub) => (
                  <div key={sub.id} className="flex flex-wrap items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                    <input
                      type="text"
                      value={sub.name}
                      onChange={(e) => updateSubject(sub.id, 'name', e.target.value)}
                      className="flex-1 min-w-[150px] px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold"
                    />
                    <select
                      value={sub.creditHour}
                      onChange={(e) => updateSubject(sub.id, 'creditHour', Number(e.target.value))}
                      className="px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold"
                    >
                      <option value={5}>क्र.आ. ५</option>
                      <option value={4}>क्र.आ. ४</option>
                      <option value={3}>क्र.आ. ३</option>
                      <option value={2}>क्र.आ. २</option>
                    </select>
                    <select
                      value={sub.gradePoint}
                      onChange={(e) => updateSubject(sub.id, 'gradePoint', Number(e.target.value))}
                      className="px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold"
                    >
                      <option value={4.0}>A+ (4.0)</option>
                      <option value={3.6}>A (3.6)</option>
                      <option value={3.2}>B+ (3.2)</option>
                      <option value={2.8}>B (2.8)</option>
                      <option value={2.4}>C+ (2.4)</option>
                      <option value={2.0}>C (2.0)</option>
                      <option value={1.6}>D (1.6)</option>
                      <option value={0}>NG (0.0)</option>
                    </select>
                    <button onClick={() => removeSubject(sub.id)} className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-teal-950 text-white p-7 rounded-2xl shadow-xl flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs uppercase tracking-wider text-emerald-400 font-extrabold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>अन्तिम नतिजा (Final GPA)</span>
                </span>
                <div className="text-5xl font-black text-emerald-400 mt-4 tracking-tight">
                  {calculatedGpa}
                </div>
                <div className="mt-2 text-sm font-bold text-slate-200">
                  ग्रेड: <span className="text-emerald-300 font-extrabold">{letterGrade}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs text-slate-300 space-y-1">
                <p>कुल क्रेडिट आवर: <strong>{totalCreditHours}</strong></p>
                <p>जम्मा ग्रेड प्वाइन्ट: <strong>{totalGradePoints.toFixed(1)}</strong></p>
              </div>
            </div>
          </div>
        </section>

        {/* Internal Cross-Linking to Other Tools */}
        <ToolsInternalNav currentToolId="gpa" language={language} />
      </div>
    </div>
  );
};
