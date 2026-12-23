import React, { useState, useMemo, useEffect } from 'react';
import {
  FileText,
  Download,
  Calendar,
  Building2,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  ArrowLeft,
  Sparkles,
  HelpCircle,
  FileCheck2,
  User,
  Clock,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Copy,
  Check,
  Share2,
  RefreshCw,
  Printer,
  Video
} from 'lucide-react';
import { Language } from '../../data/translations';
import { SPECIFIC_RESOURCES_LIST, SpecificResourceItem } from '../../data/specificResourcesData';
import { leadService } from '../../services/leadService';
import { LeadCaptureModal } from '../modals/LeadCaptureModal';
import { ResourcePaymentModal } from '../modals/ResourcePaymentModal';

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
}) => {
  // Notification Toast
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  // Active Tool Mode Tab: 'sample' (Realistic Official Blank Document) vs 'generator' (Auto-fill)
  const [toolViewMode, setToolViewMode] = useState<'sample' | 'generator'>('sample');

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Dynamic Generator Form State initialized with current resource's default values
  const [formValues, setFormValues] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    if (resource.generatorFields) {
      resource.generatorFields.forEach((field) => {
        init[field.key] = field.defaultValue;
      });
    }
    return init;
  });

  // Re-sync form state when active resource changes
  useEffect(() => {
    const init: Record<string, string> = {};
    if (resource.generatorFields) {
      resource.generatorFields.forEach((field) => {
        init[field.key] = field.defaultValue;
      });
    }
    setFormValues(init);
    setToolViewMode('sample');
    setOpenFaqIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [resource.slug]);

  // Interactive Checklist check states
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const toggleCheckItem = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const showToast = (msg: string) => {
    setDownloadToast(msg);
    setTimeout(() => setDownloadToast(null), 3500);
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    showToast(language === 'np' ? 'क्लिपबोर्डमा कपी भयो!' : 'Copied to clipboard!');
    setTimeout(() => setCopiedKey(null), 2500);
  };

  // Lead Capture & Monetization State
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isPremiumUnlocked, setIsPremiumUnlocked] = useState<boolean>(() =>
    leadService.isResourceUnlocked(resource.slug)
  );

  // Reset form to defaults
  const handleResetDefaults = () => {
    const init: Record<string, string> = {};
    if (resource.generatorFields) {
      resource.generatorFields.forEach((field) => {
        init[field.key] = field.defaultValue;
      });
    }
    setFormValues(init);
    showToast(language === 'np' ? 'फाराम विवरण प्रारम्भिक अवस्थामा रिसेट भयो!' : 'Form fields reset to defaults!');
  };

  // Generate printable HTML content
  const generatePrintableHtml = () => {
    const sample = resource.sampleDocument;
    const isGen = toolViewMode === 'generator';

    let tableHtml = '';
    if (sample.table) {
      const headers = sample.table.headersNp.map((h) => `<th style="border:1px solid #cbd5e1;padding:8px 12px;background:#f8fafc;text-align:left;">${h}</th>`).join('');
      const rows = sample.table.rowsNp
        .map(
          (row) =>
            `<tr>${row.map((cell) => `<td style="border:1px solid #cbd5e1;padding:8px 12px;">${cell}</td>`).join('')}</tr>`
        )
        .join('');
      tableHtml = `
        <div style="margin: 18px 0;">
          ${sample.table.titleNp ? `<div style="font-weight:bold;margin-bottom:6px;font-size:11pt;">${sample.table.titleNp}</div>` : ''}
          <table style="width:100%;border-collapse:collapse;font-size:10.5pt;">
            <thead><tr>${headers}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    }

    let checklistHtml = '';
    if (sample.checklistItemsNp && sample.checklistItemsNp.length > 0) {
      checklistHtml = `
        <div style="margin: 16px 0;">
          <div style="font-weight:bold;margin-bottom:6px;font-size:11pt;">${sample.checklistTitleNp || 'संलग्न कागजातहरू:'}</div>
          <ol style="margin:0;padding-left:22px;line-height:1.8;font-size:10.5pt;">
            ${sample.checklistItemsNp.map((item) => `<li>${item}</li>`).join('')}
          </ol>
        </div>
      `;
    }

    const signatoryFields = sample.signatoryNp.fieldsNp.map((f) => `<p style="margin:3px 0;">${f}</p>`).join('');

    return `<!DOCTYPE html>
<html lang="ne">
<head>
  <meta charset="utf-8">
  <title>${resource.titleNp}</title>
  <style>
    @page { size: A4 portrait; margin: 18mm 20mm; }
    body {
      font-family: 'Mukta', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #0f172a;
      line-height: 1.65;
      margin: 0;
      padding: 24px;
      background: #ffffff;
      font-size: 12pt;
    }
    .header { text-align: center; margin-bottom: 20px; border-bottom: 2px solid #0f172a; padding-bottom: 12px; }
    .header .gov { font-size: 12pt; font-weight: 600; color: #475569; }
    .header .org { font-size: 18pt; font-weight: 800; margin: 2px 0; color: #0f172a; }
    .header .loc { font-size: 11pt; color: #475569; }
    .header .dept { font-size: 10pt; color: #64748b; margin-top: 2px; }
    .meta-bar { display: flex; justify-content: space-between; margin-top: 14px; margin-bottom: 14px; font-size: 10.5pt; font-weight: 600; }
    .subject { text-align: center; margin: 18px 0; font-size: 13.5pt; font-weight: 800; text-decoration: underline; }
    .salutation { font-weight: bold; margin-bottom: 8px; }
    .body-p { margin-bottom: 12px; text-align: justify; text-justify: inter-word; }
    .signatory { margin-top: 32px; display: flex; justify-content: flex-end; }
    .signatory-box { width: 260px; border-top: 1px solid #475569; padding-top: 8px; font-size: 10.5pt; }
    .footer { margin-top: 40px; text-align: center; font-size: 9pt; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 8px; }
  </style>
</head>
<body>
  <div class="header">
    <div class="gov">${sample.govNp}</div>
    <div class="org">${sample.orgNp}</div>
    <div class="loc">${sample.locNp}</div>
    ${sample.deptNp ? `<div class="dept">${sample.deptNp}</div>` : ''}
  </div>

  <div class="meta-bar">
    <div>ढाँचा/पत्र सङ्ख्या: ${sample.docNumberNp}</div>
    <div>मिति: ${isGen && formValues.dateBS ? formValues.dateBS : '२०८१/..../....'}</div>
  </div>

  <div style="margin-bottom: 14px; font-size: 11pt;">
    <p style="margin:2px 0; font-weight:bold;">${sample.addresseeNp}</p>
    ${sample.throughNp ? `<p style="margin:2px 0; color:#334155;">${sample.throughNp}</p>` : ''}
  </div>

  <div class="subject">${sample.subjectNp}</div>

  <div class="salutation">${sample.salutationNp}</div>

  ${sample.paragraphsNp.map((p) => `<p class="body-p">${p}</p>`).join('')}

  ${tableHtml}
  ${checklistHtml}

  ${sample.concludingNp ? `<p class="body-p" style="margin-top:14px;">${sample.concludingNp}</p>` : ''}

  <div class="signatory">
    <div class="signatory-box">
      <p style="font-weight:bold;margin:0 0 4px 0;">${sample.signatoryNp.roleNp}</p>
      ${signatoryFields}
    </div>
  </div>

  <div class="footer">
    SikshakHub नेपाल - आधिकारिक शैक्षिक तथा शिक्षक स्रोत केन्द्र (sikshakhub.com) | ${resource.titleNp}
  </div>

  <script>
    window.onload = function() {
      window.print();
    };
  </script>
</body>
</html>`;
  };

  // Dedicated Download as PDF Execution (Prints/Downloads official A4 letter format)
  const executeDownloadPdf = () => {
    try {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(generatePrintableHtml());
        printWindow.document.close();
      }
    } catch {
      // Direct blob download fallback
      const blob = new Blob([resource.fullContentMarkdownNp], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = resource.downloadFileName || `${resource.slug}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }

    showToast(language === 'np' ? `फाराम PDF ढाँचामा डाउनलोड भयो!` : 'Form downloaded as PDF!');
  };

  // User-facing download trigger with soft lead gate
  const handleDownloadPdf = () => {
    const profile = leadService.getVerifiedLeadProfile();
    if (!profile) {
      setIsLeadModalOpen(true);
      return;
    }
    executeDownloadPdf();
  };

  // Premium editable Word pack unlock trigger
  const handleOpenPremiumModal = () => {
    if (isPremiumUnlocked) {
      showToast(
        language === 'np'
          ? 'प्रिमियम सम्पादनयोग्य Word ढाँचा अनलक भएको छ!'
          : 'Premium editable Word template is already unlocked!'
      );
      executeDownloadPdf();
      return;
    }
    setIsPaymentModalOpen(true);
  };

  // Handle switching to other specific resource
  const handleSelectRelated = (item: SpecificResourceItem) => {
    if (onSelectResource) {
      onSelectResource(item);
    } else {
      window.history.pushState({ slug: item.slug }, '', item.urlPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const sample = resource.sampleDocument;
  const video = resource.videoConfig;

  // Filter other resources for Related Section (up to 4 items)
  const relatedResources = useMemo(() => {
    return SPECIFIC_RESOURCES_LIST.filter((item) => item.slug !== resource.slug).slice(0, 4);
  }, [resource.slug]);

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-800 dark:text-slate-100 transition-colors">
      {/* Toast Notification */}
      {downloadToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700 dark:border-slate-300 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 dark:text-emerald-600 shrink-0" />
          <span className="text-sm font-semibold">{downloadToast}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 1. ABOVE-THE-FOLD HERO SECTION (PERFECTLY ALIGNED WITH NAVBAR AND LOGO)   */}
      {/* ========================================================================= */}
      <section className="bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950 text-white py-12 border-b border-slate-800 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/3 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          {/* Breadcrumb Navigation & Back Button */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-slate-300 font-medium">
              <button
                onClick={() => onNavigate('home')}
                className="hover:underline hover:text-white cursor-pointer"
              >
                {language === 'np' ? 'गृहपृष्ठ' : 'Home'}
              </button>
              <span>/</span>
              <button
                onClick={() => onNavigate('resources')}
                className="hover:underline hover:text-white cursor-pointer"
              >
                {language === 'np' ? 'स्रोत सामग्री तथा फारामहरू' : 'Resources'}
              </button>
              <span>/</span>
              <span className="text-emerald-400 font-bold truncate max-w-xs sm:max-w-md">
                {resource.titleNp}
              </span>
            </nav>

            <button
              onClick={() => onNavigate('resources')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{language === 'np' ? 'सबै सामग्रीमा फर्कनुहोस्' : 'Back to All Resources'}</span>
            </button>
          </div>

          {/* Hero Content & 2 Aligned CTAs (Download & Share) */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pt-2">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/90 text-emerald-400 text-xs font-bold border border-slate-700">
                <FileText className="w-3.5 h-3.5" />
                <span>{resource.categoryNp}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                {resource.titleNp}
              </h1>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
                {resource.summaryNp}
              </p>

              {/* Meta specifications chips */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-300">
                <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700">
                  ढाँचा: <strong className="text-red-400 font-bold">{resource.fileFormat}</strong>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700">
                  साइज: <strong>{resource.fileSizeMb || '240 KB'}</strong>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700">
                  जारीकर्ता: <strong>{resource.issuedByNp}</strong>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700">
                  अद्यावधिक: <strong>{resource.publishedDateBS || '२०८१'}</strong>
                </span>
              </div>
            </div>

            {/* CTAs: FREE PDF DOWNLOAD & SHARE */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                onClick={handleDownloadPdf}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-extrabold text-sm shadow-xl shadow-red-600/30 transition-all hover:scale-105 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>{language === 'np' ? 'निःशुल्क PDF डाउनलोड' : 'Free Download PDF'}</span>
              </button>

              <button
                onClick={() => copyToClipboard(window.location.href, 'hero-share')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-sm transition-all cursor-pointer hover:text-white"
              >
                {copiedKey === 'hero-share' ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>{language === 'np' ? 'लिङ्क कपी भयो!' : 'Link Copied!'}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-slate-300" />
                    <span>{language === 'np' ? 'सेयर गर्नुहोस्' : 'Share'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. MAIN WORKSPACE: SAMPLE (BLANK PAPER) VS INTERACTIVE GENERATOR         */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md overflow-hidden">
          {/* Workspace Tabs: Sample (Original Blank Document) vs Generator (Filled Form) */}
          <div className="p-4 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setToolViewMode('sample')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  toolViewMode === 'sample'
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>{language === 'np' ? 'आधिकारिक सक्कल नमुना' : 'Official Blank Document'}</span>
              </button>

              <button
                onClick={() => setToolViewMode('generator')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  toolViewMode === 'generator'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>{language === 'np' ? 'विवरण भरिएको नमुना फाराम' : 'Filled Application Form'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs transition-all shadow-xs cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{language === 'np' ? 'PDF डाउनलोड' : 'Download PDF'}</span>
              </button>
              <button
                onClick={handleOpenPremiumModal}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all shadow-xs cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-slate-950" />
                <span>
                  {isPremiumUnlocked
                    ? (language === 'np' ? 'Word ढाँचा (सक्रिय)' : 'Word .docx (Active)')
                    : (language === 'np' ? 'Word ढाँचा (रु ५०)' : 'Word .docx (Rs 50)')}
                </span>
              </button>
              <button
                onClick={() => executeDownloadPdf()}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{language === 'np' ? 'प्रिन्ट' : 'Print'}</span>
              </button>
            </div>
          </div>

          {/* VIEW 1: AUTHENTIC ORIGINAL BLANK PAPER DOCUMENT VIEW */}
          {toolViewMode === 'sample' && (
            <div className="p-6 sm:p-10 bg-slate-100/70 dark:bg-slate-950/50 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                <span className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{sample.govNp} - {sample.orgNp}</span>
                </span>
                <span className="text-[11px] font-mono">
                  {language === 'np' ? 'प्रमाणित सक्कल नमुना (A4 ढाँचा)' : 'Verified Original Document (A4 Format)'}
                </span>
              </div>

              {/* Realistic White A4 Paper Sheet */}
              <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 max-w-3xl mx-auto rounded-lg shadow-2xl border border-slate-300 dark:border-slate-700 p-8 sm:p-14 font-sans text-sm sm:text-base leading-relaxed relative">
                {/* Official Header */}
                <div className="text-center space-y-1 pb-4 border-b border-slate-300 dark:border-slate-700">
                  <div className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                    {sample.govNp}
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                    {sample.orgNp}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                    {sample.locNp}
                  </div>
                  {sample.deptNp && (
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {sample.deptNp}
                    </div>
                  )}
                </div>

                {/* Top Meta: Ref No & Date */}
                <div className="flex justify-between items-center text-xs sm:text-sm font-medium mt-6">
                  <div className="text-slate-500 dark:text-slate-400">
                    ढाँचा नं: {sample.docNumberNp}
                  </div>
                  <div className="font-bold text-slate-800 dark:text-slate-200">
                    मिति: <span className="font-mono">२०८१/..../....</span>
                  </div>
                </div>

                {/* Addressee */}
                <div className="mt-4 text-xs sm:text-sm space-y-0.5">
                  <p className="font-bold">{sample.addresseeNp}</p>
                  {sample.throughNp && (
                    <p className="text-slate-700 dark:text-slate-300">
                      {sample.throughNp}
                    </p>
                  )}
                </div>

                {/* Subject Line */}
                <div className="text-center my-6">
                  <h3 className="inline-block text-sm sm:text-base font-extrabold text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-white pb-0.5">
                    {sample.subjectNp}
                  </h3>
                </div>

                {/* Salutation & Body */}
                <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-justify">
                  <p className="font-bold">{sample.salutationNp}</p>

                  {sample.paragraphsNp.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}

                  {/* Sample Table if configured */}
                  {sample.table && (
                    <div className="my-4 overflow-x-auto">
                      {sample.table.titleNp && (
                        <div className="text-xs font-bold mb-1.5 text-slate-800 dark:text-slate-200">
                          {sample.table.titleNp}
                        </div>
                      )}
                      <table className="w-full border-collapse border border-slate-300 dark:border-slate-700 text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100">
                            {sample.table.headersNp.map((h, i) => (
                              <th key={i} className="border border-slate-300 dark:border-slate-700 p-2.5 text-left font-bold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sample.table.rowsNp.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="border border-slate-300 dark:border-slate-700 p-2.5">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Sample Checklist if configured */}
                  {sample.checklistItemsNp && sample.checklistItemsNp.length > 0 && (
                    <div className="space-y-1.5 pt-2">
                      <div className="font-bold text-slate-900 dark:text-white">
                        {sample.checklistTitleNp || 'संलग्न प्रमाण कागजातहरू:'}
                      </div>
                      <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300 pl-1 text-xs sm:text-sm">
                        {sample.checklistItemsNp.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* Concluding Paragraph */}
                  {sample.concludingNp && (
                    <p className="pt-2">{sample.concludingNp}</p>
                  )}

                  {/* Signature Box */}
                  <div className="pt-8 flex justify-end">
                    <div className="w-64 space-y-1.5 text-xs sm:text-sm border-t border-slate-300 dark:border-slate-700 pt-3">
                      <p className="font-bold text-slate-900 dark:text-white">{sample.signatoryNp.roleNp}</p>
                      {sample.signatoryNp.fieldsNp.map((f, i) => (
                        <p key={i}>{f}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Actions for Sample */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                <button
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer hover:scale-105"
                >
                  <Download className="w-4 h-4" />
                  <span>{language === 'np' ? 'PDF डाउनलोड गर्नुहोस्' : 'Download as PDF'}</span>
                </button>
                <button
                  onClick={() => setToolViewMode('generator')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer hover:scale-105"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{language === 'np' ? 'यसमा आफ्नो विवरण भर्नुहोस्' : 'Fill In Your Details Here'}</span>
                </button>
              </div>
            </div>
          )}

          {/* VIEW 2: INTERACTIVE LIVE GENERATOR WORKSPACE */}
          {toolViewMode === 'generator' && (
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Generator Input Form (Left 5 Cols) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                    <User className="w-4 h-4" />
                    <span>विवरण प्रविष्टि फाराम (Live Form)</span>
                  </h3>
                  <button
                    onClick={handleResetDefaults}
                    className="text-[11px] text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-1 font-bold cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>रिसेट</span>
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  {resource.generatorFields && resource.generatorFields.map((field) => (
                    <div key={field.key} className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">
                        {field.labelNp}
                      </label>
                      <input
                        type="text"
                        value={formValues[field.key] || ''}
                        onChange={(e) =>
                          setFormValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        placeholder={field.placeholderNp}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                      />
                    </div>
                  ))}
                </div>

                {/* Generator Action Buttons */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={handleDownloadPdf}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{language === 'np' ? 'भरीएको PDF डाउनलोड' : 'Download Filled PDF'}</span>
                  </button>

                  <button
                    onClick={handleOpenPremiumModal}
                    className="py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{language === 'np' ? 'Word ढाँचा (रु ५०)' : 'Word .docx'}</span>
                  </button>
                </div>
              </div>

              {/* Live Preview Paper Sheet (Right 7 Cols) */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>लाइभ कागजात दृश्य (Live Preview)</span>
                  </span>
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                    ✓ स्वतः अद्यावधिक
                  </span>
                </div>

                <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 font-sans text-xs sm:text-sm leading-relaxed space-y-4">
                  {/* Header */}
                  <div className="text-center space-y-1 pb-3 border-b border-slate-200 dark:border-slate-800">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{sample.govNp}</div>
                    <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">{sample.orgNp}</div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{sample.locNp}</div>
                    {sample.deptNp && (
                      <div className="text-[11px] text-slate-400">{sample.deptNp}</div>
                    )}
                  </div>

                  {/* Ref & Date */}
                  <div className="flex justify-between items-center text-xs font-medium">
                    <span className="text-slate-500 dark:text-slate-400">ढाँचा नं: {sample.docNumberNp}</span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400 font-mono">
                      मिति: {formValues.dateBS || formValues.certificateDate || '२०८१/०६/१५'}
                    </span>
                  </div>

                  {/* Addressee */}
                  <div className="text-xs space-y-0.5">
                    <p className="font-bold">{sample.addresseeNp}</p>
                    {formValues.edcuOffice ? (
                      <p className="text-emerald-700 dark:text-emerald-400 font-semibold">
                        मार्फत: {formValues.edcuOffice}
                      </p>
                    ) : sample.throughNp ? (
                      <p className="text-slate-600 dark:text-slate-400">{sample.throughNp}</p>
                    ) : null}
                  </div>

                  {/* Subject Line */}
                  <div className="text-center my-3">
                    <h4 className="inline-block text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-white pb-0.5">
                      {sample.subjectNp}
                    </h4>
                  </div>

                  {/* Salutation & Dynamic Content with Filled Values */}
                  <div className="space-y-3 text-xs leading-relaxed text-justify">
                    <p className="font-bold">{sample.salutationNp}</p>

                    {/* Dynamic Filled Key Values Highlights */}
                    <div className="p-3 bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/60 rounded-xl space-y-1.5">
                      <div className="font-bold text-emerald-900 dark:text-emerald-300 text-xs flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>प्रविष्टि गरिएका मुख्य विवरणहरू:</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs">
                        {resource.generatorFields && resource.generatorFields.slice(0, 6).map((f) => (
                          <div key={f.key} className="flex items-center justify-between py-0.5 border-b border-emerald-100 dark:border-emerald-900/40">
                            <span className="text-slate-600 dark:text-slate-400">{f.labelNp.replace('*', '').trim()}:</span>
                            <strong className="text-slate-900 dark:text-white font-bold truncate max-w-[150px]">
                              {formValues[f.key] || '---'}
                            </strong>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Table if configured */}
                    {sample.table && (
                      <div className="my-3 overflow-x-auto">
                        <table className="w-full border-collapse border border-slate-300 dark:border-slate-700 text-xs">
                          <thead>
                            <tr className="bg-slate-100 dark:bg-slate-800/80">
                              {sample.table.headersNp.map((h, i) => (
                                <th key={i} className="border border-slate-300 dark:border-slate-700 p-2 text-left font-bold">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {sample.table.rowsNp.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="border border-slate-300 dark:border-slate-700 p-2">
                                    {cIdx === 1 && formValues.correctionType ? formValues.correctionType : cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {/* Concluding Paragraph */}
                    {sample.concludingNp && (
                      <p className="pt-1">{sample.concludingNp}</p>
                    )}

                    {/* Signature Box */}
                    <div className="pt-4 flex justify-end">
                      <div className="w-56 space-y-1 text-xs border-t border-slate-300 dark:border-slate-700 pt-2">
                        <p className="font-bold text-slate-900 dark:text-white">{sample.signatoryNp.roleNp}</p>
                        <p>नाम: <strong className="text-slate-900 dark:text-white">{formValues.applicantName || formValues.teacherName || formValues.candidateName || '................................'}</strong></p>
                        {formValues.applicantPhone && <p>फोन: {formValues.applicantPhone}</p>}
                        <p className="pt-1 text-slate-400">दस्तखत: ........................................</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    {language === 'np'
                      ? 'सुझाव: यो फाराम PDF डाउनलोड गरी निवेदकको हस्ताक्षर सहित सम्बन्धित कार्यालयमा पेश गर्नुहोस्।'
                      : 'Tip: Download this form as PDF, sign it, and submit with documents to the respective office.'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* ======================================================================= */}
        {/* 3. VIDEO TUTORIAL SECTION: STEP-BY-STEP EXPLANATION (DSKc0WuZqA8)        */}
        {/* ======================================================================= */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-xs font-bold mb-2">
                <Video className="w-3.5 h-3.5" />
                <span>{language === 'np' ? 'भिडियो निर्देशिका' : 'Video Tutorial'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <span>{video.titleNp}</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                {video.subtitleNp}
              </p>
            </div>

            <a
              href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-md shadow-red-600/20 transition-all shrink-0 cursor-pointer self-start sm:self-auto hover:scale-105"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{language === 'np' ? 'युट्युबमा हेर्नुहोस्' : 'Watch on YouTube'}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Embedded Responsive YouTube Video Player */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-2">
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800 bg-slate-950">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0`}
                  title={video.titleNp}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] text-slate-500 dark:text-slate-400 px-1 pt-1">
                <span>स्रोत: SikshakHub आधिकारिक युट्युब च्यानल</span>
                <span className="font-mono">भिडियो ID: {video.youtubeId}</span>
              </div>
            </div>

            {/* Video Actionable Takeaways & Next Action */}
            <div className="lg:col-span-5 xl:col-span-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-700/80 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-700 pb-2.5">
                <FileCheck2 className="w-4 h-4 text-emerald-600" />
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  {language === 'np' ? 'भिडियोबाट जान्नुपर्ने मुख्य ४ बुँदाहरू' : 'Key 4 Takeaways from Video'}
                </h3>
              </div>

              <ul className="space-y-3 text-xs leading-relaxed">
                {video.steps.map((st) => (
                  <li key={st.step} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      {st.step}
                    </span>
                    <div>
                      <strong className="text-slate-900 dark:text-white block font-bold">
                        {st.titleNp}:
                      </strong>
                      <span className="text-xs text-slate-600 dark:text-slate-400">
                        {st.descNp}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setToolViewMode('generator');
                    window.scrollTo({ top: 380, behavior: 'smooth' });
                  }}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer hover:scale-102"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{language === 'np' ? 'माथिको फाराममा विवरण भर्नुहोस्' : 'Fill Your Details in Generator'}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================================= */}
        {/* 4. TARGET AUDIENCE & SUBMISSION OFFICES                                 */}
        {/* ======================================================================= */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>{language === 'np' ? 'यो कागजात कसका लागि हो र कहाँ बुझाउने?' : 'Who Is This Document For & Where To Submit?'}</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {language === 'np'
                ? 'आवश्यकता, कानुनी आधार र कार्यालय दर्ता सम्बन्धी जानकारी'
                : 'Target Audience, Legal Requirements & Office Submission Locations'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Box 1: Who is this for? */}
            <div className="p-5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 space-y-3">
              <h3 className="text-sm font-extrabold text-emerald-900 dark:text-emerald-300 flex items-center gap-2">
                <User className="w-4 h-4 text-emerald-600" />
                <span>{language === 'np' ? 'कसका लागि हो?' : 'Who is this for?'}</span>
              </h3>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                {resource.targetAudienceNp.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Box 2: Where to submit? */}
            <div className="p-5 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-800/60 space-y-3">
              <h3 className="text-sm font-extrabold text-blue-900 dark:text-blue-300 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                <span>{language === 'np' ? 'कहाँ बुझाउने?' : 'Where to submit?'}</span>
              </h3>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                {resource.submissionOfficesNp.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>{item.titleNp}:</strong> {item.descNp}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ======================================================================= */}
        {/* 5. STEP-BY-STEP SUBMISSION GUIDE                                        */}
        {/* ======================================================================= */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-indigo-600" />
              <span>{language === 'np' ? 'चरणबद्ध कार्यविधि (Step-by-Step Guide)' : 'Step-by-Step Submission Guide'}</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {language === 'np'
                ? 'फाराम कसरी भर्ने, कागजात जोड्ने र प्रक्रिया पूरा गर्ने'
                : 'How to fill, attach documents, and submit without errors'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {resource.submissionStepsNp.map((st) => (
              <div
                key={st.step}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2 relative"
              >
                <div className="w-7 h-7 rounded-full bg-indigo-600 text-white font-extrabold text-xs flex items-center justify-center">
                  {st.step}
                </div>
                <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white pt-1">
                  {st.titleNp}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {st.descNp}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================================================================= */}
        {/* 6. REQUIRED DOCUMENTS & VERIFICATION CHECKLIST                          */}
        {/* ======================================================================= */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-emerald-600" />
                <span>{language === 'np' ? 'संलग्न गर्नुपर्ने आवश्यक कागजात चेकलिस्ट' : 'Required Documents Verification Checklist'}</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {language === 'np'
                  ? 'कार्यालय जानु अगाडि यी कागजातहरू रुजु गर्नुहोस् (क्लिक गरी चेक गर्न मिल्छ)'
                  : 'Check off required certificates and copies before visiting the office'}
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800">
              {Object.values(checkedItems).filter(Boolean).length} / {resource.verificationChecklistNp.length} रुजु भयो
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {resource.verificationChecklistNp.map((item, idx) => {
              const isChecked = !!checkedItems[idx];
              return (
                <div
                  key={idx}
                  onClick={() => toggleCheckItem(idx)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                    isChecked
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700'
                      : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      isChecked
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'border-slate-400 dark:border-slate-500 bg-white dark:bg-slate-800'
                    }`}
                  >
                    {isChecked && <Check className="w-3.5 h-3.5" />}
                  </div>
                  <div className="space-y-0.5">
                    <p className={`text-xs sm:text-sm font-bold ${isChecked ? 'text-emerald-900 dark:text-emerald-300 line-through' : 'text-slate-900 dark:text-white'}`}>
                      {item.titleNp}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {item.noteNp} {item.required && <span className="text-red-500 font-bold ml-1">(अनिवार्य)</span>}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ======================================================================= */}
        {/* 7. FREQUENTLY ASKED QUESTIONS (FAQS) ACCORDION                          */}
        {/* ======================================================================= */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-500" />
              <span>{language === 'np' ? 'प्रायः सोधिने प्रश्नहरू (FAQs)' : 'Frequently Asked Questions (FAQs)'}</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {language === 'np'
                ? 'यस कागजात र प्रक्रियाबारे शिक्षक तथा उम्मेदवारहरूका प्रमुख जिज्ञासाहरू'
                : 'Authoritative answers to common questions regarding this document and submission'}
            </p>
          </div>

          <div className="space-y-3">
            {resource.faqsNp.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left p-4 sm:p-5 bg-slate-50/60 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between gap-4 transition-colors cursor-pointer"
                  >
                    <span className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 text-xs flex items-center justify-center shrink-0 font-bold">
                        ?
                      </span>
                      <span>{faq.q}</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="p-4 sm:p-5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ======================================================================= */}
        {/* 8. RELATED RESOURCES IN THE EXACT SAME TEMPLATE                         */}
        {/* ======================================================================= */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                {language === 'np' ? 'सम्बन्धित अन्य आधिकारिक सामग्री तथा फारामहरू' : 'Related Official Documents & Forms'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'np'
                  ? 'यी सबै सामग्रीहरू यही ढाँचामा उपलब्ध छन् (क्लिक गरी हेर्नुहोस्)'
                  : 'All documents open in this identical high-fidelity workspace template'}
              </p>
            </div>

            <button
              onClick={() => onNavigate('resources')}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>{language === 'np' ? 'सबै हेर्नुहोस्' : 'View All'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedResources.map((item) => (
              <div
                key={item.slug}
                onClick={() => handleSelectRelated(item)}
                className="group bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                      {item.categoryNp}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {item.fileFormat}
                    </span>
                  </div>

                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                    {item.titleNp}
                  </h3>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {item.summaryNp}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <span className="group-hover:underline">विस्तृत हेर्नुहोस् →</span>
                  <span className="text-[11px] text-slate-400 font-normal">{item.fileSizeMb}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ======================================================================= */}
        {/* 9. BOTTOM HELP & WHATSAPP SUPPORT CTA                                   */}
        {/* ======================================================================= */}
        <section className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-emerald-800/40 relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              {language === 'np' ? 'के यो फाराम भर्न वा दर्ता गर्न थप सहयोग चाहिन्छ?' : 'Need Assistance with Form Filling or Submission?'}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
              {language === 'np'
                ? 'SikshakHub टोलीले शिक्षकहरूलाई EDCU समन्वय, TSC अनलाइन पोर्टल, कासमू र शिक्षक सेवा सम्बन्धी निःशुल्क प्राविधिक सहयोग प्रदान गर्दछ।'
                : 'SikshakHub team provides free guidance for teachers on EDCU coordination, TSC online portal, KASAMU calculations, and official procedures.'}
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/9779851000000?text=${encodeURIComponent(`नमस्ते SikshakHub, मलाई "${resource.titleNp}" सम्बन्धी थप जानकारी चाहियो।`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-lg transition-all hover:scale-105 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-slate-950" />
                <span>{language === 'np' ? 'ह्वाट्सएपमा परामर्श लिनुहोस्' : 'Chat on WhatsApp'}</span>
              </a>

              <button
                onClick={() => onNavigate('resources')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{language === 'np' ? 'सबै स्रोत सामग्रीमा फर्कनुहोस्' : 'Back to Resources'}</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* ======================================================================= */}
      {/* MODALS: LEAD CAPTURE & ESEWA/KHALTI REVENUE MODEL MODAL                 */}
      {/* ======================================================================= */}
      <LeadCaptureModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        resourceSlug={resource.slug}
        resourceTitle={resource.titleNp}
        language={language}
        onSuccess={() => {
          setIsLeadModalOpen(false);
          executeDownloadPdf();
        }}
      />

      <ResourcePaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        resourceSlug={resource.slug}
        resourceTitle={resource.titleNp}
        amountNpr={50}
        language={language}
        onSuccess={() => {
          setIsPaymentModalOpen(false);
          setIsPremiumUnlocked(true);
          showToast(
            language === 'np'
              ? 'बधाई छ! Word (.docx) ढाँचा सफलतापूर्वक अनलक भयो!'
              : 'Congratulations! Word (.docx) format unlocked successfully!'
          );
          executeDownloadPdf();
        }}
      />
    </div>
  );
};
