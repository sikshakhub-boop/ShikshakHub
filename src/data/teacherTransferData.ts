import { EDCU_OFFICES } from './edcuDirectoryData';

export const TEACHER_TRANSFER_SEO = {
  path: '/teacher-transfer/',
  canonicalUrl: 'https://sikshakhub.com/teacher-transfer/',
  title: 'शिक्षक सरुवा पोर्टल | नियम, प्रक्रिया, सूचना तथा पारस्परिक सरुवा',
  description:
    'शिक्षक सरुवासम्बन्धी नियम, प्रक्रिया, आवश्यक कागजात, आधिकारिक सूचना, उपयोगी टुल्स र पारस्परिक सरुवाका लागि शिक्षक साथी खोज्ने सुविधा एकै ठाउँमा।',
  h1: 'शिक्षक सरुवा पोर्टल',
  primaryKeyword: 'शिक्षक सरुवा',
  secondaryKeywords: [
    'शिक्षक पारस्परिक सरुवा',
    'शिक्षक सरुवा प्रक्रिया',
    'शिक्षक सरुवा नियम',
    'शिक्षक सरुवा निवेदन',
    'शिक्षक सरुवा सूचना',
    'शिक्षक सरुवा आवश्यक कागजात',
  ],
  ogImage: 'https://sikshakhub.com/og-teacher-transfer.png',
  siteName: 'Sikshak Hub (शिक्षक हब)',
} as const;

export type TransferRouteStatus = 'available' | 'upcoming';

export interface TransferQuickAccessItem {
  id: string;
  titleNp: string;
  descriptionNp: string;
  href: string;
  status: TransferRouteStatus;
  iconKey: 'swap' | 'scale' | 'list' | 'file' | 'bell' | 'wrench';
  targetSectionId?: string;
}

export interface TransferGuideCard {
  id: string;
  titleNp: string;
  descriptionNp: string;
  href: string;
  status: TransferRouteStatus;
  iconKey: 'scale' | 'list' | 'shield' | 'file' | 'pen' | 'help';
  /** Existing verified SikshakHub resource path if users want immediate related reading */
  existingResourceSlug?: string;
  existingResourceLabelNp?: string;
}

export interface TransferToolCard {
  id: string;
  titleNp: string;
  descriptionNp: string;
  href: string;
  status: TransferRouteStatus;
  iconKey: 'check' | 'clipboard' | 'file-edit' | 'swap' | 'building';
  ctaLabelNp: string;
  /** Internal action type when clicking an already implemented tool */
  actionType?: 'resource-slug' | 'tools-edcu' | 'upcoming-route';
  actionTarget?: string;
}

export interface TransferNoticeItem {
  id: string;
  titleNp: string;
  authorityNp: string;
  publishedDateNp: string;
  summaryNp: string;
  officialSourceUrl: string;
  detailsHref: string;
}

export interface TransferFaqItem {
  id: string;
  questionNp: string;
  answerNp: string;
  sourceLabelNp?: string;
  sourceUrl?: string;
}

export interface TransferSearchItem {
  id: string;
  titleNp: string;
  categoryLabelNp: string;
  descriptionNp: string;
  href: string;
  keywords: string[];
  actionType: 'scroll' | 'resource-slug' | 'tools-edcu' | 'external' | 'upcoming-route';
  actionTarget: string;
}

/**
 * SECTION 2: QUICK ACCESS (Exact 6 items as requested)
 */
