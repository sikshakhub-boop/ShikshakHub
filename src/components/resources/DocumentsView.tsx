import React, { useState } from 'react';
import { DOCUMENTS_LIST, DocumentItem } from '../../data/resourcesData';
import { SPECIFIC_RESOURCES_LIST, SpecificResourceItem } from '../../data/specificResourcesData';
import {
  FileText,
  Download,
  Search,
  Copy,
  Check,
  Building,
  Calendar,
  FileCheck2,
  BookOpen,
  Edit3,
  Eye,
  X,
  ArrowRight
} from 'lucide-react';

interface DocumentsViewProps {
  language?: 'np' | 'en';
  onToast: (msg: string) => void;
  onSelectResource?: (item: SpecificResourceItem) => void;
}

export const DocumentsView: React.FC<DocumentsViewProps> = ({ language = 'np', onToast, onSelectResource }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewDoc, setPreviewDoc] = useState<DocumentItem | null>(null);
  const [copiedDocId, setCopiedDocId] = useState<string | null>(null);

  const filteredItems = DOCUMENTS_LIST.filter((item) => {
    const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.issuedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleDownload = (item: DocumentItem) => {
    onToast(
      language === 'np'
        ? `${item.title} (${item.format}) सफलतापूर्वक डाउनलोड भयो!`
        : `${item.titleEn} (${item.format}) downloaded successfully!`
    );
  };

  const handleCopyPreview = (item: DocumentItem) => {
    if (item.previewText) {
      navigator.clipboard.writeText(item.previewText);
      setCopiedDocId(item.id);
      onToast(
        language === 'np'
          ? 'कागजातको ढाँचा क्लिपबोर्डमा कपी भयो!'
          : 'Document template copied to clipboard!'
      );
      setTimeout(() => setCopiedDocId(null), 2500);
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-amber-900 via-stone-900 to-slate-900 text-white rounded-2xl p-6 shadow-sm border border-amber-800/40">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-200 text-xs font-bold border border-amber-400/30">
            <FileText className="w-3.5 h-3.5" />
            <span>{language === 'np' ? 'ऐन, नियमावली र आधिकारिक ढाँचा' : 'Acts, Rules & Editable Forms'}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            {language === 'np' ? 'कागजात तथा फारमहरू (Documents & Forms)' : 'Official Documents & Forms'}
          </h2>
          <p className="text-xs md:text-sm text-amber-100/90 leading-relaxed">
            {language === 'np'
              ? 'शिक्षा ऐन, शिक्षक सेवा नियमावली, सम्पादन गर्न मिल्ने शिक्षक विदा तथा सरुवा निवेदनहरू, र CAS-५० लेजर फारमहरू।'
              : 'Education laws, TSC statutory rules, editable teacher leave & transfer requests, CAS-50 templates, and official salary scales.'}
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xs px-4 py-3 rounded-xl border border-white/10 shrink-0">
          <div className="text-center">
            <span className="block text-2xl font-black text-amber-300 font-mono">Word/PDF</span>
            <span className="text-[10px] text-amber-200 uppercase font-semibold tracking-wider">
              {language === 'np' ? 'सम्पादन योग्य' : 'Editable Formats'}
            </span>
          </div>
          <div className="w-px h-8 bg-white/20"></div>
          <div className="text-center">
            <span className="block text-2xl font-black text-white font-mono">
              {DOCUMENTS_LIST.length}
            </span>
            <span className="text-[10px] text-amber-200 uppercase font-semibold tracking-wider">
              {language === 'np' ? 'कागजात' : 'Documents'}
            </span>
          </div>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
          {[
            { id: 'ALL', labelNp: 'सबै कागजात', labelEn: 'All Documents' },
            { id: 'act_rule', labelNp: 'ऐन तथा नियमावली', labelEn: 'Acts & Laws' },
            { id: 'form', labelNp: 'फारम र निवेदन', labelEn: 'Forms & Letters' },
            { id: 'template', labelNp: 'शिक्षण टेम्प्लेट (CAS)', labelEn: 'Templates' },
            { id: 'circular', labelNp: 'परिपत्र र तलबमान', labelEn: 'Circulars' }
          ].map((pill) => (
            <button
              key={pill.id}
              onClick={() => setSelectedCategory(pill.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === pill.id
                  ? 'bg-amber-800 text-white shadow-xs'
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
            placeholder={language === 'np' ? 'कागजात वा निवेदन खोज्नुहोस्...' : 'Search document or form...'}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500 text-slate-800 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Grid of Documents */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredItems.length === 0 ? (
          <div className="col-span-2 text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            <FileText className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">कुनै कागजात फेला परेन।</p>
            <p className="text-xs text-slate-400">खोजी शब्द फेरेर पुनः प्रयास गर्नुहोस्।</p>
          </div>
        ) : (
          filteredItems.map((doc) => (
            <div
              key={doc.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs hover:border-amber-400 dark:hover:border-amber-500 transition-all p-5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-300">
                    {doc.categoryLabel}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {doc.isEditable && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                        <Edit3 className="w-3 h-3" />
                        <span>Editable</span>
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {doc.format}
                    </span>
                  </div>
                </div>

                <h3
                  onClick={() => {
                    const specific = SPECIFIC_RESOURCES_LIST.find((s) => s.slug === doc.id);
                    if (specific && onSelectResource) {
                      onSelectResource(specific);
                    } else if (doc.previewText) {
                      setPreviewDoc(doc);
                    }
                  }}
                  className="text-base font-extrabold text-slate-900 dark:text-white leading-snug hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer transition-colors"
                >
                  {doc.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {doc.description}
                </p>

                <div className="pt-2 flex items-center gap-2 text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                  <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{doc.issuedBy}</span>
                  <span>•</span>
                  <span>{doc.publishedDateBS}</span>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-400">
                  {doc.fileSize} • {doc.downloads.toLocaleString()} DLs
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      const specific = SPECIFIC_RESOURCES_LIST.find((s) => s.slug === doc.id);
                      if (specific && onSelectResource) {
                        onSelectResource(specific);
                      } else {
                        setPreviewDoc(doc);
                      }
                    }}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold inline-flex items-center gap-1 cursor-pointer hover:border-emerald-500 hover:text-emerald-600"
                  >
                    <Eye className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                    <span>{language === 'np' ? 'विस्तृत हेर्नुहोस्' : 'View Template'}</span>
                  </button>

                  <button
                    onClick={() => {
                      const specific = SPECIFIC_RESOURCES_LIST.find((s) => s.slug === doc.id);
                      if (specific && onSelectResource) {
                        onSelectResource(specific);
                      } else {
                        handleDownload(doc);
                      }
                    }}
                    className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-2xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{language === 'np' ? 'डाउनलोड' : 'Download'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-bold text-amber-800 dark:text-amber-400 uppercase tracking-wider">
                  {previewDoc.categoryLabel}
                </span>
                <h3 className="font-extrabold text-slate-900 dark:text-white text-base leading-snug">
                  {previewDoc.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewDoc(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-4 border border-slate-200 dark:border-slate-800 max-h-72 overflow-y-auto font-mono text-xs text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
              {previewDoc.previewText}
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-400">
                {previewDoc.format} File • {previewDoc.fileSize}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyPreview(previewDoc)}
                  className="px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedDocId === previewDoc.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-400">{language === 'np' ? 'कपी भयो' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{language === 'np' ? 'टेक्स्ट कपी गर्नुहोस्' : 'Copy Text'}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    handleDownload(previewDoc);
                    setPreviewDoc(null);
                  }}
                  className="px-4 py-2 bg-amber-800 hover:bg-amber-900 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{language === 'np' ? 'फाइल डाउनलोड गर्नुहोस्' : 'Download File'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
