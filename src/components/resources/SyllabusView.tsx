import React, { useState, useMemo } from 'react';
import { CDC_CURRICULUM_DATABASE, CDCCurriculumItem } from '../../data/cdcCurriculumData';
import { SyllabusLmsView } from './SyllabusLmsView';
import {
  Search,
  ChevronDown,
  X,
  BookOpen
} from 'lucide-react';

interface SyllabusViewProps {
  language?: 'np' | 'en';
  onToast: (msg: string) => void;
  activeItem?: CDCCurriculumItem | null;
  onSelectSyllabus?: (item: CDCCurriculumItem | null) => void;
}

// Convert English numbers to Devanagari numerals
const toDevanagari = (num: number | string): string => {
  const nepaliDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  return String(num).replace(/\d/g, (d) => nepaliDigits[parseInt(d, 10)] || d);
};

// Normalize clean subject name for cards and dropdowns
export const getCleanSubjectName = (subject: string): string => {
  if (subject.includes('नेपाली')) return 'नेपाली';
  if (subject.toLowerCase().includes('english') || subject.includes('अंग्रेजी')) return 'अंग्रेजी';
  if (subject.includes('हाम्रो सेरोफेरो')) return 'हाम्रो सेरोफेरो';
  if (subject.includes('ऐच्छिक गणित') || subject.toLowerCase().includes('opt. math')) return 'ऐच्छिक गणित';
  if (subject.includes('गणित') || subject.toLowerCase().includes('math')) return 'गणित';
  if (subject.includes('विज्ञान तथा प्रविधि') || subject.includes('विज्ञान')) return 'विज्ञान तथा प्रविधि';
  if (subject.includes('सामाजिक अध्ययन') || subject.includes('सामाजिक')) return 'सामाजिक अध्ययन';
  if (subject.includes('स्वास्थ्य') || subject.includes('शारीरिक')) return 'स्वास्थ्य तथा शारीरिक';
  if (subject.toLowerCase().includes('physics') || subject.includes('भौतिक')) return 'भौतिकशास्त्र';
  if (subject.toLowerCase().includes('chemistry') || subject.includes('रसायन')) return 'रसायनशास्त्र';
  if (subject.toLowerCase().includes('biology') || subject.includes('जीवविज्ञान')) return 'जीवविज्ञान';
  if (subject.toLowerCase().includes('account') || subject.includes('लेखा')) return 'लेखाविधि';
  if (subject.toLowerCase().includes('economics') || subject.includes('अर्थशास्त्र')) return 'अर्थशास्त्र';
  if (subject.includes('कम्प्युटर') || subject.toLowerCase().includes('computer')) return 'कम्प्युटर विज्ञान';
  if (subject.includes('स्थानीय') || subject.includes('मातृभाषा')) return 'स्थानीय विषय';
  return subject.split('(')[0].trim();
};

