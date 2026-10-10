import React, { useState } from 'react';
import {
  FileText,
  Download,
  Printer,
  Copy,
  Check,
  Share2,
  Calendar,
  Building2,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  FileSpreadsheet,
  ArrowLeft,
  Sparkles,
  HelpCircle,
  FileCheck2,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { SPECIFIC_RESOURCES_LIST, SpecificResourceItem } from '../../data/specificResourcesData';

interface SpecificResourceDetailPageProps {
  resource: SpecificResourceItem;
  language: Language;
  onNavigate: (view: any) => void;
  onSelectResource?: (res: SpecificResourceItem) => void;
  onSelectBlog?: (blogSlug: string) => void;
}

export const SpecificResourceDetailPage: React.FC<SpecificResourceDetailPageProps> = ({
  resource,
  language,
  onNavigate,
  onSelectResource,
  onSelectBlog,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleDownload = () => {
    // Create a mock blob download for the document template
    const blob = new Blob([resource.fullContentMarkdownNp], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = resource.downloadFileName || `${resource.slug}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const otherResources = SPECIFIC_RESOURCES_LIST.filter((r) => r.slug !== resource.slug);

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-900 dark:text-slate-100 font-sans">
      {/* Hero Header Section */}
      <section className="bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/3 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Breadcrumb Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-300">
              <button
                onClick={() => onNavigate('home')}
                className="hover:underline text-slate-300 hover:text-white cursor-pointer"
              >
                {language === 'np' ? 'गृहपृष्ठ' : 'Home'}
              </button>
              <span>/</span>
              <button
                onClick={() => onNavigate('resources')}
                className="hover:underline text-slate-300 hover:text-white cursor-pointer"
              >
                {language === 'np' ? 'सामग्री तथा फारामहरू' : 'Resources'}
              </button>
              <span>/</span>
              <span className="text-blue-400 font-bold truncate max-w-xs sm:max-w-md">
                {language === 'np' ? resource.titleNp : resource.titleEn}
              </span>
            </nav>

            <button
              onClick={() => onNavigate('resources')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{language === 'np' ? 'सबै सामग्रीहरूमा फर्कनुहोस्' : 'Back to Resources'}</span>
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold mb-3">
                <FileCheck2 className="w-4 h-4 text-blue-400" />
                <span>{resource.categoryNp}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                {language === 'np' ? resource.titleNp : resource.titleEn}
              </h1>
              <p className="mt-3 text-slate-300 text-xs sm:text-sm leading-relaxed">
                {language === 'np' ? resource.summaryNp : resource.summaryEn}
              </p>
            </div>

            {/* Quick Actions Card */}
            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/15 shrink-0 space-y-3 min-w-[260px]">
              <div className="text-xs text-slate-300 space-y-1">
                <p className="flex justify-between">
                  <span>जारी गर्ने निकाय:</span>
                  <strong className="text-white font-bold">{resource.issuedByNp.split(' ')[0]}</strong>
                </p>
                <p className="flex justify-between">
                  <span>फाइल ढाँचा:</span>
                  <strong className="text-amber-300 font-extrabold">{resource.fileFormat}</strong>
                </p>
                <p className="flex justify-between">
                  <span>साइज:</span>
                  <strong className="text-slate-200">{resource.fileSizeMb}</strong>
                </p>
              </div>

              <div className="pt-2 border-t border-white/15 space-y-2">
                <button
                  onClick={handleDownload}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-md transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>फाराम डाउनलोड गर्नुहोस् ({resource.fileFormat})</span>
                </button>

                {resource.liveBlogUrl && (
                  <a
                    href={resource.liveBlogUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>सम्बन्धित ब्लग / कार्यविधि गाइड पढ्नुहोस्</span>
                    <ExternalLink className="w-3 h-3 ml-0.5" />
                  </a>
                )}

                {resource.officialPortalUrl && (
                  <a
                    href={resource.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs transition-colors cursor-pointer"
                  >
                    <Building2 className="w-3.5 h-3.5 text-blue-400" />
                    <span>आधिकारिक अनलाइन पोर्टल</span>
                    <ExternalLink className="w-3 h-3 ml-0.5" />
                  </a>
                )}

                <button
                  onClick={() => copyToClipboard(window.location.href, 'page-url')}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  {copiedKey === 'page-url' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>लिङ्क कपी भयो!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5 text-slate-300" />
                      <span>लिङ्क सेयर गर्नुहोस्</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Key Info Points Grid */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
          <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                मुख्य विवरण तथा मापदण्ड सूचक (Key Highlights)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                आधिकारिक निकाय: {resource.issuedByNp}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
            {resource.formFieldsOrKeyPointsNp.map((kp, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 flex flex-col justify-between space-y-1"
              >
                <span className="font-extrabold text-blue-600 dark:text-blue-400 text-xs">
                  {kp.labelNp}
                </span>
                <p className="font-bold text-slate-800 dark:text-slate-200 leading-snug">
                  {kp.valueNp}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Full Form Preview / Template Box */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                आधिकारिक फाराम ढाँचा तथा पाठ (Form Template Text)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                कपी गरेर Microsoft Word वा PDF मा सिधै प्रयोग गर्न सक्नुहुन्छ
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => copyToClipboard(resource.fullContentMarkdownNp, 'template-content')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 text-blue-700 dark:text-blue-300 text-xs font-bold transition-colors cursor-pointer"
              >
                {copiedKey === 'template-content' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>टेक्स्ट कपी भयो</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>टेक्स्ट कपी गर्नुहोस्</span>
                  </>
                )}
              </button>

              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-xs font-bold transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>प्रिन्ट</span>
              </button>
            </div>
          </div>

          <div className="p-5 sm:p-6 bg-slate-900 text-slate-100 rounded-2xl font-mono text-xs sm:text-sm leading-relaxed whitespace-pre-wrap overflow-x-auto border border-slate-800 shadow-inner">
            {resource.fullContentMarkdownNp}
          </div>
        </section>

        {/* Other Related Resources Section */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                अन्य आधिकारिक सरकारी फाराम तथा निर्देशिकाहरू
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                शिक्षक सेवा आयोग र शिक्षा मन्त्रालयका अन्य मुख्य सामग्रीहरू
              </p>
            </div>

            <button
              onClick={() => onNavigate('resources')}
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              <span>सबै हेर्नुहोस्</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherResources.map((item) => (
              <div
                key={item.slug}
                onClick={() => {
                  if (onSelectResource) {
                    onSelectResource(item);
                  } else {
                    window.history.pushState({}, '', `/resources/${item.slug}`);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="group p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 hover:bg-blue-50 dark:hover:bg-blue-950/40 border border-slate-200/80 dark:border-slate-700/80 hover:border-blue-400 transition-all flex flex-col justify-between space-y-3 cursor-pointer shadow-2xs hover:shadow-sm"
              >
                <div>
                  <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                    {item.categoryNp}
                  </span>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white mt-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                    {item.titleNp}
                  </h4>
                </div>

                <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="font-bold text-amber-600 dark:text-amber-400">{item.fileFormat}</span>
                  <span className="group-hover:text-blue-600 dark:group-hover:text-blue-400 font-extrabold flex items-center gap-1">
                    <span>खोल्नुहोस्</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
