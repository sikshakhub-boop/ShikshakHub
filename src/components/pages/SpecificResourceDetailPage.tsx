import React, { useState, useMemo } from 'react';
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
  Star,
  FileCheck,
  Copy,
  Check,
  Share2,
  RefreshCw,
  Printer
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
}) => {
  // Notification Toast
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  // Active Tool Mode Tab: 'sample' (Realistic Official Format) vs 'generator' (Auto-fill) vs 'blank-template' (Raw Format)
  const [toolViewMode, setToolViewMode] = useState<'sample' | 'generator' | 'blank-template'>('sample');

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // =========================================================================
  // LIVE GENERATOR STATE (AUTO-FILL PLACEHOLDERS)
  // =========================================================================
  const [applicantName, setApplicantName] = useState('संगीता अधिकारी');
  const [rollNo, setRollNo] = useState('२३४०५६७');
  const [registrationNo, setRegistrationNo] = useState('८९०१२३');
  const [edcuOffice, setEdcuOffice] = useState('शिक्षा विकास तथा समन्वय इकाइ, काभ्रेपलाञ्चोक');
  const [correctionType, setCorrectionType] = useState('नामको हिज्जे (Spelling) / जन्ममिति');
  const [errorDesc, setErrorDesc] = useState('Sangeeta Adhikari (गलत हिज्जे)');
  const [correctDesc, setCorrectDesc] = useState('Sangita Adhikari (नागरिकता अनुसार सही)');
  const [applicantAddress, setApplicantAddress] = useState('बनेपा नगरपालिका - ५, काभ्रे');
  const [applicantPhone, setApplicantPhone] = useState('९८५१०२४८२०');
  const [dateBS, setDateBS] = useState('२०८१/०६/१५');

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

  // Dedicated Download as PDF Handler (Prints/Downloads official A4 letter format)
  const handleDownloadPdf = () => {
    try {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`<!DOCTYPE html>
<html lang="ne">
<head>
  <meta charset="utf-8">
  <title>${resource.titleNp}</title>
  <style>
    @page { size: A4 portrait; margin: 18mm 20mm; }
    body {
      font-family: 'Mukta', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #0f172a;
      line-height: 1.7;
      margin: 0;
      padding: 24px;
      background: #ffffff;
      font-size: 13pt;
    }
    .header { text-align: center; margin-bottom: 24px; }
    .header .gov { font-size: 13pt; font-weight: 600; color: #475569; }
    .header .org { font-size: 18pt; font-weight: 800; margin: 2px 0; color: #0f172a; }
    .header .loc { font-size: 12pt; color: #475569; }
    .header .subloc { font-size: 10pt; color: #64748b; margin-top: 2px; }
    .meta-bar { display: flex; justify-content: space-between; margin-top: 16px; margin-bottom: 16px; font-size: 11pt; }
    .subject { text-align: center; margin: 20px 0; font-size: 14pt; font-weight: 800; text-decoration: underline; }
    .table { width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 11pt; }
    .table th, .table td { border: 1px solid #1e293b; padding: 8px 10px; text-align: left; }
    .table th { background: #f1f5f9; font-weight: bold; }
    .checklist { margin: 12px 0; padding-left: 20px; line-height: 1.8; }
    .signature-block { margin-top: 36px; float: right; width: 280px; text-align: left; line-height: 1.9; font-size: 12pt; }
    .clear { clear: both; }
    @media print {
      body { padding: 0; }
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="gov">नेपाल सरकार</div>
    <div class="org">शिक्षक सेवा आयोग</div>
    <div class="loc">सानोठिमी, भक्तपुर</div>
    <div class="subloc">(प्रशासन तथा परीक्षा व्यवस्थापन शाखा)</div>
  </div>
  <div class="meta-bar">
    <div>ढाँचा नं: TSC/LIC-CORR-०८१</div>
    <div><strong>मिति:</strong> ${dateBS || '२०८१/०६/१५'}</div>
  </div>
  <div>
    <strong>श्रीमान् प्रशासकीय अधिकृत ज्यू,</strong><br/>
    शिक्षक सेवा आयोग, सानोठिमी, भक्तपुर।<br/>
    मार्फत: <strong>${edcuOffice || 'शिक्षा विकास तथा समन्वय इकाइ, सम्बन्धित जिल्ला'}</strong>
  </div>
  <div class="subject">विषय: अध्यापन अनुमति पत्र (लाइसेन्स) को विवरण सच्याइ पाउँ।</div>
  <p>
    <strong>महोदय,</strong><br/>
    म निवेदक <strong>${applicantName || '................................'}</strong> ले शिक्षक सेवा आयोगबाट प्राप्त अध्यापन अनुमति पत्र (रोल नम्बर: <strong>${rollNo || '............'}</strong>, दर्ता नम्बर: <strong>${registrationNo || '............'}</strong>) मा मेरो <strong>${correctionType || 'विवरण'}</strong> मा प्राविधिक त्रुटि हुन गएकाले देहाय बमोजिम सच्याइ पाउन प्रमाण कागजातहरू संलग्न गरी यो निवेदन पेश गरेको छु।
  </p>
  <div style="font-weight:bold; margin-top:14px;">१. सच्याउनुपर्ने विवरण:</div>
  <table class="table">
    <thead>
      <tr>
        <th style="width:40px; text-align:center;">क्र.सं.</th>
        <th>सच्याउनुपर्ने विवरण</th>
        <th>लाइसेन्समा गलत भएको विवरण</th>
        <th>नागरिकता/प्रमाण अनुसार सही विवरण</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="text-align:center;">१</td>
        <td>${correctionType || 'नामको हिज्जे / जन्ममिति'}</td>
        <td style="color:#b91c1c;">${errorDesc || '................................'}</td>
        <td style="color:#15803d; font-weight:bold;">${correctDesc || '................................'}</td>
      </tr>
    </tbody>
  </table>
  <div style="font-weight:bold; margin-top:14px;">२. संलग्न कागजातहरू:</div>
  <ol class="checklist">
    <li>शिक्षक अध्यापन अनुमति पत्रको सक्कल / प्रमाणित प्रतिलिपि - १ प्रति</li>
    <li>नेपाली नागरिकता प्रमाण पत्रको प्रमाणित प्रतिलिपि - १ प्रति</li>
    <li>सम्बन्धित तहको शैक्षिक योग्यता लब्धाङ्क पत्र (Transcript) - १ प्रति</li>
    <li>हालसालै खिचिएको राहदानी (PP) साइजको फोटो - २ प्रति</li>
    <li>तोकिएको दस्तुर बुझाएको बैंक भौचर - १ प्रति</li>
  </ol>
  <p>तसर्थ, उपरोक्तानुसारका आधिकारिक कागजातहरू संलग्न गरी पेश गरेको हुँदा मेरो अध्यापन अनुमति पत्रमा सही विवरण कायम गरी नयाँ लाइसेन्स उपलब्ध गराइदिनुहुन हार्दिक अनुरोध गर्दछु।</p>
  <div class="signature-block">
    <strong>निवेदक:</strong><br/>
    नाम/थर: ${applicantName || '................................'}<br/>
    स्थायी ठेगाना: ${applicantAddress || '................................'}<br/>
    सम्पर्क फोन: ${applicantPhone || '................................'}<br/>
    दस्तखत: ........................................
  </div>
  <div class="clear"></div>
  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 250);
    };
  </script>
</body>
</html>`);
        printWindow.document.close();
      }
    } catch {
      // ignore
    }

    // Direct blob download
    const blob = new Blob([generatedLetterText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = resource.downloadFileName || `${resource.slug}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(
      language === 'np'
        ? `फाराम PDF ढाँचामा डाउनलोड भयो!`
        : 'Form downloaded as PDF!'
    );
  };

  // Generate customized letter markdown
  const generatedLetterText = useMemo(() => {
    if (resource.slug === 'license-correction-application') {
      return `### शिक्षक अध्यापन अनुमति पत्र (लाइसेन्स) विवरण सच्याउने निवेदन

मिति: ${dateBS || '२०८१/..../....'}
श्रीमान् प्रशासकीय अधिकृत ज्यू,
शिक्षक सेवा आयोग, सानोठिमी, भक्तपुर।
मार्फत: ${edcuOffice || 'शिक्षा विकास तथा समन्वय इकाइ, ........................'}

विषय: अध्यापन अनुमति पत्र (लाइसेन्स) को विवरण सच्याइ पाउँ।

महोदय,
म निवेदक ${applicantName || '................................'} ले शिक्षक सेवा आयोगबाट प्राप्त अध्यापन अनुमति पत्र (रोल नम्बर: ${rollNo || '............'}, दर्ता नम्बर: ${registrationNo || '............'}) मा मेरो ${correctionType || 'विवरण'} मा प्राविधिक त्रुटि भई देहाय बमोजिम सच्याउनुपर्ने भएकाले यो निवेदन पेश गरेको छु।

१. सच्याउनुपर्ने विवरण:
- लाइसेन्समा गलत भएको विवरण: ${errorDesc || '................................'}
- नागरिकता/शैक्षिक प्रमाणपत्र अनुसार सही विवरण: ${correctDesc || '................................'}

२. संलग्न कागजातहरू:
१. अध्यापन अनुमति पत्रको सक्कल / प्रमाणित प्रतिलिपि - १ प्रति
२. नेपाली नागरिकताको प्रमाण पत्रको प्रमाणित प्रतिलिपि - १ प्रति
३. सम्बन्धित तहको शैक्षिक योग्यता लब्धाङ्क पत्र (Transcript) - १ प्रति
४. हालसालै खिचिएको राहदानी साइजको फोटो - २ प्रति
५. तोकिएको दस्तुर बुझाएको बैंक भौचर - १ प्रति

तसर्थ, उपरोक्तानुसारका आधिकारिक कागजातहरू संलग्न गरी पेश गरेको हुँदा मेरो अध्यापन अनुमति पत्रमा सही विवरण कायम गरी नयाँ लाइसेन्स उपलब्ध गराइदिनुहुन हार्दिक अनुरोध गर्दछु।

निवेदक:
- नाम/थर: ${applicantName || '................................'}
- स्थायी ठेगाना: ${applicantAddress || '................................'}
- सम्पर्क फोन: ${applicantPhone || '................................'}
- दस्तखत: ........................................`;
    }

    // Default template for other resources
    return resource.fullContentMarkdownNp;
  }, [
    resource,
    applicantName,
    rollNo,
    registrationNo,
    edcuOffice,
    correctionType,
    errorDesc,
    correctDesc,
    applicantAddress,
    applicantPhone,
    dateBS,
  ]);

  // Download Generated File
  const handleDownloadGenerated = () => {
    const blob = new Blob([generatedLetterText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeName = (applicantName || 'Custom').replace(/\s+/g, '_');
    link.download = `${resource.slug}-${safeName}.docx`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(
      language === 'np'
        ? `तपाईंको विवरण भरिएको "${resource.titleNp.slice(0, 25)}..." फाराम डाउनलोड भयो!`
        : 'Your customized form downloaded successfully!'
    );
  };

  // Download Blank Official Template
  const handleDownloadBlank = () => {
    const blob = new Blob([resource.fullContentMarkdownNp], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = resource.downloadFileName || `${resource.slug}.docx`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(
      language === 'np'
        ? `आधिकारिक खाली फाराम (${resource.fileFormat}) डाउनलोड भयो!`
        : 'Official template downloaded!'
    );
  };

  // Filter 3 related resources strictly after FAQs
  const relatedResources = SPECIFIC_RESOURCES_LIST.filter((r) => r.slug !== resource.slug).slice(0, 3);

  const handleSelectRelated = (item: SpecificResourceItem) => {
    if (onSelectResource) {
      onSelectResource(item);
    } else {
      window.history.pushState({ slug: item.slug }, '', item.urlPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Specific FAQs for this document
  const faqList = [
    {
      q: 'के लाइसेन्स सच्याउन काठमाडौँ सानोठिमी नै जानुपर्छ कि जिल्लाको EDCU बाटै हुन्छ?',
      a: 'तपाईं आफ्नो जिल्लास्थित शिक्षा विकास तथा समन्वय इकाइ (EDCU) कार्यालयमा निवेदन र आवश्यक कागजात बुझाउन सक्नुहुन्छ। EDCU ले सिफारिस गरी शिक्षक सेवा आयोग सानोठिमीमा पठाउँछ। यदि छिटो काम चाहिएमा आफैँ सानोठिमी गएर १-२ दिनमै सच्याउन पनि सकिन्छ।',
    },
    {
      q: 'लाइसेन्समा विवरण सच्याउन कति राजस्व दस्तुर लाग्छ र कसरी तिर्ने?',
      a: 'सामान्यतया नाम वा जन्ममिति सच्याउँदा रु १०० देखि रु ३०० सम्मको दस्तुर लाग्छ। यो दस्तुर शिक्षक सेवा आयोगको राष्ट्रिय वाणिज्य बैंक वा नेपाल बैंक लिमिटेडको खाता नम्बरमा भौचर भरेर वा EDCU कार्यालयको राजस्व खातामा बुझाउनुपर्छ।',
    },
    {
      q: 'सच्याइएको नयाँ लाइसेन्स हात पर्न कति समय लाग्छ?',
      a: 'सम्बन्धित जिल्लाको EDCU मार्फत पठाउँदा सामान्यतया १५ देखि ३० दिन लाग्छ। शिक्षक सेवा आयोग सानोठिमी भक्तपुरको शाखामा आफैँ उपस्थित भएर निवेदन दर्ता गरेमा ३ देखि ७ कार्यदिनभित्र नयाँ लाइसेन्स प्राप्त हुन्छ।',
    },
    {
      q: 'के पुरानो (गलत भएको) लाइसेन्स आयोगमा बुझाउनुपर्छ?',
      a: 'हो, अनिवार्य रूपमा पुरानो लाइसेन्सको सक्कल प्रति आयोगमा फिर्ता बुझाउनुपर्छ। पुरानो लाइसेन्स रद्ध (Cancel) गरेर मात्र सही विवरण भएको नयाँ अध्यापन अनुमति पत्र जारी गरिन्छ।',
    },
  ];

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
      {/* 1. ABOVE-THE-FOLD HERO SECTION (MATCHING OTHER PAGES LIKE SALARY/TOOLS)    */}
      {/* ========================================================================= */}
      <section className="bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/3 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-6">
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

          {/* Hero Content & Only 2 CTAs (Download & Share) */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pt-2">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {resource.titleNp}
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                {resource.summaryNp}
              </p>

              {/* Meta specifications chips */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-300">
                <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700">
                  ढाँचा: <strong className="text-red-400 font-bold">PDF</strong>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700">
                  साइज: <strong>{resource.fileSizeMb || '240 KB'}</strong>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700">
                  जारीकर्ता: <strong>शिक्षक सेवा आयोग (TSC)</strong>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700">
                  अद्यावधिक: <strong>{resource.publishedDateBS || '२०८१'}</strong>
                </span>
              </div>
            </div>

            {/* ONLY ONE OR TWO CTAs: DOWNLOAD AS PDF & SHARE (AS REQUESTED) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                onClick={handleDownloadPdf}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-extrabold text-sm shadow-xl shadow-red-600/30 transition-all hover:scale-105 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Download as PDF</span>
              </button>

              <button
                onClick={() => copyToClipboard(window.location.href, 'hero-share')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-sm transition-all cursor-pointer hover:text-white"
              >
                {copiedKey === 'hero-share' ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>लिङ्क कपी भयो!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-slate-300" />
                    <span>सेयर गर्नुहोस्</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. MAIN WORKSPACE: THE FORMAT OF THE TOOL & GENERATOR (WHAT THEY GENERATE)*/}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* Core Generator and Template Viewer Workspace */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md overflow-hidden">
          {/* Workspace Tabs: Sample (Original Document) vs Generator vs Clean Blank Template */}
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
                <span>आधिकारिक सक्कल नमुना (Original Document)</span>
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
                <span>अनलाइन अटो-फिल जेनेरेटर (Interactive Generator)</span>
              </button>

              <button
                onClick={() => setToolViewMode('blank-template')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  toolViewMode === 'blank-template'
                    ? 'bg-slate-800 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                }`}
              >
                <FileCheck className="w-4 h-4" />
                <span>आधिकारिक खाली ढाँचा (Blank Template)</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs transition-all shadow-xs cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download as PDF</span>
              </button>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>प्रिन्ट</span>
              </button>
            </div>
          </div>

          {/* VIEW 1: AUTHENTIC ORIGINAL DOCUMENT SAMPLE VIEW */}
          {toolViewMode === 'sample' && (
            <div className="p-6 sm:p-10 bg-slate-100/70 dark:bg-slate-950/50 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                <span className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>नेपाल सरकार शिक्षक सेवा आयोग सानोठिमी भक्तपुरको आधिकारिक ढाँचा</span>
                </span>
                <span className="text-[11px] font-mono">प्रमाणित सक्कल नमुना (A4 Document Format)</span>
              </div>

              {/* Realistic Authentic White A4 Paper Sheet */}
              <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 max-w-3xl mx-auto rounded-lg shadow-2xl border border-slate-300 dark:border-slate-700 p-8 sm:p-14 font-sans text-sm sm:text-base leading-relaxed relative">
                {/* Official Header */}
                <div className="text-center space-y-1 pb-4 border-b border-slate-300 dark:border-slate-700">
                  <div className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                    नेपाल सरकार
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                    शिक्षक सेवा आयोग
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                    सानोठिमी, भक्तपुर
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    (प्रशासन तथा परीक्षा व्यवस्थापन शाखा)
                  </div>
                </div>

                {/* Top Meta: Date on Right */}
                <div className="flex justify-between items-center text-xs sm:text-sm font-medium mt-6">
                  <div className="text-slate-500 dark:text-slate-400">
                    ढाँचा नं: TSC/LIC-CORR-०८१
                  </div>
                  <div className="font-bold text-slate-800 dark:text-slate-200">
                    मिति: <span className="font-mono">२०८१/..../....</span>
                  </div>
                </div>

                {/* Addressee */}
                <div className="mt-4 text-xs sm:text-sm space-y-0.5">
                  <p className="font-bold">श्रीमान् प्रशासकीय अधिकृत ज्यू,</p>
                  <p>शिक्षक सेवा आयोग, सानोठिमी, भक्तपुर।</p>
                  <p className="text-slate-700 dark:text-slate-300">
                    मार्फत: <strong>शिक्षा विकास तथा समन्वय इकाइ, सम्बन्धित जिल्ला</strong>
                  </p>
                </div>

                {/* Subject Line */}
                <div className="text-center my-6">
                  <h3 className="inline-block text-sm sm:text-base font-extrabold text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-white pb-0.5">
                    विषय: अध्यापन अनुमति पत्र (लाइसेन्स) को विवरण सच्याइ पाउँ।
                  </h3>
                </div>

                {/* Salutation & Body */}
                <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-justify">
                  <p className="font-bold">महोदय,</p>
                  <p>
                    म निवेदक ................................................................ ले शिक्षक सेवा आयोगबाट प्राप्त अध्यापन अनुमति पत्र (रोल नम्बर: ........................, दर्ता नम्बर: ........................) मा मेरो ................................................ मा प्राविधिक त्रुटि हुन गएकाले देहाय बमोजिम सच्याइ पाउन प्रमाण कागजातहरू संलग्न गरी यो निवेदन पेश गरेको छु।
                  </p>

                  {/* Official Comparison Table */}
                  <div className="my-4 overflow-x-auto">
                    <div className="text-xs font-bold mb-1.5 text-slate-800 dark:text-slate-200">
                      १. सच्याउनुपर्ने विवरण तालिका:
                    </div>
                    <table className="w-full border-collapse border border-slate-300 dark:border-slate-700 text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100">
                          <th className="border border-slate-300 dark:border-slate-700 p-2.5 text-center w-12 font-bold">क्र.सं.</th>
                          <th className="border border-slate-300 dark:border-slate-700 p-2.5 text-left font-bold">सच्याउनुपर्ने शीर्षक</th>
                          <th className="border border-slate-300 dark:border-slate-700 p-2.5 text-left font-bold text-rose-700 dark:text-rose-400">लाइसेन्समा गलत विवरण</th>
                          <th className="border border-slate-300 dark:border-slate-700 p-2.5 text-left font-bold text-emerald-700 dark:text-emerald-400">नागरिकता/प्रमाण अनुसार सही</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-slate-300 dark:border-slate-700 p-2.5 text-center font-bold">१</td>
                          <td className="border border-slate-300 dark:border-slate-700 p-2.5 font-medium">नामको हिज्जे (Spelling) / जन्ममिति</td>
                          <td className="border border-slate-300 dark:border-slate-700 p-2.5 text-slate-400">................................................</td>
                          <td className="border border-slate-300 dark:border-slate-700 p-2.5 text-slate-400">................................................</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Checklist */}
                  <div className="space-y-1.5 pt-2">
                    <div className="font-bold text-slate-900 dark:text-white">
                      २. संलग्न प्रमाण कागजातहरू:
                    </div>
                    <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300 pl-1 text-xs sm:text-sm">
                      <li>शिक्षक अध्यापन अनुमति पत्र (लाइसेन्स) को सक्कल / प्रमाणित प्रतिलिपि - १ प्रति</li>
                      <li>नेपाली नागरिकता प्रमाण पत्रको प्रमाणित प्रतिलिपि - १ प्रति</li>
                      <li>सम्बन्धित तहको शैक्षिक योग्यता लब्धाङ्क पत्र (Transcript) को प्रमाणित प्रतिलिपि - १ प्रति</li>
                      <li>हालसालै खिचिएको राहदानी (PP) साइजको फोटो - २ प्रति</li>
                      <li>तोकिएको राजस्व दस्तुर (रु १००-३००) बुझाएको सक्कल बैंक भौचर - १ प्रति</li>
                    </ol>
                  </div>

                  {/* Concluding Paragraph */}
                  <p className="pt-2">
                    तसर्थ, उपरोक्तानुसारका आधिकारिक कागजातहरू संलग्न गरी पेश गरेको हुँदा मेरो अध्यापन अनुमति पत्रमा उल्लिखित विवरण सच्याई नयाँ अनुमति पत्र उपलब्ध गराइदिनुहुन हार्दिक अनुरोध गर्दछु।
                  </p>

                  {/* Signature Box */}
                  <div className="pt-8 flex justify-end">
                    <div className="w-64 space-y-1.5 text-xs sm:text-sm border-t border-slate-300 dark:border-slate-700 pt-3">
                      <p className="font-bold text-slate-900 dark:text-white">निवेदक:</p>
                      <p>नाम/थर: ................................................</p>
                      <p>स्थायी ठेगाना: ................................................</p>
                      <p>सम्पर्क फोन: ................................................</p>
                      <p className="pt-3">दस्तखत: ........................................</p>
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
                  <span>Download as PDF</span>
                </button>
                <button
                  onClick={() => setToolViewMode('generator')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer hover:scale-105"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>यसमा आफ्नो विवरण भर्नुहोस् (Autofill Generator)</span>
                </button>
              </div>
            </div>
          )}

          {/* VIEW 2: INTERACTIVE GENERATOR WORKSPACE */}
          {toolViewMode === 'generator' && (
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Generator Input Form (Left 5 Cols) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                    <User className="w-4 h-4" />
                    <span>निवेदक तथा लाइसेन्स विवरण</span>
                  </h3>
                  <span className="text-[11px] text-slate-400 font-medium">१-क्लिक अटो-फिल</span>
                </div>

                <div className="space-y-3 text-xs">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 dark:text-slate-300">
                      निवेदकको नाम र थर *
                    </label>
                    <input
                      type="text"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="उदा: संगीता अधिकारी"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>

                  {/* Roll No & Reg No */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">
                        रोल नम्बर *
                      </label>
                      <input
                        type="text"
                        value={rollNo}
                        onChange={(e) => setRollNo(e.target.value)}
                        placeholder="उदा: २३४०५६७"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">
                        दर्ता नम्बर *
                      </label>
                      <input
                        type="text"
                        value={registrationNo}
                        onChange={(e) => setRegistrationNo(e.target.value)}
                        placeholder="उदा: ८९०१२३"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                      />
                    </div>
                  </div>

                  {/* EDCU District Office */}
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 dark:text-slate-300">
                      सम्बन्धित EDCU कार्यालय (मार्फत) *
                    </label>
                    <input
                      type="text"
                      value={edcuOffice}
                      onChange={(e) => setEdcuOffice(e.target.value)}
                      placeholder="शिक्षा विकास तथा समन्वय इकाइ, जिल्ला"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>

                  {/* Correction Field */}
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 dark:text-slate-300">
                      सच्याउनुपर्ने कुरा (हिज्जे / जन्ममिति / विषय) *
                    </label>
                    <input
                      type="text"
                      value={correctionType}
                      onChange={(e) => setCorrectionType(e.target.value)}
                      placeholder="उदा: नामको हिज्जे / थर / जन्ममिति"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>

                  {/* Wrong vs Correct */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="font-bold text-rose-600 dark:text-rose-400">
                        लाइसेन्समा गलत विवरण
                      </label>
                      <input
                        type="text"
                        value={errorDesc}
                        onChange={(e) => setErrorDesc(e.target.value)}
                        placeholder="उदा: Sangeeta"
                        className="w-full px-3 py-2 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-slate-900 dark:text-white font-medium outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-emerald-600 dark:text-emerald-400">
                        नागरिकता अनुसार सही
                      </label>
                      <input
                        type="text"
                        value={correctDesc}
                        onChange={(e) => setCorrectDesc(e.target.value)}
                        placeholder="उदा: Sangita"
                        className="w-full px-3 py-2 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-slate-900 dark:text-white font-medium outline-none"
                      />
                    </div>
                  </div>

                  {/* Address & Phone */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">
                        स्थायी ठेगाना
                      </label>
                      <input
                        type="text"
                        value={applicantAddress}
                        onChange={(e) => setApplicantAddress(e.target.value)}
                        placeholder="उदा: बनेपा, काभ्रे"
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">
                        सम्पर्क फोन
                      </label>
                      <input
                        type="text"
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        placeholder="९८५१०XXXXX"
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Generator Action Buttons */}
                <div className="pt-2 space-y-2">
                  <button
                    onClick={handleDownloadPdf}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download as PDF (मेरो विवरण सहित)</span>
                  </button>

                  <button
                    onClick={() => copyToClipboard(generatedLetterText, 'gen-text')}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all cursor-pointer"
                  >
                    {copiedKey === 'gen-text' ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-500" />
                        <span>कपी भयो! Word मा Paste गर्नुहोस्</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>तयार भएको निवेदन टेक्स्ट कपी गर्नुहोस्</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Live Preview (Right 7 Cols) - Realistic Document View */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-emerald-600" />
                      <span>प्रत्यक्ष कागजात पूर्वावलोकन (Live Document Preview)</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                      Auto-Updated
                    </span>
                  </div>

                  {/* Realistic White Paper Document Container */}
                  <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl border border-slate-300 dark:border-slate-700 p-6 sm:p-8 shadow-xl max-h-[560px] overflow-y-auto space-y-4 text-xs sm:text-sm leading-relaxed">
                    {/* Official Letterhead */}
                    <div className="text-center pb-3 border-b border-slate-200 dark:border-slate-700">
                      <div className="text-xs text-slate-500 font-semibold">नेपाल सरकार</div>
                      <div className="text-base font-extrabold text-slate-900 dark:text-white">शिक्षक सेवा आयोग</div>
                      <div className="text-xs text-slate-500">सानोठिमी, भक्तपुर</div>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">ढाँचा नं: TSC-०८१</span>
                      <span className="font-bold">मिति: {dateBS || '२०८१/०६/१५'}</span>
                    </div>

                    <div className="text-xs space-y-0.5">
                      <p className="font-bold">श्रीमान् प्रशासकीय अधिकृत ज्यू,</p>
                      <p>शिक्षक सेवा आयोग, सानोठिमी, भक्तपुर।</p>
                      <p className="text-slate-600 dark:text-slate-400">
                        मार्फत: <strong>{edcuOffice || 'शिक्षा विकास तथा समन्वय इकाइ'}</strong>
                      </p>
                    </div>

                    <div className="text-center py-1">
                      <span className="font-extrabold text-xs sm:text-sm underline decoration-slate-800 dark:decoration-slate-200">
                        विषय: अध्यापन अनुमति पत्र (लाइसेन्स) को विवरण सच्याइ पाउँ।
                      </span>
                    </div>

                    <p className="text-justify text-xs leading-relaxed">
                      म निवेदक <strong className="text-emerald-700 dark:text-emerald-400">{applicantName || '...........'}</strong> ले शिक्षक सेवा आयोगबाट प्राप्त अध्यापन अनुमति पत्र (रोल नं: <strong>{rollNo || '.......'}</strong>, दर्ता नं: <strong>{registrationNo || '.......'}</strong>) मा मेरो <strong>{correctionType || 'विवरण'}</strong> मा प्राविधिक त्रुटि भई देहाय बमोजिम सच्याउनुपर्ने भएकाले यो निवेदन पेश गरेको छु।
                    </p>

                    {/* Table */}
                    <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden text-xs">
                      <div className="bg-slate-100 dark:bg-slate-800 p-2 font-bold text-slate-700 dark:text-slate-300">
                        सच्याउनुपर्ने विवरण:
                      </div>
                      <div className="p-2 space-y-1">
                        <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                          <span className="text-rose-600 font-medium">लाइसेन्समा गलत:</span>
                          <span className="font-bold text-rose-700">{errorDesc || '.......'}</span>
                        </div>
                        <div className="flex justify-between pt-1">
                          <span className="text-emerald-600 font-medium">प्रमाण अनुसार सही:</span>
                          <span className="font-bold text-emerald-700">{correctDesc || '.......'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-xs space-y-1">
                      <div className="font-bold">संलग्न कागजातहरू:</div>
                      <p className="text-slate-600 dark:text-slate-400">१. लाइसेन्स प्रतिलिपि, २. नागरिकता प्रतिलिपि, ३. शैक्षिक ट्रान्सक्रिप्ट, ४. २ प्रति फोटो, ५. बैंक भौचर</p>
                    </div>

                    {/* Signature */}
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-700 text-right text-xs">
                      <p className="font-bold">निवेदक: {applicantName || '...........'}</p>
                      <p className="text-slate-500">{applicantAddress} | {applicantPhone}</p>
                      <p className="pt-2 text-slate-400">दस्तखत: ................................</p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    सुझाव: यो फाराम Download as PDF गरी निवेदकको हस्ताक्षर सहित सम्बन्धित कार्यालयमा पेश गर्नुहोस्।
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 3: OFFICIAL CLEAN BLANK TEMPLATE */}
          {toolViewMode === 'blank-template' && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800 text-xs">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    आधिकारिक खाली ढाँचा (Standard Blank Template Text)
                  </h4>
                  <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                    नेपाल सरकार शिक्षक सेवा आयोग सानोठिमी भक्तपुरको आधिकारिक ढाँचा
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => copyToClipboard(resource.fullContentMarkdownNp, 'raw-text')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>टेक्स्ट कपी</span>
                  </button>

                  <button
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs transition-all shadow-xs cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download as PDF</span>
                  </button>
                </div>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-slate-50/80 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-sans text-xs sm:text-sm leading-relaxed whitespace-pre-wrap select-all">
                {resource.fullContentMarkdownNp}
              </div>
            </div>
          )}
        </section>

        {/* ======================================================================= */}
        {/* 3. TARGET AUDIENCE & SUBMISSION OFFICES                                 */}
        {/* ======================================================================= */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>यो कागजात कसका लागि हो र कहाँ बुझाउने?</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Target Audience, Legal Requirements & Office Submission Locations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Box 1: Who is this for? */}
            <div className="p-5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 space-y-3">
              <h3 className="text-sm font-extrabold text-emerald-900 dark:text-emerald-300 flex items-center gap-2">
                <User className="w-4 h-4 text-emerald-600" />
                <span>कसका लागि हो? (Who is this for?)</span>
              </h3>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>शिक्षक अध्यापन अनुमति पत्र (लाइसेन्स) परीक्षा उत्तीर्ण गरेका सम्पूर्ण उम्मेदवारहरू।</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>लाइसेन्स कार्डमा आफ्नो नामको अङ्ग्रेजी वा नेपाली हिज्जे (Spelling) गल्ती भएका शिक्षकहरू।</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>जन्ममिति (DOB), नागरिकता नम्बर, तह (मावि/निमावि/प्रावि) वा विषय फरक परेका शिक्षकहरू।</span>
                </li>
              </ul>
            </div>

            {/* Box 2: Where is this used? */}
            <div className="p-5 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-800/60 space-y-3">
              <h3 className="text-sm font-extrabold text-blue-900 dark:text-blue-300 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                <span>कहाँ बुझाउने? (Where to submit?)</span>
              </h3>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>शिक्षक सेवा आयोग (TSC):</strong> सानोठिमी, भक्तपुर स्थित आयोगको आधिकारिक प्रशासन शाखामा।</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>शिक्षा विकास तथा समन्वय इकाइ (EDCU):</strong> नेपालका ७७ वटै जिल्लास्थित समन्वय इकाइ कार्यालयहरूमा।</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>स्थायी शिक्षक खुला विज्ञापन वा बढुवा दरखास्त भर्नु अगावै त्रुटि सच्याउन यो प्रक्रिया गर्नुपर्छ।</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ======================================================================= */}
        {/* 4. STEP-BY-STEP SUBMISSION GUIDE                                        */}
        {/* ======================================================================= */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-indigo-600" />
              <span>फाराम भर्ने, कागजात संकलन र दर्ता गर्ने चरणबद्ध कार्यविधि (Step-by-Step Guide)</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              How to fill, attach documents, pay revenue, and submit without rejection
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                step: '१',
                title: 'निवेदन तयार गर्नुहोस्',
                desc: 'माथिको अटो-फिल जेनेरेटरबाट आफ्नो विवरण भरी Word (.docx) फाइल डाउनलोड वा प्रिन्ट गर्नुहोस्।',
              },
              {
                step: '२',
                title: 'आवश्यक कागजात संकलन',
                desc: 'नागरिकता प्रतिलिपि, शैक्षिक लब्धाङ्क पत्र (Transcript), २ प्रति फोटो र हालको लाइसेन्स सक्कल जोड्नुहोस्।',
              },
              {
                step: '३',
                title: 'दस्तुर भुक्तानी',
                desc: 'तोकिएको राजस्व दस्तुर (रु १००-३००) तोकिएको बैंक वा EDCU राजस्व खातामा जम्मा गरी भौचर लिनुहोस्।',
              },
              {
                step: '४',
                title: 'कार्यालयमा दर्ता र भरपाई',
                desc: 'सानोठिमी वा EDCU प्रशासन शाखामा दर्ता गराई दर्ता नम्बर सहितको भरपाई सुरक्षित राख्नुहोस्।',
              },
            ].map((st) => (
              <div
                key={st.step}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 space-y-2 relative"
              >
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-extrabold text-xs flex items-center justify-center shadow-xs">
                  {st.step}
                </div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {st.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================================================================= */}
        {/* 5. FREQUENTLY ASKED QUESTIONS (FAQS)                                    */}
        {/* ======================================================================= */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-emerald-600" />
              <span>प्रायः सोधिने प्रश्नहरू (Frequently Asked Questions - FAQs)</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Everything you need to know about correcting TSC license details
            </p>
          </div>

          <div className="space-y-3">
            {faqList.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4.5 text-left flex items-center justify-between gap-3 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-slate-100/60 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {item.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="p-4.5 bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 animate-in fade-in duration-150">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ======================================================================= */}
        {/* 6. RELATED RESOURCES & INTERNAL LINKING (STRICTLY AFTER FAQS)           */}
        {/* ======================================================================= */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <span>सम्बन्धित अन्य आधिकारिक सामग्री तथा फारामहरू (Related Resources)</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                शिक्षक सेवा आयोग, लाइसेन्स र विद्यालय प्रशासनका अन्य मुख्य ढाँचाहरू
              </p>
            </div>

            <button
              onClick={() => onNavigate('resources')}
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              <span>सबै स्रोतहरू हेर्नुहोस्</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedResources.map((item) => (
              <div
                key={item.slug}
                onClick={() => handleSelectRelated(item)}
                className="group p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/40 border border-slate-200 dark:border-slate-700/80 hover:border-emerald-400 transition-all flex flex-col justify-between space-y-3 cursor-pointer shadow-2xs hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">
                      {item.categoryNp}
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                      {item.fileFormat}
                    </span>
                  </div>

                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white mt-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug line-clamp-2">
                    {item.titleNp}
                  </h4>

                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                    {item.summaryNp}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-xs font-bold text-slate-500">
                  <span className="text-[11px] text-slate-400">{item.fileSizeMb}</span>
                  <span className="group-hover:text-emerald-600 dark:group-hover:text-emerald-400 font-extrabold flex items-center gap-1">
                    <span>खोल्नुहोस्</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ========================================================================= */}
      {/* 7. GLOBAL FOOTER CTA DESIGN (MATCHING HOMEPAGE EXACT STYLE & DESIGN)      */}
      {/* ========================================================================= */}
      <section className="py-16 bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {language === 'np'
              ? 'के तपाईंलाई अन्य कुनै शैक्षिक सामग्री वा फाराम आवश्यक छ?'
              : 'Need Any Other Educational Resource or Form?'}
          </h2>
          <p className="text-emerald-100 text-base max-w-2xl mx-auto leading-relaxed">
            {language === 'np'
              ? 'नेपालका शिक्षक, प्राध्यापक र विद्यार्थीहरूका लागि आवश्यक पाठ योजना, सरकारी फाराम, तलब क्याल्कुलेटर र परीक्षा तयारी एकै ठाउँमा।'
              : 'Access verified teaching plans, government appraisal forms, salary calculators, and exam prep designed for Nepal.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href="https://wa.me/9779851024820?text=नमस्ते%20SikshakHub%2C%20मलाई%20यो%20शैक्षिक%20सामग्री%20आवश्यक%20थियो..."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-emerald-900 font-extrabold hover:bg-emerald-50 transition-all shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer text-sm inline-flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-emerald-700" />
              <span>{language === 'np' ? 'ह्वाट्सएप मार्फत सिधै माग्नुहोस्' : 'Request on WhatsApp'}</span>
            </a>
            <button
              onClick={() => {
                onNavigate('resources');
                window.location.hash = 'resources';
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-700/60 hover:bg-emerald-700 text-white font-bold transition-all border border-emerald-500/40 cursor-pointer text-sm"
            >
              {language === 'np' ? 'सबै स्रोत सामग्रीहरू हेर्नुहोस्' : 'Explore All Resources'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
