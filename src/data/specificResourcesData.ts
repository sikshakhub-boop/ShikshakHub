export type GeneratorType =
  | 'license-correction'
  | 'mabi-license'
  | 'nimabi-license'
  | 'nirogita'
  | 'kasamu'
  | 'sampati'
  | 'iemis'
  | 'leave'
  | 'transfer'
  | 'cas-ledger'
  | 'salary-scale'
  | 'legal-act';

export interface GeneratorFieldConfig {
  key: string;
  labelNp: string;
  placeholderNp: string;
  defaultValue: string;
  type?: 'text' | 'textarea' | 'select' | 'number';
  options?: string[];
}

export interface SampleDocumentConfig {
  govNp: string;
  orgNp: string;
  locNp: string;
  deptNp?: string;
  docNumberNp: string;
  addresseeNp: string;
  throughNp?: string;
  subjectNp: string;
  salutationNp: string;
  paragraphsNp: string[];
  table?: {
    titleNp?: string;
    headersNp: string[];
    rowsNp: string[][];
  };
  checklistTitleNp?: string;
  checklistItemsNp?: string[];
  concludingNp?: string;
  signatoryNp: {
    roleNp: string;
    fieldsNp: string[];
  };
}

export interface VideoConfig {
  youtubeId: string;
  titleNp: string;
  subtitleNp: string;
  steps: {
    step: string;
    titleNp: string;
    descNp: string;
  }[];
}

export interface SpecificResourceItem {
  slug: string;
  urlPath: string;
  liveBlogSlug?: string;
  liveBlogUrl?: string;
  officialPortalUrl?: string;
  titleNp: string;
  titleEn: string;
  categoryNp: string;
  categoryEn: string;
  issuedByNp: string;
  issuedByEn: string;
  fileFormat: 'DOCX' | 'PDF' | 'XLSX' | 'CSV';
  fileSizeMb: string;
  isEditable: boolean;
  downloadsCount: number;
  publishedDateBS: string;
  summaryNp: string;
  summaryEn: string;
  downloadFileName: string;
  generatorType: GeneratorType;
  sampleDocument: SampleDocumentConfig;
  generatorFields: GeneratorFieldConfig[];
  videoConfig: VideoConfig;
  targetAudienceNp: string[];
  submissionOfficesNp: { titleNp: string; descNp: string }[];
  submissionStepsNp: { step: string; titleNp: string; descNp: string }[];
  verificationChecklistNp: { titleNp: string; noteNp: string; required: boolean }[];
  faqsNp: { q: string; a: string }[];
  fullContentMarkdownNp: string;
  formFieldsOrKeyPointsNp: {
    labelNp: string;
    valueNp: string;
  }[];
}