export const QUICK_ACCESS_ITEMS: TransferQuickAccessItem[] = [
  {
    id: 'qa-mutual',
    titleNp: 'पारस्परिक सरुवा',
    descriptionNp: 'आफूलाई मिल्ने शिक्षक साथी खोज्नुहोस्।',
    href: '/mutual-transfer/',
    status: 'upcoming',
    iconKey: 'swap',
    targetSectionId: 'mutual-transfer-feature',
  },
  {
    id: 'qa-rules',
    titleNp: 'सरुवा नियम',
    descriptionNp: 'शिक्षक सरुवासम्बन्धी नियम तथा कानुनी व्यवस्था बुझ्नुहोस्।',
    href: '/teacher-transfer/rules/',
    status: 'upcoming',
    iconKey: 'scale',
    targetSectionId: 'guides-and-information',
  },
  {
    id: 'qa-process',
    titleNp: 'सरुवा प्रक्रिया',
    descriptionNp: 'सरुवाका लागि आवश्यक चरणहरू जान्नुहोस्।',
    href: '/teacher-transfer/process/',
    status: 'upcoming',
    iconKey: 'list',
    targetSectionId: 'guides-and-information',
  },
  {
    id: 'qa-documents',
    titleNp: 'आवश्यक कागजात',
    descriptionNp: 'सरुवाका लागि आवश्यक कागजातबारे जानकारी लिनुहोस्।',
    href: '/teacher-transfer/documents/',
    status: 'upcoming',
    iconKey: 'file',
    targetSectionId: 'guides-and-information',
  },
  {
    id: 'qa-notices',
    titleNp: 'सरुवा सूचना',
    descriptionNp: 'शिक्षक सरुवासम्बन्धी नयाँ सूचना हेर्नुहोस्।',
    href: '/teacher-transfer/notices/',
    status: 'upcoming',
    iconKey: 'bell',
    targetSectionId: 'latest-notices',
  },
  {
    id: 'qa-tools',
    titleNp: 'उपयोगी टुल्स',
    descriptionNp: 'सरुवासम्बन्धी उपलब्ध निःशुल्क टुल्स प्रयोग गर्नुहोस्।',
    href: '/teacher-transfer/tools/',
    status: 'upcoming',
    iconKey: 'wrench',
    targetSectionId: 'free-tools',
  },
];

/**
 * SECTION 3: MUTUAL TRANSFER BENEFITS
 */
export const MUTUAL_TRANSFER_BENEFITS: string[] = [
  'जिल्ला तथा स्थानीय तहअनुसार खोजी',
  'शिक्षण तह र विषयअनुसार मिलान',
  'श्रेणी तथा नियुक्तिको प्रकृतिसम्बन्धी विवरण',
  'सम्भावित शिक्षक साथी पहिचान',
  'सुरक्षित सम्पर्क प्रक्रिया',
];

/**
 * SECTION 4: GUIDES AND INFORMATION (Exact 6 categories and URLs)
 */
export const TRANSFER_GUIDE_CARDS: TransferGuideCard[] = [
  {
    id: 'guide-rules',
    titleNp: 'सरुवा नियम तथा कानुनी व्यवस्था',
    descriptionNp:
      'शिक्षा ऐन, शिक्षा नियमावली तथा प्रचलित निर्देशिकामा उल्लिखित सरुवासम्बन्धी सामान्य व्यवस्थाबारे जानकारी।',
    href: '/teacher-transfer/rules/',
    status: 'upcoming',
    iconKey: 'scale',
    existingResourceSlug: 'doc-rule-2',
    existingResourceLabelNp: 'शिक्षा नियमावली, २०५९ हेर्नुहोस्',
  },
  {
    id: 'guide-process',
    titleNp: 'शिक्षक सरुवा प्रक्रिया',
    descriptionNp:
      'सहमति, निवेदन दर्ता, स्थानीय तह/इकाइ सिफारिस, निर्णय र रमाना पत्रसम्मका सामान्य चरणहरू।',
    href: '/teacher-transfer/process/',
    status: 'upcoming',
    iconKey: 'list',
    existingResourceSlug: 'doc-transfer-form',
    existingResourceLabelNp: 'उपलब्ध सरुवा निवेदन ढाँचा हेर्नुहोस्',
  },
  {
    id: 'guide-eligibility',
    titleNp: 'सरुवाका लागि योग्यता तथा सर्तहरू',
    descriptionNp:
      'नियुक्तिको प्रकृति, सेवा अवधि, तह, श्रेणी, विषय र दरबन्दी मिलानजस्ता सामान्य सर्तहरूको समीक्षा।',
    href: '/teacher-transfer/eligibility/',
    status: 'upcoming',
    iconKey: 'shield',
  },
  {
    id: 'guide-documents',
    titleNp: 'आवश्यक कागजात तथा फाराम',
    descriptionNp:
      'सहमति पत्र, स्थायी नियुक्ति प्रतिलिपि, सिफारिस पत्र र अन्य सामान्य आवश्यक कागजातहरूको विवरण।',
    href: '/teacher-transfer/documents/',
    status: 'upcoming',
    iconKey: 'file',
    existingResourceSlug: 'doc-transfer-form',
    existingResourceLabelNp: 'उपलब्ध फाराम डाउनलोड पृष्ठ',
  },
  {
    id: 'guide-forms',
    titleNp: 'सरुवा निवेदन तथा आवेदन',
    descriptionNp:
      'शिक्षक सरुवा तथा आपसी सहमति निवेदनका लागि सम्पादन गर्न मिल्ने नमुना ढाँचा र मार्गनिर्देशन।',
    href: '/teacher-transfer/forms/',
    status: 'available',
    iconKey: 'pen',
    existingResourceSlug: 'doc-transfer-form',
    existingResourceLabelNp: 'सरुवा निवेदन ढाँचा खोल्नुहोस्',
  },
  {
    id: 'guide-faq',
    titleNp: 'सरुवासम्बन्धी प्रश्नोत्तर',
    descriptionNp:
      'शिक्षक सरुवा र पारस्परिक सरुवाबारे प्रायः सोधिने आधारभूत प्रश्न र सावधानीपूर्वक तयार उत्तरहरू।',
    href: '/teacher-transfer/faq/',
    status: 'upcoming',
    iconKey: 'help',
  },
];

