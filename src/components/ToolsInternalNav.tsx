import React from 'react';
import {
  Wallet,
  GraduationCap,
  Building2,
  TrendingUp,
  Calculator,
  FileText,
  Calendar,
  Target,
  ArrowRight,
  Award,
  BookOpen,
} from 'lucide-react';
import { getToolPath } from '../data/freeToolsData';

interface ToolsInternalNavProps {
  currentToolId?: string;
  language?: 'np' | 'en';
}

const TOOLS_LIST = [
  { id: 'salary', nameNp: 'शिक्षक तलब क्याल्कुलेटर', nameEn: 'Teacher Salary Calculator', icon: Wallet },
  { id: 'license-eligibility', nameNp: 'शिक्षक लाइसेन्स योग्यता जाँचर', nameEn: 'TSC License Eligibility', icon: GraduationCap },
  { id: 'shikshak-nirdeshika', nameNp: 'शिक्षक निर्देशिका', nameEn: 'Teacher Guide Directory', icon: BookOpen },
  { id: 'edcu', nameNp: 'EDCU ७७ जिल्ला निर्देशिका', nameEn: 'EDCU 77 District Directory', icon: Building2 },
  { id: 'tpd', nameNp: 'TPD तालिम निर्देशिका', nameEn: 'TPD Training Directory', icon: Award },
  { id: 'specification-grid', nameNp: 'विशिष्टीकरण तालिका निर्देशिका', nameEn: 'Specification Grid Directory', icon: FileText },
  { id: 'pension', nameNp: 'पेन्सन तथा उपदान हिसाब', nameEn: 'Teacher Pension Estimator', icon: TrendingUp },
  { id: 'gpa', nameNp: 'अक्षराङ्कन GPA क्याल्कुलेटर', nameEn: 'Letter Grading GPA Calculator', icon: Calculator },
  { id: 'lesson-plan', nameNp: 'दैनिक पाठ योजना ढाँचा', nameEn: 'Daily Lesson Plan Generator', icon: FileText },
  { id: 'age-calculator', nameNp: 'नेपाली उमेर क्याल्कुलेटर', nameEn: 'Nepali BS Age Calculator', icon: Calendar },
  { id: 'pass-marks', nameNp: 'प्रथम पत्र पास मार्क्स क्याल्कुलेटर', nameEn: 'TSC Pass Marks Calculator', icon: Target },
];

export const ToolsInternalNav: React.FC<ToolsInternalNavProps> = ({ currentToolId, language = 'np' }) => {
  const filteredTools = TOOLS_LIST.filter((t) => t.id !== currentToolId);

  return (
    <section className="mt-12 bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
            {language === 'np' ? 'अन्य निःशुल्क शिक्षक औजारहरू (Related Free Tools)' : 'Explore Related Free Tools'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {language === 'np' ? 'शिक्षक सेवा, तलब, पेन्सन र कक्षाकोठा व्यवस्थापनका अन्य उपयोगी उपकरणहरू' : 'More tools for Nepal teachers, schools, and students'}
          </p>
        </div>
        <a
          href="/free-tools"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors shrink-0"
        >
          <span>{language === 'np' ? 'सबै औजारहरू हेर्नुहोस्' : 'All Free Tools'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {filteredTools.map((tool) => {
          const IconComponent = tool.icon;
          const href = getToolPath(tool.id);
          return (
            <a
              key={tool.id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 border border-slate-200/80 dark:border-slate-700/80 hover:border-emerald-300 transition-all flex flex-col justify-between"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform shadow-2xs">
                  <IconComponent className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors line-clamp-1">
                  {language === 'np' ? tool.nameNp : tool.nameEn}
                </h4>
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] font-bold text-slate-500 group-hover:text-emerald-600">
                <span>{language === 'np' ? 'खोल्नुहोस्' : 'Open Tool'}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};
