export type OfficialFormCategory =
  | 'license'
  | 'appointment'
  | 'service_record'
  | 'transfer'
  | 'promotion'
  | 'retirement'
  | 'school_admin';

export interface OfficialFormCategoryInfo {
  id: OfficialFormCategory;
  labelNp: string;
  labelEn: string;
}

export const OFFICIAL_FORM_CATEGORIES: OfficialFormCategoryInfo[] = [
  { id: 'license', labelNp: 'लाइसेन्स तथा अनुमति', labelEn: 'License & Authorization' },
  { id: 'appointment', labelNp: 'नियुक्ति तथा पदस्थापन', labelEn: 'Appointment & Placement' },
  { id: 'service_record', labelNp: 'सेवा अभिलेख तथा फारम', labelEn: 'Service Record & Forms' },
  { id: 'transfer', labelNp: 'सरुवा तथा रमाना', labelEn: 'Transfer & Release' },
  { id: 'promotion', labelNp: 'बढुवा', labelEn: 'Promotion' },
  { id: 'retirement', labelNp: 'अवकाश तथा सेवा समाप्ति', labelEn: 'Retirement & Termination' },
  { id: 'school_admin', labelNp: 'विद्यालय प्रशासन', labelEn: 'School Administration' },
];

export interface OfficialFormItem {
  id: string;
  category: OfficialFormCategory;
  docTypeNp: string; // फारम, पत्र, सिफारिस, निवेदन, चेकलिस्ट, भरपाई, प्रतिवेदन, अभिलेख, आदि
  titleNp: string;
  titleEn: string;
  descriptionNp: string;
  status: 'available' | 'upcoming'; // उपलब्ध or निर्माणाधीन
  badgeTextNp?: string; // TSC आधिकारिक नमुना, कानुनी आधार उपलब्ध, CEHRD आधिकारिक आधार
  downloadSlug?: string;
  previewTemplateNp?: string;
}