/**
 * SECTION 5: FREE TOOLS
 * Strictly separates currently implemented tools vs upcoming tools.
 */
export const TRANSFER_TOOL_CARDS: TransferToolCard[] = [
  {
    id: 'tool-application',
    titleNp: 'सरुवा निवेदन तयार गर्ने',
    descriptionNp:
      'आपसी सहमति तथा सरुवा निवेदनको नमुना फाराममा आफ्नो विवरण भरी प्रिन्ट वा PDF तयार गर्नुहोस्।',
    href: '/resources/doc-transfer-form',
    status: 'available',
    iconKey: 'file-edit',
    ctaLabelNp: 'निवेदन ढाँचा खोल्नुहोस्',
    actionType: 'resource-slug',
    actionTarget: 'doc-transfer-form',
  },
  {
    id: 'tool-edcu-lookup',
    titleNp: '७७ जिल्ला EDCU कार्यालय निर्देशिका',
    descriptionNp:
      'सरुवा तथा समन्वयका लागि नेपालका ७७ जिल्लाका शिक्षा विकास तथा समन्वय इकाइको सम्पर्क विवरण खोज्नुहोस्।',
    href: '/free-tools/edcu-77-district-directory',
    status: 'available',
    iconKey: 'building',
    ctaLabelNp: 'निर्देशिका खोल्नुहोस्',
    actionType: 'tools-edcu',
    actionTarget: 'edcu',
  },
  {
    id: 'tool-eligibility',
    titleNp: 'सरुवा योग्यता जाँच',
    descriptionNp:
      'तपाईंको सेवा विवरण, तह र विषयअनुसार सामान्य सरुवा सर्तहरू जाँच गर्ने सहयोगी उपकरण।',
    href: '/teacher-transfer/tools/eligibility/',
    status: 'upcoming',
    iconKey: 'check',
    ctaLabelNp: 'चाँडै आउँदैछ',
    actionType: 'upcoming-route',
    actionTarget: '/teacher-transfer/tools/eligibility/',
  },
  {
    id: 'tool-checklist',
    titleNp: 'कागजात चेकलिस्ट',
    descriptionNp:
      'निवेदन दर्ता गर्नुअघि आवश्यक सहमति पत्र र कागजातहरू रुजु गर्न अन्तरक्रियात्मक सूची।',
    href: '/teacher-transfer/tools/checklist/',
    status: 'upcoming',
    iconKey: 'clipboard',
    ctaLabelNp: 'चाँडै आउँदैछ',
    actionType: 'upcoming-route',
    actionTarget: '/teacher-transfer/tools/checklist/',
  },
  {
    id: 'tool-mutual',
    titleNp: 'पारस्परिक सरुवा खोज्ने',
    descriptionNp:
      'हाल कार्यरत स्थान र जान चाहेको स्थानअनुसार सम्भावित शिक्षक साथी पहिचान गर्ने सेवा।',
    href: '/mutual-transfer/',
    status: 'upcoming',
    iconKey: 'swap',
    ctaLabelNp: 'चाँडै आउँदैछ',
    actionType: 'upcoming-route',
    actionTarget: '/mutual-transfer/',
  },
];

