import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Bell,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  ExternalLink,
  FileEdit,
  FileText,
  HelpCircle,
  Info,
  ListChecks,
  Mail,
  MapPin,
  Phone,
  Scale,
  Search,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { WebsiteView } from '../../types';
import { EDCU_OFFICES, EdcuOffice } from '../../data/edcuDirectoryData';
import {
  buildTransferSearchIndex,
  MUTUAL_TRANSFER_BENEFITS,
  OFFICIAL_EDUCATION_SOURCES,
  PROVINCE_SUMMARIES,
  QUICK_ACCESS_ITEMS,
  TEACHER_TRANSFER_SEO,
  TRANSFER_FAQS,
  TRANSFER_GUIDE_CARDS,
  TRANSFER_NOTICES,
  TRANSFER_SUBROUTE_INFO,
  TRANSFER_TOOL_CARDS,
  TransferSearchItem,
} from '../../data/teacherTransferData';

interface TeacherTransferPortalPageProps {
  language: Language;
  onNavigate: (view: WebsiteView) => void;
  onOpenMutualTransferPortal?: () => void;
}

const renderQuickIcon = (iconKey: string) => {
  switch (iconKey) {
    case 'swap':
      return <ArrowLeftRight className="w-5 h-5" aria-hidden="true" />;
    case 'scale':
      return <Scale className="w-5 h-5" aria-hidden="true" />;
    case 'list':
      return <ListChecks className="w-5 h-5" aria-hidden="true" />;
    case 'file':
      return <FileText className="w-5 h-5" aria-hidden="true" />;
    case 'bell':
      return <Bell className="w-5 h-5" aria-hidden="true" />;
    case 'wrench':
      return <Wrench className="w-5 h-5" aria-hidden="true" />;
    default:
      return <FileText className="w-5 h-5" aria-hidden="true" />;
  }
};

const renderGuideIcon = (iconKey: string) => {
  switch (iconKey) {
    case 'scale':
      return <Scale className="w-5 h-5" aria-hidden="true" />;
    case 'list':
      return <ListChecks className="w-5 h-5" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="w-5 h-5" aria-hidden="true" />;
    case 'file':
      return <FileText className="w-5 h-5" aria-hidden="true" />;
    case 'pen':
      return <FileEdit className="w-5 h-5" aria-hidden="true" />;
    case 'help':
      return <HelpCircle className="w-5 h-5" aria-hidden="true" />;
    default:
      return <FileText className="w-5 h-5" aria-hidden="true" />;
  }
};

const renderToolIcon = (iconKey: string) => {
  switch (iconKey) {
    case 'check':
      return <ShieldCheck className="w-5 h-5" aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardCheck className="w-5 h-5" aria-hidden="true" />;
    case 'file-edit':
      return <FileEdit className="w-5 h-5" aria-hidden="true" />;
    case 'swap':
      return <ArrowLeftRight className="w-5 h-5" aria-hidden="true" />;
    case 'building':
      return <Building2 className="w-5 h-5" aria-hidden="true" />;
    default:
      return <Wrench className="w-5 h-5" aria-hidden="true" />;
  }
};

