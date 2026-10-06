export interface ShikshakNirdeshikaItem {
  id: string;
  gradeLevelNp: string;
  gradeLevelEn: string;
  categoryGroup: 'primary' | 'lower_sec' | 'secondary' | 'higher_sec';
  subjectNp: string;
  subjectEn: string;
  publisherNp: string;
  curriculumYearNp: string;
  pdfSizeMb: string;
  totalPages: number;
  descriptionNp: string;
  downloadUrl: string;
  keyFeaturesNp: string[];
}

export const SHIKSHAK_NIRDESHIKA_DATA: ShikshakNirdeshikaItem[] = [
  {
    id: "sn-g10-math",
    gradeLevelNp: "कक्षा १० (SEE)",
    gradeLevelEn: "Class 10 (SEE)",
    categoryGroup: "secondary",
    subjectNp: "अनिवार्य गणित (Compulsory Mathematics)",
    subjectEn: "Compulsory Mathematics",
    publisherNp: "नेपाल सरकार, पाठ्यक्रम विकास केन्द्र (CDC)",
    curriculumYearNp: "२०८० (नयाँ पाठ्यक्रम)",
    pdfSizeMb: "८.४ MB",
    totalPages: 248,
    descriptionNp: "कक्षा १० को गणित विषयको नयाँ पाठ्यक्रम अनुसार प्रत्येक पाठको सिकाइ सहजीकरण क्रियाकलाप, उत्तर कुञ्जी र नमुना प्रश्नपत्र समावेश गरिएको आधिकारिक निर्देशिका।",
    downloadUrl: "https://moecdc.gov.np/",
    keyFeaturesNp: [
      "पाठगत सिकाइ उपलब्धि तथा समय आवन्तन तालिका",
      "सम्भाव्य गणितीय क्रियाकलाप र सामग्री निर्माण",
      "अभ्यासका समस्याहरूको हल तथा उत्तर कुञ्जी",
      "निर्माणात्मक तथा साङ्गीतिक मूल्याङ्कन रुब्रिक्स"
    ],
  },
  {
    id: "sn-g10-science",
    gradeLevelNp: "कक्षा १० (SEE)",
    gradeLevelEn: "Class 10 (SEE)",
    categoryGroup: "secondary",
    subjectNp: "विज्ञान तथा प्रविधि (Science & Technology)",
    subjectEn: "Science & Technology",
    publisherNp: "नेपाल सरकार, पाठ्यक्रम विकास केन्द्र (CDC)",
    curriculumYearNp: "२०८० (नयाँ पाठ्यक्रम)",
    pdfSizeMb: "१०.२ MB",
    totalPages: 280,
    descriptionNp: "विज्ञान प्रयोगशाला प्रयोग, डिजिटल सहजीकरण, परियोजना कार्य र भौतिक, रसायन, जीव तथा खगोल विज्ञानका पाठगत सहजीकरण विधिहरू।",
    downloadUrl: "https://moecdc.gov.np/",
    keyFeaturesNp: [
      "कक्षाकोठा र प्रयोगशालामा गरिने प्रयोग विधि",
      "कम लागतका शैक्षिक सामग्री निर्माण प्रविधि",
      "२५ अङ्कको प्रायोगिक मूल्याङ्कन अभिलेख ढाँचा",
      "एकाईगत नमुना विशिष्टीकरण तालिका र प्रश्नहरू"
    ],
  },
  {
    id: "sn-g10-english",
    gradeLevelNp: "कक्षा १० (SEE)",
    gradeLevelEn: "Class 10 (SEE)",
    categoryGroup: "secondary",
    subjectNp: "अनिवार्य अङ्ग्रेजी (Compulsory English)",
    subjectEn: "Compulsory English",
    publisherNp: "नेपाल सरकार, पाठ्यक्रम विकास केन्द्र (CDC)",
    curriculumYearNp: "२०८० (नयाँ पाठ्यक्रम)",
    pdfSizeMb: "७.८ MB",
    totalPages: 210,
    descriptionNp: "English Language Teaching (ELT) guidelines, listening/speaking test scripts, reading comprehension solutions, and writing rubrics for Grade 10.",
    downloadUrl: "https://moecdc.gov.np/",
    keyFeaturesNp: [
      "Listening script & Speaking test evaluation guidelines",
      "Grammar & Cloze test teaching strategies",
      "Guided & Free writing scoring rubrics",
      "Unit-wise Lesson planning & Learning outcomes"
    ],
  },
  {
    id: "sn-g10-nepali",
    gradeLevelNp: "कक्षा १० (SEE)",
    gradeLevelEn: "Class 10 (SEE)",
    categoryGroup: "secondary",
    subjectNp: "अनिवार्य नेपाली (Compulsory Nepali)",
    subjectEn: "Compulsory Nepali",
    publisherNp: "नेपाल सरकार, पाठ्यक्रम विकास केन्द्र (CDC)",
    curriculumYearNp: "२०८० (नयाँ पाठ्यक्रम)",
    pdfSizeMb: "८.१ MB",
    totalPages: 225,
    descriptionNp: "नेपाली व्याकरण शिक्षण प्रविधि, साहित्यिक पाठहरूको शिक्षण सहजीकरण, सिर्जनात्मक लेखन र बोध-अभिव्यक्ति अभ्यास सहजीकरण।",
    downloadUrl: "https://moecdc.gov.np/",
    keyFeaturesNp: [
      "कविता, कथा, निबन्ध र नाटक शिक्षणका चरणहरू",
      "व्याकरण (पदवर्ग, कारक, समास) सहजीकरण विधि",
      "श्रवण र बोलाइ कार्यको २५ अङ्क आन्तरिक मूल्याङ्कन",
      "सिर्जनात्मक लेखन सुधार टिप्पणी ढाँचा"
    ],
  },
  {
    id: "sn-g8-math",
    gradeLevelNp: "कक्षा ८ (आधारभूत)",
    gradeLevelEn: "Class 8 (BLE)",
    categoryGroup: "lower_sec",
    subjectNp: "गणित (Mathematics Grade 8)",
    subjectEn: "Mathematics Grade 8",
    publisherNp: "नेपाल सरकार, पाठ्यक्रम विकास केन्द्र (CDC)",
    curriculumYearNp: "२०७९ (आधारभूत तह)",
    pdfSizeMb: "६.५ MB",
    totalPages: 180,
    descriptionNp: "आधारभूत तह कक्षा ८ को गणित शिक्षणलाई व्यवहारिक र बालकेन्द्रित बनाउन तयार पारिएको आधिकारिक शिक्षक निर्देशिका।",
    downloadUrl: "https://moecdc.gov.np/",
    keyFeaturesNp: [
      "चित्र र खेल विधिबाट गणित शिक्षण",
      "बीजगणित र ज्यामितिका व्यवहारिक प्रयोग",
      "निरन्तर विद्यार्थी मूल्याङ्कन (CAS) फारम",
      "स्थानीय सामाग्री प्रयोग गरी गणित शिक्षण"
    ],
  },
  {
    id: "sn-g8-social",
    gradeLevelNp: "कक्षा ८ (आधारभूत)",
    gradeLevelEn: "Class 8 (BLE)",
    categoryGroup: "lower_sec",
    subjectNp: "सामाजिक अध्ययन तथा मानवमूल्य शिक्षा",
    subjectEn: "Social Studies & Human Value Education",
    publisherNp: "नेपाल सरकार, पाठ्यक्रम विकास केन्द्र (CDC)",
    curriculumYearNp: "२०७९ (आधारभूत तह)",
    pdfSizeMb: "७.१ MB",
    totalPages: 195,
    descriptionNp: "हाम्रो समुदाय, भूगोल, इतिहास, नागरिक चेतना र नैतिक मूल्य शिक्षाको प्रभावकारी शिक्षण सहजीकरण मार्गदर्शन।",
    downloadUrl: "https://moecdc.gov.np/",
    keyFeaturesNp: [
      "नागरिक कर्तव्य र मूल्य शिक्षा सहजीकरण",
      "सामुदायिक खोज तथा फिल्ड भिजिट योजना",
      "नक्सांकन र ऐतिहासिक घटनाक्रम शिक्षण",
      "परियोजना कार्य मूल्याङ्कन रुब्रिक्स"
    ],
  },
  {
    id: "sn-g12-physics",
    gradeLevelNp: "कक्षा १२ (NEB)",
    gradeLevelEn: "Class 12 (NEB)",
    categoryGroup: "higher_sec",
    subjectNp: "भौतिक शास्त्र (Physics)",
    subjectEn: "Physics Grade 12",
    publisherNp: "नेपाल सरकार, पाठ्यक्रम विकास केन्द्र (CDC)",
    curriculumYearNp: "२०७८ (NEB)",
    pdfSizeMb: "९.६ MB",
    totalPages: 310,
    descriptionNp: "कक्षा १२ भौतिक शास्त्र विषयको प्रयोगात्मक परीक्षण, न्यूमेरिकल समस्या समाधान र सैद्धान्तिक अवधारणा शिक्षण निर्देशिका।",
    downloadUrl: "https://moecdc.gov.np/",
    keyFeaturesNp: [
      "Physics Practical Experiments & Viva Guides",
      "Numerical Problem Solving Strategies",
      "75 Marks Theory + 25 Marks Practical Assessment",
      "Unit-wise Teaching Hours & Micro-syllabus"
    ],
  },
  {
    id: "sn-g5-integrated",
    gradeLevelNp: "कक्षा ५ (प्राथमिक तह)",
    gradeLevelEn: "Class 5 (Primary)",
    categoryGroup: "primary",
    subjectNp: "एकीकृत पाठ्यक्रम (Integrated Curriculum - गणित, नेपाली, सेरोफेरो)",
    subjectEn: "Integrated Curriculum Grade 5",
    publisherNp: "नेपाल सरकार, पाठ्यक्रम विकास केन्द्र (CDC)",
    curriculumYearNp: "२०७८ (एकीकृत पाठ्यक्रम)",
    pdfSizeMb: "११.५ MB",
    totalPages: 320,
    descriptionNp: "प्राथमिक तह कक्षा ४-५ को एकीकृत विषयवस्तु, विषयगत अन्तरसम्बन्ध र निरन्तर विद्यार्थी मूल्याङ्कन (CAS) निर्देशिका।",
    downloadUrl: "https://moecdc.gov.np/",
    keyFeaturesNp: [
      "विषयगत एकीकरण (Theme-based Teaching)",
      "बालकेन्द्रित खेल तथा परियोजना गतिविधि",
      "पोर्टफोलियो निर्माण र ग्रेडिङ प्रणाली",
      "कार्यपत्र (Worksheet) प्रयोग र पृष्ठपोषण"
    ],
  }
];