/**
 * SECTION 6: LATEST TRANSFER NOTICES
 * No verified government transfer notices exist in the current repository.
 * Keeping this empty strictly avoids fabricating dates, announcements, or official links.
 */
export const TRANSFER_NOTICES: TransferNoticeItem[] = [];

/**
 * Official verified government websites for reference links.
 */
export const OFFICIAL_EDUCATION_SOURCES = [
  {
    nameNp: 'शिक्षा, विज्ञान तथा प्रविधि मन्त्रालय (MOEST)',
    url: 'https://moest.gov.np',
  },
  {
    nameNp: 'शिक्षा तथा मानव स्रोत विकास केन्द्र (CEHRD)',
    url: 'https://cehrd.gov.np',
  },
  {
    nameNp: 'शिक्षक सेवा आयोग (TSC)',
    url: 'https://tsc.gov.np',
  },
  {
    nameNp: 'नेपाल कानून आयोग',
    url: 'https://lawcommission.gov.np',
  },
] as const;

/**
 * SECTION 8: FAQ (Exact 7 questions requested, concise and legally cautious)
 */
export const TRANSFER_FAQS: TransferFaqItem[] = [
  {
    id: 'faq-1',
    questionNp: 'शिक्षक सरुवा भनेको के हो?',
    answerNp:
      'सामुदायिक विद्यालयमा कार्यरत शिक्षक प्रचलित कानुन, कार्यविधि र सम्बन्धित निकायको स्वीकृतिअनुसार एक विद्यालय वा स्थानीय तहबाट अर्को विद्यालय वा स्थानीय तहमा पदस्थापन हुने प्रशासनिक प्रक्रियालाई शिक्षक सरुवा भनिन्छ। सरुवाका सर्त र अधिकारप्राप्त निकाय प्रचलित व्यवस्था र स्थानीय नीतिअनुसार फरक पर्न सक्छन्।',
    sourceLabelNp: 'नेपाल कानून आयोग',
    sourceUrl: 'https://lawcommission.gov.np',
  },
  {
    id: 'faq-2',
    questionNp: 'पारस्परिक सरुवा भनेको के हो?',
    answerNp:
      'दुई भिन्न विद्यालयमा कार्यरत तर मिल्दो तह, श्रेणी र विषय भएका शिक्षकहरूले आपसी सहमतिमा एक–अर्काको कार्यरत स्थानमा सरुवा हुन अनुरोध गर्ने प्रक्रियालाई पारस्परिक सरुवा भनिन्छ। यस्तो सरुवा पनि सम्बन्धित विद्यालय, स्थानीय तह र अधिकारप्राप्त निकायको मूल्याङ्कन तथा स्वीकृतिमा निर्भर रहन्छ।',
  },
  {
    id: 'faq-3',
    questionNp: 'पारस्परिक सरुवाका लागि शिक्षक कसरी खोज्ने?',
    answerNp:
      'आफ्नो हालको जिल्ला वा स्थानीय तह, जान चाहेको स्थान, शिक्षण तह, श्रेणी र विषय स्पष्ट पारेर मिल्दो शिक्षक साथी खोज्न सकिन्छ। Sikshak Hub को पारस्परिक सरुवा पोर्टल अहिले सञ्चालनमा छ र साइन इन नगरी नै मिल्दो रुट जाँच गर्न सकिन्छ। सम्भावित साथी भेटिएपछि आधिकारिक प्रक्रिया अघि बढाउनुअघि दुवै पक्षले सम्बन्धित निकायसँग योग्यता र सहमति यकिन गर्नुपर्छ।',
  },
  {
    id: 'faq-4',
    questionNp: 'शिक्षक सरुवाका लागि के-कस्ता कागजात आवश्यक पर्छन्?',
    answerNp:
      'सामान्यतया सरुवा निवेदन, कार्यरत तथा जान चाहेको विद्यालय वा व्यवस्थापन समितिको सहमति, स्थानीय तहको सिफारिस, स्थायी/नियुक्ति पत्रको प्रतिलिपि, नागरिकता र सेवा अभिलेखजस्ता कागजात मागिन सक्छन्। यद्यपि ठ्याक्कै कागजातको सूची सरुवाको प्रकार र सम्बन्धित स्थानीय तह वा इकाइको प्रचलित मापदण्डअनुसार फरक हुन सक्छ।',
  },
  {
    id: 'faq-5',
    questionNp: 'सरुवा प्रक्रिया कहाँबाट सुरु गर्ने?',
    answerNp:
      'सामान्यतया आफू कार्यरत विद्यालय प्रशासन र विद्यालय व्यवस्थापन समितिसँग परामर्श गरी रिक्त दरबन्दी वा मिल्दो पारस्परिक साथीको अवस्था बुझेर प्रक्रिया सुरु गरिन्छ। त्यसपछि सम्बन्धित स्थानीय तहको शिक्षा शाखा वा शिक्षा विकास तथा समन्वय इकाइ (EDCU) बाट अद्यावधिक कार्यविधि र आवश्यक ढाँचा यकिन गरेर मात्र निवेदन पेश गर्नु उपयुक्त हुन्छ।',
    sourceLabelNp: 'शिक्षा, विज्ञान तथा प्रविधि मन्त्रालय',
    sourceUrl: 'https://moest.gov.np',
  },
  {
    id: 'faq-6',
    questionNp: 'के पारस्परिक सरुवा स्वतः स्वीकृत हुन्छ?',
    answerNp:
      'होइन। दुई शिक्षकबीच आपसी सहमति वा सम्भावित स्थान मिलान हुनु मात्रले सरुवा स्वतः स्वीकृत हुँदैन। प्रचलित कानुनी योग्यता, विषय तथा दरबन्दी मिलान, सम्बन्धित विद्यालय र स्थानीय तहको सहमति, तथा अधिकारप्राप्त निकायको अन्तिम निर्णय अनिवार्य हुन्छ।',
  },
  {
    id: 'faq-7',
    questionNp: 'सरुवासम्बन्धी आधिकारिक जानकारी कहाँ पाउन सकिन्छ?',
    answerNp:
      'शिक्षक सरुवासम्बन्धी आधिकारिक कानुन, निर्देशिका र सूचनाका लागि शिक्षा, विज्ञान तथा प्रविधि मन्त्रालय (moest.gov.np), शिक्षा तथा मानव स्रोत विकास केन्द्र (cehrd.gov.np), शिक्षक सेवा आयोग (tsc.gov.np), नेपाल कानून आयोग (lawcommission.gov.np), सम्बन्धित स्थानीय तहको शिक्षा शाखा र जिल्लास्थित EDCU कार्यालयको आधिकारिक सूचनामा भर पर्नुहोस्।',
    sourceLabelNp: 'शिक्षा तथा मानव स्रोत विकास केन्द्र',
    sourceUrl: 'https://cehrd.gov.np',
  },
];