export const OFFICIAL_FORMS_LIST: OfficialFormItem[] = [
  // =========================================================================
  // 1. लाइसेन्स तथा अनुमति (LICENSE & AUTHORIZATION)
  // =========================================================================
  {
    id: "of-lic-01",
    category: "license",
    docTypeNp: "निवेदन",
    titleNp: "निमावि लाइसेन्स निवेदन",
    titleEn: "Lower Secondary Teacher License Application Request",
    descriptionNp: "निमावि अध्यापन अनुमतिपत्रका लागि प्रयोग हुने निवेदनको ढाँचा।",
    status: "available",
    downloadSlug: "nimabi-license-application",
    previewTemplateNp: "श्रीमान् प्रशासकीय अधिकृत ज्यू, शिक्षक सेवा आयोग... विषय: निमावि अध्यापन अनुमति पत्र दरखास्त फाराम निस्सा बुझाइ पाउँ।"
  },
  {
    id: "of-lic-02",
    category: "license",
    docTypeNp: "निवेदन",
    titleNp: "मावि लाइसेन्स निवेदन",
    titleEn: "Secondary Teacher License Application Request",
    descriptionNp: "मावि अध्यापन अनुमतिपत्रका लागि चाहिने निवेदनको नमुना।",
    status: "available",
    downloadSlug: "mabi-license-application",
    previewTemplateNp: "श्रीमान् प्रशासकीय अधिकृत ज्यू, शिक्षक सेवा आयोग... विषय: माध्यमिक तह अध्यापन अनुमति पत्र परीक्षा निवेदन।"
  },
  {
    id: "of-lic-03",
    category: "license",
    docTypeNp: "पत्र",
    titleNp: "लाइसेन्स मन्जुरीनामा पत्र",
    titleEn: "Teacher License Consent & Power of Attorney Letter",
    descriptionNp: "अध्यापन अनुमतिपत्र प्रक्रियाका लागि आवश्यक मन्जुरीनामा पत्र।",
    status: "available",
    downloadSlug: "license-consent-letter",
    previewTemplateNp: "मन्जुरीनामा पत्र: म निवेदक ... ले मेरो अध्यापन अनुमति पत्र संकलन/सच्याउने प्रयोजनका लागि श्री ... लाई मन्जुरी दिएको छु।"
  },
  {
    id: "of-lic-04",
    category: "license",
    docTypeNp: "निवेदन",
    titleNp: "अध्यापन अनुमति विवरण सच्याउने निवेदन",
    titleEn: "Teacher License Details Correction Application",
    descriptionNp: "अध्यापन अनुमतिपत्रको विवरण सच्याउन प्रयोग हुने निवेदन।",
    status: "available",
    downloadSlug: "license-correction-application",
    previewTemplateNp: "श्रीमान् प्रशासकीय अधिकृत ज्यू, शिक्षक सेवा आयोग... विषय: अध्यापन अनुमति पत्र (लाइसेन्स) को विवरण सच्याइ पाउँ।"
  },

  // =========================================================================
  // 2. नियुक्ति तथा पदस्थापन (APPOINTMENT & PLACEMENT)
  // =========================================================================
  {
    id: "of-app-01",
    category: "appointment",
    docTypeNp: "फारम",
    titleNp: "अन्तर्वार्ता व्यक्तिगत विवरण फाराम (अनुसूची-१)",
    titleEn: "TSC Interview Personal Details Form (Schedule-1)",
    descriptionNp: "खुला प्रतियोगितात्मक परीक्षाबाट उत्तीर्ण उम्मेदवारले अन्तर्वार्तामा भर्ने आधिकारिक विवरण फाराम।",
    status: "upcoming",
    badgeTextNp: "TSC आधिकारिक नमुना"
  },
  {
    id: "of-app-02",
    category: "appointment",
    docTypeNp: "प्रमाणपत्र",
    titleNp: "शिक्षक निरोगिता प्रमाणपत्र ढाँचा",
    titleEn: "Teacher Medical Fitness Certificate Format",
    descriptionNp: "नयाँ नियुक्तिका लागि आवश्यक निरोगिता प्रमाणपत्रको ढाँचा।",
    status: "available",
    downloadSlug: "nirogita-praman-patra",
    previewTemplateNp: "प्रमाणित गरिन्छ कि श्री/श्रीमती/सुश्री ... मानसिक तथा शारीरिक रूपमा स्वस्थ रहेको पाइएकाले निरोगिताको प्रमाण पत्र जारी गरिएको छ।"
  },
  {
    id: "of-app-03",
    category: "appointment",
    docTypeNp: "पत्र",
    titleNp: "नियुक्तिपछि विद्यालय हाजिर पत्र",
    titleEn: "School Attendance Reporting Letter Post Appointment",
    descriptionNp: "नियुक्तिपछि विद्यालयमा हाजिर भएको जानकारी दिने पत्र।",
    status: "upcoming"
  },
  {
    id: "of-app-04",
    category: "appointment",
    docTypeNp: "फारम",
    titleNp: "शिक्षक शपथ ग्रहण फारम",
    titleEn: "Teacher Official Oath Taking Form",
    descriptionNp: "नयाँ शिक्षकका लागि आवश्यक शपथ ग्रहण कागजात।",
    status: "upcoming"
  },
  {
    id: "of-app-05",
    category: "appointment",
    docTypeNp: "पत्र",
    titleNp: "पालिका पदस्थापन पत्र",
    titleEn: "Local Municipality School Placement Letter",
    descriptionNp: "स्थानीय तहबाट शिक्षक पदस्थापन गर्दा प्रयोग हुने पत्र।",
    status: "upcoming"
  },
  {
    id: "of-app-06",
    category: "appointment",
    docTypeNp: "सिफारिस",
    titleNp: "सिटरोल कायम गरिदिने सिफारिस पत्र",
    titleEn: "Teacher Sitrol Opening Request & Recommendation Letter",
    descriptionNp: "शिक्षक सिटरोल कायम गर्न कार्यालयमा दिने सिफारिस।",
    status: "upcoming"
  },
  {
    id: "of-app-07",
    category: "appointment",
    docTypeNp: "पत्र",
    titleNp: "नियुक्तिपत्रको ढाँचा",
    titleEn: "Official Teacher Appointment Letter Format",
    descriptionNp: "विद्यालय वा सम्बन्धित निकायले प्रयोग गर्न मिल्ने नियुक्तिपत्र।",
    status: "upcoming"
  },
  {
    id: "of-app-08",
    category: "appointment",
    docTypeNp: "फारम",
    titleNp: "शिक्षक सिटरोल फारम",
    titleEn: "Teacher Sitrol Identification Record Form",
    descriptionNp: "शिक्षकको सेवा अभिलेख सुरु गर्न आवश्यक सिटरोल फारम।",
    status: "upcoming"
  },
  {
    id: "of-app-09",
    category: "appointment",
    docTypeNp: "फारम",
    titleNp: "स्थानीय छनोट फारम",
    titleEn: "Local Level Teacher Selection Form",
    descriptionNp: "स्थानीय तहको शिक्षक छनोट प्रक्रियामा प्रयोग हुने फारम।",
    status: "upcoming"
  },
  {
    id: "of-app-10",
    category: "appointment",
    docTypeNp: "चेकलिस्ट",
    titleNp: "सिफारिसपछि पेश गर्ने कागजात चेकलिस्ट",
    titleEn: "Post Selection Documents Submission Checklist",
    descriptionNp: "नियुक्ति सिफारिसपछि नागरिकता, योग्यता, तालिम र अन्य प्रमाण पेश गर्न प्रयोग हुने सूची।",
    status: "upcoming"
  },
  {
    id: "of-app-11",
    category: "appointment",
    docTypeNp: "भरपाई",
    titleNp: "नियुक्ति बुझिलिएको भरपाई",
    titleEn: "Appointment Letter Receipt Acknowledgement",
    descriptionNp: "नियुक्तिपत्र बुझिलिएको प्रमाण अभिलेख गर्ने नमुना।",
    status: "upcoming"
  },
  {
    id: "of-app-12",
    category: "appointment",
    docTypeNp: "प्रतिवेदन",
    titleNp: "कार्यभार ग्रहण प्रतिवेदन",
    titleEn: "Assumption of Duty / Charge Handover Report",
    descriptionNp: "नयाँ पद वा विद्यालयमा जिम्मेवारी सम्हालेको अभिलेख गर्ने प्रतिवेदन।",
    status: "upcoming"
  },
  {
    id: "of-app-13",
    category: "appointment",
    docTypeNp: "चेकलिस्ट",
    titleNp: "योग्यता तथा प्रमाणपत्र प्रमाणीकरण चेकलिस्ट",
    titleEn: "Teacher Academic & Qualification Verification Checklist",
    descriptionNp: "नागरिकता, शैक्षिक योग्यता, तालिम र लाइसेन्स प्रमाणित गर्ने सूची।",
    status: "upcoming"
  },
  {
    id: "of-app-14",
    category: "appointment",
    docTypeNp: "फारम",
    titleNp: "बैंक, PAN तथा सञ्चय कोष विवरण",
    titleEn: "Bank, PAN & Provident Fund Details Form",
    descriptionNp: "तलब र सेवा सुविधाका लागि आवश्यक वित्तीय विवरण संकलन गर्ने फारम।",
    status: "upcoming"
  },
  {
    id: "of-app-15",
    category: "appointment",
    docTypeNp: "फारम",
    titleNp: "इच्छाएको व्यक्ति तथा परिवार विवरण",
    titleEn: "Nominee & Family Details Declaration Form",
    descriptionNp: "सेवा अभिलेखका लागि इच्छाएको व्यक्ति र पारिवारिक विवरण राख्ने फारम।",
    status: "upcoming"
  },

  // =========================================================================
  // 3. सेवा अभिलेख तथा फारम (SERVICE RECORD & FORMS)
  // =========================================================================
  {
    id: "of-srv-01",
    category: "service_record",
    docTypeNp: "फारम",
    titleNp: "शिक्षक सम्पत्ति विवरण फारम",
    titleEn: "Teacher Property Declaration (Sampati Bibaran) Form",
    descriptionNp: "शिक्षकले पेश गर्ने वार्षिक सम्पत्ति विवरण फारम।",
    status: "available",
    downloadSlug: "shikshak-sampati-bibaran",
    previewTemplateNp: "श्री राष्ट्रिय किताबखाना (शिक्षक)... आर्थिक वर्ष ... को सम्पत्ति विवरण फाराम।"
  },
  {
    id: "of-srv-02",
    category: "service_record",
    docTypeNp: "फारम",
    titleNp: "शिक्षक कार्यसम्पादन मूल्याङ्कन फारम",
    titleEn: "Teacher Performance Evaluation (Kasamu) Form",
    descriptionNp: "शिक्षकको कार्यसम्पादन मूल्याङ्कनमा प्रयोग हुने फारम।",
    status: "available",
    downloadSlug: "shikshak-karya-sampadan-mulyankan-form",
    previewTemplateNp: "शिक्षक कार्यसम्पादन मूल्याङ्कन (कासमू) १०० अङ्क फाराम ढाँचा।"
  },
  {
    id: "of-srv-03",
    category: "service_record",
    docTypeNp: "फारम",
    titleNp: "शिक्षक तलब माग फारम",
    titleEn: "School Teacher Salary Claim Requisition Form",
    descriptionNp: "विद्यालयबाट शिक्षकको तलब माग गर्दा प्रयोग हुने फारम।",
    status: "upcoming"
  },
  {
    id: "of-srv-04",
    category: "service_record",
    docTypeNp: "फारम",
    titleNp: "शिक्षक बिदा फारम",
    titleEn: "Teacher Leave Request & Approval Form",
    descriptionNp: "शिक्षक बिदा माग र स्वीकृतिका लागि प्रयोग हुने फारम।",
    status: "upcoming"
  },
  {
    id: "of-srv-05",
    category: "service_record",
    docTypeNp: "फारम",
    titleNp: "प्राथमिक तह कार्यसम्पादन मूल्याङ्कन",
    titleEn: "Primary Teacher Annual Performance Evaluation Form",
    descriptionNp: "प्राथमिक तहका शिक्षकको वार्षिक कार्यसम्पादन अभिलेख गर्ने फारम।",
    status: "upcoming",
    badgeTextNp: "TSC आधिकारिक नमुना"
  },
  {
    id: "of-srv-06",
    category: "service_record",
    docTypeNp: "फारम",
    titleNp: "निम्नमाध्यमिक तह कार्यसम्पादन मूल्याङ्कन",
    titleEn: "Lower Secondary Teacher Performance Evaluation Form",
    descriptionNp: "निम्नमाध्यमिक तहका शिक्षकको वार्षिक कार्यसम्पादन अभिलेख गर्ने फारम।",
    status: "upcoming",
    badgeTextNp: "TSC आधिकारिक नमुना"
  },
  {
    id: "of-srv-07",
    category: "service_record",
    docTypeNp: "फारम",
    titleNp: "माध्यमिक तह कार्यसम्पादन मूल्याङ्कन",
    titleEn: "Secondary Teacher Performance Evaluation Form",
    descriptionNp: "माध्यमिक तहका शिक्षकको वार्षिक कार्यसम्पादन अभिलेख गर्ने फारम।",
    status: "upcoming",
    badgeTextNp: "TSC आधिकारिक नमुना"
  },
  {
    id: "of-srv-08",
    category: "service_record",
    docTypeNp: "फारम",
    titleNp: "शिक्षण अनुभव तथा सेवा अविच्छिन्नता फाराम",
    titleEn: "Teaching Experience & Continuous Service Certificate Form",
    descriptionNp: "नियुक्ति, सरुवा र बढुवासहित अविच्छिन्न सेवा अवधि प्रमाणित गर्ने फाराम।",
    status: "upcoming",
    badgeTextNp: "TSC आधिकारिक नमुना"
  },
  {
    id: "of-srv-09",
    category: "service_record",
    docTypeNp: "निवेदन",
    titleNp: "बिदा प्रकारअनुसार निवेदन",
    titleEn: "Teacher Leave Category Specific Application Templates",
    descriptionNp: "भैपरी, बिरामी, प्रसूति, किरिया, अध्ययन या असाधारण बिदाका निवेदन नमुना।",
    status: "upcoming"
  },
  {
    id: "of-srv-10",
    category: "service_record",
    docTypeNp: "अभिलेख",
    titleNp: "शिक्षक बिदा अभिलेख फारम",
    titleEn: "Teacher Accumulated Leave Record Ledger",
    descriptionNp: "स्वीकृत बिदा र बाँकी बिदा व्यवस्थित राख्ने अभिलेख।",
    status: "upcoming"
  },
  {
    id: "of-srv-11",
    category: "service_record",
    docTypeNp: "निवेदन",
    titleNp: "सिटरोल तथा सेवा पुस्तिका अद्यावधिक निवेदन",
    titleEn: "Sitrol & Service Book Details Update Request",
    descriptionNp: "व्यक्तिगत वा सेवा विवरण परिवर्तन हुँदा अभिलेख सच्याउने निवेदन।",
    status: "upcoming"
  },
  {
    id: "of-srv-12",
    category: "service_record",
    docTypeNp: "सिफारिस",
    titleNp: "तालिम तथा अनुभव प्रमाणित सिफारिस",
    titleEn: "Teacher Training & Teaching Experience Verification Letter",
    descriptionNp: "तालिम र शिक्षण अनुभव प्रमाणित गर्न विद्यालयले दिने सिफारिस।",
    status: "upcoming"
  },
  {
    id: "of-srv-13",
    category: "service_record",
    docTypeNp: "पत्र",
    titleNp: "तलब, ग्रेड तथा सेवा अवधि प्रमाणित पत्र",
    titleEn: "Salary, Grade Increment & Service Duration Certificate",
    descriptionNp: "तलब स्केल, ग्रेड र सेवा अवधि प्रमाणित गर्ने पत्र।",
    status: "upcoming"
  },
  {
    id: "of-srv-14",
    category: "service_record",
    docTypeNp: "भरपाई",
    titleNp: "सम्पत्ति विवरण बुझाएको भरपाई",
    titleEn: "Property Declaration Submission Receipt",
    descriptionNp: "वार्षिक सम्पत्ति विवरण बुझाएको अभिलेख राख्ने भरपाई।",
    status: "upcoming"
  },

  // =========================================================================
  // 4. सरुवा तथा रमाना (TRANSFER & RELEASE)
  // =========================================================================
  {
    id: "of-trn-01",
    category: "transfer",
    docTypeNp: "पत्र",
    titleNp: "शिक्षक सरुवा पालिका सहमति पत्र",
    titleEn: "Inter-Municipality Teacher Transfer Consent Letter",
    descriptionNp: "अन्तरपालिका शिक्षक सरुवाका लागि आवश्यक सहमति पत्र।",
    status: "available",
    downloadSlug: "license-correction-application",
    previewTemplateNp: "श्रीमान् प्रमुख प्रशासकीय अधिकृत ज्यू... विषय: शिक्षक सरुवा सहमति प्रदान गरिएको सम्बन्धमा।"
  },
  {
    id: "of-trn-02",
    category: "transfer",
    docTypeNp: "चेकलिस्ट",
    titleNp: "शिक्षक सरुवा प्रक्रिया तथा कागजात चेकलिस्ट",
    titleEn: "Teacher Transfer Step-by-step Process Checklist",
    descriptionNp: "निवेदनदेखि सहमति, निर्णय, रमाना र हाजिरीसम्मको चरणबद्ध सूची।",
    status: "upcoming"
  },
  {
    id: "of-trn-03",
    category: "transfer",
    docTypeNp: "पत्र",
    titleNp: "कार्यरत विद्यालयको सरुवा सहमति पत्र",
    titleEn: "Current School Transfer No-Objection Consent Letter",
    descriptionNp: "शिक्षक कार्यरत विद्यालय वा व्यवस्थापन समितिबाट आवश्यक सहमति।",
    status: "upcoming"
  },
  {
    id: "of-trn-04",
    category: "transfer",
    docTypeNp: "पत्र",
    titleNp: "जाने विद्यालय वा पालिकाको सहमति पत्र",
    titleEn: "Receiving School & Municipality Consent Letter",
    descriptionNp: "सरुवा भई जाने विद्यालय वा स्थानीय तहको स्वीकृति अभिलेख गर्ने पत्र।",
    status: "upcoming"
  },
  {
    id: "of-trn-05",
    category: "transfer",
    docTypeNp: "प्रमाण",
    titleNp: "रिक्त दरबन्दी तथा विषय मिलान प्रमाण",
    titleEn: "Vacant Post & Subject Matching Verification",
    descriptionNp: "जाने विद्यालयमा विषयगत रिक्त दरबन्दी रहेको प्रमाणित विवरण।",
    status: "upcoming"
  },
  {
    id: "of-trn-06",
    category: "transfer",
    docTypeNp: "निवेदन",
    titleNp: "शिक्षक सरुवा निवेदन तथा फारम",
    titleEn: "Teacher Transfer Formal Application Form",
    descriptionNp: "शिक्षकले सरुवाका लागि पेश गर्ने canonical निवेदन फारम।",
    status: "upcoming"
  },
  {
    id: "of-trn-07",
    category: "transfer",
    docTypeNp: "पत्र",
    titleNp: "सरुवा निर्णय तथा पदस्थापन पत्र",
    titleEn: "Official Teacher Transfer Decision Order Letter",
    descriptionNp: "सरुवा स्वीकृत भएपछि सम्बन्धित निकायले जारी गर्ने निर्णय पत्र।",
    status: "upcoming"
  },
  {
    id: "of-trn-08",
    category: "transfer",
    docTypeNp: "पत्र",
    titleNp: "शिक्षक सरुवा रमाना पत्र",
    titleEn: "Teacher Release & Relieving Letter (Ramana Patra)",
    descriptionNp: "सरुवा स्वीकृतिपछि विद्यालयबाट प्रदान गरिने रमाना पत्र।",
    status: "upcoming"
  },
  {
    id: "of-trn-09",
    category: "transfer",
    docTypeNp: "पत्र",
    titleNp: "सरुवापछि विद्यालय हाजिर पत्र",
    titleEn: "Reporting Letter Post Transfer at New School",
    descriptionNp: "नयाँ विद्यालयमा हाजिर भएको जानकारी दिने पत्र।",
    status: "upcoming"
  },
  {
    id: "of-trn-10",
    category: "transfer",
    docTypeNp: "चेकलिस्ट",
    titleNp: "सेवा, तलब तथा बिदा अभिलेख हस्तान्तरण",
    titleEn: "Service Book, Salary & Leave Record Handover Checklist",
    descriptionNp: "सरुवामा सेवा पुस्तिका, तलब र बिदा अभिलेख हस्तान्तरण गर्ने चेकलिस्ट।",
    status: "upcoming"
  },
  {
    id: "of-trn-11",
    category: "transfer",
    docTypeNp: "आधिकारिक गाइड",
    titleNp: "शिक्षक सरुवा कार्यविधि तथा मापदण्ड",
    titleEn: "Teacher Transfer Official Guidelines & Rules",
    descriptionNp: "प्रचलित कार्यविधि, योग्यता र प्राथमिकता एउटै verified guide मा।",
    status: "upcoming",
    badgeTextNp: "कानुनी आधार उपलब्ध"
  },

  // =========================================================================
  // 5. बढुवा (PROMOTION)
  // =========================================================================
  {
    id: "of-prm-01",
    category: "promotion",
    docTypeNp: "फारम",
    titleNp: "कार्यसम्पादन मूल्याङ्कनमा आधारित बढुवा आवेदन",
    titleEn: "Performance Evaluation Based Promotion Application Form",
    descriptionNp: "कार्यसम्पादन मूल्याङ्कनका आधारमा हुने बढुवाका लागि आधिकारिक आवेदन फाराम।",
    status: "upcoming",
    badgeTextNp: "TSC आधिकारिक नमुना"
  },
  {
    id: "of-prm-02",
    category: "promotion",
    docTypeNp: "चेकलिस्ट",
    titleNp: "आन्तरिक प्रतियोगितात्मक बढुवा चेकलिस्ट",
    titleEn: "Internal Competitive Promotion Eligibility Checklist",
    descriptionNp: "आन्तरिक प्रतियोगिताबाट बढुवाका लागि चाहिने योग्यता र कागजात सूची।",
    status: "upcoming"
  },
  {
    id: "of-prm-03",
    category: "promotion",
    docTypeNp: "प्रमाण",
    titleNp: "बढुवाका लागि सेवा अविच्छिन्नता प्रमाण",
    titleEn: "Continuous Service Certificate for Promotion",
    descriptionNp: "बढुवा आवेदनमा प्रयोग हुने शिक्षण अनुभव र निरन्तर सेवा प्रमाण।",
    status: "upcoming"
  },
  {
    id: "of-prm-04",
    category: "promotion",
    docTypeNp: "चेकलिस्ट",
    titleNp: "बढुवा योग्यता तथा तालिम प्रमाणपत्र चेकलिस्ट",
    titleEn: "Promotion Qualifications & Training Certificate List",
    descriptionNp: "शैक्षिक योग्यता, तालिम र अनुभव प्रमाणपत्र व्यवस्थित गर्ने सूची।",
    status: "upcoming"
  },
  {
    id: "of-prm-05",
    category: "promotion",
    docTypeNp: "पत्र",
    titleNp: "बढुवा सिफारिस तथा नियुक्ति पत्र",
    titleEn: "Teacher Promotion Recommendation & Appointment Order",
    descriptionNp: "बढुवा सिफारिसपछि नयाँ श्रेणी वा पदको नियुक्ति पत्र।",
    status: "upcoming"
  },
  {
    id: "of-prm-06",
    category: "promotion",
    docTypeNp: "फारम",
    titleNp: "बढुवापछि हाजिर तथा कार्यभार ग्रहण",
    titleEn: "Post Promotion Attendance & Charge Handover Form",
    descriptionNp: "बढुवा पदमा हाजिरी र जिम्मेवारी सम्हालेको अभिलेख।",
    status: "upcoming"
  },
  {
    id: "of-prm-07",
    category: "promotion",
    docTypeNp: "निवेदन",
    titleNp: "बढुवा नतिजा पुनरावलोकन निवेदन",
    titleEn: "Promotion Result Review & Appeal Application",
    descriptionNp: "बढुवा नतिजामा पुनरावलोकन वा उजुरीका लागि प्रयोग हुने निवेदन।",
    status: "upcoming"
  },
  {
    id: "of-prm-08",
    category: "promotion",
    docTypeNp: "आधिकारिक गाइड",
    titleNp: "अवकाशअघिको विशेष बढुवा गाइड",
    titleEn: "Pre-Retirement Special Promotion Guidelines",
    descriptionNp: "अवकाशअघि लागू हुन सक्ने विशेष बढुवा व्यवस्था र कागजातको मार्गदर्शन।",
    status: "upcoming"
  },

  // =========================================================================
  // 6. अवकाश तथा सेवा समाप्ति (RETIREMENT & TERMINATION)
  // =========================================================================
  {
    id: "of-ret-01",
    category: "retirement",
    docTypeNp: "चेकलिस्ट",
    titleNp: "शिक्षक अवकाश हुँदा चाहिने कागजात",
    titleEn: "Teacher Retirement Documents Required Checklist",
    descriptionNp: "सेवा अवकाश प्रक्रियामा आवश्यक कागजातको सूची।",
    status: "upcoming"
  },
  {
    id: "of-ret-02",
    category: "retirement",
    docTypeNp: "आधिकारिक गाइड",
    titleNp: "अवकाश तथा सेवा सुविधा आधिकारिक गाइड",
    titleEn: "Teacher Retirement Benefits Official Guidelines",
    descriptionNp: "निवृत्तभरण, उपदान, उपचार खर्च र पारिवारिक सुविधाको मार्गदर्शन।",
    status: "upcoming",
    badgeTextNp: "कानुनी आधार उपलब्ध"
  },
  {
    id: "of-ret-03",
    category: "retirement",
    docTypeNp: "पत्र",
    titleNp: "शिक्षक राजीनामा पत्र नमुना",
    titleEn: "Teacher Resignation Letter Template",
    descriptionNp: "शिक्षकले पदबाट राजीनामा दिँदा प्रयोग हुने पत्र।",
    status: "upcoming"
  },
  {
    id: "of-ret-04",
    category: "retirement",
    docTypeNp: "फारम",
    titleNp: "निवृत्तभरण विवरण फाराम",
    titleEn: "Pension Entitlement Declaration Form",
    descriptionNp: "अवकाशअघि निवृत्तभरण अधिकारपत्रका लागि पेश गर्ने विवरण फाराम।",
    status: "upcoming"
  },
  {
    id: "of-ret-05",
    category: "retirement",
    docTypeNp: "चेकलिस्ट",
    titleNp: "उपदान दाबी कागजात चेकलिस्ट",
    titleEn: "Teacher Gratuity Claim Documents Checklist",
    descriptionNp: "निवृत्तभरण अवधि नपुगेको अवस्थामा उपदानका लागि चाहिने कागजात।",
    status: "upcoming"
  },
  {
    id: "of-ret-06",
    category: "retirement",
    docTypeNp: "चेकलिस्ट",
    titleNp: "उपचार खर्च दाबी चेकलिस्ट",
    titleEn: "Medical Expenses Claim Documents Checklist",
    descriptionNp: "सेवा अवधिमा उपचार खर्च दाबीका लागि आवश्यक कागजात सूची।",
    status: "upcoming"
  },
  {
    id: "of-ret-07",
    category: "retirement",
    docTypeNp: "प्रमाणपत्र",
    titleNp: "बरबुझारथ तथा No-Dues प्रमाणपत्र",
    titleEn: "Property & Materials Handover No-Dues Certificate",
    descriptionNp: "अवकाश वा सेवा समाप्तिमा जिम्मेवारी र सामग्री बुझाएको प्रमाण।",
    status: "upcoming"
  },
  {
    id: "of-ret-08",
    category: "retirement",
    docTypeNp: "विवरण",
    titleNp: "सेवा अवधि, तलब तथा बिदा प्रमाणित विवरण",
    titleEn: "Service Duration, Salary & Leave Verification Summary",
    descriptionNp: "निवृत्तभरण वा उपदानका लागि सेवा अभिलेख प्रमाणित गर्ने विवरण।",
    status: "upcoming"
  },
  {
    id: "of-ret-09",
    category: "retirement",
    docTypeNp: "सिफारिस",
    titleNp: "निवृत्तभरण फाराम पठाउने सिफारिस पत्र",
    titleEn: "Pension File Submission Recommendation Letter",
    descriptionNp: "विद्यालयबाट सम्बन्धित निकायमा निवृत्तभरण कागजात पठाउने पत्र।",
    status: "upcoming"
  },
  {
    id: "of-ret-10",
    category: "retirement",
    docTypeNp: "फारम",
    titleNp: "पारिवारिक निवृत्तभरण फाराम",
    titleEn: "Family Pension Claim Application Form",
    descriptionNp: "मृत शिक्षकका हकवालाले पारिवारिक निवृत्तभरणका लागि भर्ने फाराम।",
    status: "upcoming"
  },
  {
    id: "of-ret-11",
    category: "retirement",
    docTypeNp: "चेकलिस्ट",
    titleNp: "मृत्यु, नाता तथा हकवाला कागजात चेकलिस्ट",
    titleEn: "Deceased Teacher Family Heir Documents Checklist",
    descriptionNp: "मृत्यु दर्ता, नाता प्रमाण र इच्छाइएको व्यक्ति विवरणको सूची।",
    status: "upcoming"
  },
  {
    id: "of-ret-12",
    category: "retirement",
    docTypeNp: "पत्र",
    titleNp: "राजीनामा स्वीकृति तथा सेवा समाप्ति पत्र",
    titleEn: "Resignation Acceptance & Service Termination Order",
    descriptionNp: "राजीनामा स्वीकृत भएपछि जारी हुने सेवा समाप्ति अभिलेख।",
    status: "upcoming"
  },

  // =========================================================================
  // 7. विद्यालय प्रशासन (SCHOOL ADMINISTRATION)
  // =========================================================================
  {
    id: "of-adm-01",
    category: "school_admin",
    docTypeNp: "चेकलिस्ट",
    titleNp: "IEMIS अद्यावधिक तथा सत्यापन चेकलिस्ट",
    titleEn: "School IEMIS Data Update & Verification Checklist",
    descriptionNp: "विद्यार्थी र विद्यालय विवरण अद्यावधिक तथा प्रमाणित गर्ने चरणहरू।",
    status: "upcoming",
    badgeTextNp: "CEHRD आधिकारिक आधार"
  },
  {
    id: "of-adm-02",
    category: "school_admin",
    docTypeNp: "फारम",
    titleNp: "विद्यार्थी भर्ना तथा स्थानान्तरण फारम",
    titleEn: "Student Admission & School Transfer Form",
    descriptionNp: "भर्ना, विद्यालय परिवर्तन र विद्यार्थी अभिलेख हस्तान्तरणका नमुना।",
    status: "upcoming"
  },
  {
    id: "of-adm-03",
    category: "school_admin",
    docTypeNp: "प्रमाणपत्र",
    titleNp: "चरित्र प्रमाणपत्र तथा स्थानान्तरण प्रमाणपत्र",
    titleEn: "Character Certificate & Transfer Certificate (TC) Format",
    descriptionNp: "विद्यार्थीलाई विद्यालय छोड्दा उपलब्ध गराउने प्रमाणपत्र नमुना।",
    status: "upcoming"
  },
  {
    id: "of-adm-04",
    category: "school_admin",
    docTypeNp: "अभिलेख",
    titleNp: "छात्रवृत्ति छनोट तथा वितरण अभिलेख",
    titleEn: "Student Scholarship Selection & Distribution Record",
    descriptionNp: "छात्रवृत्ति आवेदन, छनोट, वितरण र भरपाई व्यवस्थित गर्ने package।",
    status: "upcoming"
  },
  {
    id: "of-adm-05",
    category: "school_admin",
    docTypeNp: "अभिलेख",
    titleNp: "पाठ्यपुस्तक माग तथा वितरण अभिलेख",
    titleEn: "Textbook Requisition & Student Distribution Record",
    descriptionNp: "पाठ्यपुस्तक आवश्यक संख्या, प्राप्ति र विद्यार्थी वितरण अभिलेख।",
    status: "upcoming"
  },
  {
    id: "of-adm-06",
    category: "school_admin",
    docTypeNp: "रजिस्टर",
    titleNp: "शिक्षक हाजिरी तथा बिदा रजिस्टर",
    titleEn: "Teacher Daily Attendance & Approved Leave Register",
    descriptionNp: "शिक्षकको दैनिक हाजिरी र स्वीकृत बिदा व्यवस्थित राख्ने रजिस्टर।",
    status: "upcoming"
  },
  {
    id: "of-adm-07",
    category: "school_admin",
    docTypeNp: "फारम",
    titleNp: "विद्यालय तलब माग तथा Payroll Verification",
    titleEn: "School Staff Payroll Verification & Salary Claim Form",
    descriptionNp: "तलब माग, ग्रेड, भत्ता र कर्मचारी विवरण जाँच गर्ने package।",
    status: "upcoming"
  },
  {
    id: "of-adm-08",
    category: "school_admin",
    docTypeNp: "योजना",
    titleNp: "विद्यालय सुधार योजना (SIP) नमुना",
    titleEn: "School Improvement Plan (SIP) Document Template",
    descriptionNp: "विद्यालयको प्राथमिकता, लक्ष्य, क्रियाकलाप र बजेट समेट्ने योजना।",
    status: "upcoming"
  },
  {
    id: "of-adm-09",
    category: "school_admin",
    docTypeNp: "योजना",
    titleNp: "वार्षिक शैक्षिक योजना तथा बजेट",
    titleEn: "Annual Academic Master Calendar & Budget Plan",
    descriptionNp: "शैक्षिक वर्षका कार्यक्रम, जिम्मेवारी, समय र बजेटको template।",
    status: "upcoming"
  },
  {
    id: "of-adm-10",
    category: "school_admin",
    docTypeNp: "माइन्युट",
    titleNp: "विद्यालय व्यवस्थापन समिति बैठक माइन्युट",
    titleEn: "School Management Committee (SMC) Meeting Minutes",
    descriptionNp: "व्यवस्थापन समितिको बैठक निर्णय अभिलेख गर्ने नमुना।",
    status: "upcoming"
  },
  {
    id: "of-adm-11",
    category: "school_admin",
    docTypeNp: "माइन्युट",
    titleNp: "शिक्षक-अभिभावक संघ बैठक माइन्युट",
    titleEn: "Parent Teacher Association (PTA) Meeting Minutes",
    descriptionNp: "PTA बैठकका छलफल र निर्णय अभिलेख गर्ने नमुना।",
    status: "upcoming"
  },
  {
    id: "of-adm-12",
    category: "school_admin",
    docTypeNp: "चेकलिस्ट",
    titleNp: "सामाजिक परीक्षण तथा School Report Card चेकलिस्ट",
    titleEn: "Social Audit & School Report Card Compliance List",
    descriptionNp: "विद्यालयको सार्वजनिक उत्तरदायित्व र सामाजिक परीक्षणका कागजात।",
    status: "upcoming"
  },
  {
    id: "of-adm-13",
    category: "school_admin",
    docTypeNp: "चेकलिस्ट",
    titleNp: "विद्यालय लेखापरीक्षण कागजात चेकलिस्ट",
    titleEn: "School Annual Audit Preparation Documents List",
    descriptionNp: "आम्दानी, खर्च, भौचर, बैंक र अनुदान अभिलेख audit का लागि तयार गर्ने सूची।",
    status: "upcoming"
  },
  {
    id: "of-adm-14",
    category: "school_admin",
    docTypeNp: "रजिस्टर",
    titleNp: "जिन्सी, खरिद तथा बरबुझारथ रजिस्टर",
    titleEn: "School Inventory, Procurement & Property Register",
    descriptionNp: "विद्यालय सम्पत्ति, खरिद, दाखिला र जिम्मेवारी हस्तान्तरणका अभिलेख।",
    status: "upcoming"
  },
  {
    id: "of-adm-15",
    category: "school_admin",
    docTypeNp: "प्रतिवेदन",
    titleNp: "अनुदान माग तथा प्रगति प्रतिवेदन",
    titleEn: "School Grant Application & Completion Progress Report",
    descriptionNp: "अनुदान माग, कार्यान्वयन प्रगति र completion report का नमुना।",
    status: "upcoming"
  },
  {
    id: "of-adm-16",
    category: "school_admin",
    docTypeNp: "Directory",
    titleNp: "शिक्षा विकास तथा समन्वय इकाइ विवरण",
    titleEn: "EDCU 77 District Contact Directory",
    descriptionNp: "७७ जिल्लाका शिक्षा विकास तथा समन्वय इकाइको सम्पर्क निर्देशिका।",
    status: "available",
    downloadSlug: "edcu-77-district-directory",
    previewTemplateNp: "नेपालका ७७ जिल्लाका शिक्षा विकास तथा समन्वय इकाइ (EDCU) कार्यालय प्रमुख, फोन र इमेल ठेगाना।"
  }
];