export const CDC_USAGE_GUIDELINES = [
  {
    stepNp: "१",
    titleNp: "वार्षिक तथा एकाई योजना निर्माण",
    descNp: "निर्देशिकामा दिइएको पाठगत घण्टा (Credit Hours) अनुसार आफ्नो शैक्षिक सत्रको वार्षिक र एकाई योजना तयार गर्नुहोस्।",
  },
  {
    stepNp: "२",
    titleNp: "सिकाइ सहजीकरण चरणहरू",
    descNp: "प्रवेश, प्रस्तुतीकरण, छलफल र निष्कर्षका ४ चरणहरू अपनाई बालकेन्द्रित कक्षा सञ्चालन गर्नुहोस्।",
  },
  {
    stepNp: "३",
    titleNp: "स्थानीय शैक्षिक सामग्री प्रयोग",
    descNp: "कम लागत वा शून्य लागतमा बन्ने स्थानीय सामग्री प्रयोग गरी प्रयोगप्रविधिक शिक्षण गराउनुहोस्।",
  },
  {
    stepNp: "४",
    titleNp: "निरन्तर मूल्याङ्कन र पृष्ठपोषण (CAS)",
    descNp: "प्रयोगात्मक, उपस्थिति र परियोजना कार्यको अभिलेख राखी कमजोर विद्यार्थीलाई तत्काल सुधारात्मक शिक्षण गर्नुहोस्।",
  }
];