/**
 * Province summary built strictly from verified EDCU_OFFICES (7 provinces, 77 districts).
 */
export interface ProvinceSummary {
  provinceNo: number;
  provinceNp: string;
  provinceEn: string;
  districtCount: number;
}

export const PROVINCE_SUMMARIES: ProvinceSummary[] = Array.from(
  EDCU_OFFICES.reduce((map, office) => {
    const existing = map.get(office.provinceNo);
    if (existing) {
      existing.districtCount += 1;
    } else {
      map.set(office.provinceNo, {
        provinceNo: office.provinceNo,
        provinceNp: office.provinceNp,
        provinceEn: office.provinceEn,
        districtCount: 1,
      });
    }
    return map;
  }, new Map<number, ProvinceSummary>()).values()
).sort((a, b) => a.provinceNo - b.provinceNo);

/**
 * Real searchable index for the Hero search box:
 * Combines real portal guides, tools, existing SikshakHub legal/form resources, FAQs, and 77 verified EDCU districts.
 */
export function buildTransferSearchIndex(): TransferSearchItem[] {
  const staticItems: TransferSearchItem[] = [
    {
      id: 'idx-form-transfer',
      titleNp: 'शिक्षक सरुवा सहमति तथा सिफारिस निवेदन फाराम',
      categoryLabelNp: 'निवेदन फाराम (उपलब्ध)',
      descriptionNp:
        'जिल्ला भित्र तथा अन्तर-जिल्ला शिक्षक सरुवाका लागि विद्यालय वि.व्य.स. सहमति र इकाइमा पेश गर्ने निवेदन ढाँचा।',
      href: '/resources/doc-transfer-form',
      keywords: ['निवेदन', 'फाराम', 'आवेदन', 'सहमति', 'form', 'application', 'transfer', 'सरुवा'],
      actionType: 'resource-slug',
      actionTarget: 'doc-transfer-form',
    },
    {
      id: 'idx-rule-2059',
      titleNp: 'शिक्षा नियमावली, २०५९ (संशोधन सहित)',
      categoryLabelNp: 'कानुनी व्यवस्था (उपलब्ध)',
      descriptionNp: 'शिक्षक सेवा सर्त, विदा, आचारसंहिता र सरुवासम्बन्धी नियमावलीको सन्दर्भ सामग्री।',
      href: '/resources/doc-rule-2',
      keywords: ['नियम', 'नियमावली', 'कानुन', 'ऐन', '२०५९', 'rule', 'law', 'regulation', 'सरुवा'],
      actionType: 'resource-slug',
      actionTarget: 'doc-rule-2',
    },
    {
      id: 'idx-act-2028',
      titleNp: 'शिक्षा ऐन, २०२८ (आठौं संशोधन सहित)',
      categoryLabelNp: 'कानुनी व्यवस्था (उपलब्ध)',
      descriptionNp: 'विद्यालय व्यवस्थापन समिति, शिक्षक सेवा आयोग र शिक्षा प्रणालीसम्बन्धी मूल ऐन।',
      href: '/resources/doc-act-1',
      keywords: ['ऐन', '२०२८', 'कानुन', 'act', 'education act', 'विव्यस'],
      actionType: 'resource-slug',
      actionTarget: 'doc-act-1',
    },
    {
      id: 'idx-edcu-dir',
      titleNp: '७७ जिल्ला शिक्षा विकास तथा समन्वय इकाइ (EDCU) निर्देशिका',
      categoryLabelNp: 'कार्यालय निर्देशिका (उपलब्ध)',
      descriptionNp: 'नेपालका ७७ वटै जिल्लाका EDCU कार्यालयको ठेगाना, फोन नम्बर र इमेल विवरण।',
      href: '/free-tools/edcu-77-district-directory',
      keywords: ['edcu', 'इकाइ', 'जिल्ला', 'सम्पर्क', 'कार्यालय', 'निर्देशिका', 'directory'],
      actionType: 'tools-edcu',
      actionTarget: 'edcu',
    },
    {
      id: 'idx-mutual',
      titleNp: 'पारस्परिक सरुवा (पार्टनर खोज्ने सेवा)',
      categoryLabelNp: 'आगामी सेवा',
      descriptionNp: 'आफूलाई मिल्ने शिक्षक साथी पहिचान गर्ने प्रक्रिया र पारस्परिक सरुवाको उदाहरण।',
      href: '/mutual-transfer/',
      keywords: ['पारस्परिक', 'mutual', 'पार्टनर', 'साथी', 'अदलाबदली', 'swap'],
      actionType: 'scroll',
      actionTarget: 'mutual-transfer-feature',
    },
    {
      id: 'idx-notices',
      titleNp: 'शिक्षक सरुवासम्बन्धी नयाँ सूचना',
      categoryLabelNp: 'सूचना',
      descriptionNp: 'नयाँ आधिकारिक सूचना र मन्त्रालय/इकाइका आधिकारिक स्रोत लिङ्कहरू।',
      href: '/teacher-transfer/notices/',
      keywords: ['सूचना', 'notice', 'परिपत्र', 'घोषणा', 'news'],
      actionType: 'scroll',
      actionTarget: 'latest-notices',
    },
    {
      id: 'idx-checklist',
      titleNp: 'सरुवा कागजात चेकलिस्ट',
      categoryLabelNp: 'आगामी टुल',
      descriptionNp: 'निवेदन दर्ता गर्नुअघि आवश्यक कागजात रुजु गर्ने सूची।',
      href: '/teacher-transfer/tools/checklist/',
      keywords: ['चेकलिस्ट', 'कागजात', 'documents', 'checklist'],
      actionType: 'scroll',
      actionTarget: 'free-tools',
    },
    {
      id: 'idx-eligibility',
      titleNp: 'सरुवा योग्यता जाँच',
      categoryLabelNp: 'आगामी टुल',
      descriptionNp: 'सरुवाका सामान्य योग्यता तथा सर्तहरू जाँच गर्ने सहयोगी उपकरण।',
      href: '/teacher-transfer/tools/eligibility/',
      keywords: ['योग्यता', 'सर्त', 'eligibility', 'criteria'],
      actionType: 'scroll',
      actionTarget: 'free-tools',
    },
  ];

  const faqItems: TransferSearchItem[] = TRANSFER_FAQS.map((faq) => ({
    id: `idx-${faq.id}`,
    titleNp: faq.questionNp,
    categoryLabelNp: 'प्रश्नोत्तर',
    descriptionNp: faq.answerNp,
    href: '/teacher-transfer/faq/',
    keywords: [faq.questionNp, 'प्रश्न', 'उत्तर', 'faq', 'सरुवा'],
    actionType: 'scroll',
    actionTarget: 'transfer-faq',
  }));

  const districtItems: TransferSearchItem[] = EDCU_OFFICES.map((office) => ({
    id: `idx-${office.id}`,
    titleNp: `${office.districtNp} — EDCU (${office.provinceNp})`,
    categoryLabelNp: 'जिल्ला निर्देशिका',
    descriptionNp: `${office.locationNp} · फोन: ${office.phone} · इमेल: ${office.email}`,
    href: '/free-tools/edcu-77-district-directory',
    keywords: [office.districtNp, office.districtEn.toLowerCase(), office.provinceNp, office.provinceEn.toLowerCase(), office.locationNp, 'जिल्ला', 'edcu'],
    actionType: 'scroll',
    actionTarget: 'browse-by-location',
  }));

  return [...staticItems, ...faqItems, ...districtItems];
}