export const SPECIFIC_RESOURCES_LIST: SpecificResourceItem[] = [
  // =========================================================================
  // 1. TEACHER LICENSE CORRECTION APPLICATION
  // =========================================================================
  {
    slug: "license-correction-application",
    urlPath: "/resources/license-correction-application",
    liveBlogSlug: "how-to-fill-tsc-licence-form-online",
    liveBlogUrl: "https://sikshakhub.com/how-to-fill-tsc-licence-form-online/",
    officialPortalUrl: "https://license.tsc.gov.np",
    titleNp: "शिक्षक अध्यापन अनुमति पत्र (लाइसेन्स) विवरण सच्याउने निवेदन फाराम र प्रक्रिया",
    titleEn: "Teacher License Details Correction Application Form & Procedure",
    categoryNp: "लाइसेन्स फारम तथा निवेदन",
    categoryEn: "License Forms & Applications",
    issuedByNp: "शिक्षक सेवा आयोग (TSC - Sanothimi Bhaktapur)",
    issuedByEn: "Teacher Service Commission (TSC Nepal)",
    fileFormat: "PDF",
    fileSizeMb: "240 KB",
    isEditable: true,
    downloadsCount: 18450,
    publishedDateBS: "२०८१",
    summaryNp: "शिक्षक अध्यापन अनुमति पत्र (लाइसेन्स) मा नाम, थर, जन्ममिति, तह वा विषयमा त्रुटि भएमा शिक्षक सेवा आयोग सानोठिमी भक्तपुर वा सम्बन्धित EDCU कार्यालयमा पेश गर्ने आधिकारिक निवेदन ढाँचा र प्रक्रिया।",
    summaryEn: "Official application template and step-by-step procedure to correct spelling, DOB, level, or subject errors on TSC Teacher Licenses.",
    downloadFileName: "License_Details_Correction_Application_Form.pdf",
    generatorType: 'license-correction',
    sampleDocument: {
      govNp: "नेपाल सरकार",
      orgNp: "शिक्षक सेवा आयोग",
      locNp: "सानोठिमी, भक्तपुर",
      deptNp: "(प्रशासन तथा परीक्षा व्यवस्थापन शाखा)",
      docNumberNp: "TSC/LIC-CORR-०८१",
      addresseeNp: "श्रीमान् प्रशासकीय अधिकृत ज्यू,",
      throughNp: "मार्फत: शिक्षा विकास तथा समन्वय इकाइ, सम्बन्धित जिल्ला",
      subjectNp: "विषय: अध्यापन अनुमति पत्र (लाइसेन्स) को विवरण सच्याइ पाउँ।",
      salutationNp: "महोदय,",
      paragraphsNp: [
        "म निवेदक ................................................................ ले शिक्षक सेवा आयोगबाट प्राप्त अध्यापन अनुमति पत्र (रोल नम्बर: ........................, दर्ता नम्बर: ........................) मा मेरो नाम / थर / जन्ममिति / विषय / तह मा प्राविधिक त्रुटि हुन गएकाले देहाय बमोजिम सच्याइ पाउन प्रमाण कागजातहरू संलग्न गरी यो निवेदन पेश गरेको छु।"
      ],
      table: {
        titleNp: "१. सच्याउनुपर्ने विवरण तालिका:",
        headersNp: ["क्र.सं.", "सच्याउनुपर्ने शीर्षक", "लाइसेन्समा गलत विवरण", "नागरिकता/प्रमाण अनुसार सही"],
        rowsNp: [
          ["१", "नामको हिज्जे (Spelling) / जन्ममिति", "................................................", "................................................"]
        ]
      },
      checklistTitleNp: "२. संलग्न प्रमाण कागजातहरू:",
      checklistItemsNp: [
        "शिक्षक अध्यापन अनुमति पत्र (लाइसेन्स) को सक्कल / प्रमाणित प्रतिलिपि - १ प्रति",
        "नेपाली नागरिकता प्रमाण पत्रको प्रमाणित प्रतिलिपि - १ प्रति",
        "सम्बन्धित तहको शैक्षिक योग्यता लब्धाङ्क पत्र (Transcript) को प्रमाणित प्रतिलिपि - १ प्रति",
        "हालसालै खिचिएको राहदानी (PP) साइजको फोटो - २ प्रति",
        "तोकिएको राजस्व दस्तुर (रु १००-३००) बुझाएको सक्कल बैंक भौचर - १ प्रति"
      ],
      concludingNp: "तसर्थ, उपरोक्तानुसारका आधिकारिक कागजातहरू संलग्न गरी पेश गरेको हुँदा मेरो अध्यापन अनुमति पत्रमा उल्लिखित विवरण सच्याई नयाँ अनुमति पत्र उपलब्ध गराइदिनुहुन हार्दिक अनुरोध गर्दछु।",
      signatoryNp: {
        roleNp: "निवेदक:",
        fieldsNp: ["नाम/थर: ................................................", "स्थायी ठेगाना: ................................................", "सम्पर्क फोन: ................................................", "दस्तखत: ........................................"]
      }
    },
    generatorFields: [
      { key: "applicantName", labelNp: "निवेदकको नाम र थर *", placeholderNp: "उदा: संगीता अधिकारी", defaultValue: "संगीता अधिकारी" },
      { key: "rollNo", labelNp: "रोल नम्बर *", placeholderNp: "उदा: २३४०५६७", defaultValue: "२३४०५६७" },
      { key: "registrationNo", labelNp: "दर्ता नम्बर *", placeholderNp: "उदा: ८९०१२३", defaultValue: "८९०१२३" },
      { key: "edcuOffice", labelNp: "सम्बन्धित EDCU कार्यालय (मार्फत) *", placeholderNp: "शिक्षा विकास तथा समन्वय इकाइ, जिल्ला", defaultValue: "शिक्षा विकास तथा समन्वय इकाइ, काभ्रेपलाञ्चोक" },
      { key: "correctionType", labelNp: "सच्याउनुपर्ने विषय *", placeholderNp: "नाम / जन्ममिति / विषय / तह", defaultValue: "नामको हिज्जे (Spelling) / जन्ममिति" },
      { key: "errorDesc", labelNp: "लाइसेन्समा गलत भएको विवरण *", placeholderNp: "उदा: Sangeeta Adhikari", defaultValue: "Sangeeta Adhikari (गलत हिज्जे)" },
      { key: "correctDesc", labelNp: "प्रमाण अनुसार कायम हुनुपर्ने सही विवरण *", placeholderNp: "उदा: Sangita Adhikari", defaultValue: "Sangita Adhikari (नागरिकता अनुसार सही)" },
      { key: "applicantAddress", labelNp: "स्थायी ठेगाना *", placeholderNp: "पालिका, वडा, जिल्ला", defaultValue: "बनेपा नगरपालिका - ५, काभ्रे" },
      { key: "applicantPhone", labelNp: "सम्पर्क फोन *", placeholderNp: "९८xxxxxxxx", defaultValue: "९८५१०२४८२०" },
      { key: "dateBS", labelNp: "मिति (वि.सं.) *", placeholderNp: "२०८१/०६/१५", defaultValue: "२०८१/०६/१५" }
    ],
    videoConfig: {
      youtubeId: "DSKc0WuZqA8",
      titleNp: "शिक्षक लाइसेन्स विवरण सच्याउने फाराम भर्ने भिडियो विधि",
      subtitleNp: "फाराम भर्ने तरिका, आवश्यक कागजात र पेश गर्ने प्रक्रिया सजिलैसँग बुझ्न तलको आधिकारिक भिडियो हेर्नुहोस्।",
      steps: [
        { step: "१", titleNp: "निवेदन फाराम तयार गर्ने", descNp: "सच्याउनुपर्ने विवरण र प्रमाण कागजात सूची सहित निवेदन लेख्ने।" },
        { step: "२", titleNp: "प्रमाण कागजात संलग्न गर्ने", descNp: "सक्कल लाइसेन्स, नागरिकता, ट्रान्सक्रिप्ट र २ प्रति पासपोर्ट साइजको फोटो राख्ने।" },
        { step: "३", titleNp: "राजस्व दस्तुर बुझाउने", descNp: "तोकिएको बैंकमा राजस्व (रु १०० देखि ३००) जम्मा गरी सक्कल भौचर जोड्ने।" },
        { step: "४", titleNp: "कार्यालयमा दर्ता र नयाँ लाइसेन्स", descNp: "आफ्नो जिल्लाको EDCU वा सिधै TSC सानोठिमी भक्तपुरमा दर्ता गरी नयाँ कार्ड बुझ्ने।" }
      ]
    },
    targetAudienceNp: [
      "शिक्षक अध्यापन अनुमति पत्र (लाइसेन्स) परीक्षा उत्तीर्ण गरेका सम्पूर्ण उम्मेदवारहरू।",
      "लाइसेन्स कार्डमा आफ्नो नामको अङ्ग्रेजी वा नेपाली हिज्जे (Spelling) गल्ती भएका शिक्षकहरू।",
      "जन्ममिति (DOB), नागरिकता नम्बर, तह (मावि/निमावि/प्रावि) वा विषय फरक परेका शिक्षकहरू।"
    ],
    submissionOfficesNp: [
      { titleNp: "शिक्षक सेवा आयोग (TSC)", descNp: "सानोठिमी, भक्तपुर स्थित आयोगको आधिकारिक प्रशासन तथा परीक्षा व्यवस्थापन शाखामा।" },
      { titleNp: "शिक्षा विकास तथा समन्वय इकाइ (EDCU)", descNp: "नेपालका ७७ वटै जिल्लास्थित समन्वय इकाइ कार्यालयहरूमा।" },
      { titleNp: "दरखास्त पूर्व तयारी", descNp: "स्थायी शिक्षक खुला विज्ञापन वा बढुवा दरखास्त भर्नु अगावै त्रुटि सच्याउन यो प्रक्रिया गर्नुपर्छ।" }
    ],
    submissionStepsNp: [
      { step: "१", titleNp: "निवेदन तयार गर्नुहोस्", descNp: "माथिको अटो-फिल जेनेरेटरबाट आफ्नो विवरण भरी Word (.docx) फाइल डाउनलोड वा प्रिन्ट गर्नुहोस्।" },
      { step: "२", titleNp: "आवश्यक कागजात संकलन", descNp: "नागरिकता प्रतिलिपि, शैक्षिक लब्धाङ्क पत्र (Transcript), २ प्रति फोटो र हालको लाइसेन्स सक्कल जोड्नुहोस्।" },
      { step: "३", titleNp: "राजस्व बुझाउनुहोस्", descNp: "शिक्षक सेवा आयोग वा सम्बन्धित EDCU को राजस्व खातामा तोकिएको दस्तुर बुझाई सक्कल भौचर टाँस्नुहोस्।" },
      { step: "४", titleNp: "दर्ता र नयाँ लाइसेन्स प्राप्ति", descNp: "इकाइ वा सानोठिमी आयोगमा दर्ता नम्बर लिनुहोस् र तोकिएको मितिमा सच्याइएको नयाँ कार्ड प्राप्त गर्नुहोस्।" }
    ],
    verificationChecklistNp: [
      { titleNp: "शिक्षक अध्यापन अनुमति पत्र (सक्कल वा प्रमाणित प्रतिलिपि)", noteNp: "सच्याउनुपर्ने पुरानो कार्ड अनिवार्य बुझाउनुपर्छ", required: true },
      { titleNp: "नेपाली नागरिकताको प्रमाण पत्र (प्रमाणित प्रतिलिपि)", noteNp: "नाम, थर, जन्ममिति प्रमाणित गर्न", required: true },
      { titleNp: "शैक्षिक योग्यता ट्रान्सक्रिप्ट तथा चारित्रिक प्रमाणपत्र", noteNp: "SEE/+२/स्नातक तहको लब्धाङ्क पत्र", required: true },
      { titleNp: "हालसालै खिचिएको राहदानी (PP) साइजको फोटो (२ प्रति)", noteNp: "सफा र दुवै कान प्रष्ट देखिएको", required: true },
      { titleNp: "तोकिएको राजस्व दस्तुर बुझाएको बैंक भौचर", noteNp: "रु १०० देखि ३०० सम्मको दस्तुर भौचर", required: true }
    ],
    faqsNp: [
      { q: "के लाइसेन्स सच्याउन काठमाडौँ सानोठिमी नै जानुपर्छ कि जिल्लाको EDCU बाटै हुन्छ?", a: "तपाईं आफ्नो जिल्लास्थित शिक्षा विकास तथा समन्वय इकाइ (EDCU) कार्यालयमा निवेदन र आवश्यक कागजात बुझाउन सक्नुहुन्छ। EDCU ले सिफारिस गरी शिक्षक सेवा आयोग सानोठिमीमा पठाउँछ। यदि छिटो काम चाहिएमा आफैँ सानोठिमी गएर १-२ दिनमै सच्याउन पनि सकिन्छ।" },
      { q: "लाइसेन्समा विवरण सच्याउन कति राजस्व दस्तुर लाग्छ र कसरी तिर्ने?", a: "सामान्यतया नाम वा जन्ममिति सच्याउँदा रु १०० देखि रु ३०० सम्मको दस्तुर लाग्छ। यो दस्तुर शिक्षक सेवा आयोगको राष्ट्रिय वाणिज्य बैंक वा नेपाल बैंक लिमिटेडको खाता नम्बरमा भौचर भरेर वा EDCU कार्यालयको राजस्व खातामा बुझाउनुपर्छ।" },
      { q: "सच्याइएको नयाँ लाइसेन्स हात पर्न कति समय लाग्छ?", a: "सम्बन्धित जिल्लाको EDCU मार्फत पठाउँदा सामान्यतया १५ देखि ३० दिन लाग्छ। शिक्षक सेवा आयोग सानोठिमी भक्तपुरको शाखामा आफैँ उपस्थित भएर निवेदन दर्ता गरेमा ३ देखि ७ कार्यदिनभित्र नयाँ लाइसेन्स प्राप्त हुन्छ।" },
      { q: "के पुरानो (गलत भएको) लाइसेन्स आयोगमा बुझाउनुपर्छ?", a: "हो, अनिवार्य रूपमा पुरानो लाइसेन्सको सक्कल प्रति आयोगमा फिर्ता बुझाउनुपर्छ। पुरानो लाइसेन्स रद्ध (Cancel) गरेर मात्र सही विवरण भएको नयाँ अध्यापन अनुमति पत्र जारी गरिन्छ।" }
    ],
    formFieldsOrKeyPointsNp: [
      { labelNp: "पेश गर्ने कार्यालय", valueNp: "शिक्षक सेवा आयोग सानोठिमी भक्तपुर वा नजिकैको शिक्षा विकास तथा समन्वय इकाइ (EDCU)" },
      { labelNp: "आवश्यक कागजात १", valueNp: "शिक्षक अध्यापन अनुमति पत्र (लाइसेन्स) को सक्कल वा प्रतिलिपि" },
      { labelNp: "आवश्यक कागजात २", valueNp: "नागरिकताको प्रमाण पत्रको प्रमाणित प्रतिलिपि" },
      { labelNp: "आवश्यक कागजात ३", valueNp: "शैक्षिक योग्यता (SEE/10+2/स्नातक) ट्रान्सक्रिप्ट तथा लब्धाङ्क पत्र" },
      { labelNp: "दस्तुर र फोटो", valueNp: "तोकिएको दस्तुर (रु १००-३००) र राहदानी साइजको २ प्रति फोटो" }
    ],
    fullContentMarkdownNp: `### शिक्षक अध्यापन अनुमति पत्र (लाइसेन्स) विवरण सच्याउने निवेदन ढाँचा`
  },

  // =========================================================================
  // 2. SECONDARY LEVEL (MABI) TEACHER LICENSE APPLICATION
  // =========================================================================
  {
    slug: "mabi-license-application",
    urlPath: "/resources/mabi-license-application",
    liveBlogSlug: "tsc-mabi-bigyapan-2082-2083",
    liveBlogUrl: "https://sikshakhub.com/tsc-mabi-bigyapan-2082-2083/",
    officialPortalUrl: "https://license.tsc.gov.np",
    titleNp: "माध्यमिक तह (मावि) शिक्षक अध्यापन अनुमति पत्र दरखास्त फाराम तथा निर्देशन",
    titleEn: "Secondary Level (Mabi) Teacher License Application Form & Guidelines",
    categoryNp: "शिक्षक सेवा आयोग (TSC Forms)",
    categoryEn: "TSC License Applications",
    issuedByNp: "शिक्षक सेवा आयोग (TSC Nepal)",
    issuedByEn: "Teacher Service Commission (TSC)",
    fileFormat: "PDF",
    fileSizeMb: "1.2 MB",
    isEditable: false,
    downloadsCount: 32100,
    publishedDateBS: "२०८१",
    summaryNp: "माध्यमिक तह (कक्षा ९-१२) शिक्षक अध्यापन अनुमति पत्र (लाइसेन्स) परीक्षाका लागि अनलाइन दरखास्त फाराम, न्यूनतम योग्यता, आवश्यक कागजात, दस्तुर तथा परीक्षा केन्द्र विवरण।",
    summaryEn: "Secondary Level (Grades 9-12) Teacher License open competition application guidelines, eligibility requirements, fee details, and online registration steps.",
    downloadFileName: "Secondary_Mabi_License_Application_Notice_CDC.pdf",
    generatorType: 'mabi-license',
    sampleDocument: {
      govNp: "नेपाल सरकार",
      orgNp: "शिक्षक सेवा आयोग",
      locNp: "सानोठिमी, भक्तपुर",
      deptNp: "(खुला प्रतियोगितात्मक परीक्षा तथा लाइसेन्स शाखा)",
      docNumberNp: "TSC/MABI-LIC-०८१",
      addresseeNp: "श्रीमान् प्रशासकीय अधिकृत ज्यू,",
      throughNp: "अनलाइन पोर्टल: license.tsc.gov.np मार्फत",
      subjectNp: "विषय: माध्यमिक तह (मावि) शिक्षक अध्यापन अनुमति पत्र दरखास्त फाराम तथा स्वघोषणा।",
      salutationNp: "महोदय,",
      paragraphsNp: [
        "म निवेदक ................................................................ ले शिक्षक सेवा आयोगबाट प्रकाशित माध्यमिक तह (मावि) को शिक्षक अध्यापन अनुमति पत्र खुला परीक्षामा सम्मिलित हुन देहाय बमोजिमको विवरण भरी यो अनलाइन दरखास्त फाराम पेश गरेको छु। मेरो शैक्षिक योग्यता तथा कागजातहरू आधिकारिक रहेको व्यहोरा प्रमाणित गर्दछु।"
      ],
      table: {
        titleNp: "१. उम्मेदवारको योग्यता तथा विषय विवरण:",
        headersNp: ["क्र.सं.", "विवरण शीर्षक", "उम्मेदवारको प्रविष्टि विवरण"],
        rowsNp: [
          ["१", "आवेदन दिने विषय", "विज्ञान / गणित / अङ्ग्रेजी / नेपाली / सामाजिक / लेखा / कम्प्युटर"],
          ["२", "न्यूनतम शैक्षिक योग्यता", "मान्यता प्राप्त विश्वविद्यालयबाट सम्बन्धित विषयमा न्यूनतम स्नातक (Bachelor's)"],
          ["३", "तालिमको अवस्था", "B.Ed. वा १० महिने तालिम (विज्ञान, गणित, अङ्ग्रेजी, लेखा, कम्प्युटरका लागि छुट)"]
        ]
      },
      checklistTitleNp: "२. संलग्न/अपलोड गरिएका कागजातहरू:",
      checklistItemsNp: [
        "हालसालै खिचिएको राहदानी साइजको रङ्गीन फोटो (JPEG - अधिकतम 200 KB)",
        "नेपाली नागरिकता प्रमाण पत्रको स्क्यान प्रतिलिपि (अगाडि र पछाडि)",
        "स्नातक तहको लब्धाङ्क पत्र (Transcript) र चारित्रिक प्रमाणपत्र",
        "तालिमको प्रमाणपत्र (लागू हुने विषयका लागि मात्र)",
        "परीक्षा दस्तुर रु १,०००/- अनलाइन बुझाएको कनेक्टआईपीएस/ईसेवा भौचर"
      ],
      concludingNp: "माथि उल्लिखित सम्पूर्ण विवरणहरू मेरो जानकारी र विश्वास अनुसार सत्य छन्। कुनै झुठ्ठा वा किर्ते ठहरिएमा प्रचलित कानून बमोजिम सजाय भोग्न तयार छु।",
      signatoryNp: {
        roleNp: "दरखास्तवाला उम्मेदवार:",
        fieldsNp: ["नाम/थर: ................................................", "नागरिकता नं: ................................................", "मोवाइल नं: ................................................", "दस्तखत: ........................................"]
      }
    },
    generatorFields: [
      { key: "applicantName", labelNp: "उम्मेदवारको पूरा नाम (नेपालीमा) *", placeholderNp: "उदा: विप्लव पौडेल", defaultValue: "विप्लव पौडेल" },
      { key: "applicantNameEn", labelNp: "उम्मेदवारको नाम (Full Name in English) *", placeholderNp: "BIPLAV POUDEL", defaultValue: "BIPLAV POUDEL" },
      { key: "subject", labelNp: "आवेदन गर्ने विषय *", placeholderNp: "विज्ञान / गणित / अङ्ग्रेजी / नेपाली / सामाजिक", defaultValue: "विज्ञान (Science)" },
      { key: "citizenshipNo", labelNp: "नागरिकता नम्बर र जिल्ला *", placeholderNp: "२७-०१-७५-०२८४०, काठमाडौँ", defaultValue: "२७-०१-७५-०२८४०, काठमाडौँ" },
      { key: "degreeLevel", labelNp: "स्नातक तह (Degree) *", placeholderNp: "B.Sc. / B.Ed. / B.A. / BBS", defaultValue: "B.Sc. (भौतिक/रसायन)" },
      { key: "university", labelNp: "विश्वविद्यालय *", placeholderNp: "त्रिभुवन विश्वविद्यालय (TU) / अन्य", defaultValue: "त्रिभुवन विश्वविद्यालय (TU)" },
      { key: "percentage", labelNp: "प्राप्ताङ्क (प्रतिशत वा GPA) *", placeholderNp: "६८.५% (प्रथम श्रेणी)", defaultValue: "६८.५% (प्रथम श्रेणी)" },
      { key: "examCenter", labelNp: "परीक्षा केन्द्र प्रदेश *", placeholderNp: "बागमती प्रदेश (काठमाडौँ/ललितपुर)", defaultValue: "बागमती प्रदेश (काठमाडौँ/ललितपुर)" },
      { key: "applicantPhone", labelNp: "मोबाइल नम्बर *", placeholderNp: "९८४१xxxxxx", defaultValue: "९८४१६०५२३१" }
    ],
    videoConfig: {
      youtubeId: "DSKc0WuZqA8",
      titleNp: "माध्यमिक तह (मावि) शिक्षक लाइसेन्स फाराम भर्ने भिडियो विधि",
      subtitleNp: "अनलाइन पोर्टलमा प्रोफाइल बनाउने, कागजात रिसाइज गर्ने र राजस्व तिर्ने चरणबद्ध विधि हेर्नुहोस्।",
      steps: [
        { step: "१", titleNp: "आधिकारिक पोर्टलमा दर्ता", descNp: "license.tsc.gov.np मा गई आफ्नो मोबाइल र नागरिकताबाट रजिस्टर गर्ने।" },
        { step: "२", titleNp: "शैक्षिक विवरण र विषय छनोट", descNp: "स्नातक ट्रान्सक्रिप्ट र विषय छानेर तालिम विवरण भर्ने।" },
        { step: "३", titleNp: "कागजात तथा फोटो अपलोड", descNp: "फोटो, हस्ताक्षर र नागरिकता तोकिएको २०० KB साइजमा अपलोड गर्ने।" },
        { step: "४", titleNp: "रु १,००० दस्तुर भुक्तानी", descNp: "eSewa, Khalti वा ConnectIPS बाट परीक्षा दस्तुर बुझाउने र प्रवेशपत्र सुरक्षित गर्ने।" }
      ]
    },
    targetAudienceNp: [
      "कक्षा ९-१२ सम्म शिक्षण गर्न माध्यमिक तहको शिक्षक लाइसेन्स लिन चाहने उम्मेदवारहरू।",
      "सम्बन्धित विषयमा स्नातक (Bachelor's) वा स्नातकोत्तर उत्तीर्ण गरेका इच्छुक विद्यार्थीहरू।",
      "विज्ञान, गणित, अङ्ग्रेजी, लेखा र कम्प्युटरमा तालिम नभए पनि आवेदन दिन पाउने उम्मेदवारहरू।"
    ],
    submissionOfficesNp: [
      { titleNp: "अनलाइन दरखास्त पोर्टल", descNp: "शिक्षक सेवा आयोगको आधिकारिक पोर्टल https://license.tsc.gov.np मार्फत घरैबाट भर्न सकिने।" },
      { titleNp: "परीक्षा केन्द्र", descNp: "नेपालका सातवटै प्रदेशका तोकिएका जिल्ला सदरमुकामहरूमा सञ्चालन हुनेछ।" },
      { titleNp: "हेल्पडेस्क तथा सम्पर्क", descNp: "शिक्षक सेवा आयोग, सानोठिमी भक्तपुर (०१-६६३१४५२ / ६६३१४५४)।" }
    ],
    submissionStepsNp: [
      { step: "१", titleNp: "फाराम डाउनलोड वा अनलाइन प्रोफाइल", descNp: "आयोगको पोर्टलमा व्यक्तिगत विवरण, स्थायी ठेगाना र नागरिकता नम्बर प्रविष्टि गर्नुहोस्।" },
      { step: "२", titleNp: "योग्यता र विषय प्रविष्टि", descNp: "स्नातक तहको ट्रान्सक्रिप्ट अनुसार प्राप्ताङ्क, श्रेणी र जारी मिति प्रविष्टि गर्नुहोस्।" },
      { step: "३", titleNp: "स्क्यान कागजात अपलोड", descNp: "फोटो, दस्तखत र शैक्षिक प्रमाणपत्रहरू २०० KB भित्र स्क्यान गरी अपलोड गर्नुहोस्।" },
      { step: "४", titleNp: "दस्तुर बुझाउने र प्रवेशपत्र लिने", descNp: "रु १,००० अनलाइन भुक्तानी गरेपछि दरखास्त फारामको निस्सा प्रिन्ट गर्नुहोस्।" }
    ],
    verificationChecklistNp: [
      { titleNp: "नेपाली नागरिकता प्रमाण पत्रको स्क्यान प्रतिलिपि", noteNp: "उमेर १८ वर्ष पूरा भएको हुनुपर्ने", required: true },
      { titleNp: "स्नातक तह (Bachelor's) को लब्धाङ्क पत्र (Transcript)", noteNp: "न्यूनतम उत्तीर्ण भएको आधिकारिक ट्रान्सक्रिप्ट", required: true },
      { titleNp: "चारित्रिक प्रमाणपत्र (Character Certificate)", noteNp: "कलेज वा विश्वविद्यालयबाट जारी", required: true },
      { titleNp: "१० महिने तालिम वा B.Ed. प्रमाणपत्र (लागू हुने विषयमा)", noteNp: "विज्ञान/गणित/अङ्ग्रेजी/लेखा/कम्प्युटरलाई छुट", required: false },
      { titleNp: "दरखास्त दस्तुर रु १,००० भुक्तानी निस्सा", noteNp: "eSewa/ConnectIPS ट्रान्ज्याक्सन कोड", required: true }
    ],
    faqsNp: [
      { q: "मावि लाइसेन्सको परीक्षा ढाँचा कस्तो हुन्छ र उत्तीर्णाङ्क कति हो?", a: "मावि लाइसेन्स परीक्षा १०० पूर्णाङ्कको हुन्छ जसमा ५० वटा वस्तुगत बहुवैकल्पिक प्रश्नहरू (MCQs) हुन्छन्। प्रत्येक प्रश्न २ अङ्कको हुन्छ र परीक्षा समय १ घण्टा हुन्छ। उत्तीर्ण हुन कम्तीमा ५० अङ्क ल्याउनुपर्छ र यसमा नेगेटिभ मार्किङ हुँदैन।" },
      { q: "के B.Ed. नपढेका विज्ञान र अङ्ग्रेजी पढेका विद्यार्थीले मावि लाइसेन्स दिन पाउँछन्?", a: "हो, शिक्षक सेवा आयोगको नियमावली अनुसार विज्ञान, गणित, अङ्ग्रेजी, लेखा र कम्प्युटर विषयमा स्नातक उत्तीर्ण गरेका उम्मेदवारहरूले १० महिने शिक्षा तालिम वा B.Ed. नभए पनि मावि लाइसेन्स फाराम भर्न पाउँछन्।" },
      { q: "अनलाइन फाराम भर्दा फोटो र हस्ताक्षरको साइज कति हुनुपर्छ?", a: "हालसालै खिचिएको पासपोर्ट साइजको फोटो र सादा कागजमा कालो मसीले गरेको हस्ताक्षरको स्क्यान फाइल २०० KB भन्दा कम (JPEG/PNG) साइजको हुनुपर्छ।" }
    ],
    formFieldsOrKeyPointsNp: [
      { labelNp: "न्यूनतम योग्यता", valueNp: "सम्बन्धित विषयमा स्नातक (Bachelor's) वा स्नातकोत्तर तह र B.Ed. वा १० महिने तालिम" },
      { labelNp: "विशेष छुट विषय", valueNp: "विज्ञान, गणित, अङ्ग्रेजी, लेखा र कम्प्युटर विषयका लागि १० महिने तालिम नभए पनि आवेदन दिन पाइने" },
      { labelNp: "परीक्षा दस्तुर", valueNp: "रु १,०००/- (एक हजार रुपैयाँ मात्र)" },
      { labelNp: "अनलाइन पोर्टल", valueNp: "https://license.tsc.gov.np (राष्ट्रिय परिचयपत्र/नागरिकताबाट रजिस्टर)" },
      { labelNp: "परीक्षा ढाँचा", valueNp: "१०० अङ्क (५० वस्तुगत प्रश्न x २ अङ्क, १ घण्टा समय, ५०% उत्तीर्णाङ्क)" }
    ],
    fullContentMarkdownNp: `### माध्यमिक तह (मावि) शिक्षक अध्यापन अनुमति पत्र फाराम भर्ने सम्बन्धी जानकारी`
  },

  // =========================================================================
  // 3. LOWER SECONDARY LEVEL (NIMABI) TEACHER LICENSE APPLICATION
  // =========================================================================
  {
    slug: "nimabi-license-application",
    urlPath: "/resources/nimabi-license-application",
    liveBlogSlug: "nimabi-vacancy-2083",
    liveBlogUrl: "https://sikshakhub.com/nimabi-vacancy-2083/",
    officialPortalUrl: "https://license.tsc.gov.np",
    titleNp: "निम्न माध्यमिक तह (निमावि) शिक्षक अध्यापन अनुमति पत्र दरखास्त फाराम",
    titleEn: "Lower Secondary Level (Nimabi) Teacher License Application Form & Guide",
    categoryNp: "शिक्षक सेवा आयोग (TSC Forms)",
    categoryEn: "TSC License Applications",
    issuedByNp: "शिक्षक सेवा आयोग (TSC Nepal)",
    issuedByEn: "Teacher Service Commission (TSC)",
    fileFormat: "PDF",
    fileSizeMb: "1.1 MB",
    isEditable: false,
    downloadsCount: 29800,
    publishedDateBS: "२०८१",
    summaryNp: "निम्न माध्यमिक तह (कक्षा ६-८) शिक्षक अध्यापन अनुमति पत्र अनलाइन दरखास्त बुझाउने विधि, न्यूनतम योग्यता (प्रविणता प्रमाण पत्र तह / +२ वा B.Ed.), परीक्षा दस्तुर रु ७०० र निर्देशन।",
    summaryEn: "Lower Secondary Level (Nimabi) Teacher License application guidelines, eligibility requirements (+2 / Intermediate with B.Ed. or training), and fee structure.",
    downloadFileName: "Lower_Secondary_Nimabi_License_Notice.pdf",
    generatorType: 'nimabi-license',
    sampleDocument: {
      govNp: "नेपाल सरकार",
      orgNp: "शिक्षक सेवा आयोग",
      locNp: "सानोठिमी, भक्तपुर",
      deptNp: "(लाइसेन्स व्यवस्थापन महाशाखा)",
      docNumberNp: "TSC/NIMABI-LIC-०८१",
      addresseeNp: "श्रीमान् प्रशासकीय अधिकृत ज्यू,",
      throughNp: "अनलाइन पोर्टल: license.tsc.gov.np",
      subjectNp: "विषय: निम्न माध्यमिक तह (निमावि) शिक्षक अध्यापन अनुमति पत्र दरखास्त फाराम।",
      salutationNp: "महोदय,",
      paragraphsNp: [
        "म निवेदक ................................................................ ले शिक्षक सेवा आयोगबाट प्रकाशित निम्न माध्यमिक तह (कक्षा ६-८) को शिक्षक अध्यापन अनुमति पत्र खुला परीक्षामा सहभागी हुन देहाय अनुसारका न्यूनतम शैक्षिक योग्यता तथा तालिम विवरण पेश गरेको छु।"
      ],
      table: {
        titleNp: "१. उम्मेदवारको योग्यता तथा परीक्षा विवरण:",
        headersNp: ["क्र.सं.", "विवरण शीर्षक", "तोकिएको प्रावधान"],
        rowsNp: [
          ["१", "न्यूनतम शैक्षिक योग्यता", "प्रविणता प्रमाणपत्र तह (+२ / Intermediate) न्यूनतम दोस्रो श्रेणीमा उत्तीर्ण"],
          ["२", "तालिमको विवरण", "कम्तीमा १० महिने शिक्षा तालिम वा शिक्षाशास्त्र (+२ Education / B.Ed.)"],
          ["३", "परीक्षा दस्तुर", "रु ७००/- (सात सय रुपैयाँ मात्र)"]
        ]
      },
      checklistTitleNp: "२. संलग्न/अपलोड गरिएका कागजातहरू:",
      checklistItemsNp: [
        "हालसालै खिचिएको पासपोर्ट साइजको रङ्गीन फोटो र डिजिटल हस्ताक्षर",
        "नेपाली नागरिकताको प्रमाण पत्र (स्क्यान फाइल)",
        "+२ / प्रविणता प्रमाणपत्र तहको लब्धाङ्क पत्र र चारित्रिक प्रमाणपत्र",
        "१० महिने तालिम प्रमाणपत्र (शिक्षा संकाय बाहेकका लागि)"
      ],
      concludingNp: "उल्लिखित विवरणहरूमा कुनै त्रुटि वा फरक नभएको प्रमाणित गर्दछु।",
      signatoryNp: {
        roleNp: "उम्मेदवार:",
        fieldsNp: ["नाम/थर: ................................................", "रोल/नागरिकता: ................................................", "फोन: ................................................"]
      }
    },
    generatorFields: [
      { key: "applicantName", labelNp: "उम्मेदवारको नाम र थर *", placeholderNp: "उदा: सुनिता श्रेष्ठ", defaultValue: "सुनिता श्रेष्ठ" },
      { key: "citizenshipNo", labelNp: "नागरिकता नम्बर *", placeholderNp: "३०-०१-७३-०१२३४", defaultValue: "३०-०१-७३-०१२३४" },
      { key: "educationBoard", labelNp: "+२ / बोर्ड *", placeholderNp: "राष्ट्रिय परीक्षा बोर्ड (NEB) / HSEB", defaultValue: "राष्ट्रिय परीक्षा बोर्ड (NEB)" },
      { key: "faculty", labelNp: "संकाय / विषय *", placeholderNp: "शिक्षा (Education) / मानविकी / व्यवस्थापन", defaultValue: "शिक्षाशास्त्र संकाय (Education)" },
      { key: "passedYear", labelNp: "उत्तीर्ण साल (वि.सं.) *", placeholderNp: "२०७८", defaultValue: "२०७८" },
      { key: "division", labelNp: "श्रेणी / GPA *", placeholderNp: "प्रथम श्रेणी (३.२ GPA)", defaultValue: "प्रथम श्रेणी (३.२ GPA)" },
      { key: "examCenter", labelNp: "परीक्षा केन्द्र *", placeholderNp: "गण्डकी प्रदेश (पोखरा)", defaultValue: "गण्डकी प्रदेश (पोखरा)" },
      { key: "applicantPhone", labelNp: "फोन नम्बर *", placeholderNp: "९८४६xxxxxx", defaultValue: "९८४६०१२३४५" }
    ],
    videoConfig: {
      youtubeId: "DSKc0WuZqA8",
      titleNp: "निमावि शिक्षक लाइसेन्स अनलाइन फाराम भर्ने सरल तरिका",
      subtitleNp: "फाराम भर्ने, तालिम अपलोड गर्ने र परीक्षा दस्तुर रु ७०० तिर्ने भिडियो विधि।",
      steps: [
        { step: "१", titleNp: "पोर्टलमा रेजिस्ट्रेशन", descNp: "license.tsc.gov.np मा नयाँ खाता बनाउने।" },
        { step: "२", titleNp: "+२ ट्रान्सक्रिप्ट प्रविष्टि", descNp: "कक्षा १२ को लब्धाङ्क पत्र अपलोड गर्ने।" },
        { step: "३", titleNp: "रु ७०० भुक्तानी", descNp: "ईसेवा वा खल्तीबाट दस्तुर तिर्ने।" },
        { step: "४", titleNp: "प्रवेशपत्र डाउनलोड", descNp: "परीक्षा हुनु १ हप्ता अघि प्रवेशपत्र प्रिन्ट गर्ने।" }
      ]
    },
    targetAudienceNp: [
      "कक्षा ६-८ (निमावि) तहमा शिक्षक बन्न अध्यापन अनुमति पत्र परीक्षा दिन चाहनेहरू।",
      "कक्षा १२ (+२) वा प्रविणता प्रमाणपत्र तह उत्तीर्ण गरेका युवाहरू।",
      "शिक्षा संकाय (+२ Education) पढेका वा १० महिने तालिम लिएका उम्मेदवारहरू।"
    ],
    submissionOfficesNp: [
      { titleNp: "अनलाइन पोर्टल", descNp: "शिक्षक सेवा आयोगको आधिकारिक पोर्टल license.tsc.gov.np।" },
      { titleNp: "परीक्षा केन्द्र", descNp: "तोकिएका जिल्लाका परीक्षा केन्द्रहरूमा।" }
    ],
    submissionStepsNp: [
      { step: "१", titleNp: "खाता खोल्ने", descNp: "नागरिकता र इमेलबाट अनलाइन युजर प्रोफाइल सिर्जना गर्नुहोस्।" },
      { step: "२", titleNp: "फाराम भर्ने", descNp: "शैक्षिक योग्यता, स्थायी ठेगाना र केन्द्र छान्नुहोस्।" },
      { step: "३", titleNp: "दस्तुर बुझाउने", descNp: "रु ७०० अनलाइन वालेटबाट भुक्तानी गर्नुहोस्।" },
      { step: "४", titleNp: "निस्सा राख्ने", descNp: "फाराम बुझाएको कन्फर्मेसन स्लिप डाउनलोड गरी राख्नुहोस्।" }
    ],
    verificationChecklistNp: [
      { titleNp: "नागरिकता प्रमाण पत्रको प्रतिलिपि", noteNp: "अनिवार्य", required: true },
      { titleNp: "+२ वा प्रविणता प्रमाणपत्र ट्रान्सक्रिप्ट", noteNp: "न्यूनतम दोस्रो श्रेणी वा २.० GPA", required: true },
      { titleNp: "१० महिने तालिम वा Education संकाय", noteNp: "अनिवार्य", required: true },
      { titleNp: "परीक्षा दस्तुर रु ७०० निस्सा", noteNp: "भुक्तानी भौचर", required: true }
    ],
    faqsNp: [
      { q: "निमावि लाइसेन्सको लागि न्यूनतम उमेर कति हुनुपर्छ?", a: "दरखास्त बुझाउने अन्तिम मितिसम्म १८ वर्ष उमेर पूरा भएको हुनुपर्छ। यसमा कुनै अधिकतम उमेर हद छैन।" },
      { q: "के स्नातक पढेकाले निमावि लाइसेन्स परीक्षा दिन पाउँछन्?", a: "हो, स्नातक (Bachelor's) उत्तीर्ण गरेका र तालिम वा B.Ed. भएका उम्मेदवारहरूले पनि निमावि तहको लाइसेन्स दिन पाउँछन्।" }
    ],
    formFieldsOrKeyPointsNp: [
      { labelNp: "न्यूनतम योग्यता", valueNp: "प्रविणता प्रमाणपत्र तह (+2/Intermediate) उत्तीर्ण गरी १० महिने तालिम वा B.Ed." },
      { labelNp: "परीक्षा दस्तुर", valueNp: "रु ७००/- (सात सय रुपैयाँ मात्र)" },
      { labelNp: "उमेर हद", valueNp: "१८ वर्ष पूरा भएको (उच्च उमेर हद छैन)" },
      { labelNp: "अनलाइन फाराम", valueNp: "license.tsc.gov.np पोर्टल मार्फत अनलाइन दरखास्त" }
    ],
    fullContentMarkdownNp: `### निम्न माध्यमिक तह (निमावि) शिक्षक अध्यापन अनुमति पत्र फाराम भर्ने निर्देशिका`
  },

  // =========================================================================
  // 4. TEACHER MEDICAL FITNESS CERTIFICATE (NIROGITA PRAMAN PATRA)
  // =========================================================================
  {
    slug: "nirogita-praman-patra",
    urlPath: "/resources/nirogita-praman-patra",
    officialPortalUrl: "https://mohp.gov.np",
    titleNp: "शिक्षक नियुक्ति तथा कासमूका लागि निरोगिताको प्रमाण पत्र ढाँचा (Medical Certificate)",
    titleEn: "Teacher Medical Fitness Certificate Format (Nirogita Praman Patra)",
    categoryNp: "सरकारी फाराम तथा निवेदन",
    categoryEn: "Official Forms & Certificates",
    issuedByNp: "नेपाल सरकार स्वास्थ्य सेवा / शिक्षा नियमावली ढाँचा",
    issuedByEn: "Nepal Ministry of Health / Education Regulations Format",
    fileFormat: "DOCX",
    fileSizeMb: "140 KB",
    isEditable: true,
    downloadsCount: 22400,
    publishedDateBS: "२०८१",
    summaryNp: "शिक्षक सेवा आयोगबाट सिफारिस भई नयाँ नियुक्ति लिँदा वा राहत/करार/स्थायी शिक्षक पदबहाली गर्दा स्वीकृत चिकित्सकबाट गराइने निरोगिताको प्रमाण पत्रको आधिकारिक ढाँचा।",
    summaryEn: "Official Medical Fitness Certificate format required for newly appointed teachers in Nepal community schools as per Civil Service & Education Rules.",
    downloadFileName: "Teacher_Medical_Fitness_Certificate_Nirogita.docx",
    generatorType: 'nirogita',
    sampleDocument: {
      govNp: "नेपाल सरकार",
      orgNp: "स्वास्थ्य तथा जनसङ्ख्या मन्त्रालय / जिल्ला अस्पताल",
      locNp: "स्वास्थ्य सेवा कार्यालय, सम्बन्धित जिल्ला",
      deptNp: "(मेडिकल बोर्ड तथा स्वास्थ्य परीक्षण शाखा)",
      docNumberNp: "MED/CERT-०८१",
      addresseeNp: "सम्बन्धित सबैको जानकारीका लागि,",
      subjectNp: "विषय: निरोगिताको प्रमाण पत्र (Medical Fitness Certificate)",
      salutationNp: "प्रमाणित गरिएको निरोगिताको प्रमाण पत्र:",
      paragraphsNp: [
        "प्रमाणित गरिन्छ कि श्री/श्रीमती/सुश्री ................................................................ (उमेर: ........ वर्ष, स्थायी ठेगाना: ................................................................) लाई आजका मितिमा स्वास्थ्य परीक्षण गर्दा निज मानसिक तथा शारीरिक रूपमा पूर्ण स्वस्थ रहेको, शिक्षण पेशा सञ्चालन गर्न कुनै सरुवा वा कडा रोग नभएको र नेपाल सरकारको शिक्षक पदमा सेवा गर्न निरोगी रहेको पाइएकाले यो प्रमाण पत्र जारी गरिएको छ।"
      ],
      table: {
        titleNp: "१. सामान्य शारीरिक परीक्षण विवरण:",
        headersNp: ["क्र.सं.", "परीक्षण शीर्षक", "नतिजा"],
        rowsNp: [
          ["१", "रक्तचाप (Blood Pressure)", "१२०/८० mmHg (Normal)"],
          ["२", "दृष्टिशक्ति (Vision)", "६/६ (सामान्य वा चश्मा सहित)"],
          ["३", "छातीको एक्सरे तथा मुटुको अवस्था", "स्वस्थ (No Abnormality Detected)"],
          ["४", "मानसिक स्वास्थ्य अवस्था", "सचेत, सन्तुलित र शिक्षणका लागि सक्षम"]
        ]
      },
      concludingNp: "यो निरोगिताको प्रमाण पत्र शिक्षा नियमावली २०५९ को नियम अनुसार स्थायी/करार शिक्षक पदबहाली प्रयोजनका लागि जारी गरिएको छ।",
      signatoryNp: {
        roleNp: "परीक्षण गर्ने मेडिकल अधिकृत:",
        fieldsNp: ["चिकित्सकको नाम: ................................................", "नेपाल मेडिकल काउन्सिल (NMC) नं: .........................", "अस्पतालको नाम: ................................................", "दस्तखत र छाप: ................................................"]
      }
    },
    generatorFields: [
      { key: "candidateName", labelNp: "शिक्षक/उम्मेदवारको नाम *", placeholderNp: "उदा: प्रकाश सिलवाल", defaultValue: "प्रकाश सिलवाल" },
      { key: "candidateAge", labelNp: "उमेर (वर्ष) *", placeholderNp: "उदा: २८", defaultValue: "२८" },
      { key: "candidateGender", labelNp: "लिङ्ग *", placeholderNp: "पुरुष / महिला", defaultValue: "पुरुष" },
      { key: "candidateAddress", labelNp: "स्थायी ठेगाना *", placeholderNp: "उदा: धुलिखेल नगरपालिका - ४, काभ्रे", defaultValue: "धुलिखेल नगरपालिका - ४, काभ्रे" },
      { key: "postApplied", labelNp: "नियुक्ति हुने पद/तह *", placeholderNp: "माध्यमिक तह (विज्ञान) स्थायी शिक्षक", defaultValue: "माध्यमिक तह (विज्ञान) स्थायी शिक्षक" },
      { key: "doctorName", labelNp: "मेडिकल अधिकृतको नाम *", placeholderNp: "डा. सुरेन्द्र थापा", defaultValue: "डा. सुरेन्द्र थापा" },
      { key: "nmcNumber", labelNp: "नेपाल मेडिकल काउन्सिल (NMC) नं *", placeholderNp: "उदा: १७८९०", defaultValue: "१७८९०" },
      { key: "hospitalName", labelNp: "अस्पताल / प्राथमिक स्वास्थ्य केन्द्र *", placeholderNp: "धुलिखेल अस्पताल, काभ्रे", defaultValue: "धुलिखेल अस्पताल, काभ्रे" },
      { key: "certificateDate", labelNp: "प्रमाणपत्र मिति *", placeholderNp: "२०८१/०६/२०", defaultValue: "२०८१/०६/२०" }
    ],
    videoConfig: {
      youtubeId: "DSKc0WuZqA8",
      titleNp: "शिक्षक नियुक्ति तथा निरोगिता प्रमाण पत्र बनाउने विधि र प्रक्रिया",
      subtitleNp: "सरकारी अस्पतालबाट निरोगिताको प्रमाण पत्र लिँदा ख्याल गर्नुपर्ने कुराहरू र आवश्यक जाँचहरू।",
      steps: [
        { step: "१", titleNp: "सरकारी अस्पताल जाने", descNp: "जिल्ला अस्पताल वा प्राथमिक स्वास्थ्य केन्द्रको ओपीडी टिकट काट्ने।" },
        { step: "२", titleNp: "शारीरिक जाँच गराउने", descNp: "रक्तचाप, आँखाको दृष्टि र छातीको सामान्य स्वास्थ्य जाँच गराउने।" },
        { step: "३", titleNp: "NMC दर्ता डाक्टरको हस्ताक्षर", descNp: "रजिष्टर्ड मेडिकल अधिकृतबाट ढाँचामा हस्ताक्षर र NMC नम्बर गराउने।" },
        { step: "४", titleNp: "अस्पतालको छाप र EDCU बुझाउने", descNp: "अस्पतालको आधिकारिक छाप लगाई नियुक्ति पत्रसँगै कार्यालयमा पेश गर्ने।" }
      ]
    },
    targetAudienceNp: [
      "शिक्षक सेवा आयोगबाट स्थायी सिफारिस भएका नयाँ शिक्षकहरू।",
      "राहत, करार वा बालविकास (ECED) शिक्षक नियुक्ति पाउने शिक्षकहरू।",
      "कासमू र स्थायीकरणका लागि स्वास्थ्य प्रमाणपत्र नवीकरण गर्नुपर्ने कर्मचारीहरू।"
    ],
    submissionOfficesNp: [
      { titleNp: "शिक्षा विकास तथा समन्वय इकाइ (EDCU)", descNp: "पदस्थापन पत्र लिँदा अनिवार्य सक्कल बुझाउनुपर्ने।" },
      { titleNp: "सम्बन्धित विद्यालय", descNp: "हाजिर भई पदबहाली गर्दा व्यक्तिगत फाइलमा संलग्न गरिने।" }
    ],
    submissionStepsNp: [
      { step: "१", titleNp: "ढाँचा प्रिन्ट गर्नुहोस्", descNp: "माथिको Word/PDF ढाँचा डाउनलोड गरी सफा A4 कागजमा प्रिन्ट गर्नुहोस्।" },
      { step: "२", titleNp: "सरकारी डाक्टरबाट प्रमाणित", descNp: "सरकारी वा मान्यता प्राप्त अस्पतालका मेडिकल अधिकृतबाट स्वास्थ्य परीक्षण गराउनुहोस्।" },
      { step: "३", titleNp: "अस्पतालको छाप", descNp: "अस्पतालको गोल छाप र डाक्टरको आधिकारिक छाप लगाउनुहोस्।" },
      { step: "४", titleNp: "पदस्थापनमा पेश", descNp: "इकाइ वा विद्यालयमा नियुक्ति बुझ्दा सक्कल प्रति पेश गर्नुहोस्।" }
    ],
    verificationChecklistNp: [
      { titleNp: "नेपाल मेडिकल काउन्सिल (NMC) रजिष्टर्ड डाक्टरको हस्ताक्षर", noteNp: "अनिवार्य", required: true },
      { titleNp: "अस्पताल/स्वास्थ्य संस्थाको आधिकारिक छाप", noteNp: "अनिवार्य", required: true },
      { titleNp: "उम्मेदवारको नाम र नागरिकता अनुसारको विवरण", noteNp: "हिज्जे मिल्नुपर्ने", required: true },
      { titleNp: "प्रमाणपत्र जारी मिति", noteNp: "सामान्यतया ६ महिनाभित्रको मान्य हुन्छ", required: true }
    ],
    faqsNp: [
      { q: "के निजी क्लिनिकको निरोगिता प्रमाण पत्र मान्य हुन्छ?", a: "सामान्यतया नेपाल सरकारको जिल्ला अस्पताल, प्रदेश अस्पताल, शिक्षण अस्पताल वा प्राथमिक स्वास्थ्य केन्द्रका रजिष्टर्ड मेडिकल अधिकृत (एमबीबीएस/एमडी) बाट जारी गरिएको निरोगिता प्रमाण पत्र मात्र आधिकारिक रूपमा स्वीकार गरिन्छ।" },
      { q: "यो प्रमाण पत्र बनाउन कति खर्च लाग्छ?", a: "सरकारी अस्पतालमा सामान्य ओपीडी टिकट (रु २० देखि १००) र प्रयोगशाला परीक्षण खर्च गरी रु २०० देखि ५०० भित्र निरोगिताको प्रमाण पत्र तयार हुन्छ।" }
    ],
    formFieldsOrKeyPointsNp: [
      { labelNp: "प्रयोग हुने क्षेत्र", valueNp: "स्थायी शिक्षक नियुक्ति पदबहाली, राहत/करार नियुक्ति, कासमू र स्थायीकरण" },
      { labelNp: "प्रमाणित गर्ने अधिकारी", valueNp: "नेपाल सरकारबाट मान्यता प्राप्त रजिष्टर्ड मेडिकल अधिकृत (Medical Doctor)" },
      { labelNp: "जाँच गरिने मुख्य कुरा", valueNp: "शारीरिक तथा मानसिक अस्वस्थता, सरुवा रोग नभएको र शिक्षण कार्यका लागि योग्य" }
    ],
    fullContentMarkdownNp: `### निरोगिताको प्रमाण पत्र (Medical Fitness Certificate Format)`
  },

  // =========================================================================
  // 5. TEACHER PERFORMANCE EVALUATION (KASAMU - 100 MARKS)
  // =========================================================================
  {
    slug: "shikshak-karya-sampadan-mulyankan-form",
    urlPath: "/resources/shikshak-karya-sampadan-mulyankan-form",
    liveBlogSlug: "shikshak-karya-sampadan-mulyankan-pratibedan",
    liveBlogUrl: "https://sikshakhub.com/shikshak-karya-sampadan-mulyankan-pratibedan/",
    officialPortalUrl: "https://tsc.gov.np",
    titleNp: "शिक्षक कार्यसम्पादन मूल्याङ्कन (कासमू - KASAMU) फाराम तथा निर्देशिका",
    titleEn: "Teacher Performance Evaluation (Kasamu Form) Template & Guidelines",
    categoryNp: "शिक्षक मूल्याङ्कन तथा बढुवा",
    categoryEn: "Teacher Performance & Promotion",
    issuedByNp: "शिक्षक सेवा आयोग / शिक्षा विकास तथा समन्वय इकाइ (EDCU)",
    issuedByEn: "Teacher Service Commission / EDCU Nepal",
    fileFormat: "DOCX",
    fileSizeMb: "220 KB",
    isEditable: true,
    downloadsCount: 38200,
    publishedDateBS: "२०८१",
    summaryNp: "सामुदायिक विद्यालयका स्थायी शिक्षकहरूको वार्षिक बढुवा तथा मूल्याङ्कनका लागि भरिने १०० अङ्कको कासमू (KASAMU) फाराम ढाँचा र अङ्क विभाजन तालिकाहरू।",
    summaryEn: "Official 100-mark Kasamu Teacher Performance Evaluation Form required for promotion and annual appraisal of permanent teachers in Nepal.",
    downloadFileName: "Shikshak_KASAMU_Performance_Evaluation_Form_2081.docx",
    generatorType: 'kasamu',
    sampleDocument: {
      govNp: "नेपाल सरकार",
      orgNp: "शिक्षक सेवा आयोग तथा शिक्षा नियमावली, २०५९",
      locNp: "अनुसूची-२२ (नियम ३२ सँग सम्बन्धित)",
      deptNp: "(स्थायी शिक्षक कार्यसम्पादन मूल्याङ्कन फाराम)",
      docNumberNp: "KASAMU/०८१-८२",
      addresseeNp: "श्रीमान् संयोजक ज्यू, पुनरावलोकन समिति / EDCU,",
      throughNp: "मार्फत: प्रधानाध्यापक (सुपरिवेक्षक), सम्बन्धित विद्यालय",
      subjectNp: "विषय: शिक्षक कार्यसम्पादन मूल्याङ्कन (कासमू - KASAMU) १०० पूर्णाङ्क फाराम।",
      salutationNp: "महोदय,",
      paragraphsNp: [
        "शिक्षा नियमावली, २०५९ को परिच्छेद-६ तथा शिक्षक सेवा आयोग नियमावली बमोजिम यस विद्यालयमा कार्यरत स्थायी शिक्षक श्री/श्रीमती ................................................................ को आर्थिक वर्ष २०८१/८२ को कार्यसम्पादन मूल्याङ्कन फाराम देहाय बमोजिम भरी पेश गरिएको छ।"
      ],
      table: {
        titleNp: "कासमू १०० अङ्कको आधिकारिक विभाजन तालिका:",
        headersNp: ["क्र.सं.", "मूल्याङ्कनको आधार", "अधिकतम अङ्क", "प्राप्ताङ्क आधार"],
        rowsNp: [
          ["१", "नोकरीको ज्येष्ठता", "३५ अङ्क", "प्रत्येक वर्षको स्थायी सेवा बापत तोकिएको अङ्क"],
          ["२", "शैक्षिक योग्यता", "३० अङ्क", "न्यूनतम योग्यता (१५) + माथिल्लो योग्यता (१५)"],
          ["३", "कार्यसम्पादन (सुपरिवेक्षक)", "१० अङ्क", "प्रधानाध्यापकद्वारा कक्षा शिक्षण र नतिजा मूल्याङ्कन"],
          ["४", "कार्यसम्पादन (पुनरावलोकनकर्ता)", "१० अङ्क", "वि.व्य.स. अध्यक्ष / शिक्षा अधिकृत मूल्याङ्कन"],
          ["५", "पेशागत तालिम (TPD)", "१५ अङ्क", "३० दिने TPD प्रथम (१५), दोस्रो (१३), तेस्रो (११)"]
        ]
      },
      concludingNp: "उल्लिखित अङ्क तथा विवरणहरू विद्यालयको अभिलेख र विद्यार्थी सिकाइ उपलब्धि अनुसार यथार्थ प्रमाणित गरिन्छ।",
      signatoryNp: {
        roleNp: "हस्ताक्षर तथा सिफारिस:",
        fieldsNp: ["शिक्षकको दस्तखत: ................................", "प्रअ (सुपरिवेक्षक) दस्तखत: ................................", "वि.व्य.स. अध्यक्ष दस्तखत: ................................", "मिति: २०८१/..../...."]
      }
    },
    generatorFields: [
      { key: "teacherName", labelNp: "शिक्षकको नाम र थर *", placeholderNp: "उदा: रामेश्वर भट्टराई", defaultValue: "रामेश्वर भट्टराई" },
      { key: "schoolName", labelNp: "विद्यालयको नाम र ठेगाना *", placeholderNp: "श्री प्रभात मावि, पनौती, काभ्रे", defaultValue: "श्री प्रभात मावि, पनौती, काभ्रे" },
      { key: "levelAndRank", labelNp: "तह र श्रेणी *", placeholderNp: "मावि तृतीय श्रेणी / निमावि द्वितीय / प्रावि प्रथम", defaultValue: "माध्यमिक तह, तृतीय श्रेणी (स्थायी)" },
      { key: "teacherCode", labelNp: "शिक्षक संकेत नम्बर (किताबखाना कोड) *", placeholderNp: "उदा: १५२४८९", defaultValue: "१५२४८९" },
      { key: "seniorityMarks", labelNp: "नोकरीको ज्येष्ठता अङ्क (अधिकतम ३५) *", placeholderNp: "उदा: २८", defaultValue: "२८" },
      { key: "academicMarks", labelNp: "शैक्षिक योग्यता अङ्क (अधिकतम ३०) *", placeholderNp: "उदा: २६", defaultValue: "२६" },
      { key: "trainingMarks", labelNp: "तालिम अङ्क (अधिकतम १५) *", placeholderNp: "उदा: १५", defaultValue: "१५" },
      { key: "supervisorName", labelNp: "सुपरिवेक्षक (प्रधानाध्यापक) को नाम *", placeholderNp: "उदा: कृष्णहरि शर्मा", defaultValue: "कृष्णहरि शर्मा" },
      { key: "reviewerName", labelNp: "पुनरावलोकनकर्ता (वि.व्य.स. अध्यक्ष) *", placeholderNp: "उदा: गोपाल श्रेष्ठ", defaultValue: "गोपाल श्रेष्ठ" }
    ],
    videoConfig: {
      youtubeId: "DSKc0WuZqA8",
      titleNp: "शिक्षक कासमू (KASAMU) १०० अङ्क लाइन-बाई-लाइन भर्ने र बढी अङ्क पाउने सूत्र",
      subtitleNp: "कासमू फारामको खण्ड १ र खण्ड २ भर्दा ख्याल गर्नुपर्ने कुराहरू, नतिजा प्रमाणित गर्ने ढाँचा र इकाईमा दर्ता गराउने भिडियो।",
      steps: [
        { step: "१", titleNp: "व्यक्तिगत खण्ड भर्ने", descNp: "संकेत नम्बर, स्थायी नियुक्ति मिति र तह स्पष्ट लेख्ने।" },
        { step: "२", titleNp: "विद्यार्थी सिकाइ नतिजा जोड्ने", descNp: "आफूले पढाएको विषयको वार्षिक परीक्षा नतिजा प्रमाणित प्रतिलिपि राख्ने।" },
        { step: "३", titleNp: "सुपरिवेक्षक र विव्यस सिफारिस", descNp: "प्रधानाध्यापक र वि.व्य.स. अध्यक्षबाट गोप्य खामबन्दी अङ्क लिने।" },
        { step: "४", titleNp: "साउन ३५ भित्र दर्ता", descNp: "शिक्षा विकास तथा समन्वय इकाइमा म्यादभित्र अनिवार्य दर्ता गराउने।" }
      ]
    },
    targetAudienceNp: [
      "सामुदायिक विद्यालयमा कार्यरत सम्पूर्ण स्थायी शिक्षकहरू।",
      "पाँच वर्षे आवधिक बढुवा तथा कार्यसम्पादन मूल्याङ्कन प्रतिस्पर्धामा रहेका शिक्षकहरू।",
      "प्रधानाध्यापक र वि.व्य.स. पदाधिकारीहरू।"
    ],
    submissionOfficesNp: [
      { titleNp: "शिक्षा विकास तथा समन्वय इकाइ (EDCU)", descNp: "प्रत्येक जिल्लाको समन्वय इकाइ कार्यालयमा साउन ३५ गतेभित्र दर्ता गर्नुपर्ने।" },
      { titleNp: "शिक्षक सेवा आयोग (TSC)", descNp: "बढुवा विज्ञापन खुल्दा इकाइ मार्फत आयोगमा अङ्क प्रविष्टि हुने।" }
    ],
    submissionStepsNp: [
      { step: "१", titleNp: "फाराम डाउनलोड", descNp: "कासमू १०० अङ्कको आधिकारिक Word ढाँचा डाउनलोड गर्नुहोस्।" },
      { step: "२", titleNp: "नतिजा र तालिम संलग्न", descNp: "TPD तालिम, शैक्षिक ट्रान्सक्रिप्ट र विद्यार्थी उत्तीर्ण प्रतिशत तालिका जोड्नुहोस्।" },
      { step: "३", titleNp: "गोप्य खामबन्दी", descNp: "सुपरिवेक्षक र पुनरावलोकनकर्ताको मूल्याङ्कन सहित खामबन्दी गर्नुहोस्।" },
      { step: "४", titleNp: "इकाइमा दर्ता र भरपाई", descNp: "EDCU मा दर्ता गराई दर्ता नम्बर र भरपाई सुरक्षित राख्नुहोस्।" }
    ],
    verificationChecklistNp: [
      { titleNp: "कासमू १०० पूर्णाङ्क फारामको ३ प्रति सक्कल", noteNp: "अनिवार्य", required: true },
      { titleNp: "विद्यार्थी वार्षिक परीक्षा नतिजा प्रमाणित अभिलेख", noteNp: "विषयगत प्रतिशत", required: true },
      { titleNp: "TPD ३० दिने तालिमको प्रमाणपत्र", noteNp: "अधिकतम १५ अङ्क", required: true },
      { titleNp: "माथिल्लो शैक्षिक योग्यता ट्रान्सक्रिप्ट", noteNp: "अधिकतम १५ अङ्क", required: false },
      { titleNp: "स्थायी नियुक्ति तथा पदस्थापन पत्रको प्रतिलिपि", noteNp: "ज्येष्ठता गणनाका लागि", required: true }
    ],
    faqsNp: [
      { q: "कासमू फाराम बुझाउने अन्तिम म्याद कहिलेसम्म हुन्छ?", a: "शिक्षा नियमावली अनुसार प्रत्येक आर्थिक वर्ष समाप्त भएको ३५ दिनभित्र (अर्थात् साउन ३५ गतेभित्र) सम्बन्धित शिक्षकले सुपरिवेक्षक समक्ष र भदौ १५ गतेभित्र समन्वय इकाइमा दर्ता गराइसक्नुपर्छ। म्याद नाघेर आएको फाराम मान्य हुँदैन।" },
      { q: "यदि प्रधानाध्यापकसँग विवाद भएर अङ्क नदिएमा के गर्ने?", a: "यदि सुपरिवेक्षकले अन्यायपूर्ण तरिकाले अङ्क घटाएको वा फाराम नबुझेको खण्डमा शिक्षकले सम्बन्धित शिक्षा विकास तथा समन्वय इकाइ (EDCU) प्रमुख समक्ष कारण खुलाई उजुरी दिन सक्ने कानुनी व्यवस्था छ।" }
    ],
    formFieldsOrKeyPointsNp: [
      { labelNp: "ज्येष्ठता अङ्क", valueNp: "नोकरीको ज्येष्ठता बापत अधिकतम ३५ अङ्क" },
      { labelNp: "शैक्षिक योग्यता", valueNp: "न्यूनतम र माथिल्लो शैक्षिक योग्यता बापत अधिकतम ३० अङ्क" },
      { labelNp: "कासमू अङ्क", valueNp: "पुनरावलोकन समिति र सुपरिवेक्षक (प्रअ/वि.व्य.स.) मूल्याङ्कन बापत २० अङ्क" },
      { labelNp: "तालिम अङ्क", valueNp: "TPD तालिम तथा पेशागत तालिम बापत अधिकतम १५ अङ्क" },
      { labelNp: "फारम बुझाउने म्याद", valueNp: "प्रत्येक वर्ष साउन ३५ गतेभित्र सम्बन्धित इकाइमा बुझाउनुपर्ने" }
    ],
    fullContentMarkdownNp: `### शिक्षक कार्यसम्पादन मूल्याङ्कन (कासमू - KASAMU) १०० अङ्क विभाजन तालिका`
  },

  // =========================================================================
  // 6. TEACHER PROPERTY DECLARATION (SAMPATI BIBARAN)
  // =========================================================================
  {
    slug: "shikshak-sampati-bibaran",
    urlPath: "/resources/shikshak-sampati-bibaran",
    liveBlogSlug: "government-teachers-salary-and-services-in-nepal",
    liveBlogUrl: "https://sikshakhub.com/government-teachers-salary-and-services-in-nepal/",
    officialPortalUrl: "https://stro.gov.np",
    titleNp: "शिक्षक सम्पत्ति विवरण फाराम ढाँचा तथा बुझाउने प्रक्रिया",
    titleEn: "Teacher Property Declaration (Sampati Bibaran) Form & Procedure",
    categoryNp: "कानूनी अनुपालन तथा फाराम",
    categoryEn: "Legal Compliance & Property Form",
    issuedByNp: "राष्ट्रिय किताबखाना (शिक्षक) / भ्रष्टाचार निवारण ऐन २०५९",
    issuedByEn: "Teacher Records Office (STRO) / Prevention of Corruption Act",
    fileFormat: "PDF",
    fileSizeMb: "310 KB",
    isEditable: true,
    downloadsCount: 26800,
    publishedDateBS: "२०८१",
    summaryNp: "सामुदायिक विद्यालयका शिक्षकहरूले प्रत्येक आर्थिक वर्ष सुरु भएको ६० दिनभित्र (साउन-भदौ) बुझाउनुपर्ने आधिकारिक सम्पत्ति विवरण फाराम र बुझाउने विधि।",
    summaryEn: "Official Property Declaration Form required for all community school teachers within 60 days of fiscal year start under Nepal Anti-Corruption Laws.",
    downloadFileName: "Teacher_Property_Declaration_Sampati_Bibaran_Form.pdf",
    generatorType: 'sampati',
    sampleDocument: {
      govNp: "नेपाल सरकार",
      orgNp: "राष्ट्रिय किताबखाना (शिक्षक) तथा सतर्कता केन्द्र",
      locNp: "ताहाचल, काठमाडौँ",
      deptNp: "(भ्रष्टाचार निवारण ऐन, २०५९ को दफा ५० बमोजिम)",
      docNumberNp: "STRO/SAM-०८१",
      addresseeNp: "श्रीमान् महानिर्देशक ज्यू, राष्ट्रिय किताबखाना (शिक्षक),",
      throughNp: "मार्फत: शिक्षा विकास तथा समन्वय इकाइ, सम्बन्धित जिल्ला",
      subjectNp: "विषय: आर्थिक वर्ष २०८१/८२ को सम्पत्ति विवरण पेश गरेको सम्बन्धमा।",
      salutationNp: "महोदय,",
      paragraphsNp: [
        "भ्रष्टाचार निवारण ऐन, २०५९ को दफा ५० तथा शिक्षा नियमावली, २०५९ को नियम बमोजिम यस विद्यालयमा कार्यरत स्थायी शिक्षक म निवेदक ................................................................ ले आफ्नो तथा परिवारका सदस्यहरूको नाममा रहेको चल तथा अचल सम्पत्ति विवरण सिलबन्दी गरी यो फाराम पेश गरेको छु।"
      ],
      table: {
        titleNp: "घोषणा गरिएका सम्पत्ति शीर्षकहरू:",
        headersNp: ["क्र.सं.", "सम्पत्ति विवरण शीर्षक", "अवस्था / स्रोत"],
        rowsNp: [
          ["१", "घर तथा जग्गा (अचल सम्पत्ति)", "पैतृक / स्वआर्जन / खरिद विवरण"],
          ["२", "बैङ्क मौज्दात, सेयर तथा डिबेन्चर", "सञ्चय कोष / नागरिक लगानी / वाणिज्य बैङ्क"],
          ["३", "सुन, चाँदी तथा बहुमूल्य गरगहना", "विवाह / उपहार / खरिद विवरण"],
          ["४", "सवारी साधन तथा विद्युतीय उपकरण", "मोटरसाइकल / स्कुटर / अन्य सवारी"],
          ["५", "ऋण तथा वित्तीय दायित्व", "कर्मचारी सञ्चय कोष सापटी / बैङ्क ऋण"]
        ]
      },
      concludingNp: "माथि उल्लिखित सम्पत्ति विवरण सत्य तथ्य हो। कुनै गैर-कानूनी वा लुकाइएको सम्पत्ति नरहेको व्यहोरा सपथपूर्वक घोषणा गर्दछु।",
      signatoryNp: {
        roleNp: "विवरण बुझाउने शिक्षक:",
        fieldsNp: ["शिक्षकको नाम: ................................................", "संकेत नम्बर: ................................................", "विद्यालय: ................................................", "दस्तखत: ........................................"]
      }
    },
    generatorFields: [
      { key: "teacherName", labelNp: "शिक्षकको पूरा नाम *", placeholderNp: "उदा: बद्रीप्रसाद दाहाल", defaultValue: "बद्रीप्रसाद दाहाल" },
      { key: "teacherCode", labelNp: "शिक्षक संकेत नम्बर (किताबखाना कोड) *", placeholderNp: "उदा: १३८०५२", defaultValue: "१३८०५२" },
      { key: "schoolName", labelNp: "विद्यालयको नाम *", placeholderNp: "श्री जनज्योति मावि, काभ्रे", defaultValue: "श्री जनज्योति मावि, काभ्रे" },
      { key: "landDetails", labelNp: "घर तथा जग्गा विवरण (स्थान र क्षेत्रफल) *", placeholderNp: "पनौती-४ मा ५ आनामा बनेको २ तल्ले घर", defaultValue: "पनौती-४ मा ५ आनामा बनेको २ तल्ले घर" },
      { key: "bankBalance", labelNp: "बैङ्क मौज्दात तथा सेयर विवरण *", placeholderNp: "रा.वा. बैंकमा रु २,५०,००० र सेयर रु १ लाख", defaultValue: "रा.वा. बैंकमा रु २,५०,००० र सेयर रु १ लाख" },
      { key: "ornaments", labelNp: "सुन तथा चाँदी विवरण *", placeholderNp: "सुन ५ तोला, चाँदी २५ तोला (पैतृक/विवाह)", defaultValue: "सुन ५ तोला, चाँदी २५ तोला (पैतृक/विवाह)" },
      { key: "vehicles", labelNp: "सवारी साधन विवरण *", placeholderNp: "बा ९८ प २४६० मोटरसाइकल (१ थान)", defaultValue: "बा ९८ प २४६० मोटरसाइकल (१ थान)" },
      { key: "loans", labelNp: "ऋण दायित्व *", placeholderNp: "कर्मचारी सञ्चय कोष आवास सापटी रु ५ लाख", defaultValue: "कर्मचारी सञ्चय कोष आवास सापटी रु ५ लाख" }
    ],
    videoConfig: {
      youtubeId: "DSKc0WuZqA8",
      titleNp: "शिक्षक सम्पत्ति विवरण फाराम साउन-भदौभित्र बुझाउने विधि",
      subtitleNp: "राष्ट्रिय किताबखाना (शिक्षक) मा अनलाइन र खामबन्दी गरी जरिवानाबाट बच्ने भिडियो विधि।",
      steps: [
        { step: "१", titleNp: "सम्पत्ति विवरण फाराम भर्ने", descNp: "घरजग्गा, बैङ्क खाता र गरगहना विवरण भर्ने।" },
        { step: "२", titleNp: "खामबन्दी र सिल गर्ने", descNp: "फाराम खाममा हाली बाहिर नाम र संकेत नम्बर लेखेर लाहाछाप लगाउने।" },
        { step: "३", titleNp: "EDCU मा दर्ता", descNp: "भदौ ३० भित्र जिल्लाको समन्वय इकाइमा दर्ता गर्ने।" },
        { step: "४", titleNp: "दर्ता निस्सा सुरक्षित राख्ने", descNp: "भोलि हुन सक्ने रु ५,००० जरिवानाबाट बच्न भरपाई सुरक्षित राख्ने।" }
      ]
    },
    targetAudienceNp: [
      "सामुदायिक विद्यालयका सम्पूर्ण स्थायी शिक्षकहरू।",
      "राहत तथा अनुदान कोटामा कार्यरत शिक्षकहरू।",
      "सम्पत्ति विवरण नबुझाई रु ५,००० जरिवानामा पर्नबाट जोगिन चाहने शिक्षकहरू।"
    ],
    submissionOfficesNp: [
      { titleNp: "शिक्षा विकास तथा समन्वय इकाइ (EDCU)", descNp: "सम्बन्धित जिल्लाको इकाइमा भदौ मसान्तभित्र दर्ता गर्नुपर्ने।" },
      { titleNp: "राष्ट्रिय किताबखाना (शिक्षक)", descNp: "ताहाचल, काठमाडौँ स्थित शिक्षक किताबखानामा सिधै पनि बुझाउन सकिने।" }
    ],
    submissionStepsNp: [
      { step: "१", titleNp: "फाराम डाउनलोड", descNp: "सम्पत्ति विवरणको आधिकारिक ढाँचा डाउनलोड गर्नुहोस्।" },
      { step: "२", titleNp: "अचल तथा चल सम्पत्ति विवरण", descNp: "आफ्नो र परिवारको नाममा रहेको सम्पत्ति विवरण भर्नुहोस्।" },
      { step: "३", titleNp: "सिलबन्दी खाम तयार", descNp: "खामको मुखमा दस्तखत गरी खामबन्दी गर्नुहोस्।" },
      { step: "४", titleNp: "भदौ मसान्तभित्र दर्ता", descNp: "इकाइमा दर्ता गरी आधिकारिक भरपाई लिनुहोस्।" }
    ],
    verificationChecklistNp: [
      { titleNp: "सम्पत्ति विवरण फाराम भरिएको सक्कल", noteNp: "अनिवार्य", required: true },
      { titleNp: "सिलबन्दी खाम (Envelope)", noteNp: "बाहिर नाम, संकेत नं र विद्यालय लेखिएको", required: true },
      { titleNp: "किताबखाना संकेत नम्बर (Code)", noteNp: "सिटरोल कोड प्रष्ट हुनुपर्ने", required: true }
    ],
    faqsNp: [
      { q: "सम्पत्ति विवरण नबुझाएमा के कारबाही हुन्छ?", a: "भ्रष्टाचार निवारण ऐन, २०५९ को दफा ५० बमोजिम तोकिएको ६० दिनभित्र (साउन १ देखि भदौ मसान्तसम्म) सम्पत्ति विवरण नबुझाउने शिक्षकलाई राष्ट्रिय सतर्कता केन्द्रले रु ५,०००/- जरिवाना गर्छ र निजको सम्पत्ति छानबिन प्रक्रिया अगाडि बढाउँछ।" },
      { q: "के अस्थायी र राहत शिक्षकले पनि सम्पत्ति विवरण बुझाउनुपर्छ?", a: "सामुदायिक विद्यालयबाट सरकारी तलब भत्ता पाउने सबै स्थायी शिक्षकहरूले अनिवार्य रूपमा बुझाउनुपर्छ। धेरै स्थानीय तहहरूले राहत र करार शिक्षकहरूलाई समेत सम्पत्ति विवरण बुझाउन परिपत्र गरेका छन्।" }
    ],
    formFieldsOrKeyPointsNp: [
      { labelNp: "बुझाउने समय", valueNp: "प्रत्येक आर्थिक वर्ष सुरु भएको ६० दिनभित्र (साउन १ देखि भदौ ३० भित्र)" },
      { labelNp: "बुझाउने निकाय", valueNp: "सम्बन्धित शिक्षा विकास तथा समन्वय इकाइ (EDCU) वा राष्ट्रिय किताबखाना (शिक्षक) ताहाचल" },
      { labelNp: "फारममा खुलाउनुपर्ने विवरण", valueNp: "घरजग्गा, नगद मौज्दात, बैङ्क खाता, गहना, सेयर, सवारी साधन र ऋण दायित्व" },
      { labelNp: "नबुझाएमा कारबाही", valueNp: "रु ५,००० जरिवाना र गैर-कानूनी सम्पत्ति आर्जन अनुसन्धान प्रक्रिया" }
    ],
    fullContentMarkdownNp: `### शिक्षक सम्पत्ति विवरण ढाँचा र कानूनी प्रावधानहरू`
  },

  // =========================================================================
  // 7. NEPAL GOVT SCHOOL DATABASE (IEMIS)
  // =========================================================================
  {
    slug: "nepal-government-school-database",
    urlPath: "/resources/nepal-government-school-database",
    officialPortalUrl: "https://iemis.cehrd.gov.np",
    titleNp: "नेपाल सरकार सामुदायिक तथा संस्थागत विद्यालय तथ्याङ्क निर्देशिका (IEMIS Database)",
    titleEn: "Nepal Government Community & Institutional School Database (IEMIS)",
    categoryNp: "सरकारी तथ्याङ्क तथा निर्देशिका",
    categoryEn: "Official School Database",
    issuedByNp: "शिक्षा तथा मानव स्रोत विकास केन्द्र (CEHRD Nepal)",
    issuedByEn: "Center for Education and Human Resource Development (CEHRD)",
    fileFormat: "XLSX",
    fileSizeMb: "4.5 MB",
    isEditable: true,
    downloadsCount: 24150,
    publishedDateBS: "२०८१",
    summaryNp: "नेपालका ७७ जिल्लाका ३५,०००+ सामुदायिक तथा संस्थागत विद्यालयहरूको सङ्केत नम्बर (IEMIS Code), विद्यालयको नाम, तह, जिल्ला, स्थानीय तह, प्रधानाध्यापक र सम्पर्क फोन विवरण।",
    summaryEn: "Comprehensive searchable database of 35,000+ community and institutional schools in Nepal across 77 districts with 9-digit IEMIS codes and locations.",
    downloadFileName: "Nepal_Community_School_IEMIS_Database_2081.xlsx",
    generatorType: 'iemis',
    sampleDocument: {
      govNp: "नेपाल सरकार",
      orgNp: "शिक्षा तथा मानव स्रोत विकास केन्द्र (CEHRD)",
      locNp: "सानोठिमी, भक्तपुर",
      deptNp: "(शैक्षिक सूचना तथा प्रविधि शाखा - IEMIS Unit)",
      docNumberNp: "CEHRD/IEMIS-०८१",
      addresseeNp: "सम्पूर्ण विद्यालय, स्थानीय तह तथा शिक्षा कार्यालयहरू,",
      subjectNp: "विषय: नेपाल सरकार एकीकृत शैक्षिक सूचना व्यवस्थापन प्रणाली (IEMIS) विद्यालय तथ्याङ्क।",
      salutationNp: "आधिकारिक निर्देशिका विवरण:",
      paragraphsNp: [
        "शिक्षा तथा मानव स्रोत विकास केन्द्र (CEHRD) ले व्यवस्थापन गरेको Integrated Educational Management Information System (IEMIS) अन्तर्गत नेपालका ७७ जिल्लाका ३५,००० भन्दा बढी सामुदायिक तथा निजी विद्यालयहरूको आधिकारिक विवरण देहाय बमोजिम अद्यावधिक गरिएको छ।"
      ],
      table: {
        titleNp: "IEMIS ९ अङ्की कोड संरचना नमुना:",
        headersNp: ["अङ्क स्थान", "प्रतिनिधित्व गर्ने सूचक", "उदाहरण (२६००४०००१)"],
        rowsNp: [
          ["पहिलो २ अङ्क", "जिल्ला कोड (District Code)", "२६ (काभ्रेपलाञ्चोक)"],
          ["तेस्रो-चौथो अङ्क", "स्थानीय तह कोड (Municipality Code)", "०४ (बनेपा नगरपालिका)"],
          ["अन्तिम ५ अङ्क", "विद्यालय क्रमिक कोड (School Sequence No)", "००००१ (विद्यालय सङ्केत)"]
        ]
      },
      concludingNp: "यो तथ्याङ्क शिक्षक दरबन्दी मिलान, विद्यार्थी छात्रवृत्ति र पाठ्यपुस्तक अनुदान वितरणको आधिकारिक आधार हो।",
      signatoryNp: {
        roleNp: "प्रमाणित गर्ने निकाय:",
        fieldsNp: ["शाखा: IEMIS तथा तथ्याङ्क शाखा", "निकाय: CEHRD सानोठिमी", "पोर्टल: iemis.cehrd.gov.np"]
      }
    },
    generatorFields: [
      { key: "districtName", labelNp: "जिल्लाको नाम *", placeholderNp: "उदा: काभ्रेपलाञ्चोक", defaultValue: "काभ्रेपलाञ्चोक" },
      { key: "palikaName", labelNp: "स्थानीय तह (पालिका) *", placeholderNp: "उदा: बनेपा नगरपालिका", defaultValue: "बनेपा नगरपालिका" },
      { key: "schoolName", labelNp: "विद्यालयको नाम *", placeholderNp: "श्री चण्डेश्वरी माध्यमिक विद्यालय", defaultValue: "श्री चण्डेश्वरी माध्यमिक विद्यालय" },
      { key: "iemisCode", labelNp: "९ अङ्की IEMIS कोड *", placeholderNp: "उदा: २६००४०००१", defaultValue: "२६००४०००१" },
      { key: "schoolLevel", labelNp: "सञ्चालित तह *", placeholderNp: "कक्षा १-१० / कक्षा १-१२", defaultValue: "कक्षा १-१२ (माध्यमिक)" },
      { key: "headteacherName", labelNp: "प्रधानाध्यापकको नाम *", placeholderNp: "उदा: नारायणप्रसाद तिमिल्सिना", defaultValue: "नारायणप्रसाद तिमिल्सिना" },
      { key: "schoolPhone", labelNp: "सम्पर्क फोन / मोबाइल *", placeholderNp: "०११-६६xxxx / ९८५१xxxxxx", defaultValue: "०११-६६१२३४" }
    ],
    videoConfig: {
      youtubeId: "DSKc0WuZqA8",
      titleNp: "विद्यालय IEMIS कोड खोज्ने र अद्यावधिक गर्ने तरिका",
      subtitleNp: "CEHRD IEMIS पोर्टलबाट विद्यालयको विवरण हेर्ने र एक्सेल फाइल प्रयोग गर्ने भिडियो।",
      steps: [
        { step: "१", titleNp: "IEMIS पोर्टल खोल्ने", descNp: "iemis.cehrd.gov.np मा जाने।" },
        { step: "२", titleNp: "जिल्ला र पालिका छान्ने", descNp: "आफ्नो ७७ जिल्ला र स्थानीय तह फिल्टर गर्ने।" },
        { step: "३", titleNp: "९ अङ्की कोड पहिचान", descNp: "विद्यालयको आधिकारिक IEMIS कोड पत्ता लगाउने।" },
        { step: "४", titleNp: "एक्सेल डाटा डाउनलोड", descNp: "पूर्ण एक्सेल फाइल डाउनलोड गरी सम्पर्क खोज्ने।" }
      ]
    },
    targetAudienceNp: [
      "विद्यालय प्रशासन तथा दरबन्दी मिलान सम्बन्धी काम गर्ने शिक्षकहरू।",
      "पालिकास्तरीय शिक्षा शाखा अधिकृतहरू तथा अनुसन्धानकर्ताहरू।",
      "नेपालका ३५,०००+ विद्यालयको फोन, कोड र स्थान खोज्न चाहने जो कोही।"
    ],
    submissionOfficesNp: [
      { titleNp: "शिक्षा तथा मानव स्रोत विकास केन्द्र (CEHRD)", descNp: "सानोठिमी, भक्तपुर स्थित केन्द्रको तथ्याङ्क शाखा।" },
      { titleNp: "स्थानीय तह शिक्षा शाखा", descNp: "नेपालका सबै ७५३ पालिकाका शिक्षा अधिकृत कार्यालयहरू।" }
    ],
    submissionStepsNp: [
      { step: "१", titleNp: "डाटा डाउनलोड", descNp: "IEMIS पूर्ण एक्सेल डाटाबेस डाउनलोड गर्नुहोस्।" },
      { step: "२", titleNp: "फिल्टर प्रयोग", descNp: "जिल्ला वा पालिका अनुसार एक्सेलमा फिल्टर गर्नुहोस्।" },
      { step: "३", titleNp: "कोड प्रमाणीकरण", descNp: "९ अङ्की IEMIS कोड प्रमाणीकरण गर्नुहोस्।" },
      { step: "४", titleNp: "प्रशासनिक उपयोग", descNp: "दरबन्दी मिलान वा छात्रवृत्ति विवरणमा प्रयोग गर्नुहोस्।" }
    ],
    verificationChecklistNp: [
      { titleNp: "९ अङ्कको आधिकारिक IEMIS कोड", noteNp: "अनिवार्य", required: true },
      { titleNp: "CEHRD पोर्टल अद्यावधिक विवरण", noteNp: "आधिकारिक", required: true },
      { titleNp: "विद्यालय तह तथा ठेगाना मिलान", noteNp: "सत्यापित", required: true }
    ],
    faqsNp: [
      { q: "IEMIS कोड किन महत्वपूर्ण हुन्छ?", a: "नेपाल सरकारले दिने शिक्षक तलब अनुदान, पाठ्यपुस्तक रकम, छात्रा छात्रवृत्ति, भवन निर्माण बजेट र परीक्षा दर्ता सम्पूर्ण कुरा ९ अङ्की IEMIS कोडको आधारमा मात्र निकासा गरिन्छ।" },
      { q: "के यो एक्सेल फाइलमा सबै निजी विद्यालयहरू पनि छन्?", a: "हो, यो डाटाबेसमा नेपाल सरकारबाट अनुमति प्राप्त सामुदायिक (सरकारी), संस्थागत (निजी) र धार्मिक (मदरसा, गुम्बा, गुरुकुल) सबै ३५,०००+ विद्यालयहरू समावेश छन्।" }
    ],
    formFieldsOrKeyPointsNp: [
      { labelNp: "जिल्ला कभरेज", valueNp: "७७ वटा जिल्लाका सबै ७५३ स्थानीय तहहरू" },
      { labelNp: "विद्यालय सङ्ख्या", valueNp: "३५,००० भन्दा बढी सामुदायिक तथा निजी विद्यालयहरू" },
      { labelNp: "मुख्य सूचकहरू", valueNp: "९ अङ्की IEMIS कोड, विद्यालयको नाम, तह (१-५, ६-८, ९-१२), प्रअ सम्पर्क" },
      { labelNp: "डाटा स्रोत", valueNp: "नेपाल सरकार CEHRD / EMIS Portal आधिकारिक तथ्याङ्क" }
    ],
    fullContentMarkdownNp: `### नेपाल सरकार एकीकृत शैक्षिक सूचना व्यवस्थापन प्रणाली (IEMIS School Database)`
  },

  // =========================================================================
  // 8. TEACHER LEAVE APPLICATION FORM (DOC-TEMPLATE-LEAVE)
  // =========================================================================
  {
    slug: "doc-template-leave",
    urlPath: "/resources/doc-template-leave",
    officialPortalUrl: "https://moest.gov.np",
    titleNp: "सामुदायिक तथा निजी विद्यालय शिक्षक विदा निवेदन फारम ढाँचा",
    titleEn: "Teacher Leave Application Form Template (Official Nepali Format)",
    categoryNp: "फारम तथा निवेदन",
    categoryEn: "Forms & Letters",
    issuedByNp: "शिक्षा नियमावली २०५९ ढाँचा / SikshakHub Resource Cell",
    issuedByEn: "Education Regulations 2059 / SikshakHub Resource Cell",
    fileFormat: "DOCX",
    fileSizeMb: "120 KB",
    isEditable: true,
    downloadsCount: 24500,
    publishedDateBS: "२०८१",
    summaryNp: "प्रधानाध्यापक तथा विद्यालय व्यवस्थापन समितिलाई पेश गर्ने आधिकारिक विदा निवेदन ढाँचा (Word फाइल - सिधै सम्पादन गर्न मिल्ने)।",
    summaryEn: "Official Leave Application form template for community and private school teachers as per Education Regulations (Leave types: Casual, Festive, Sick, Maternity, Mourning, etc.).",
    downloadFileName: "Teacher_Leave_Application_Official_Format_2081.docx",
    generatorType: 'leave',
    sampleDocument: {
      govNp: "नेपाल सरकार शिक्षा नियमावली २०५९ बमोजिम",
      orgNp: "श्री ................................................................ माध्यमिक विद्यालय",
      locNp: "विद्यालय प्रशासन तथा शिक्षक सेवा शाखा",
      deptNp: "(शिक्षक विदा दरखास्त फाराम)",
      docNumberNp: "LEAVE/०८१-८२",
      addresseeNp: "श्री प्रधानाध्यापक ज्यू,",
      throughNp: "मार्फत: सहायक प्रधानाध्यापक / प्रशासन",
      subjectNp: "विषय: विदा स्वीकृत गरिपाऊँ।",
      salutationNp: "महोदय,",
      paragraphsNp: [
        "यस विद्यालयमा कार्यरत शिक्षक म निवेदक ................................................................ ले घरायसी विशेष कामका कारण मिति ........................ देखि मिति ........................ सम्म जम्मा ........ दिन विद्यालयमा उपस्थित हुन नसक्ने भएकाले देहाय बमोजिमको विदा स्वीकृत गरिदिनुहुन यो निवेदन पेश गरेको छु।"
      ],
      table: {
        titleNp: "विदाको विवरण र सट्टा कक्षा व्यवस्थापन:",
        headersNp: ["क्र.सं.", "शीर्षक", "विवरण"],
        rowsNp: [
          ["१", "माग गरिएको विदाको प्रकार", "भइपरी आउने विदा (Casual) / बिरामी / किरिया / पर्व विदा"],
          ["२", "विदा अवधि र दिन", "मिति २०८१/..../.... देखि २०८१/..../.... सम्म (जम्मा .... दिन)"],
          ["३", "चालु वर्षमा यसअघि लिएको विदा", "जम्मा .... दिन बाँकी"],
          ["४", "सट्टा कक्षा शिक्षण गर्ने शिक्षक", "श्री ................................................................"]
        ]
      },
      concludingNp: "मेरो अनुपस्थितिमा मेरा तोकिएका कक्षाहरू अन्य सहकर्मी शिक्षकबाट सञ्चालन गराइने व्यहोरा अनुरोध छ।",
      signatoryNp: {
        roleNp: "विदा माग गर्ने शिक्षक:",
        fieldsNp: ["शिक्षकको नाम: ................................................", "पद/तह: ................................................", "दस्तखत: ................................................", "प्रअको निर्णय: [  ] स्वीकृत   [  ] अस्वीकृत"]
      }
    },
    generatorFields: [
      { key: "teacherName", labelNp: "शिक्षकको नाम र थर *", placeholderNp: "उदा: सुवास नेपाल", defaultValue: "सुवास नेपाल" },
      { key: "schoolName", labelNp: "विद्यालयको नाम *", placeholderNp: "श्री बालकल्याण मावि, बनेपा", defaultValue: "श्री बालकल्याण मावि, बनेपा" },
      { key: "postAndSubject", labelNp: "पद र विषय *", placeholderNp: "मावि शिक्षक (सामाजिक अध्ययन)", defaultValue: "मावि शिक्षक (सामाजिक अध्ययन)" },
      { key: "leaveType", labelNp: "विदाको प्रकार *", placeholderNp: "भइपरी / पर्व / बिरामी / प्रसूति / किरिया", defaultValue: "भइपरी आउने विदा (Casual Leave)" },
      { key: "startDate", labelNp: "विदा सुरु मिति *", placeholderNp: "२०८१/०७/१०", defaultValue: "२०८१/०७/१०" },
      { key: "endDate", labelNp: "विदा अन्त्य मिति *", placeholderNp: "२०८१/०७/१२", defaultValue: "२०८१/०७/१२" },
      { key: "totalDays", labelNp: "जम्मा दिन *", placeholderNp: "३ दिन", defaultValue: "३ दिन" },
      { key: "reason", labelNp: "विदाको कारण *", placeholderNp: "घरायसी विशेष पूजा तथा कार्यका कारण", defaultValue: "घरायसी विशेष पूजा तथा कार्यका कारण" },
      { key: "substituteTeacher", labelNp: "सट्टा कक्षा हेर्ने सहकर्मी शिक्षक *", placeholderNp: "श्री मनिषा कार्की", defaultValue: "श्री मनिषा कार्की" }
    ],
    videoConfig: {
      youtubeId: "DSKc0WuZqA8",
      titleNp: "शिक्षा नियमावली अनुसार शिक्षकले पाउने ९ प्रकारका विदा र निवेदन लेख्ने तरिका",
      subtitleNp: "भइपरी, पर्व, बिरामी र प्रसूति विदाका नियमहरू र आधिकारिक निवेदन ढाँचाको भिडियो।",
      steps: [
        { step: "१", titleNp: "विदाको प्रकार पहिचान", descNp: "भइपरी (६ दिन), पर्व (६ दिन), बिरामी (१२ दिन) मध्ये छान्ने।" },
        { step: "२", titleNp: "सट्टा कक्षा व्यवस्थापन", descNp: "आफू नहुँदा कक्षा लिने सहकर्मी शिक्षकको सहमति लिने।" },
        { step: "३", titleNp: "प्रधानाध्यापक समक्ष पेश", descNp: "विद्यालय प्रशासनमा निवेदन दर्ता गरी स्वीकृति लिने।" },
        { step: "४", titleNp: "विदा खातामा कट्टी", descNp: "विद्यालयको विदा रजिस्टरमा आफ्नो कट्टा भएको दिन हेर्ने।" }
      ]
    },
    targetAudienceNp: [
      "सामुदायिक तथा निजी विद्यालयमा कार्यरत सम्पूर्ण शिक्षक तथा कर्मचारीहरू।",
      "आधिकारिक नियम अनुसार विदा लिई अभिलेख दुरुस्त राख्न चाहने शिक्षकहरू।"
    ],
    submissionOfficesNp: [
      { titleNp: "सम्बन्धित विद्यालय प्रशासन", descNp: "प्रधानाध्यापक वा विद्यालय व्यवस्थापन समिति समक्ष।" }
    ],
    submissionStepsNp: [
      { step: "१", titleNp: "फाराम डाउनलोड", descNp: "Word वा PDF ढाँचा डाउनलोड गर्नुहोस्।" },
      { step: "२", titleNp: "विवरण भर्नुहोस्", descNp: "विदाको प्रकार, मिति र सट्टा शिक्षक लेख्नुहोस्।" },
      { step: "३", titleNp: "हस्ताक्षर र पेश", descNp: "प्रधानाध्यापक समक्ष विदा अगावै पेश गरी स्वीकृत गराउनुहोस्।" }
    ],
    verificationChecklistNp: [
      { titleNp: "विदा निवेदन ढाँचा (सक्कल)", noteNp: "हस्ताक्षर सहित", required: true },
      { titleNp: "सट्टा शिक्षकको सहमति", noteNp: "कक्षा खाली नहुने व्यवस्था", required: true },
      { titleNp: "चिकित्सकको प्रेस्क्रिप्सन (बिरामी विदामा)", noteNp: "३ दिनभन्दा बढी भएमा", required: false }
    ],
    faqsNp: [
      { q: "शिक्षा नियमावली अनुसार शिक्षकले वर्षमा कति दिन विदा पाउँछन्?", a: "शिक्षा नियमावली २०५९ को नियम १०६ बमोजिम शिक्षकले वर्षमा भइपरी आउने विदा ६ दिन, पर्व विदा ६ दिन, बिरामी विदा १२ दिन (तलब सहित), प्रसूति विदा ९८ दिन, प्रसूति स्याहार विदा १५ दिन र किरिया विदा १५ दिन पाउँछन्।" },
      { q: "के विदा नलिई विद्यालय अनुपस्थित भएमा तलब काटिन्छ?", a: "हो, बिना सूचना विद्यालयमा अनुपस्थित भएमा सो दिनको तलब कट्टी हुनुका साथै गयल कट्टी (गयल हाजिरी) कारबाही हुन सक्छ।" }
    ],
    formFieldsOrKeyPointsNp: [
      { labelNp: "विधा प्रकारहरू", valueNp: "भइपरी, पर्व, बिरामी, प्रसूति, प्रसूति स्याहार, किरिया र असाधारण विदा" },
      { labelNp: "स्वीकृत गर्ने अधिकारी", valueNp: "प्रधानाध्यापक (विशेष विदाको हकमा विद्यालय व्यवस्थापन समिति / इकाइ)" }
    ],
    fullContentMarkdownNp: `### सामुदायिक तथा निजी विद्यालय शिक्षक विदा निवेदन फारम ढाँचा`
  },

  // =========================================================================
  // 9. TEACHER TRANSFER REQUEST (DOC-TRANSFER-FORM)
  // =========================================================================
  {
    slug: "doc-transfer-form",
    urlPath: "/resources/doc-transfer-form",
    officialPortalUrl: "https://moest.gov.np",
    titleNp: "शिक्षक सरुवा सहमति तथा सिफारिस निवेदन फारम (द्वन्द्वरहित आपसी सरुवा)",
    titleEn: "Teacher Mutual & Institutional Transfer Request Form Template",
    categoryNp: "फारम तथा निवेदन",
    categoryEn: "Forms & Letters",
    issuedByNp: "शिक्षा विकास तथा समन्वय एकाई (EDCU ढाँचा)",
    issuedByEn: "Education Development and Coordination Unit (EDCU Format)",
    fileFormat: "DOCX",
    fileSizeMb: "180 KB",
    isEditable: true,
    downloadsCount: 14200,
    publishedDateBS: "२०८०",
    summaryNp: "जिल्ला भित्र तथा अन्तर-जिल्ला शिक्षक सरुवाका लागि विद्यालय वि.व्य.स. सहमति र एकाईमा पेश गर्ने निवेदन ढाँचा।",
    summaryEn: "Official Mutual and Administrative Teacher Transfer Request Form Template with SMC Consent & EDCU Endorsement format.",
    downloadFileName: "Teacher_Transfer_Mutual_Consent_Form_EDCU.docx",
    generatorType: 'transfer',
    sampleDocument: {
      govNp: "नेपाल सरकार शिक्षा, विज्ञान तथा प्रविधि मन्त्रालय",
      orgNp: "शिक्षा विकास तथा समन्वय इकाइ (EDCU)",
      locNp: "सम्बन्धित जिल्ला कार्यालय",
      deptNp: "(शिक्षक सरुवा तथा पदस्थापन शाखा)",
      docNumberNp: "EDCU/SARUWA-०८१",
      addresseeNp: "श्रीमान् प्रमुख ज्यू, शिक्षा विकास तथा समन्वय इकाइ,",
      throughNp: "मार्फत: १. श्री ................................ मावि | २. श्री ................................ मावि",
      subjectNp: "विषय: आपसी सहमतिमा शिक्षक सरुवा स्वीकृत गरिपाऊँ।",
      salutationNp: "महोदय,",
      paragraphsNp: [
        "शिक्षा नियमावली, २०५९ को नियम ९९ तथा शिक्षक सरुवा सम्बन्धी मापदण्ड बमोजिम हामी देहायका दुई विद्यालयमा कार्यरत शिक्षकहरू समान तह, श्रेणी र विषयका भएकाले आपसी सहमतिमा विद्यालय अदलाबदली गरी सरुवा हुन चाहेकाले दुवै विद्यालय व्यवस्थापन समितिको सहमति निर्णय सहित यो निवेदन पेश गर्दछौँ।"
      ],
      table: {
        titleNp: "आपसी सरुवा हुने दुई शिक्षकको विवरण:",
        headersNp: ["विवरण", "शिक्षक (क)", "शिक्षक (ख)"],
        rowsNp: [
          ["नाम र थर", "श्री ................................................", "श्री ................................................"],
          ["कार्यरत विद्यालय", "श्री ................................ मावि, जिल्ला: ....", "श्री ................................ मावि, जिल्ला: ...."],
          ["तह, श्रेणी र विषय", "माध्यमिक तह, तृतीय श्रेणी (गणित)", "माध्यमिक तह, तृतीय श्रेणी (गणित)"],
          ["स्थायी नियुक्ति मिति", "२०७५/..../....", "२०७६/..../...."],
          ["विव्यस सहमति मिति", "निर्णय मिति: २०८१/..../....", "निर्णय मिति: २०८१/..../...."]
        ]
      },
      concludingNp: "तसर्थ दुवै विद्यालयको पठनपाठनमा कुनै बाधा नपर्ने गरी हाम्रो आपसी सरुवा स्वीकृत गरी रमाना पत्र जारी गरिदिनुहुन हार्दिक अनुरोध गर्दछौँ।",
      signatoryNp: {
        roleNp: "निवेदक शिक्षकद्वय:",
        fieldsNp: ["शिक्षक (क) दस्तखत: ................................", "शिक्षक (ख) दस्तखत: ................................", "मिति: २०८१/..../...."]
      }
    },
    generatorFields: [
      { key: "teacherAName", labelNp: "शिक्षक (क) को नाम *", placeholderNp: "उदा: केशवराज शर्मा", defaultValue: "केशवराज शर्मा" },
      { key: "schoolAName", labelNp: "शिक्षक (क) को हालको विद्यालय *", placeholderNp: "श्री सरस्वती मावि, सिन्धुपाल्चोक", defaultValue: "श्री सरस्वती मावि, सिन्धुपाल्चोक" },
      { key: "teacherBName", labelNp: "शिक्षक (ख) को नाम (आपसी सरुवा) *", placeholderNp: "उदा: दिलबहादुर लामा", defaultValue: "दिलबहादुर लामा" },
      { key: "schoolBName", labelNp: "शिक्षक (ख) को हालको विद्यालय *", placeholderNp: "श्री चण्डेश्वरी मावि, काभ्रे", defaultValue: "श्री चण्डेश्वरी मावि, काभ्रे" },
      { key: "subjectAndLevel", labelNp: "तह, श्रेणी र विषय *", placeholderNp: "मावि तृतीय श्रेणी (गणित)", defaultValue: "मावि तृतीय श्रेणी (गणित)" },
      { key: "smcDecisionDate", labelNp: "विव्यस सहमति निर्णय मिति *", placeholderNp: "२०८१/०६/१०", defaultValue: "२०८१/०६/१०" },
      { key: "districtOffice", labelNp: "सम्बन्धित समन्वय इकाइ (EDCU) *", placeholderNp: "शिक्षा विकास तथा समन्वय इकाइ, काभ्रे", defaultValue: "शिक्षा विकास तथा समन्वय इकाइ, काभ्रे" }
    ],
    videoConfig: {
      youtubeId: "DSKc0WuZqA8",
      titleNp: "शिक्षक सरुवाको सम्पूर्ण नियम, वि.व्य.स. सहमति र इकाइमा पेश गर्ने प्रक्रिया",
      subtitleNp: "जिल्ला भित्र र अन्तर-जिल्ला शिक्षक सरुवाका कानूनी प्रावधान र निवेदन ढाँचाको भिडियो।",
      steps: [
        { step: "१", titleNp: "आपसी शिक्षक पहिचान", descNp: "समान तह, श्रेणी र विषय भएको शिक्षक खोज्ने।" },
        { step: "२", titleNp: "दुवै विद्यालयको विव्यस सहमति", descNp: "दुवै विद्यालयको वि.व्य.स. बैठकबाट सहमति निर्णय गराउने।" },
        { step: "३", titleNp: "स्थानीय तह सिफारिस", descNp: "सम्बन्धित पालिकाको शिक्षा शाखाबाट सहमति लिने।" },
        { step: "४", titleNp: "EDCU बाट सरुवा पत्र", descNp: "समन्वय इकाइबाट आधिकारिक सरुवा र रमाना पत्र लिने।" }
      ]
    },
    targetAudienceNp: [
      "घरपायक वा सुगम जिल्लामा सरुवा हुन चाहने सामुदायिक विद्यालयका शिक्षकहरू।",
      "समान तह र विषयमा आपसी सहमति गरी सरुवा प्रक्रिया गर्न चाहने शिक्षकहरू।"
    ],
    submissionOfficesNp: [
      { titleNp: "शिक्षा विकास तथा समन्वय इकाइ (EDCU)", descNp: "जिल्ला भित्र वा अन्तर-जिल्ला सरुवाका लागि सम्बन्धित इकाइमा।" },
      { titleNp: "सम्बन्धित स्थानीय तह शिक्षा शाखा", descNp: "गाउँपालिका वा नगरपालिकाको शिक्षा महाशाखामा।" }
    ],
    submissionStepsNp: [
      { step: "१", titleNp: "सहमति पत्र तयार", descNp: "दुवै विद्यालय व्यवस्थापन समितिको निर्णय माइन्युट प्रतिलिपि लिनुहोस्।" },
      { step: "२", titleNp: "निवेदन पेश", descNp: "माथिको आधिकारिक ढाँचा भरी दुवै शिक्षकको दस्तखत गर्नुहोस्।" },
      { step: "३", titleNp: "पालिका सिफारिस", descNp: "सम्बन्धित पालिकाको शिक्षा शाखाको सिफारिस लिनुहोस्।" },
      { step: "४", titleNp: "इकाइबाट निर्णय", descNp: "EDCU ले स्वीकृत गरेपछि पुरानो विद्यालयबाट रमाना लिई नयाँमा हाजिर हुनुहोस्।" }
    ],
    verificationChecklistNp: [
      { titleNp: "दुवै विद्यालय वि.व्य.स. को आधिकारिक सहमति निर्णय", noteNp: "अनिवार्य", required: true },
      { titleNp: "सम्बन्धित पालिका शिक्षा शाखाको सिफारिस पत्र", noteNp: "अनिवार्य", required: true },
      { titleNp: "स्थायी नियुक्ति पत्र र नागरिकता प्रतिलिपि", noteNp: "दुवै शिक्षकको", required: true }
    ],
    faqsNp: [
      { q: "के स्थायी भएको कति वर्षपछि सरुवा हुन पाइन्छ?", a: "सामान्यतया स्थायी नियुक्ति भएको १ वर्ष नपुगी सरुवा हुन पाइँदैन। महिला शिक्षकको हकमा विवाह भई अन्य जिल्लामा जानुपरेमा १ वर्षको बन्देज लागू नहुने व्यवस्था नियमावलीमा छ।" },
      { q: "आपसी सरुवामा विषय र तह फरक परेमा सरुवा हुन्छ कि हुँदैन?", a: "हुँदैन। शिक्षक सरुवा हुनका लागि दुवै शिक्षकको तह (मावि, निमावि वा प्रावि), श्रेणी र विषय अनिवार्य रूपमा एउटै हुनुपर्छ।" }
    ],
    formFieldsOrKeyPointsNp: [
      { labelNp: "सरुवा आधार", valueNp: "आपसी सहमति, द्वन्द्वरहित र विद्यालय विव्यस निर्णय" },
      { labelNp: "अन्तिम स्वीकृति निकाय", valueNp: "शिक्षा विकास तथा समन्वय इकाइ (EDCU) / शिक्षा विभाग" }
    ],
    fullContentMarkdownNp: `### शिक्षक सरुवा सहमति तथा सिफारिस निवेदन फारम`
  },

  // =========================================================================
  // 10. CAS-50 CONTINUOUS ASSESSMENT LEDGER (DOC-TEMPLATE-CAS)
  // =========================================================================
  {
    slug: "doc-template-cas",
    urlPath: "/resources/doc-template-cas",
    officialPortalUrl: "https://moecdc.gov.np",
    titleNp: "निरन्तर विद्यार्थी मूल्याङ्कन (CAS-50) विद्यार्थी लेजर सिट टेम्प्लेट (Excel + Word)",
    titleEn: "Continuous Assessment System (CAS-50) Ledger Sheet Template",
    categoryNp: "शिक्षण टेम्प्लेट",
    categoryEn: "Teaching Templates",
    issuedByNp: "पाठ्यक्रम विकास केन्द्र (CDC ढाँचा)",
    issuedByEn: "Curriculum Development Centre (CDC Format)",
    fileFormat: "XLSX",
    fileSizeMb: "340 KB",
    isEditable: true,
    downloadsCount: 31200,
    publishedDateBS: "२०८१",
    summaryNp: "कक्षा १ देखि १० सम्मका विद्यार्थीहरूको ५० अङ्कको आन्तरिक मूल्याङ्कन (सहभागिता ४, परियोजना कार्य ३६, त्रैमासिक परीक्षा १०) स्वतः हिसाब हुने एक्सेल सिट।",
    summaryEn: "Official CDC 50-mark continuous assessment ledger template (Excel formula driven) for internal evaluation in Grades 1 to 10.",
    downloadFileName: "Continuous_Student_Evaluation_CAS_50_Marks_Ledger.xlsx",
    generatorType: 'cas-ledger',
    sampleDocument: {
      govNp: "नेपाल सरकार शिक्षा, विज्ञान तथा प्रविधि मन्त्रालय",
      orgNp: "पाठ्यक्रम विकास केन्द्र (CDC) / विद्यालयस्तरीय मूल्याङ्कन",
      locNp: "सानोठिमी, भक्तपुर",
      deptNp: "(राष्ट्रिय पाठ्यक्रम प्रारुप २०७६ बमोजिम आन्तरिक मूल्याङ्कन)",
      docNumberNp: "CDC/CAS-५०/०८१",
      addresseeNp: "विषय शिक्षक तथा विद्यालय परीक्षा समिति,",
      subjectNp: "विषय: निरन्तर विद्यार्थी मूल्याङ्कन (CAS) ५० अङ्क आन्तरिक लेजर सिट।",
      salutationNp: "आधिकारिक मूल्याङ्कन ढाँचा:",
      paragraphsNp: [
        "नयाँ राष्ट्रिय पाठ्यक्रम प्रारुप २०७६ अनुसार कक्षा १ देखि १० सम्मका प्रत्येक विषयको ५० अङ्क आन्तरिक (प्रयोगात्मक/परियोजना कार्य) र ५० अङ्क सैद्धान्तिक परीक्षा हुने व्यवस्था छ। सोही बमोजिम विद्यार्थीहरूको ५० अङ्कको आन्तरिक मूल्याङ्कन लेजर देहाय अनुसार तयार गरिएको छ।"
      ],
      table: {
        titleNp: "५० अङ्क आन्तरिक मूल्याङ्कन अङ्क भार तालिका:",
        headersNp: ["क्र.सं.", "मूल्याङ्कन क्षेत्र", "अङ्क भार", "सूचक"],
        rowsNp: [
          ["१", "सिकाइ सहभागिता (कक्षा उपस्थिति र सक्रियता)", "४ अङ्क", "उपस्थिति र कक्षाकार्य"],
          ["२", "प्रयोगात्मक तथा परियोजना कार्य / सिर्जनात्मक कार्य", "३६ अङ्क", "पोर्टफोलियो, स्थलगत अध्ययन, प्रयोगात्मक"],
          ["३", "त्रैमासिक परीक्षाको प्राप्ताङ्क", "१० अङ्क", "पहिलो त्रैमासिक ५ + दोस्रो त्रैमासिक ५"],
          ["जम्मा", "आन्तरिक मूल्याङ्कन कुल प्राप्ताङ्क", "५० अङ्क", "न्यूनतम ३५% (१७.५) अनिवार्य उत्तीर्ण"]
        ]
      },
      concludingNp: "यो लेजरको आधारमा राष्ट्रिय परीक्षा बोर्ड (SEE) तथा स्थानीय तहको वार्षिक परीक्षामा आन्तरिक प्राप्ताङ्क अनलाइन इन्ट्री गरिन्छ।",
      signatoryNp: {
        roleNp: "मूल्याङ्कनकर्ता:",
        fieldsNp: ["विषय शिक्षक: ................................", "प्रधानाध्यापक: ................................", "विद्यालय छाप: ................................"]
      }
    },
    generatorFields: [
      { key: "schoolName", labelNp: "विद्यालयको नाम *", placeholderNp: "श्री बाल विकास मावि", defaultValue: "श्री बाल विकास मावि" },
      { key: "grade", labelNp: "कक्षा *", placeholderNp: "कक्षा ९ / कक्षा १० / कक्षा ८", defaultValue: "कक्षा ९" },
      { key: "subject", labelNp: "विषय *", placeholderNp: "विज्ञान तथा प्रविधि / सामाजिक अध्ययन", defaultValue: "विज्ञान तथा प्रविधि" },
      { key: "teacherName", labelNp: "विषय शिक्षकको नाम *", placeholderNp: "उदा: सन्तोष अधिकारी", defaultValue: "सन्तोष अधिकारी" },
      { key: "sampleStudentName", labelNp: "नमुना विद्यार्थीको नाम (रोल नं १) *", placeholderNp: "उदा: आरती तामाङ", defaultValue: "आरती तामाङ" },
      { key: "participationMarks", labelNp: "सिकाइ सहभागिता अङ्क (अधिकतम ४) *", placeholderNp: "४", defaultValue: "४" },
      { key: "projectMarks", labelNp: "परियोजना/प्रयोगात्मक अङ्क (अधिकतम ३६) *", placeholderNp: "३३", defaultValue: "३३" },
      { key: "terminalMarks", labelNp: "त्रैमासिक परीक्षा अङ्क (अधिकतम १०) *", placeholderNp: "९", defaultValue: "९" }
    ],
    videoConfig: {
      youtubeId: "DSKc0WuZqA8",
      titleNp: "नयाँ पाठ्यक्रम अनुसार CAS-५० अङ्क विद्यार्थी मूल्याङ्कन लेजर तयार गर्ने विधि",
      subtitleNp: "सहभागिता ४, परियोजना ३६ र त्रैमासिक १० अङ्कको एक्सेल फर्मुला सिट र ग्रेडिङ भिडियो।",
      steps: [
        { step: "१", titleNp: "एक्सेल लेजर खोल्ने", descNp: "CDC मापदण्ड अनुसारको ५० अङ्क फर्मुला सिट खोल्ने।" },
        { step: "२", titleNp: "विद्यार्थीको नाम र रोल नं हाल्ने", descNp: "कक्षाका सम्पूर्ण विद्यार्थीहरूको नाम प्रविष्टि गर्ने।" },
        { step: "३", titleNp: "सहभागिता र परियोजना अङ्क इन्ट्री", descNp: "विद्यार्थीले गरेको परियोजना कार्यको आधारमा अङ्क दिने।" },
        { step: "४", titleNp: "ग्रेड पोइन्ट (GPA) अटो-हिसाब", descNp: "एक्सेलले स्वतः ग्रेड र अङ्क जोड्ने र SEE पोर्टलमा चढाउने।" }
      ]
    },
    targetAudienceNp: [
      "कक्षा १ देखि १० सम्म अध्यापन गराउने सम्पूर्ण विषय शिक्षकहरू।",
      "विद्यालय परीक्षा समिति तथा SEE आन्तरिक अङ्क इन्ट्री गर्ने शिक्षकहरू।"
    ],
    submissionOfficesNp: [
      { titleNp: "विद्यालय परीक्षा समिति", descNp: "वार्षिक परीक्षा नतिजा तयार गर्न विद्यालयमा सुरक्षित राखिने।" },
      { titleNp: "राष्ट्रिय परीक्षा बोर्ड (NEB) / SEE", descNp: "कक्षा १० को SEE का लागि अनलाइन पोर्टलमा इन्ट्री गरिने।" }
    ],
    submissionStepsNp: [
      { step: "१", titleNp: "एक्सेल सिट डाउनलोड", descNp: "फर्मुला सहितको CAS-50 लेजर डाउनलोड गर्नुहोस्।" },
      { step: "२", titleNp: "अङ्क प्रविष्टि", descNp: "सिकाइ सहभागिता (४), प्रयोगात्मक (३६) र त्रैमासिक (१०) भर्नुहोस्।" },
      { step: "३", titleNp: "प्रधानाध्यापकबाट प्रमाणित", descNp: "लेजर प्रिन्ट गरी विषय शिक्षक र प्रअको हस्ताक्षर गराउनुहोस्।" }
    ],
    verificationChecklistNp: [
      { titleNp: "विद्यार्थीको प्रयोगात्मक/परियोजना कार्य फाइल (Portfolio)", noteNp: "विद्यालयमा सुरक्षित राख्नुपर्ने", required: true },
      { titleNp: "त्रैमासिक परीक्षाको उत्तरपुस्तिका तथा प्राप्ताङ्क", noteNp: "१० अङ्क गणनाका लागि", required: true }
    ],
    faqsNp: [
      { q: "यदि आन्तरिक ५० अङ्कमा १७.५ (३५%) नआएमा विद्यार्थी पास हुन्छ कि हुँदैन?", a: "हुँदैन। नयाँ लेटर ग्रेडिङ निर्देशिका २०७८ अनुसार विद्यार्थीले आन्तरिक ५० अङ्कमा कम्तीमा ३५% (१७.५ अङ्क) र सैद्धान्तिक ५० अङ्कमा कम्तीमा ३५% (१७.५ अङ्क) छुट्टाछुट्टै ल्याउनैपर्छ, अन्यथा नतिजामा Non-Graded (NG) आउँछ।" }
    ],
    formFieldsOrKeyPointsNp: [
      { labelNp: "अङ्क भार", valueNp: "५० अङ्क आन्तरिक (सहभागिता ४ + परियोजना ३६ + त्रैमासिक १०) र ५० अङ्क सैद्धान्तिक" },
      { labelNp: "लागू हुने कक्षा", valueNp: "कक्षा १ देखि १० सम्मका सबै विषयहरू" }
    ],
    fullContentMarkdownNp: `### निरन्तर विद्यार्थी मूल्याङ्कन (CAS-50) विद्यार्थी लेजर सिट टेम्प्लेट`
  },

  // =========================================================================
  // 11. TEACHER NEW SALARY & GRADE SCALE (DOC-SALARY-SCALE-2081)
  // =========================================================================
  {
    slug: "doc-salary-scale-2081",
    urlPath: "/resources/doc-salary-scale-2081",
    officialPortalUrl: "https://mof.gov.np",
    titleNp: "नेपाल सरकार शिक्षक नयाँ तलबमान तथा ग्रेड तालिका २०८१/८२ आधिकारिक सूचना",
    titleEn: "Nepal Government Teacher Official Salary & Grade Increment Scale 2081/82",
    categoryNp: "परिपत्र र सूचना",
    categoryEn: "Circulars & Orders",
    issuedByNp: "अर्थ मन्त्रालय / शिक्षा मन्त्रालय",
    issuedByEn: "Ministry of Finance / Ministry of Education",
    fileFormat: "PDF",
    fileSizeMb: "890 KB",
    isEditable: false,
    downloadsCount: 29800,
    publishedDateBS: "२०८१ श्रावण १ देखि लागू",
    summaryNp: "प्राथमिक, निम्न माध्यमिक, र माध्यमिक तहका तृतीय, द्वितीय, र प्रथम श्रेणी शिक्षकहरूको सुरु तलब र ग्रेड दर विवरण।",
    summaryEn: "Official government notification and salary increment scale for primary, lower secondary, and secondary teachers across all classes.",
    downloadFileName: "Nepal_Government_Teacher_Salary_Scale_2081_82.pdf",
    generatorType: 'salary-scale',
    sampleDocument: {
      govNp: "नेपाल सरकार",
      orgNp: "अर्थ मन्त्रालय / शिक्षा, विज्ञान तथा प्रविधि मन्त्रालय",
      locNp: "सिंहदरबार, काठमाडौँ",
      deptNp: "(बजेट तथा वित्तीय व्यवस्थापन महाशाखा)",
      docNumberNp: "MOF/SAL-०८१/०८२",
      addresseeNp: "सम्पूर्ण स्थानीय तह, शिक्षा समन्वय इकाइ तथा विद्यालयहरू,",
      subjectNp: "विषय: आर्थिक वर्ष २०८१/८२ का लागि शिक्षक कर्मचारीहरूको नयाँ तलबमान तथा ग्रेड दर।",
      salutationNp: "आधिकारिक तलबमान विवरण:",
      paragraphsNp: [
        "नेपाल सरकार, मन्त्रिपरिषद्को निर्णय बमोजिम मिति २०८१ श्रावण १ गतेदेखि लागू हुने गरी सामुदायिक विद्यालयका प्राथमिक, निम्न माध्यमिक र माध्यमिक तहका स्थायी, राहत तथा अनुदान शिक्षकहरूको सुरु तलब स्केल र ग्रेड दर देहाय बमोजिम निर्धारण गरिएको छ।"
      ],
      table: {
        titleNp: "शिक्षक तलब तथा ग्रेड दर तालिका २०८१/८२:",
        headersNp: ["तह र श्रेणी", "सुरु तलब (रु)", "ग्रेड दर (रु)", "अधिकतम ग्रेड", "ग्रेड सहित अधिकतम (रु)"],
        rowsNp: [
          ["मावि प्रथम श्रेणी", "६२,४६६/-", "२,०८२/-", "६", "७४,९५८/-"],
          ["मावि द्वितीय श्रेणी", "५३,६११/-", "१,७८७/-", "८", "६७,९०७/-"],
          ["मावि तृतीय श्रेणी", "४८,०५८/-", "१,६०२/-", "८", "६०,८७४/-"],
          ["निमावि तृतीय श्रेणी", "३८,२०२/-", "१,२७३/-", "८", "४८,३८६/-"],
          ["प्रावि तृतीय श्रेणी", "३५,६८०/-", "१,१८९/-", "८", "४५,१९२/-"]
        ]
      },
      concludingNp: "यसमा सञ्चय कोष कट्टी १०%, महँगी भत्ता रु २,०००/- र तोकिएका पोशाक भत्ता थप हुनेछ।",
      signatoryNp: {
        roleNp: "जारी गर्ने अधिकारी:",
        fieldsNp: ["सहसचिव: बजेट तथा कार्यक्रम महाशाखा", "अर्थ मन्त्रालय, काठमाडौँ"]
      }
    },
    generatorFields: [
      { key: "teacherLevel", labelNp: "तह र श्रेणी *", placeholderNp: "मावि तृतीय / निमावि तृतीय / प्रावि तृतीय", defaultValue: "माध्यमिक तह, तृतीय श्रेणी" },
      { key: "baseSalary", labelNp: "सुरु तलब (रु) *", placeholderNp: "४८,०५८", defaultValue: "४८,०५८" },
      { key: "gradeRate", labelNp: "प्रति ग्रेड दर (रु) *", placeholderNp: "१,६०२", defaultValue: "१,६०२" },
      { key: "gradeCount", labelNp: "प्राप्त गरेको ग्रेड सङ्ख्या *", placeholderNp: "उदा: ४", defaultValue: "४" },
      { key: "dearnessAllowance", labelNp: "महँगी भत्ता (रु) *", placeholderNp: "२,०००", defaultValue: "२,०००" }
    ],
    videoConfig: {
      youtubeId: "DSKc0WuZqA8",
      titleNp: "शिक्षक नयाँ तलबमान र ग्रेड हिसाब गर्ने सजिलो क्यालकुलेटर विधि",
      subtitleNp: "सुरु तलब, ग्रेड दर, सञ्चय कोष र कर कट्टी गरी हात पर्ने कुल तलब हिसाब गर्ने भिडियो।",
      steps: [
        { step: "१", titleNp: "आफ्नो तह र श्रेणी हेर्ने", descNp: "प्रावि, निमावि वा मावि कुन श्रेणी हो यकिन गर्ने।" },
        { step: "२", titleNp: "ग्रेड सङ्ख्या गुणन गर्ने", descNp: "प्राप्त ग्रेडलाई तोकिएको ग्रेड दरले गुणन गर्ने।" },
        { step: "३", titleNp: "महँगी भत्ता रु २,००० जोड्ने", descNp: "सुरु तलब + ग्रेड रकम + महँगी भत्ता जोड्ने।" },
        { step: "४", titleNp: "१०% कट्टी कटाउने", descNp: "सञ्चय कोष १०% र नागरिक लगानी कोष कटाई बैंकमा आउने रकम निकाल्ने।" }
      ]
    },
    targetAudienceNp: [
      "नेपालभरका सामुदायिक विद्यालयका सम्पूर्ण शिक्षक तथा लेखापालहरू।",
      "मासिक तलब र नयाँ ग्रेड समायोजन हिसाब गर्न चाहने शिक्षकहरू।"
    ],
    submissionOfficesNp: [
      { titleNp: "सम्बन्धित स्थानीय तह शिक्षा शाखा", descNp: "शिक्षक तलब भत्ता चौमासिक निकासा गर्ने निकाय।" }
    ],
    submissionStepsNp: [
      { step: "१", titleNp: "तालिका डाउनलोड", descNp: "आधिकारिक तलबमान PDF डाउनलोड गर्नुहोस्।" },
      { step: "२", titleNp: "ग्रेड हिसाब", descNp: "आफ्नो स्थायी सेवा वर्ष अनुसार ग्रेड हिसाब गर्नुहोस्।" },
      { step: "३", titleNp: "भरपाई रुजु", descNp: "विद्यालयको बैंक खातामा आएको तलब विवरणसँग रुजु गर्नुहोस्।" }
    ],
    verificationChecklistNp: [
      { titleNp: "अर्थ मन्त्रालयको नयाँ तलब परिपत्र", noteNp: "आधिकारिक", required: true },
      { titleNp: "शिक्षक ग्रेड स्वीकृति पत्र", noteNp: "इकाइबाट प्रमाणित", required: true }
    ],
    faqsNp: [
      { q: "शिक्षकको ग्रेड कसले थप गर्छ र कहिले थपिन्छ?", a: "प्रत्येक वर्षको स्थायी सेवा पूरा भएपछि विद्यालयको सिफारिसमा शिक्षा विकास तथा समन्वय इकाइ (EDCU) ले १ ग्रेड थप गर्छ। सामान्यतया साउन १ गतेबाट नयाँ ग्रेड लागू हुन्छ।" }
    ],
    formFieldsOrKeyPointsNp: [
      { labelNp: "लागू मिति", valueNp: "२०८१ श्रावण १ गतेदेखि लागू" },
      { labelNp: "महँगी भत्ता", valueNp: "मासिक रु २,०००/- एकमुष्ट" }
    ],
    fullContentMarkdownNp: `### नेपाल सरकार शिक्षक नयाँ तलबमान तथा ग्रेड तालिका २०८१/८२`
  },

  // =========================================================================
  // 12. EDUCATION ACT 2028 (DOC-ACT-1)
  // =========================================================================
  {
    slug: "doc-act-1",
    urlPath: "/resources/doc-act-1",
    officialPortalUrl: "https://lawcommission.gov.np",
    titleNp: "शिक्षा ऐन, २०२८ (आठौं संशोधन सहित पूर्ण पाठ)",
    titleEn: "Education Act 2028 (with 8th Amendment Complete Text)",
    categoryNp: "ऐन तथा कानुन",
    categoryEn: "Acts & Laws",
    issuedByNp: "नेपाल सरकार / कानून मन्त्रालय",
    issuedByEn: "Government of Nepal / Ministry of Law",
    fileFormat: "PDF",
    fileSizeMb: "1.2 MB",
    isEditable: false,
    downloadsCount: 16500,
    publishedDateBS: "२०७३ (आठौं संशोधन)",
    summaryNp: "विद्यालय व्यवस्थापन समिति, राष्ट्रिय परीक्षा बोर्ड, शिक्षक सेवा आयोग, र शिक्षकको सेवा सर्त सम्बन्धी मूल ऐन।",
    summaryEn: "Foundational Education Act of Nepal covering school management committee, National Examination Board, TSC, and teacher terms of service.",
    downloadFileName: "Nepal_Education_Act_2028_with_8th_Amendment.pdf",
    generatorType: 'legal-act',
    sampleDocument: {
      govNp: "नेपाल राजपत्रमा प्रकाशित",
      orgNp: "नेपाल सरकार / कानून, न्याय तथा संसदीय मामिला मन्त्रालय",
      locNp: "सिंहदरबार, काठमाडौँ",
      deptNp: "(नेपाल कानून आयोग - आधिकारिक प्रमाणीकरण)",
      docNumberNp: "ACT/EDU-२०२८-८TH",
      addresseeNp: "सर्वसाधारण तथा शैक्षिक सरोकारवालाहरूका लागि,",
      subjectNp: "विषय: शिक्षा ऐन, २०२८ (आठौं संशोधन २०७३ सहितको एकीकृत पूर्ण पाठ)।",
      salutationNp: "प्रस्तावना:",
      paragraphsNp: [
        "नेपाल राज्यभर शिक्षाको विकास गर्न तथा विद्यालयहरूको सञ्चालन र व्यवस्थापनमा सुधार गर्न, गुणस्तरीय शिक्षाको प्रत्याभूति गर्न र शिक्षकहरूको हकहित संरक्षण गर्न यो ऐन जारी गरिएको छ।"
      ],
      table: {
        titleNp: "शिक्षा ऐनका मुख्य परिच्छेद तथा दफाहरू:",
        headersNp: ["दफा / परिच्छेद", "विषयवस्तु", "महत्वपूर्ण व्यवस्था"],
        rowsNp: [
          ["दफा २", "परिभाषा तथा तह विभाजन", "आधारभूत शिक्षा (कक्षा १-८) र माध्यमिक शिक्षा (कक्षा ९-१२)"],
          ["दफा ४", "राष्ट्रिय परीक्षा बोर्ड (NEB)", "कक्षा १२ को अन्तिम परीक्षा सञ्चालन गर्ने अधिकार"],
          ["दफा ११ख", "शिक्षक सेवा आयोग (TSC)", "शिक्षकको खुला नियुक्ति, लाइसेन्स र बढुवा सिफारिस"],
          ["दफा १२", "विद्यालय व्यवस्थापन समिति (SMC)", "अभिभावक, शिक्षक र स्थानीय तह प्रतिनिधि सहित ९ सदस्यीय विव्यस"]
        ]
      },
      concludingNp: "यो ऐन नेपालको विद्यालय शिक्षाको मूल वैधानिक आधार स्तम्भ हो।",
      signatoryNp: {
        roleNp: "प्रमाणीकरण:",
        fieldsNp: ["नेपाल कानून आयोग", "सिंहदरबार, काठमाडौँ"]
      }
    },
    generatorFields: [
      { key: "searchSection", labelNp: "खोज्न चाहेको दफा वा विषय *", placeholderNp: "दफा ११ख शिक्षक सेवा आयोग / विव्यस गठन", defaultValue: "दफा ११ख (शिक्षक सेवा आयोग सम्बन्धी व्यवस्था)" }
    ],
    videoConfig: {
      youtubeId: "DSKc0WuZqA8",
      titleNp: "शिक्षा ऐन २०२८ का प्रमुख दफाहरू र परीक्षामा सोधिने मुख्य बुँदाहरू",
      subtitleNp: "शिक्षक सेवा आयोग र लाइसेन्स परीक्षामा बारम्बार सोधिने शिक्षा ऐनका प्रश्नहरूको भिडियो विश्लेषण।",
      steps: [
        { step: "१", titleNp: "ऐनको संरचना बुझ्ने", descNp: "आधारभूत शिक्षा (१-८) र माध्यमिक शिक्षा (९-१२) को विभाजन।" },
        { step: "२", titleNp: "शिक्षक सेवा आयोग दफा ११ख", descNp: "आयोग गठन, अध्यक्ष र २ सदस्यको योग्यता।" },
        { step: "३", titleNp: "विव्यस गठन दफा १२", descNp: "९ सदस्यीय वि.व्य.स. मा अभिभावकको भूमिका।" },
        { step: "४", titleNp: "आठौं संशोधनका मुख्य परिवर्तन", descNp: "SLC लाई SEE र उच्च माध्यमिकलाई विद्यालय शिक्षामा समायोजन।" }
      ]
    },
    targetAudienceNp: [
      "शिक्षक सेवा आयोग (TSC) खुला परीक्षा र बढुवाको तयारी गरिरहेका उम्मेदवारहरू।",
      "प्रधानाध्यापक, शिक्षक तथा शिक्षा अधिकृतहरू।"
    ],
    submissionOfficesNp: [
      { titleNp: "नेपाल कानून आयोग", descNp: "lawcommission.gov.np मार्फत ऐनको आधिकारिक पाठ उपलब्ध।" }
    ],
    submissionStepsNp: [
      { step: "१", titleNp: "ऐन डाउनलोड", descNp: "आठौं संशोधन सहितको पूर्ण पाठ PDF डाउनलोड गर्नुहोस्।" },
      { step: "२", titleNp: "दफाहरू अध्ययन", descNp: "दफा २, ४, ११ख र १२ विशेष अध्ययन गर्नुहोस्।" }
    ],
    verificationChecklistNp: [
      { titleNp: "आठौं संशोधन (२०७३) समावेश भएको पूर्ण पाठ", noteNp: "आधिकारिक", required: true }
    ],
    faqsNp: [
      { q: "शिक्षा ऐन २०२८ मा हालसम्म कति पटक संशोधन भएको छ?", a: "शिक्षा ऐन २०२८ मा हालसम्म ९ पटक संशोधन भएको छ, जसमध्ये आठौं संशोधन (२०७३ असार १५) ले विद्यालय शिक्षालाई आधारभूत (१-८) र माध्यमिक (९-१२) गरी दुई तहमा पुनर्संरचना गरेको थियो।" }
    ],
    formFieldsOrKeyPointsNp: [
      { labelNp: "ऐन प्रारम्भ", valueNp: "२०२८ साल (पछिल्लो संशोधन आठौं/नवौं)" },
      { labelNp: "मूल व्यवस्था", valueNp: "राष्ट्रिय परीक्षा बोर्ड, शिक्षक सेवा आयोग र वि.व्य.स." }
    ],
    fullContentMarkdownNp: `### शिक्षा ऐन, २०२८ (आठौं संशोधन सहित पूर्ण पाठ)`
  },

  // =========================================================================
  // 13. EDUCATION REGULATIONS 2059 (DOC-RULE-2)
  // =========================================================================
  {
    slug: "doc-rule-2",
    urlPath: "/resources/doc-rule-2",
    officialPortalUrl: "https://lawcommission.gov.np",
    titleNp: "शिक्षा नियमावली, २०५९ (संशोधन सहित)",
    titleEn: "Education Regulations 2059 (Updated Version)",
    categoryNp: "ऐन तथा कानुन",
    categoryEn: "Acts & Laws",
    issuedByNp: "शिक्षा, विज्ञान तथा प्रविधि मन्त्रालय",
    issuedByEn: "Ministry of Education, Science and Technology",
    fileFormat: "PDF",
    fileSizeMb: "2.4 MB",
    isEditable: false,
    downloadsCount: 13900,
    publishedDateBS: "२०५९ (पछिल्लो परिमार्जन)",
    summaryNp: "शिक्षक नियुक्ति, विदा सम्बन्धी नियम, आचारसंहिता, विद्यालय समय र विद्यार्थी मूल्याङ्कन सम्बन्धी नियमावली।",
    summaryEn: "Detailed regulations on teacher leaves, code of conduct, school timings, continuous assessment, and disciplinary actions.",
    downloadFileName: "Nepal_Education_Regulations_2059_Updated.pdf",
    generatorType: 'legal-act',
    sampleDocument: {
      govNp: "नेपाल राजपत्रमा प्रकाशित",
      orgNp: "शिक्षा, विज्ञान तथा प्रविधि मन्त्रालय",
      locNp: "सिंहदरबार, काठमाडौँ",
      deptNp: "(शिक्षा नियमावली, २०५९ को पूर्ण पाठ)",
      docNumberNp: "REG/EDU-२०५९",
      addresseeNp: "सम्पूर्ण शिक्षक, कर्मचारी तथा विद्यालयहरूका लागि,",
      subjectNp: "विषय: शिक्षा नियमावली, २०५९ (शिक्षक सेवा सर्त, विदा र आचारसंहिता)।",
      salutationNp: "महत्वपूर्ण नियमहरू:",
      paragraphsNp: [
        "शिक्षा ऐन २०२८ ले दिएको अधिकार प्रयोग गरी नेपाल सरकारले बनाएको यो नियमावलीले शिक्षकको सेवा, सर्त, विदा, आचारसंहिता र विद्यालय व्यवस्थापनको कार्यविधि तोकेको छ।"
      ],
      table: {
        titleNp: "शिक्षकले जान्नैपर्ने मुख्य नियमहरू:",
        headersNp: ["नियम", "विषय", "तोकिएको कानूनी व्यवस्था"],
        rowsNp: [
          ["नियम ९३", "शिक्षक पदपूर्ति", "शिक्षक सेवा आयोगको सिफारिसमा स्थायी पदस्थापन"],
          ["नियम ९६", "शिक्षकको आचारसंहिता", "राजनीतिमा भाग लिन नहुने, अनुशासन र समय पालना"],
          ["नियम ९९", "शिक्षकको सरुवा", "आपसी सहमति र आवश्यक प्रशासनिक सरुवा प्रक्रिया"],
          ["नियम १०६", "शिक्षकको विदा", "भइपरी, पर्व, बिरामी, प्रसूति, प्रसूति स्याहार र किरिया विदा"]
        ]
      },
      concludingNp: "यो नियमावलीको उल्लंघन गरेमा विभागीय सजाय हुन सक्ने व्यवस्था छ।",
      signatoryNp: {
        roleNp: "प्रमाणीकरण:",
        fieldsNp: ["शिक्षा, विज्ञान तथा प्रविधि मन्त्रालय", "सिंहदरबार, काठमाडौँ"]
      }
    },
    generatorFields: [
      { key: "searchRule", labelNp: "खोज्न चाहेको नियम *", placeholderNp: "नियम १०६ विदा / नियम ९६ आचारसंहिता", defaultValue: "नियम १०६ (शिक्षकले पाउने विदा सम्बन्धी व्यवस्था)" }
    ],
    videoConfig: {
      youtubeId: "DSKc0WuZqA8",
      titleNp: "शिक्षा नियमावली २०५९ शिक्षकले जान्नैपर्ने नियम र अधिकारहरू",
      subtitleNp: "शिक्षकको विदा, पदस्थापन, आचारसंहिता र सेवा सुरक्षा सम्बन्धी भिडियो विश्लेषण।",
      steps: [
        { step: "१", titleNp: "विदा नियम १०६", descNp: "भइपरी, बिरामी र प्रसूति विदाको कानूनी हक।" },
        { step: "२", titleNp: "आचारसंहिता नियम ९६", descNp: "विद्यालय समय, पठनपाठन र अनुशासनका नियम।" },
        { step: "३", titleNp: "सरुवा नियम ९९", descNp: "जिल्ला भित्र र अन्तर-जिल्ला सरुवाको प्रावधान।" }
      ]
    },
    targetAudienceNp: [
      "शिक्षक सेवा आयोग परीक्षाका उम्मेदवारहरू र सामुदायिक विद्यालयका शिक्षकहरू।"
    ],
    submissionOfficesNp: [
      { titleNp: "शिक्षा मन्त्रालय", descNp: "moest.gov.np मार्फत नियमावली उपलब्ध।" }
    ],
    submissionStepsNp: [
      { step: "१", titleNp: "नियमावली डाउनलोड", descNp: "पूर्ण नियमावली PDF डाउनलोड गरी सुरक्षित राख्नुहोस्।" }
    ],
    verificationChecklistNp: [
      { titleNp: "शिक्षा नियमावली २०५९ अद्यावधिक प्रतिलिपि", noteNp: "आधिकारिक", required: true }
    ],
    faqsNp: [
      { q: "के शिक्षकले राजनीतिमा भाग लिन पाउँछन्?", a: "शिक्षा नियमावली २०५९ को नियम ९६ र शिक्षक सेवा आयोग नियमावली अनुसार कुनै पनि शिक्षकले राजनीतिक दलको सदस्यता लिन वा राजनीतिक पदमा उम्मेदवार बन्न पाउँदैनन्। यसो गरेमा शिक्षक पदबाट बर्खास्त हुन सक्ने कडा कानुनी व्यवस्था छ।" }
    ],
    formFieldsOrKeyPointsNp: [
      { labelNp: "नियम सङ्ख्या", valueNp: "कुल १९५ नियम र अनुसूचीहरू" },
      { labelNp: "मुख्य क्षेत्र", valueNp: "शिक्षक विदा, सेवा सर्त, सरुवा र अनुशासन" }
    ],
    fullContentMarkdownNp: `### शिक्षा नियमावली, २०५९ (संशोधन सहित)`
  },

  // =========================================================================
  // 14. TSC REGULATIONS 2057 (DOC-TSC-RULE-3)
  // =========================================================================
  {
    slug: "doc-tsc-rule-3",
    urlPath: "/resources/doc-tsc-rule-3",
    officialPortalUrl: "https://tsc.gov.np",
    titleNp: "शिक्षक सेवा आयोग नियमावली, २०५७ (एघारौं संशोधन सहित)",
    titleEn: "Teacher Service Commission Rules 2057 (11th Amendment)",
    categoryNp: "ऐन तथा कानुन",
    categoryEn: "Acts & Laws",
    issuedByNp: "शिक्षक सेवा आयोग, सानोठिमी भक्तपुर",
    issuedByEn: "Teacher Service Commission (TSC)",
    fileFormat: "PDF",
    fileSizeMb: "1.6 MB",
    isEditable: false,
    downloadsCount: 18900,
    publishedDateBS: "२०७८/०९/१९ (एघारौं संशोधन)",
    summaryNp: "शिक्षक बढुवा (कार्यसम्पादन मूल्याङ्कन, आन्तरिक प्रतियोगिता), अध्यापन अनुमतिपत्र, र खुला छनोट प्रक्रिया।",
    summaryEn: "Statutory rules governing teacher licensing, open competitive recruitment, performance appraisal (KASAMU), and promotions.",
    downloadFileName: "TSC_Rules_2057_11th_Amendment_Complete.pdf",
    generatorType: 'legal-act',
    sampleDocument: {
      govNp: "नेपाल राजपत्रमा प्रकाशित",
      orgNp: "शिक्षक सेवा आयोग, सानोठिमी, भक्तपुर",
      locNp: "नेपाल सरकार",
      deptNp: "(शिक्षक सेवा आयोग नियमावली, २०५७ - एघारौं संशोधन)",
      docNumberNp: "TSC/RULE-२०५७-११TH",
      addresseeNp: "सम्पूर्ण उम्मेदवार तथा शिक्षकहरूका लागि,",
      subjectNp: "विषय: शिक्षक सेवा आयोग नियमावली, २०५७ (एघारौं संशोधन २०७८ सहित)।",
      salutationNp: "मूल व्यवस्थाहरू:",
      paragraphsNp: [
        "शिक्षक सेवा आयोगले शिक्षकको खुला प्रतियोगिता, अध्यापन अनुमति पत्र (लाइसेन्स) परीक्षा, र कार्यसम्पादन मूल्याङ्कन तथा आन्तरिक प्रतियोगिताद्वारा शिक्षक बढुवा गर्ने सम्बन्धी कानूनी कार्यविधि यस नियमावलीले स्पष्ट गरेको छ।"
      ],
      table: {
        titleNp: "नियमावलीका मुख्य नियमहरू:",
        headersNp: ["नियम", "विषय", "प्रावधान"],
        rowsNp: [
          ["नियम १०", "अध्यापन अनुमति पत्र", "लाइसेन्स बिना कसैलाई पनि शिक्षक पदमा नियुक्त गर्न नपाइने"],
          ["नियम ३०", "आन्तरिक प्रतियोगिता बढुवा", "२५% पदमा कार्यरत शिक्षकहरूबीच लिखित परीक्षा"],
          ["नियम ३२", "कार्यसम्पादन मूल्याङ्कन बढुवा", "७५% पदमा १०० पूर्णाङ्कको कासमू मूल्याङ्कन"],
          ["नियम ३९", "विभागीय कारबाही", "नसिहत, २ वर्ष तलब वृद्धि रोक्का देखि सेवाबाट हटाउनेसम्म"]
        ]
      },
      concludingNp: "यो नियमावली शिक्षक सेवा आयोगको सम्पूर्ण काम कारबाहीको प्रत्यक्ष कानूनी आधार हो।",
      signatoryNp: {
        roleNp: "जारी गर्ने निकाय:",
        fieldsNp: ["शिक्षक सेवा आयोग", "सानोठिमी, भक्तपुर"]
      }
    },
    generatorFields: [
      { key: "searchTscRule", labelNp: "खोज्न चाहेको नियम *", placeholderNp: "नियम ३२ कासमू / नियम १० लाइसेन्स", defaultValue: "नियम ३२ (कार्यसम्पादन मूल्याङ्कन द्वारा बढुवा)" }
    ],
    videoConfig: {
      youtubeId: "DSKc0WuZqA8",
      titleNp: "शिक्षक सेवा आयोग नियमावली अनुसार खुला परीक्षा र बढुवाका कडा नियमहरू",
      subtitleNp: "एघारौं संशोधनका नयाँ प्रावधान, कासमू अङ्क र पाठ्यक्रम सम्बन्धी भिडियो विश्लेषण।",
      steps: [
        { step: "१", titleNp: "लाइसेन्स अनिवार्यता नियम १०", descNp: "शिक्षक बन्न अनिवार्य अनुमतिपत्र लिनुपर्ने।" },
        { step: "२", titleNp: "बढुवा अङ्क विभाजन नियम ३२", descNp: "ज्येष्ठता ३५, शैक्षिक योग्यता ३०, कासमू २०, तालिम १५।" },
        { step: "३", titleNp: "खुला प्रतिस्पर्धा मापदण्ड", descNp: "प्रथम पत्र र दोस्रो पत्रको लिखित परीक्षा ढाँचा।" }
      ]
    },
    targetAudienceNp: [
      "शिक्षक सेवा आयोगको स्थायी परीक्षा र बढुवा प्रतिस्पर्धामा रहेका सम्पूर्ण शिक्षकहरू।"
    ],
    submissionOfficesNp: [
      { titleNp: "शिक्षक सेवा आयोग", descNp: "tsc.gov.np मार्फत नियमावली र विज्ञापन उपलब्ध।" }
    ],
    submissionStepsNp: [
      { step: "१", titleNp: "नियमावली डाउनलोड", descNp: "एघारौं संशोधन सहितको आधिकारिक PDF डाउनलोड गर्नुहोस्।" }
    ],
    verificationChecklistNp: [
      { titleNp: "एघारौं संशोधन (२०७८) समावेश भएको प्रतिलिपि", noteNp: "आधिकारिक", required: true }
    ],
    faqsNp: [
      { q: "शिक्षक बढुवामा कार्यसम्पादन र आन्तरिक प्रतियोगिताको अनुपात कति हुन्छ?", a: "शिक्षक सेवा आयोग नियमावली २०५७ को एघारौं संशोधन अनुसार शिक्षक बढुवा गर्दा ७५% पद कार्यसम्पादन मूल्याङ्कन (KASAMU) बाट र २५% पद आन्तरिक प्रतियोगितात्मक लिखित परीक्षाबाट पूर्ति गरिन्छ।" }
    ],
    formFieldsOrKeyPointsNp: [
      { labelNp: "संशोधन", valueNp: "एघारौं संशोधन (२०७८ पुस १९)" },
      { labelNp: "बढुवा अनुपात", valueNp: "७५% कार्यसम्पादन मूल्याङ्कन + २५% आन्तरिक प्रतियोगिता" }
    ],
    fullContentMarkdownNp: `### शिक्षक सेवा आयोग नियमावली, २०५७ (एघारौं संशोधन सहित)`
  }
];