export const TeacherTransferPortalPage: React.FC<TeacherTransferPortalPageProps> = ({
  language,
  onNavigate,
  onOpenMutualTransferPortal,
}) => {
  // Real client-side search backed by guides, existing resources, FAQs, and 77 verified EDCU offices
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Location browser state (backed by real 7-province / 77-district EDCU_OFFICES)
  const [locationTab, setLocationTab] = useState<'province' | 'district' | 'local'>('province');
  const [selectedProvinceNo, setSelectedProvinceNo] = useState<number>(3); // Bagmati default
  const [districtFilter, setDistrictFilter] = useState('');
  const [selectedOffice, setSelectedOffice] = useState<EdcuOffice | null>(null);

  // FAQ Accordion state
  const [openFaqId, setOpenFaqId] = useState<string | null>(TRANSFER_FAQS[0]?.id ?? null);

  // Honest modal for planned/future routes so there are zero broken clicks
  const [routeNoticePath, setRouteNoticePath] = useState<string | null>(null);

  const searchIndex = useMemo(() => buildTransferSearchIndex(), []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return searchIndex
      .filter(
        (item) =>
          item.titleNp.toLowerCase().includes(q) ||
          item.descriptionNp.toLowerCase().includes(q) ||
          item.categoryLabelNp.toLowerCase().includes(q) ||
          item.keywords.some((k) => k.toLowerCase().includes(q))
      )
      .slice(0, 8);
  }, [searchQuery, searchIndex]);

  const provinceDistricts = useMemo(() => {
    return EDCU_OFFICES.filter((office) => office.provinceNo === selectedProvinceNo);
  }, [selectedProvinceNo]);

  const filteredDistricts = useMemo(() => {
    const q = districtFilter.trim().toLowerCase();
    if (!q) return EDCU_OFFICES;
    return EDCU_OFFICES.filter(
      (office) =>
        office.districtNp.toLowerCase().includes(q) ||
        office.districtEn.toLowerCase().includes(q) ||
        office.provinceNp.toLowerCase().includes(q) ||
        office.locationNp.toLowerCase().includes(q)
    );
  }, [districtFilter]);

  // Synchronize SEO metadata & structured data cleanly (avoiding duplicates on unmount)
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const prevTitle = document.title;
    const prevLang = document.documentElement.lang;
    document.documentElement.lang = 'ne';
    document.title = TEACHER_TRANSFER_SEO.title;

    const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      const created = !el;
      const prevContent = el?.getAttribute('content') ?? null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
      return { el, created, prevContent };
    };

    const metaChanges = [
      upsertMeta('name', 'description', TEACHER_TRANSFER_SEO.description),
      upsertMeta('name', 'keywords', [TEACHER_TRANSFER_SEO.primaryKeyword, ...TEACHER_TRANSFER_SEO.secondaryKeywords].join(', ')),
      upsertMeta('property', 'og:type', 'website'),
      upsertMeta('property', 'og:title', TEACHER_TRANSFER_SEO.title),
      upsertMeta('property', 'og:description', TEACHER_TRANSFER_SEO.description),
      upsertMeta('property', 'og:url', TEACHER_TRANSFER_SEO.canonicalUrl),
      upsertMeta('property', 'og:site_name', TEACHER_TRANSFER_SEO.siteName),
      upsertMeta('name', 'twitter:card', 'summary_large_image'),
      upsertMeta('name', 'twitter:title', TEACHER_TRANSFER_SEO.title),
      upsertMeta('name', 'twitter:description', TEACHER_TRANSFER_SEO.description),
    ];

    // Canonical link management (avoid duplicate canonical tags)
    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    const canonicalCreated = !canonicalEl;
    const prevCanonicalHref = canonicalEl?.getAttribute('href') ?? null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', TEACHER_TRANSFER_SEO.canonicalUrl);

    // JSON-LD Structured Data: WebPage + BreadcrumbList + FAQPage
    const jsonLdId = 'teacher-transfer-jsonld';
    const existingScript = document.getElementById(jsonLdId);
    if (existingScript) existingScript.remove();

    const scriptEl = document.createElement('script');
    scriptEl.id = jsonLdId;
    scriptEl.type = 'application/ld+json';
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${TEACHER_TRANSFER_SEO.canonicalUrl}#webpage`,
          url: TEACHER_TRANSFER_SEO.canonicalUrl,
          name: TEACHER_TRANSFER_SEO.title,
          description: TEACHER_TRANSFER_SEO.description,
          inLanguage: 'ne',
          isPartOf: {
            '@type': 'WebSite',
            name: TEACHER_TRANSFER_SEO.siteName,
            url: 'https://sikshakhub.com/',
          },
          breadcrumb: {
            '@id': `${TEACHER_TRANSFER_SEO.canonicalUrl}#breadcrumb`,
          },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${TEACHER_TRANSFER_SEO.canonicalUrl}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'गृहपृष्ठ',
              item: 'https://sikshakhub.com/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: TEACHER_TRANSFER_SEO.h1,
              item: TEACHER_TRANSFER_SEO.canonicalUrl,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: TRANSFER_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.questionNp,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answerNp,
            },
          })),
        },
      ],
    });
    document.head.appendChild(scriptEl);

    return () => {
      document.title = prevTitle;
      document.documentElement.lang = prevLang;
      metaChanges.forEach(({ el, created, prevContent }) => {
        if (created) {
          el.remove();
        } else if (prevContent !== null) {
          el.setAttribute('content', prevContent);
        }
      });
      if (canonicalCreated) {
        canonicalEl?.remove();
      } else if (prevCanonicalHref !== null) {
        canonicalEl?.setAttribute('href', prevCanonicalHref);
      }
      document.getElementById(jsonLdId)?.remove();
    };
  }, []);

  // Navigation helpers
  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navigateToResourceSlug = (slug: string) => {
    try {
      window.history.pushState({ slug }, '', `/resources/${slug}`);
    } catch {
      // ignore
    }
    onNavigate('resources');
    // Preserve deep link path for PublicResourcesPage initializer
    try {
      window.history.replaceState({ slug }, '', `/resources/${slug}`);
      window.dispatchEvent(new PopStateEvent('popstate'));
    } catch {
      // ignore
    }
  };

  const navigateToEdcuDirectory = () => {
    onNavigate('tools');
    try {
      window.history.replaceState({}, '', '/free-tools/edcu-77-district-directory');
      window.dispatchEvent(new PopStateEvent('popstate'));
    } catch {
      // ignore
    }
  };

  const handleSearchItemSelect = (item: TransferSearchItem) => {
    setIsSearchFocused(false);
    if (item.actionType === 'scroll') {
      scrollToSection(item.actionTarget);
      return;
    }
    if (item.actionType === 'resource-slug') {
      navigateToResourceSlug(item.actionTarget);
      return;
    }
    if (item.actionType === 'tools-edcu') {
      navigateToEdcuDirectory();
      return;
    }
    if (item.actionType === 'upcoming-route') {
      setRouteNoticePath(item.actionTarget);
    }
  };

  const handlePlannedRouteClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    fallbackScrollId?: string
  ) => {
    e.preventDefault();
    if (fallbackScrollId) {
      scrollToSection(fallbackScrollId);
      return;
    }
    setRouteNoticePath(href);
  };

  const activeSubrouteModalInfo = routeNoticePath
    ? TRANSFER_SUBROUTE_INFO[routeNoticePath] ?? {
        titleNp: routeNoticePath,
        noteNp: 'यो पृष्ठ हाल सम्पादकीय तथा प्राविधिक तयारीको क्रममा छ।',
      }
    : null;

  return (
    <main className="w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors">
      {/* ===================================================================== */}
      {/* SECTION 1: HERO (Aligned with Home.tsx above-the-fold design system)  */}
      {/* ===================================================================== */}
      <section className="relative overflow-hidden pt-8 pb-14 sm:pt-12 sm:pb-16 md:pt-14 md:pb-20 border-b border-slate-200/60 dark:border-slate-800 bg-gradient-to-b from-emerald-50/60 via-white to-slate-50 dark:from-emerald-950/30 dark:via-slate-950 dark:to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Semantic Breadcrumb Navigation (centered to match hero) */}
          <nav aria-label="Breadcrumb" className="mb-5 flex justify-center">
            <ol className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline transition-colors"
                >
                  {language === 'np' ? 'गृहपृष्ठ' : 'Home'}
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
              <li className="text-slate-900 dark:text-slate-100 font-semibold" aria-current="page">
                {TEACHER_TRANSFER_SEO.h1}
              </li>
            </ol>
          </nav>

          <div className="text-center max-w-3xl mx-auto space-y-5">
            {/* Explicit H1 matching SEO spec in SikshakHub emerald badge style */}
            <h1 className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm font-bold shadow-2xs">
              <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{TEACHER_TRANSFER_SEO.h1}</span>
            </h1>

            <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.2] text-balance">
              शिक्षक सरुवासम्बन्धी{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400">
                सम्पूर्ण जानकारी
              </span>{' '}
              एकै ठाउँमा
            </p>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto">
              शिक्षक सरुवाका नियम, प्रक्रिया, आवश्यक कागजात, आधिकारिक सूचना तथा पारस्परिक सरुवाका लागि उपयुक्त शिक्षक साथी खोज्ने सुविधा अब एउटै प्लेटफर्ममा।
            </p>

            {/* Primary & Secondary CTAs matching Home.tsx */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
              <a
                href="/dashboard#mutual-transfer"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenMutualTransferPortal) {
                    onOpenMutualTransferPortal();
                  } else {
                    onNavigate('dashboard');
                  }
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] text-sm sm:text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-xl shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                <span>पारस्परिक सरुवा पार्टनर खोज्नुहोस्</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="/teacher-transfer/process/"
                onClick={(e) => handlePlannedRouteClick(e, '/teacher-transfer/process/', 'guides-and-information')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xs transition-all hover:border-emerald-300 dark:hover:border-emerald-700 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                <span>सरुवा प्रक्रिया जान्नुहोस्</span>
              </a>
            </div>

            {/* Functional Search Interface centered to match hero */}
            <div className="pt-3 relative max-w-2xl mx-auto text-left">
              <label htmlFor="transfer-portal-search" className="sr-only">
                सरुवा गाइड, नियम, फाराम, प्रश्नोत्तर वा जिल्ला खोज्नुहोस्
              </label>
              <div className="relative flex items-center">
                <Search
                  className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="transfer-portal-search"
                  type="search"
                  value={searchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="सरुवा नियम, निवेदन फाराम, प्रश्न वा जिल्ला खोज्नुहोस् (जस्तै: काठमाडौँ, नियम, निवेदन)..."
                  className="w-full pl-12 pr-10 py-3.5 min-h-[50px] rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="खोजी खाली गर्नुहोस्"
                    className="p-1.5 mr-2 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Search Results Dropdown */}
              {isSearchFocused && searchQuery.trim().length > 0 && (
                <div
                  role="region"
                  aria-label="खोजी नतिजाहरू"
                  className="mt-2 w-full bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg overflow-hidden z-20 relative"
                >
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                    <span>खोजी नतिजा: {searchResults.length}</span>
                    <button
                      type="button"
                      onClick={() => setIsSearchFocused(false)}
                      className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium"
                    >
                      बन्द गर्नुहोस्
                    </button>
                  </div>

                  {searchResults.length === 0 ? (
                    <div className="p-5 text-sm text-slate-600 dark:text-slate-400">
                      "{searchQuery}" सँग मिल्दो जानकारी भेटिएन। कृपया अर्को शब्द (जस्तै: निवेदन, नियमावली, पारस्परिक, कास्की) प्रयोग गरी खोज्नुहोस्।
                    </div>
                  ) : (
                    <ul className="divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto">
                      {searchResults.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => handleSearchItemSelect(item)}
                            className="w-full text-left px-4 py-3 hover:bg-emerald-50/70 dark:hover:bg-slate-800/70 transition-colors flex flex-col gap-0.5"
                          >
                            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                              {item.categoryLabelNp}
                            </span>
                            <span className="text-sm font-bold text-slate-900 dark:text-white">
                              {item.titleNp}
                            </span>
                            <span className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                              {item.descriptionNp}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* Subtle factual metadata note (centered) */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                <span>स्रोत: शिक्षा नियमावली तथा आधिकारिक निर्देशिका</span>
                <span aria-hidden="true">·</span>
                <span>७ प्रदेश, ७७ जिल्ला EDCU सम्पर्क</span>
                <span aria-hidden="true">·</span>
                <span>Sikshak Hub</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 2: QUICK ACCESS                                               */}
      {/* ===================================================================== */}
      <section className="py-12 sm:py-16" aria-labelledby="quick-access-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2
              id="quick-access-heading"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight"
            >
              तपाईंलाई के चाहिएको छ?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {QUICK_ACCESS_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handlePlannedRouteClick(e, item.href, item.targetSectionId)}
                className="group bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 dark:hover:border-emerald-500 shadow-2xs hover:shadow-md transition-all flex items-start gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-center shrink-0">
                  {renderQuickIcon(item.iconKey)}
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {item.titleNp}
                    </h3>
                    <ChevronRight
                      className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 shrink-0 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.descriptionNp}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 3: MUTUAL TRANSFER FEATURE (High Priority)                    */}
      {/* ===================================================================== */}
      <section
        id="mutual-transfer-feature"
        className="py-12 sm:py-16 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800"
        aria-labelledby="mutual-transfer-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centralized Section Heading */}
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <p className="text-xs sm:text-sm font-bold text-emerald-600 dark:text-emerald-400 tracking-wide">
              पारस्परिक सरुवा सुविधा · आगामी समर्पित सेवा
            </p>
            <h2
              id="mutual-transfer-heading"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight text-balance"
            >
              पारस्परिक सरुवाका लागि आफूलाई मिल्ने शिक्षक साथी खोज्नुहोस्।
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
              तपाईं हाल कार्यरत रहेको स्थानमा आउन चाहने र तपाईं जान चाहेको स्थानमा कार्यरत शिक्षकसँग सम्पर्क स्थापित गर्ने अवसर।
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Benefits & CTA */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <ul className="space-y-3 pt-1">
                {MUTUAL_TRANSFER_BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800 dark:text-slate-200"
                  >
                    <Check
                      className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                <a
                  href="/dashboard#mutual-transfer"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenMutualTransferPortal) {
                      onOpenMutualTransferPortal();
                    } else {
                      onNavigate('dashboard');
                    }
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-600/20 transition-all hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                >
                  <span>पारस्परिक सरुवा सेवा प्रयोग गर्नुहोस्</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1 flex items-start gap-2">
                <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  ध्यानाकर्षण: पारस्परिक स्थान मिलान वा आपसी सहमतिले मात्र सरुवाको कानुनी योग्यता वा अन्तिम स्वीकृति सुनिश्चित हुँदैन। सरुवा प्रक्रिया प्रचलित कानुन र सम्बन्धित निकायको स्वीकृतिमा निर्भर रहन्छ।
                </span>
              </p>
            </div>

            {/* Right Visual Diagram: Reciprocal Location Matching Example (Illustrative Only) */}
            <div className="lg:col-span-6 flex items-center">
              <div className="w-full bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    पारस्परिक मिलानको उदाहरण
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    उदाहरण मात्र · वास्तविक प्रोफाइल होइन
                  </span>
                </div>

                {/* Reciprocal Visual Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-4 items-center">
                  {/* Teacher A */}
                  <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                    <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                      शिक्षक A
                    </p>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="block text-xs text-slate-500 dark:text-slate-400">
                          हालको स्थान
                        </span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          काठमाडौँ
                        </span>
                      </div>
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                        <span className="block text-xs text-slate-500 dark:text-slate-400">
                          जान चाहेको स्थान
                        </span>
                        <span className="font-semibold text-teal-700 dark:text-teal-400">
                          चितवन
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Reciprocal Swap Connector */}
                  <div className="flex sm:flex-col items-center justify-center gap-1 py-1 text-emerald-700 dark:text-emerald-400">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center">
                      <ArrowLeftRight className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 whitespace-nowrap">
                      स्थान मिलान
                    </span>
                  </div>

                  {/* Teacher B */}
                  <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                    <p className="text-sm font-bold text-teal-700 dark:text-teal-400">
                      शिक्षक B
                    </p>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="block text-xs text-slate-500 dark:text-slate-400">
                          हालको स्थान
                        </span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          चितवन
                        </span>
                      </div>
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                        <span className="block text-xs text-slate-500 dark:text-slate-400">
                          जान चाहेको स्थान
                        </span>
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          काठमाडौँ
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Explanation below example */}
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-200 dark:border-slate-800">
                  यी दुवै शिक्षकले प्रचलित आधिकारिक योग्यता, तह–विषय मिलान तथा सम्बन्धित निकायको स्वीकृति सर्तहरूको अधीनमा रही सम्भावित पारस्परिक सरुवा अवसरबारे छलफल र प्रक्रिया अघि बढाउन सक्नेछन्।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 4: GUIDES AND INFORMATION                                     */}
      {/* ===================================================================== */}
      <section
        id="guides-and-information"
        className="py-12 sm:py-16"
        aria-labelledby="guides-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2
              id="guides-heading"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight"
            >
              शिक्षक सरुवासम्बन्धी सम्पूर्ण जानकारी
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              कानुनी समीक्षा र स्रोत प्रमाणीकरणपछि प्रत्येक विषयका विस्तृत गाइडहरू यहाँ प्रकाशित गरिनेछन्।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TRANSFER_GUIDE_CARDS.map((card) => (
              <article
                key={card.id}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-center shrink-0">
                      {renderGuideIcon(card.iconKey)}
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {card.status === 'available' ? 'सन्दर्भ सामग्री उपलब्ध' : 'प्रकाशनको तयारीमा'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    <a
                      href={card.href}
                      onClick={(e) => {
                        if (card.status === 'available' && card.existingResourceSlug) {
                          e.preventDefault();
                          navigateToResourceSlug(card.existingResourceSlug);
                        } else {
                          handlePlannedRouteClick(e, card.href);
                        }
                      }}
                      className="hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline transition-colors"
                    >
                      {card.titleNp}
                    </a>
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {card.descriptionNp}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-sm">
                  {card.existingResourceSlug ? (
                    <button
                      type="button"
                      onClick={() => navigateToResourceSlug(card.existingResourceSlug!)}
                      className="inline-flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      <span>{card.existingResourceLabelNp || 'उपलब्ध सामग्री हेर्नुहोस्'}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <a
                      href={card.href}
                      onClick={(e) => handlePlannedRouteClick(e, card.href)}
                      className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline"
                    >
                      <span>पृष्ठ स्थिति हेर्नुहोस्</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 5: FREE TOOLS                                                 */}
      {/* ===================================================================== */}
      <section
        id="free-tools"
        className="py-12 sm:py-16 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800"
        aria-labelledby="free-tools-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2
              id="free-tools-heading"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight"
            >
              शिक्षक सरुवाका लागि उपयोगी निःशुल्क टुल्स
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              हाल उपलब्ध निःशुल्क उपकरणहरू सिधै प्रयोग गर्न सक्नुहुन्छ। निर्माणधीन टुल्सलाई स्पष्ट रूपमा &ldquo;चाँडै आउँदैछ&rdquo; भनेर चिनाइएको छ।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TRANSFER_TOOL_CARDS.map((tool) => {
              const isAvailable = tool.status === 'available';
              return (
                <article
                  key={tool.id}
                  className={`rounded-2xl p-6 border flex flex-col justify-between gap-5 transition-all ${
                    isAvailable
                      ? 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 shadow-2xs hover:shadow-md'
                      : 'bg-slate-50/60 dark:bg-slate-950/60 border-dashed border-slate-300 dark:border-slate-700'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isAvailable
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/60'
                            : 'bg-slate-200/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {renderToolIcon(tool.iconKey)}
                      </div>
                      <span
                        className={`text-xs font-semibold ${
                          isAvailable
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {isAvailable ? 'उपलब्ध · निःशुल्क' : 'चाँडै आउँदैछ'}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {tool.titleNp}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {tool.descriptionNp}
                    </p>
                  </div>

                  <div>
                    {isAvailable ? (
                      <a
                        href={tool.href}
                        onClick={(e) => {
                          e.preventDefault();
                          if (tool.actionType === 'resource-slug' && tool.actionTarget) {
                            navigateToResourceSlug(tool.actionTarget);
                          } else if (tool.actionType === 'tools-edcu') {
                            navigateToEdcuDirectory();
                          }
                        }}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-bold text-sm shadow-sm transition-colors whitespace-nowrap"
                      >
                        <span>{tool.ctaLabelNp}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setRouteNoticePath(tool.href)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-sm hover:border-emerald-400 transition-colors whitespace-nowrap"
                      >
                        <span>{tool.ctaLabelNp}</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 6: LATEST TRANSFER NOTICES                                    */}
      {/* ===================================================================== */}
      <section
        id="latest-notices"
        className="py-12 sm:py-16"
        aria-labelledby="notices-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <h2
              id="notices-heading"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight"
            >
              शिक्षक सरुवासम्बन्धी नयाँ सूचना
            </h2>

            <a
              href="/teacher-transfer/notices/"
              onClick={(e) => handlePlannedRouteClick(e, '/teacher-transfer/notices/')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline whitespace-nowrap"
            >
              <span>सबै सूचना हेर्नुहोस्</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {TRANSFER_NOTICES.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xs">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-center shrink-0">
                  <Bell className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <p className="text-base font-bold text-slate-900 dark:text-white">
                    हाल कुनै नयाँ सूचना उपलब्ध छैन। नयाँ सूचना प्रकाशित भएपछि यहाँ हेर्न सक्नुहुनेछ।
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                    अद्यावधिक आधिकारिक सूचना, परिपत्र तथा मितिहरूका लागि तलका सरकारी निकायहरूका आधिकारिक वेबसाइट वा सम्बन्धित स्थानीय तह/EDCU कार्यालय जाँच गर्नुहोस्।
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {OFFICIAL_EDUCATION_SOURCES.map((src) => (
                  <a
                    key={src.url}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors"
                  >
                    <span className="truncate">{src.nameNp}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TRANSFER_NOTICES.map((notice) => (
                <article
                  key={notice.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-2 shadow-2xs"
                >
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <span>{notice.authorityNp}</span>
                    <span aria-hidden="true"> · </span>
                    <time>{notice.publishedDateNp}</time>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {notice.titleNp}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{notice.summaryNp}</p>
                  <div className="flex flex-wrap items-center gap-4 pt-2 text-sm">
                    <a
                      href={notice.officialSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline inline-flex items-center gap-1"
                    >
                      <span>आधिकारिक स्रोत</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={notice.detailsHref}
                      className="text-slate-700 dark:text-slate-300 font-semibold hover:underline"
                    >
                      विवरण हेर्नुहोस्
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 7: BROWSE BY LOCATION (Verified 7 Provinces & 77 EDCU Data)   */}
      {/* ===================================================================== */}
      <section
        id="browse-by-location"
        className="py-12 sm:py-16 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800"
        aria-labelledby="location-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <h2
              id="location-heading"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight"
            >
              जिल्ला तथा स्थानीय तहअनुसार जानकारी खोज्नुहोस्।
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Sikshak Hub को प्रमाणित ७ प्रदेश र ७७ जिल्लाका शिक्षा विकास तथा समन्वय इकाइ (EDCU) सम्पर्क निर्देशिकाबाट विवरण हेर्नुहोस्।
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={navigateToEdcuDirectory}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline whitespace-nowrap"
              >
                <span>पूर्ण EDCU निर्देशिका खोल्नुहोस्</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Interactive Tab Controls (centered) */}
          <div className="flex justify-center mb-6">
            <div
              role="tablist"
              aria-label="स्थानअनुसार खोजी विकल्प"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800"
            >
              {[
                { id: 'province', label: 'प्रदेशअनुसार' },
                { id: 'district', label: 'जिल्लाअनुसार' },
                { id: 'local', label: 'स्थानीय तहअनुसार' },
              ].map((tab) => {
                const active = locationTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setLocationTab(tab.id as 'province' | 'district' | 'local');
                      setSelectedOffice(null);
                    }}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Panel 1: Province */}
          {locationTab === 'province' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {PROVINCE_SUMMARIES.map((prov) => {
                  const isActive = selectedProvinceNo === prov.provinceNo;
                  return (
                    <button
                      key={prov.provinceNo}
                      type="button"
                      onClick={() => {
                        setSelectedProvinceNo(prov.provinceNo);
                        setSelectedOffice(null);
                      }}
                      className={`text-left p-3.5 rounded-xl border transition-colors ${
                        isActive
                          ? 'bg-emerald-600 dark:bg-emerald-600 border-emerald-600 dark:border-emerald-600 text-white shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 hover:border-emerald-500'
                      }`}
                    >
                      <span className="block text-sm font-bold truncate">{prov.provinceNp}</span>
                      <span
                        className={`block text-xs mt-1 tabular-nums ${
                          isActive ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {prov.districtCount} जिल्ला
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {provinceDistricts.map((office) => (
                  <button
                    key={office.id}
                    type="button"
                    onClick={() => setSelectedOffice(office)}
                    className={`text-left p-4 rounded-xl border transition-colors ${
                      selectedOffice?.id === office.id
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 dark:border-emerald-500'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-emerald-500'
                    }`}
                  >
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {office.districtNp}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate">
                      {office.locationNp}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tab Panel 2: District Search */}
          {locationTab === 'district' && (
            <div className="space-y-4">
              <div className="max-w-md mx-auto relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={districtFilter}
                  onChange={(e) => setDistrictFilter(e.target.value)}
                  placeholder="जिल्लाको नाम खोज्नुहोस् (जस्तै: कास्की, चितवन, Morang)..."
                  className="w-full pl-10 pr-4 py-2.5 min-h-[44px] rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              {filteredDistricts.length === 0 ? (
                <p className="text-sm text-slate-600 dark:text-slate-400 py-4 text-center">
                  "{districtFilter}" सँग मिल्दो जिल्ला भेटिएन।
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-h-96 overflow-y-auto pr-1">
                  {filteredDistricts.map((office) => (
                    <button
                      key={office.id}
                      type="button"
                      onClick={() => setSelectedOffice(office)}
                      className={`text-left p-4 rounded-xl border transition-colors ${
                        selectedOffice?.id === office.id
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 dark:border-emerald-500'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-emerald-500'
                      }`}
                    >
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {office.districtNp}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {office.provinceNp}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab Panel 3: Local Level (Honest state) */}
          {locationTab === 'local' && (
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-center max-w-2xl mx-auto">
              <p className="text-base font-bold text-slate-900 dark:text-white">
                स्थानीय तहअनुसार सरुवा सूचना तथा विवरण अझै उपलब्ध छैन।
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                अप्रामाणिक रिक्त दरबन्दी वा पालिकास्तरीय सूचना प्रकाशित नगर्ने नीतिका कारण ७५३ वटै स्थानीय तहको छुट्टै पृष्ठ हाल तयार गरिएको छैन। हाल प्रदेश र ७७ जिल्लाका EDCU सम्पर्क विवरणबाट आवश्यक कार्यालय समन्वय जानकारी हेर्न सक्नुहुन्छ।
              </p>
            </div>
          )}

          {/* Selected District Verified EDCU Detail Card */}
          {selectedOffice && locationTab !== 'local' && (
            <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-emerald-50/70 dark:bg-slate-950 border border-emerald-200 dark:border-emerald-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {selectedOffice.provinceNp} · शिक्षा विकास तथा समन्वय इकाइ (EDCU)
                </p>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {selectedOffice.districtNp} ({selectedOffice.districtEn})
                </h3>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-slate-700 dark:text-slate-300 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{selectedOffice.locationNp}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{selectedOffice.phone}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{selectedOffice.email}</span>
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOffice(null)}
                className="self-start md:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>बन्द गर्नुहोस्</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 8: FAQ                                                        */}
      {/* ===================================================================== */}
      <section
        id="transfer-faq"
        className="py-12 sm:py-16"
        aria-labelledby="faq-heading"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2
              id="faq-heading"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight"
            >
              शिक्षक सरुवासम्बन्धी बारम्बार सोधिने प्रश्नहरू
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              कानुन तथा कार्यविधि समयअनुसार परिवर्तन हुन सक्ने भएकाले अन्तिम निर्णय अघि सम्बन्धित आधिकारिक कार्यालयसँग पुष्टि गर्नुहोस्।
            </p>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xs">
            {TRANSFER_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-answer`}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-emerald-600"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                      {faq.questionNp}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-emerald-600 dark:text-emerald-400' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`${faq.id}-answer`}
                      className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed space-y-2"
                    >
                      <p>{faq.answerNp}</p>
                      {faq.sourceUrl && faq.sourceLabelNp && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          सन्दर्भ स्रोत:{' '}
                          <a
                            href={faq.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                          >
                            <span>{faq.sourceLabelNp}</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 9: FINAL CTA (Matches Home.tsx gradient CTA banner)           */}
      {/* ===================================================================== */}
      <section className="py-16 bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-balance">
            आफ्नो सरुवा यात्रालाई आजै अगाडि बढाउनुहोस्।
          </h2>

          <p className="text-sm sm:text-base text-emerald-100 leading-relaxed max-w-2xl mx-auto">
            आवश्यक जानकारी प्राप्त गर्नुहोस्, सरुवा प्रक्रिया बुझ्नुहोस् र पारस्परिक सरुवाका लागि आफूलाई मिल्ने शिक्षक साथी खोज्नुहोस्।
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <a
              href="/dashboard#mutual-transfer"
              onClick={(e) => {
                e.preventDefault();
                if (onOpenMutualTransferPortal) {
                  onOpenMutualTransferPortal();
                } else {
                  onNavigate('dashboard');
                }
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 min-h-[48px] rounded-xl bg-white hover:bg-emerald-50 text-emerald-900 font-extrabold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all whitespace-nowrap"
            >
              <span>पारस्परिक सरुवा पार्टनर खोज्नुहोस्</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="/teacher-transfer/rules/"
              onClick={(e) => handlePlannedRouteClick(e, '/teacher-transfer/rules/', 'guides-and-information')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 min-h-[48px] rounded-xl bg-emerald-700/60 hover:bg-emerald-700 text-white border border-emerald-500/40 font-bold text-sm sm:text-base transition-all whitespace-nowrap"
            >
              <span>सरुवा गाइडहरू पढ्नुहोस्</span>
            </a>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* EDITORIAL / UPCOMING ROUTE MODAL (Prevents Broken Links & 404s)       */}
      {/* ===================================================================== */}
      {routeNoticePath && activeSubrouteModalInfo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="route-notice-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setRouteNoticePath(null)}
        >
          <div
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 max-w-lg w-full p-6 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  प्रकाशनको तयारीमा
                </p>
                <h3
                  id="route-notice-title"
                  className="text-lg font-bold text-slate-900 dark:text-white leading-snug"
                >
                  {activeSubrouteModalInfo.titleNp}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRouteNoticePath(null)}
                aria-label="बन्द गर्नुहोस्"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {activeSubrouteModalInfo.noteNp}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-end gap-2.5">
              {activeSubrouteModalInfo.relatedResourceSlug && (
                <button
                  type="button"
                  onClick={() => {
                    const slug = activeSubrouteModalInfo.relatedResourceSlug!;
                    setRouteNoticePath(null);
                    navigateToResourceSlug(slug);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors"
                >
                  <span>{activeSubrouteModalInfo.relatedResourceLabelNp || 'सम्बन्धित सामग्री हेर्नुहोस्'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setRouteNoticePath(null)}
                className="px-4 py-2.5 min-h-[42px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm transition-colors"
              >
                बन्द गर्नुहोस्
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