export const SyllabusView: React.FC<SyllabusViewProps> = ({
  language = 'np',
  onToast,
  activeItem,
  onSelectSyllabus,
}) => {
  const [internalSelectedItem, setInternalSelectedItem] = useState<CDCCurriculumItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<string>('ALL');
  const [selectedSubject, setSelectedSubject] = useState<string>('ALL');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const currentSelectedItem = activeItem !== undefined ? activeItem : internalSelectedItem;

  const handleSelectItem = (item: CDCCurriculumItem | null) => {
    if (onSelectSyllabus) {
      onSelectSyllabus(item);
    }
    setInternalSelectedItem(item);
    window.scrollTo({ top: 80, behavior: 'smooth' });
  };

  const ITEMS_PER_PAGE = 9;

  // Custom sort to guarantee the canonical national ordering: Grade 1, 2, 3 ... 12
  // and subject sequence: नेपाली -> अंग्रेजी -> गणित -> हाम्रो सेरोफेरो -> विज्ञान -> सामाजिक
  const sortedCdcCurricula = useMemo(() => {
    const subjectPriority = (sub: string) => {
      const clean = getCleanSubjectName(sub);
      if (clean === 'नेपाली') return 1;
      if (clean === 'अंग्रेजी') return 2;
      if (clean === 'गणित') return 3;
      if (clean === 'हाम्रो सेरोफेरो') return 4;
      if (clean === 'विज्ञान तथा प्रविधि') return 5;
      if (clean === 'सामाजिक अध्ययन') return 6;
      if (clean === 'स्वास्थ्य तथा शारीरिक') return 7;
      return 10;
    };

    return [...CDC_CURRICULUM_DATABASE].sort((a, b) => {
      if (a.grade !== b.grade) return a.grade - b.grade;
      return subjectPriority(a.subject) - subjectPriority(b.subject);
    });
  }, []);

  // Filtered Curricula based on Search, Grade and Subject dropdowns
  const filteredItems = useMemo(() => {
    return sortedCdcCurricula.filter((item) => {
      const cleanSub = getCleanSubjectName(item.subject);

      // Grade dropdown filter
      if (selectedGrade !== 'ALL') {
        const gradeNum = parseInt(selectedGrade, 10);
        if (item.grade !== gradeNum) return false;
      }

      // Subject dropdown filter
      if (selectedSubject !== 'ALL') {
        if (cleanSub !== selectedSubject) return false;
      }

      // Search query filter (matches Nepali, English, Grade, Topic, Code)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const nepaliGradeStr = `कक्षा ${toDevanagari(item.grade)}`;
        const engGradeStr = `grade ${item.grade}`;
        const matchTitle =
          item.subject.toLowerCase().includes(q) ||
          item.subjectEn.toLowerCase().includes(q) ||
          cleanSub.toLowerCase().includes(q);
        const matchGrade =
          nepaliGradeStr.toLowerCase().includes(q) ||
          engGradeStr.toLowerCase().includes(q) ||
          String(item.grade) === q ||
          toDevanagari(item.grade) === q;
        const matchDesc = item.description.toLowerCase().includes(q);
        const matchCode = item.subjectCode ? item.subjectCode.toLowerCase().includes(q) : false;
        const matchTopics = item.units.some(
          (u) =>
            u.unitName.toLowerCase().includes(q) ||
            u.keyTopics.some((t) => t.toLowerCase().includes(q))
        );

        return matchTitle || matchGrade || matchDesc || matchCode || matchTopics;
      }

      return true;
    });
  }, [sortedCdcCurricula, selectedGrade, selectedSubject, searchQuery]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredItems, currentPage]);

  // If a curriculum is selected, render the LMS View instead of a modal
  if (currentSelectedItem) {
    return (
      <SyllabusLmsView
        item={currentSelectedItem}
        language={language}
        onBack={() => handleSelectItem(null)}
        onToast={onToast}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* ============================================================== */}
      {/* 3-FIELD FLOATING LABEL SEARCH BAR (MATCHING IMAGE 1 EXACTLY)    */}
      {/* ============================================================== */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 shadow-2xs">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Field 1: पाठ्यक्रम खोज्नुहोस् (Search query) */}
          <div className="md:col-span-6 relative rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 pt-3.5 pb-2.5 transition-all focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10">
            <span className="absolute -top-2.5 left-3.5 px-1.5 bg-white dark:bg-slate-900 text-xs font-bold text-slate-800 dark:text-slate-200 select-none">
              पाठ्यक्रम खोज्नुहोस्
            </span>
            <div className="flex items-center gap-2.5">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="जस्तै: कक्षा ५ नेपाली पाठ्यक्रम"
                className="w-full text-xs sm:text-sm bg-transparent outline-none text-slate-800 dark:text-slate-100 placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCurrentPage(1);
                  }}
                  className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                  title="Clear"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Field 2: कक्षा (Grade select) */}
          <div className="md:col-span-3 relative rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 pt-3.5 pb-2.5 transition-all focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10">
            <span className="absolute -top-2.5 left-3.5 px-1.5 bg-white dark:bg-slate-900 text-xs font-bold text-slate-800 dark:text-slate-200 select-none">
              कक्षा
            </span>
            <div className="relative flex items-center justify-between">
              <select
                value={selectedGrade}
                onChange={(e) => {
                  setSelectedGrade(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full appearance-none bg-transparent text-xs sm:text-sm text-slate-800 dark:text-slate-200 outline-none pr-6 cursor-pointer font-medium"
              >
                <option value="ALL" className="bg-white dark:bg-slate-900">
                  सबै कक्षा
                </option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((g) => (
                  <option key={g} value={g} className="bg-white dark:bg-slate-900">
                    कक्षा {toDevanagari(g)}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-0" />
            </div>
          </div>

          {/* Field 3: विषय (Subject select) */}
          <div className="md:col-span-3 relative rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 pt-3.5 pb-2.5 transition-all focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10">
            <span className="absolute -top-2.5 left-3.5 px-1.5 bg-white dark:bg-slate-900 text-xs font-bold text-slate-800 dark:text-slate-200 select-none">
              विषय
            </span>
            <div className="relative flex items-center justify-between">
              <select
                value={selectedSubject}
                onChange={(e) => {
                  setSelectedSubject(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full appearance-none bg-transparent text-xs sm:text-sm text-slate-800 dark:text-slate-200 outline-none pr-6 cursor-pointer font-medium"
              >
                <option value="ALL" className="bg-white dark:bg-slate-900">
                  सबै विषय
                </option>
                <option value="नेपाली" className="bg-white dark:bg-slate-900">
                  नेपाली
                </option>
                <option value="अंग्रेजी" className="bg-white dark:bg-slate-900">
                  अंग्रेजी
                </option>
                <option value="गणित" className="bg-white dark:bg-slate-900">
                  गणित
                </option>
                <option value="हाम्रो सेरोफेरो" className="bg-white dark:bg-slate-900">
                  हाम्रो सेरोफेरो
                </option>
                <option value="विज्ञान तथा प्रविधि" className="bg-white dark:bg-slate-900">
                  विज्ञान तथा प्रविधि
                </option>
                <option value="सामाजिक अध्ययन" className="bg-white dark:bg-slate-900">
                  सामाजिक अध्ययन
                </option>
                <option value="स्वास्थ्य तथा शारीरिक" className="bg-white dark:bg-slate-900">
                  स्वास्थ्य तथा शारीरिक
                </option>
                <option value="ऐच्छिक गणित" className="bg-white dark:bg-slate-900">
                  ऐच्छिक गणित
                </option>
                <option value="भौतिकशास्त्र" className="bg-white dark:bg-slate-900">
                  भौतिकशास्त्र (Physics)
                </option>
                <option value="रसायनशास्त्र" className="bg-white dark:bg-slate-900">
                  रसायनशास्त्र (Chemistry)
                </option>
                <option value="जीवविज्ञान" className="bg-white dark:bg-slate-900">
                  जीवविज्ञान (Biology)
                </option>
                <option value="लेखाविधि" className="bg-white dark:bg-slate-900">
                  लेखाविधि (Accountancy)
                </option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-0" />
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 3-COLUMN CARDS GRID (MATCHING IMAGE 2 EXACTLY)                  */}
      {/* ============================================================== */}
      {filteredItems.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center">
          <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
            कुनै पाठ्यक्रम फेला परेन
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            कृपया खोजी शब्द वा कक्षा/विषय छनोट परिवर्तन गरी पुनः प्रयास गर्नुहोस्।
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedGrade('ALL');
              setSelectedSubject('ALL');
              setCurrentPage(1);
            }}
            className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors"
          >
            सबै पाठ्यक्रम देखाउनुहोस्
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {paginatedItems.map((item) => {
            const cleanSub = getCleanSubjectName(item.subject);
            const cardTitle = `कक्षा ${toDevanagari(item.grade)} ${cleanSub} पाठ्यक्रम`;
            const cardDesc =
              item.description ||
              `कक्षा ${toDevanagari(item.grade)} को ${cleanSub} विषयको सिकाइ उपलब्धि, विषयवस्तु र मूल्याङ्कन आधार समेटिएको विद्यालय पाठ्यक्रम।`;

            return (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-shadow group"
              >
                <div>
                  {/* Top Badges Row */}
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-wider text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
                      SYLLABUS
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-800/80">
                      आधिकारिक CDC स्रोत
                    </span>
                  </div>

                  {/* Syllabus Card Title */}
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-3 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                    {cardTitle}
                  </h3>

                  {/* Syllabus Card Description */}
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed line-clamp-2">
                    {cardDesc}
                  </p>

                  {/* Metadata Badges Row */}
                  <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700">
                      कक्षा: {toDevanagari(item.grade)}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700">
                      विषय: {cleanSub}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700">
                      वर्ष: २०७६ (परिमार्जन २०८२)
                    </span>
                  </div>
                </div>

                {/* Bottom Action Button: Opens like an LMS */}
                <button
                  type="button"
                  onClick={() => handleSelectItem(item)}
                  className="w-full mt-5 py-2.5 px-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-bold text-xs border border-blue-100/90 dark:border-blue-900/60 transition-colors text-center cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>पाठ्यक्रम खोल्नुहोस्</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* ============================================================== */}
      {/* PAGINATION NUMBERS (MATCHING IMAGE 2 EXACTLY: १, २, ३, ... ८) */}
      {/* ============================================================== */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-6 pb-2">
          {Array.from({ length: totalPages }).map((_, idx) => {
            const pageNum = idx + 1;
            const isCurrent = pageNum === currentPage;
            return (
              <button
                key={pageNum}
                type="button"
                onClick={() => {
                  setCurrentPage(pageNum);
                  window.scrollTo({ top: 120, behavior: 'smooth' });
                }}
                className={`w-9 h-9 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center ${
                  isCurrent
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {toDevanagari(pageNum)}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