export const TRANSFER_SUBROUTE_INFO: Record<
  string,
  { titleNp: string; noteNp: string; relatedResourceSlug?: string; relatedResourceLabelNp?: string }
> = {
  '/mutual-transfer/': {
    titleNp: 'पारस्परिक सरुवा सेवा (/mutual-transfer/)',
    noteNp:
      'पारस्परिक सरुवाका लागि शिक्षक साथी खोज्ने तथा सुरक्षित सम्पर्क सुविधा हाल विकास तथा कानुनी/गोपनीयता समीक्षाको क्रममा छ। यसले हाल कुनै प्रोफाइल वा मिलान देखाउँदैन।',
    relatedResourceSlug: 'doc-transfer-form',
    relatedResourceLabelNp: 'उपलब्ध आपसी सरुवा निवेदन ढाँचा हेर्नुहोस्',
  },
  '/teacher-transfer/rules/': {
    titleNp: 'सरुवा नियम तथा कानुनी व्यवस्था (/teacher-transfer/rules/)',
    noteNp:
      'शिक्षक सरुवासम्बन्धी अद्यावधिक कानुनी व्यवस्था र राजपत्र प्रमाणीकरण सहितको छुट्टै गाइड पृष्ठ सम्पादकीय समीक्षामा छ। हालका लागि शिक्षा नियमावली, २०५९ को सन्दर्भ सामग्री हेर्न सक्नुहुन्छ।',
    relatedResourceSlug: 'doc-rule-2',
    relatedResourceLabelNp: 'शिक्षा नियमावली, २०५९ हेर्नुहोस्',
  },
  '/teacher-transfer/process/': {
    titleNp: 'शिक्षक सरुवा प्रक्रिया (/teacher-transfer/process/)',
    noteNp:
      'चरणबद्ध सरुवा प्रक्रियाको विस्तृत समर्पित पृष्ठ सम्पादकीय समीक्षामा छ। प्रक्रिया स्थानीय तह तथा अधिकारप्राप्त निकायअनुसार फरक पर्न सक्ने भएकाले आधिकारिक कार्यालयमा समेत यकिन गर्नुहोस्।',
    relatedResourceSlug: 'doc-transfer-form',
    relatedResourceLabelNp: 'सरुवा निवेदन ढाँचा हेर्नुहोस्',
  },
  '/teacher-transfer/eligibility/': {
    titleNp: 'सरुवा योग्यता तथा सर्तहरू (/teacher-transfer/eligibility/)',
    noteNp:
      'योग्यता तथा सर्तसम्बन्धी विस्तृत पृष्ठ आधिकारिक स्रोत प्रमाणीकरणपछि प्रकाशन गरिनेछ। हाल कुनै अनुमानित वा अप्रमाणित सर्त राखिएको छैन।',
  },
  '/teacher-transfer/documents/': {
    titleNp: 'आवश्यक कागजात (/teacher-transfer/documents/)',
    noteNp:
      'आवश्यक कागजातहरूको विस्तृत सूची तथा प्रमाणिक नमूना पृष्ठ तयारीको क्रममा छ। हालका लागि उपलब्ध सरुवा निवेदन ढाँचा प्रयोग गर्न सक्नुहुन्छ।',
    relatedResourceSlug: 'doc-transfer-form',
    relatedResourceLabelNp: 'सरुवा निवेदन ढाँचा खोल्नुहोस्',
  },
  '/teacher-transfer/notices/': {
    titleNp: 'शिक्षक सरुवा सूचना (/teacher-transfer/notices/)',
    noteNp:
      'अहिले कुनै सत्यापित सरुवा सूचना संग्रहमा थपिएको छैन। आधिकारिक सूचनाका लागि शिक्षा मन्त्रालय (moest.gov.np), CEHRD (cehrd.gov.np), वा सम्बन्धित स्थानीय तह/EDCU को वेबसाइट हेर्नुहोस्।',
  },
  '/teacher-transfer/tools/': {
    titleNp: 'शिक्षक सरुवा टुल्स (/teacher-transfer/tools/)',
    noteNp:
      'सरुवासम्बन्धी थप निःशुल्क टुल्स विकासको क्रममा छन्। हाल सरुवा निवेदन ढाँचा र ७७ जिल्ला EDCU निर्देशिका उपलब्ध छन्।',
    relatedResourceSlug: 'doc-transfer-form',
    relatedResourceLabelNp: 'सरुवा निवेदन ढाँचा खोल्नुहोस्',
  },
  '/teacher-transfer/tools/eligibility/': {
    titleNp: 'सरुवा योग्यता जाँच टुल (/teacher-transfer/tools/eligibility/)',
    noteNp:
      'यो उपकरण हाल निर्माणको क्रममा छ। आधिकारिक कानुनी सर्त प्रमाणीकरणपछि मात्र उपलब्ध गराइनेछ।',
  },
  '/teacher-transfer/tools/checklist/': {
    titleNp: 'कागजात चेकलिस्ट टुल (/teacher-transfer/tools/checklist/)',
    noteNp:
      'यो अन्तरक्रियात्मक चेकलिस्ट हाल विकासको क्रममा छ।',
    relatedResourceSlug: 'doc-transfer-form',
    relatedResourceLabelNp: 'सरुवा निवेदन ढाँचा हेर्नुहोस्',
  },
  '/teacher-transfer/faq/': {
    titleNp: 'सरुवासम्बन्धी प्रश्नोत्तर (/teacher-transfer/faq/)',
    noteNp:
      'विस्तृत प्रश्नोत्तर पृष्ठ तयारीको क्रममा छ। हाल यसै पोर्टलको प्रश्नोत्तर खण्डमा आधारभूत ७ प्रश्नहरूको उत्तर पढ्न सक्नुहुन्छ।',
  },
};
