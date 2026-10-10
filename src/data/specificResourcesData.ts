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
  fullContentMarkdownNp: string;
  formFieldsOrKeyPointsNp: {
    labelNp: string;
    valueNp: string;
  }[];
  downloadFileName: string;
}

export const SPECIFIC_RESOURCES_LIST: SpecificResourceItem[] = [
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
    fileFormat: "DOCX",
    fileSizeMb: "180 KB",
    isEditable: true,
    downloadsCount: 18450,
    publishedDateBS: "२०८१",
    summaryNp: "शिक्षक अध्यापन अनुमति पत्र (लाइसेन्स) मा नाम, थर, जन्ममिति, तह वा विषयमा त्रुटि भएमा शिक्षक सेवा आयोग सानोठिमी भक्तपुर वा सम्बन्धित EDCU कार्यालयमा पेश गर्ने आधिकारिक निवेदन ढाँचा र प्रक्रिया।",
    summaryEn: "Official application template and step-by-step procedure to correct spelling, DOB, level, or subject errors on TSC Teacher Licenses.",
    downloadFileName: "License_Details_Correction_Application_Form.docx",
    formFieldsOrKeyPointsNp: [
      { labelNp: "पेश गर्ने कार्यालय", valueNp: "शिक्षक सेवा आयोग सानोठिमी भक्तपुर वा नजिकैको शिक्षा विकास तथा समन्वय इकाइ (EDCU)" },
      { labelNp: "आवश्यक कागजात १", valueNp: "शिक्षक अध्यापन अनुमति पत्र (लाइसेन्स) को सक्कल वा प्रतिलिपि" },
      { labelNp: "आवश्यक कागजात २", valueNp: "नागरिकताको प्रमाण पत्रको प्रमाणित प्रतिलिपि" },
      { labelNp: "आवश्यक कागजात ३", valueNp: "शैक्षिक योग्यता (SEE/10+2/स्नातक) ट्रान्सक्रिप्ट तथा लब्धाङ्क पत्र" },
      { labelNp: "दस्तुर र फोटो", valueNp: "तोकिएको दस्तुर (रु १००-३००) र राहदानी साइजको २ प्रति फोटो" },
    ],
    fullContentMarkdownNp: `
### शिक्षक अध्यापन अनुमति पत्र (लाइसेन्स) विवरण सच्याउने निवेदन ढाँचा

**मिति:** २०८१/..../....
**श्रीमान् प्रशासकीय अधिकृत ज्यू,**
शिक्षक सेवा आयोग, सानोठिमी, भक्तपुर।
*(मार्फत: शिक्षा विकास तथा समन्वय इकाइ, ........................)*

**विषय: अध्यापन अनुमति पत्र (लाइसेन्स) को विवरण सच्याइ पाउँ।**

महोदय,
म निवेदक ................................................................ ले शिक्षक सेवा आयोगबाट प्राप्त अध्यापन अनुमति पत्र (रोल नम्बर: ........................ दर्ता नम्बर: ........................) मा मेरो नाम / थर / जन्ममिति / विषय / तह मा प्राविधिक त्रुटि भई देहाय बमोजिम सच्याउनुपर्ने भएकाले यो निवेदन पेश गरेको छु।

**१. सच्याउनुपर्ने विवरण:**
- **लाइसेन्समा गलत भएको विवरण:** ................................................................
- **नागरिकता/प्रमाणपत्र अनुसार सही विवरण:** ................................................................

**२. संलग्न कागजातहरू:**
१. अध्यापन अनुमति पत्रको सक्कल/प्रतिलिपि - १ प्रति
२. नेपाली नागरिकताको प्रमाण पत्रको प्रतिलिपि - १ प्रति
३. सम्बन्धित तहको शैक्षिक योग्यता ट्रान्सक्रिप्ट - १ प्रति
४. पी.पी. साइजको फोटो - २ प्रति
५. दस्तुर बुझाएको भौचर - १ प्रति

तसर्थ, उपरोक्तानुसारका कागजातहरू संलग्न गरी पेश गरेको हुँदा मेरो अध्यापन अनुमति पत्रमा सही विवरण कायम गरी नयाँ लाइसेन्स उपलब्ध गराइदिनुहुन हार्दिक अनुरोध गर्दछु।

**निवेदक:**
- नाम/थर: ........................................................
- ठेगाना: ........................................................
- सम्पर्क फोन: ........................................................
- दस्तखत: ........................................................
`
  },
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
    formFieldsOrKeyPointsNp: [
      { labelNp: "न्यूनतम योग्यता", valueNp: "सम्बन्धित विषयमा स्नातक (Bachelor's) वा स्नातकोत्तर तह र B.Ed. वा १० महिने तालिम" },
      { labelNp: "विशेष छुट विषय", valueNp: "विज्ञान, गणित, अङ्ग्रेजी, लेखा र कम्प्युटर विषयका लागि १० महिने तालिम नभए पनि आवेदन दिन पाइने" },
      { labelNp: "परीक्षा दस्तुर", valueNp: "रु १,०००/- (एक हजार रुपैयाँ मात्र)" },
      { labelNp: "अनलाइन पोर्टल", valueNp: "https://license.tsc.gov.np (राष्ट्रिय परिचयपत्र/नागरिकताबाट रजिस्टर)" },
      { labelNp: "परीक्षा ढाँचा", valueNp: "१०० अङ्क (५० वस्तुगत प्रश्न x २ अङ्क, १ घण्टा समय, ५०% उत्तीर्णाङ्क)" },
    ],
    fullContentMarkdownNp: `
### माध्यमिक तह (मावि) शिक्षक अध्यापन अनुमति पत्र (लाइसेन्स) फाराम भर्ने सम्बन्धी जानकारी

**१. न्यूनतम शैक्षिक योग्यता:**
- मान्यता प्राप्त शिक्षण संस्थाबाट सम्बन्धित विषयमा न्यूनतम स्नातक (Bachelor's) वा सो सरह उत्तीर्ण गरी कम्तीमा १० महिने शिक्षा विषयक तालिम हासिल गरेको।
- *अपवाद व्यवस्था:* गणित, विज्ञान, अङ्ग्रेजी, लेखा, कम्प्युटर विषयमा स्नातक गरेका उम्मेदवारहरूले तालिम नभए पनि माध्यमिक तहको लाइसेन्स फाराम भर्न पाउनेछन्।

**२. आवश्यक कागजातहरू (Scan Uploads):**
- हालै खिचिएको राहदानी साइजको फोटो र दस्तखत।
- नेपाली नागरिकताको प्रमाण पत्र (अगाडि र पछाडि)।
- न्यूनतम शैक्षिक योग्यताको लब्धाङ्क पत्र (Transcript) र चारित्रिक प्रमाणपत्र।
- तालिम प्राप्त गरेको प्रमाणपत्र (लागू हुने विषयमा)।

**३. दरखास्त दस्तुर र भुक्तानी:**
- दस्तुर: रु १,०००/-
- भुक्तानी माध्यम: eSewa, ConnectIPS वा राष्ट्रिय वाणिज्य बैंक / नेपाल बैंक भौचर।
`
  },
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
    formFieldsOrKeyPointsNp: [
      { labelNp: "जिल्ला कभरेज", valueNp: "७७ वटा जिल्लाका सबै ७५३ स्थानीय तहहरू" },
      { labelNp: "विद्यालय सङ्ख्या", valueNp: "३५,००० भन्दा बढी सामुदायिक तथा निजी विद्यालयहरू" },
      { labelNp: "मुख्य सूचकहरू", valueNp: "९ अङ्की IEMIS कोड, विद्यालयको नाम, तह (१-५, ६-८, ९-१२), प्रअ सम्पर्क" },
      { labelNp: "डाटा स्रोत", valueNp: "नेपाल सरकार CEHRD / EMIS Portal आधिकारिक तथ्याङ्क" },
    ],
    fullContentMarkdownNp: `
### नेपाल सरकार एकीकृत शैक्षिक सूचना व्यवस्थापन प्रणाली (IEMIS School Database)

नेपाल सरकार शिक्षा तथा मानव स्रोत विकास केन्द्र (CEHRD) ले सञ्चालन गरेको Integrated Educational Management Information System (IEMIS) अन्तर्गत नेपालका ७७ जिल्लाका सामुदायिक तथा संस्थागत विद्यालयहरूको तथ्याङ्क।

**IEMIS कोडको संरचना (९ अङ्क):**
- पहिलो २ अङ्क: जिल्ला कोड (जस्तै: २६ - काभ्रेपलाञ्चोक)
- तेस्रो-चौथो अङ्क: स्थानीय तह कोड
- अन्तिम ५ अङ्क: विद्यालयको क्रमिक सङ्केत नम्बर
`
  },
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
    formFieldsOrKeyPointsNp: [
      { labelNp: "न्यूनतम योग्यता", valueNp: "प्रविणता प्रमाणपत्र तह (+2/Intermediate) उत्तीर्ण गरी १० महिने तालिम वा B.Ed." },
      { labelNp: "परीक्षा दस्तुर", valueNp: "रु ७००/- (सात सय रुपैयाँ मात्र)" },
      { labelNp: "उमेर हद", valueNp: "१८ वर्ष पूरा भएको (उच्च उमेर हद छैन)" },
      { labelNp: "अनलाइन फाराम", valueNp: "license.tsc.gov.np पोर्टल मार्फत अनलाइन दरखास्त" },
    ],
    fullContentMarkdownNp: `
### निम्न माध्यमिक तह (निमावि) शिक्षक अध्यापन अनुमति पत्र फाराम भर्ने निर्देशिका

**१. न्यूनतम योग्यता:**
- माध्यमिक शिक्षा उत्तीर्ण परीक्षा (Class 12) वा प्रविणता प्रमाणपत्र तह वा सो सरहको परीक्षा न्यूनतम दोस्रो श्रेणीमा उत्तीर्ण गरी कम्तीमा १० महिने शिक्षा विषयक तालिम हासिल गरेको।

**२. परीक्षा ढाँचा:**
- ५० वटा वस्तुगत बहुवैकल्पिक प्रश्नहरू (MCQs) x २ अङ्क = १०० अङ्क।
- समय: १ घण्टा।
- उत्तीर्णाङ्क: ५० अङ्क।
`
  },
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
    formFieldsOrKeyPointsNp: [
      { labelNp: "प्रयोग हुने क्षेत्र", valueNp: "स्थायी शिक्षक नियुक्ति पदबहाली, राहत/करार नियुक्ति, कासमू र स्थायीकरण" },
      { labelNp: "प्रमाणित गर्ने अधिकारी", valueNp: "नेपाल सरकारबाट मान्यता प्राप्त रजिष्टर्ड मेडिकल अधिकृत (Medical Doctor)" },
      { labelNp: "जाँच गरिने मुख्य कुरा", valueNp: "शारीरिक तथा मानसिक अस्वस्थता, सरुवा रोग नभएको र शिक्षण कार्यका लागि योग्य" },
    ],
    fullContentMarkdownNp: `
### निरोगिताको प्रमाण पत्र (Medical Fitness Certificate Format)

**मिति:** २०८१/..../....

**प्रमाणित गरिएको निरोगिताको प्रमाण पत्र**

प्रमाणित गरिन्छ कि श्री/श्रीमती/सुश्री ................................................................ (उमेर: ........ वर्ष, स्थायी ठेगाना: ................................................................) लाई आजका मितिमा स्वास्थ्य परीक्षण गर्दा निज मानसिक तथा शारीरिक रूपमा स्वस्थ रहेको, शिक्षण पेशा सञ्चालन गर्न कुनै सरुवा वा कडा रोग नभएको र नेपाल सरकारको शिक्षक पदमा सेवा गर्न निरोगी रहेको पाइएकाले यो प्रमाण पत्र जारी गरिएको छ।

**चिकित्सकको विवरण:**
- मेडिकल अधिकृतको नाम: ........................................................
- नेपाल मेडिकल काउन्सिल (NMC) नं: .....................................
- अस्पताल/स्वास्थ्य संस्थाको नाम: .............................................
- दस्तखत र छाप: ................................................................
`
  },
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
    formFieldsOrKeyPointsNp: [
      { labelNp: "ज्येष्ठता अङ्क", valueNp: "नोकरीको ज्येष्ठता बापत अधिकतम ३५ अङ्क" },
      { labelNp: "शैक्षिक योग्यता", valueNp: "न्यूनतम र माथिल्लो शैक्षिक योग्यता बापत अधिकतम ३० अङ्क" },
      { labelNp: "कासमू अङ्क", valueNp: "पुनरावलोकन समिति र सुपरिवेक्षक (प्रअ/वि.व्य.स.) मूल्याङ्कन बापत २० अङ्क" },
      { labelNp: "तालिम अङ्क", valueNp: "TPD तालिम तथा पेशागत तालिम बापत अधिकतम १५ अङ्क" },
      { labelNp: "फारम बुझाउने म्याद", valueNp: "प्रत्येक वर्ष साउन ३५ गतेभित्र सम्बन्धित इकाइमा बुझाउनुपर्ने" },
    ],
    fullContentMarkdownNp: `
### शिक्षक कार्यसम्पादन मूल्याङ्कन (कासमू - KASAMU) १०० अङ्क विभाजन तालिका

**१. नोकरीको ज्येष्ठता (३५ अङ्क):**
- प्रत्येक वर्ष बापत तोकिएको अङ्क हिसाब गरिने।

**२. शैक्षिक योग्यता (३० अङ्क):**
- न्यूनतम योग्यता प्रथम श्रेणी: १५ अङ्क | द्वितीय: १३ अङ्क | तृतीय: ११ अङ्क।
- माथिल्लो योग्यता प्रथम श्रेणी: १५ अङ्क | द्वितीय: १३ अङ्क | तृतीय: ११ अङ्क।

**३. कार्यसम्पादन मूल्याङ्कन (२० अङ्क):**
- सुपरिवेक्षक (प्रधानाध्यापक) मूल्याङ्कन: १० अङ्क।
- पुनरावलोकनकर्ता (वि.व्य.स. अध्यक्ष / EDCU) मूल्याङ्कन: १० अङ्क।

**४. तालिम (१५ अङ्क):**
- TPD ३० दिने तालिमप्रथम श्रेणी: १५ अङ्क | द्वितीय: १३ अङ्क | तृतीय: ११ अङ्क।
`
  },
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
    formFieldsOrKeyPointsNp: [
      { labelNp: "बुझाउने समय", valueNp: "प्रत्येक आर्थिक वर्ष सुरु भएको ६० दिनभित्र (साउन १ देखि भदौ ३० भित्र)" },
      { labelNp: "बुझाउने निकाय", valueNp: "सम्बन्धित शिक्षा विकास तथा समन्वय इकाइ (EDCU) वा राष्ट्रिय किताबखाना (शिक्षक) ताहाचल" },
      { labelNp: "फारममा खुलाउनुपर्ने विवरण", valueNp: "घरजग्गा, नगद मौज्दात, बैङ्क खाता, गहना, सेयर, सवारी साधन र ऋण दायित्व" },
      { labelNp: "नबुझाएमा कारबाही", valueNp: "रु ५,००० जरिवाना र गैर-कानूनी सम्पत्ति आर्जन अनुसन्धान प्रक्रिया" },
    ],
    fullContentMarkdownNp: `
### शिक्षक सम्पत्ति विवरण ढाँचा र कानूनी प्रावधानहरू

भ्रष्टाचार निवारण ऐन २०५९ को दफा ३१५ र शिक्षा नियमावली २०५९ बमोजिम सामुदायिक विद्यालयमा कार्यरत स्थायी शिक्षकहरूले आफ्नो र आफ्नो परिवारको नाममा रहेको सम्पत्ति विवरण तोकिएको ढाँचामा पेश गर्नुपर्नेछ।

**आवश्यक विवरणहरू:**
१. चल/अचल सम्पत्ति (घर, जग्गा, घडेरी विवरण)
२. बैङ्क मौज्दात, सेयर, डिबेन्चर र ऋण दायित्व
३. सुन, चाँदी र बहुमूल्य गहना
४. सवारी साधन र अन्य भौतिक सम्पत्ति
`
  }
];
