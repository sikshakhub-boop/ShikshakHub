import React, { useState } from 'react';
import { OLD_QUESTIONS_LIST, OldQuestionItem } from '../../data/resourcesData';
import {
  FileCheck,
  Download,
  Search,
  Eye,
  CheckCircle2,
  Calendar,
  Sparkles,
  HelpCircle,
  Clock,
  BookOpen,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface OldQuestionsViewProps {
  language?: 'np' | 'en';
  onToast: (msg: string) => void;
}

export const OldQuestionsView: React.FC<OldQuestionsViewProps> = ({ language = 'np', onToast }) => {
  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('oq-tsc-sec-2080');
  const [previewItem, setPreviewItem] = useState<OldQuestionItem | null>(null);

  const filteredItems = OLD_QUESTIONS_LIST.filter((item) => {
    const matchesLevel = selectedLevel === 'ALL' || item.level === selectedLevel;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.examYearBS.includes(searchQuery);
    return matchesLevel && matchesSearch;
  });

  const handleDownload = (item: OldQuestionItem) => {
    onToast(
      language === 'np'
        ? `${item.title} (PDF) डाउनलोड सुरु भयो!`
        : `${item.titleEn} (PDF) downloaded successfully!`
    );
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-rose-900 via-slate-900 to-slate-900 text-white rounded-2xl p-6 shadow-sm border border-rose-800/40">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-200 text-xs font-bold border border-rose-400/30">
            <FileCheck className="w-3.5 h-3.5" />
            <span>{language === 'np' ? 'विगतका वास्तविक परीक्षा प्रश्नपत्र' : 'Past Real Exam Papers'}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            {language === 'np' ? 'पुराना प्रश्नपत्रहरू (Old Questions & Past Papers)' : 'Past Board & TSC Papers'}
          </h2>
          <p className="text-xs md:text-sm text-rose-100/90 leading-relaxed">
            {language === 'np'
              ? 'शिक्षक सेवा आयोग (TSC), SEE कक्षा १०, र राष्ट्रिय परीक्षा बोर्ड (NEB) का विगतका आधिकारिक परीक्षा प्रश्नपत्रहरू र प्रमाणित उत्तरकुञ्जिका।'
              : 'Authentic past question papers and verified marking schemes for Teacher Service Commission, SEE, and NEB.'}
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xs px-4 py-3 rounded-xl border border-white/10 shrink-0">
          <div className="text-center">
            <span className="block text-2xl font-black text-amber-300 font-mono">२०७८-८१</span>
            <span className="text-[10px] text-rose-200 uppercase font-semibold tracking-wider">
              {language === 'np' ? 'विगतका वर्षहरू' : 'All Past Years'}
            </span>
          </div>
          <div className="w-px h-8 bg-white/20"></div>
          <div className="text-center">
            <span className="block text-2xl font-black text-white font-mono">
              {OLD_QUESTIONS_LIST.length} Set
            </span>
            <span className="text-[10px] text-rose-200 uppercase font-semibold tracking-wider">
              {language === 'np' ? 'हल सहित' : 'Solved Sets'}
            </span>
          </div>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
          {[
            { id: 'ALL', labelNp: 'सबै प्रश्नपत्र', labelEn: 'All Papers' },
            { id: 'TSC', labelNp: 'शिक्षक सेवा आयोग (TSC)', labelEn: 'TSC Exam Papers' },
            { id: 'SEE', labelNp: 'SEE कक्षा १० (सबै प्रदेश)', labelEn: 'SEE Board Papers' },
            { id: 'NEB', labelNp: 'NEB कक्षा ११-१२', labelEn: 'NEB Board Papers' }
          ].map((pill) => (
            <button
              key={pill.id}
              onClick={() => setSelectedLevel(pill.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedLevel === pill.id
                  ? 'bg-rose-700 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {language === 'np' ? pill.labelNp : pill.labelEn}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'np' ? 'वर्ष, विषय वा तह खोज्नुहोस्...' : 'Search year, subject, exam...'}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-rose-500 text-slate-800 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Question Sets List */}
      <div className="space-y-4">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            <FileCheck className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">कुनै प्रश्नपत्र फेला परेन।</p>
            <p className="text-xs text-slate-400">खोजी शब्द फेरेर पुनः प्रयास गर्नुहोस्।</p>
          </div>
        ) : (
          filteredItems.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs hover:border-rose-300 dark:hover:border-rose-500/50 transition-all overflow-hidden"
              >
                {/* Header */}
                <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-rose-100 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300">
                        {item.levelLabel}
                      </span>
                      {item.hasSolution && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>उत्तरकुञ्जिका सहित (With Keys)</span>
                        </span>
                      )}
                      <span className="text-[11px] text-slate-400 dark:text-slate-500 font-mono font-bold">
                        वर्ष: {item.examYearBS}
                      </span>
                      {item.province && (
                        <span className="text-[11px] text-blue-700 dark:text-blue-400 font-medium">
                          • {item.province}
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{item.description}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : item.id)}
                      className="px-3 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                      <span>{language === 'np' ? 'नमुना प्रश्न हेर्नुहोस्' : 'Sample Qs'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                      )}
                    </button>

                    <button
                      onClick={() => handleDownload(item)}
                      className="px-4 py-2 bg-rose-700 hover:bg-rose-800 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{language === 'np' ? 'पूर्ण सेट PDF डाउनलोड' : 'Download Paper (PDF)'}</span>
                      <span className="text-[10px] opacity-80">({item.fileSize})</span>
                    </button>
                  </div>
                </div>

                {/* Sub details */}
                <div className="px-5 py-2.5 bg-slate-50/70 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-600 dark:text-slate-300">
                  <div>
                    <span className="text-slate-400 dark:text-slate-500 font-medium">पूर्णाङ्क (Full Marks): </span>
                    <span className="font-bold text-slate-800 dark:text-white">{item.fullMarks}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 dark:text-slate-500 font-medium">प्रश्न सङ्ख्या: </span>
                    <span className="font-bold text-slate-800 dark:text-white">{item.questionCount} प्रश्नहरू</span>
                  </div>
                  <div>
                    <span className="text-slate-400 dark:text-slate-500 font-medium">विषय: </span>
                    <span className="font-bold text-slate-800 dark:text-white">{item.subject}</span>
                  </div>
                  <div className="ml-auto text-slate-400 dark:text-slate-500 text-[11px]">
                    {item.downloads.toLocaleString()} teachers downloaded
                  </div>
                </div>

                {/* Sample Questions Drawer */}
                {isExpanded && (
                  <div className="p-5 bg-rose-50/20 dark:bg-rose-950/20 border-t border-slate-100 dark:border-slate-800 space-y-3 animate-in fade-in duration-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <HelpCircle className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                        <h4 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                          {language === 'np' ? 'वास्तविक परीक्षामा सोधिएका प्रश्नहरू (Sample Questions & Solution Hints)' : 'Sample Questions & Solution Hints'}
                        </h4>
                      </div>
                      <span className="text-[11px] font-bold text-rose-800 dark:text-rose-400">
                        {item.sampleQuestions.length} वटा प्रश्न पूर्वावलोकन
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {item.sampleQuestions.map((q) => (
                        <div
                          key={q.qNo}
                          className="bg-white dark:bg-slate-800 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xs space-y-1.5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-2">
                              <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                                Q{q.qNo}
                              </span>
                              <p className="text-xs font-bold text-slate-900 dark:text-white leading-relaxed">
                                {q.question}
                              </p>
                            </div>
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 shrink-0">
                              {q.marks} अङ्क ({q.type})
                            </span>
                          </div>

                          {q.answerSnippet && (
                            <div className="ml-8 p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 text-[11px] text-emerald-900 dark:text-emerald-300 font-medium">
                              {q.answerSnippet}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
