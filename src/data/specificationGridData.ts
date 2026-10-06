export interface SpecificationGridItem {
  id: string;
  classLevelNp: string;
  classLevelEn: string;
  levelCategory: 'see' | 'neb12' | 'class8' | 'tsc';
  subjectNp: string;
  subjectEn: string;
  curriculumYearNp: string;
  fullMarks: number;
  passMarks: number;
  examTimeNp: string;
  cognitiveWeight: {
    knowledgePct: number; // ज्ञान
    understandingPct: number; // बोध
    applicationPct: number; // प्रयोग
    higherAbilityPct: number; // उच्च दक्षता
  };
  questionFormat: {
    mcqCount: number; // १ अङ्कका बहुवैकल्पिक
    veryShortCount: number; // १ अङ्कका अति छोटो
    shortCount: number; // ४/५ अङ्कका छोटो उत्तर
    longCount: number; // ८/१० अङ्कका लामो उत्तर
  };
  unitBreakdown: {
    unitNo: string;
    unitTitleNp: string;
    weightMarks: number;
    questionTypesNp: string;
  }[];
  instructionsNp: string;
}

export const SPECIFICATION_GRIDS_DATA: SpecificationGridItem[] = [
  {
    id: "grid-see-math",
    classLevelNp: "कक्षा १० (SEE)",
    classLevelEn: "Class 10 (SEE)",
    levelCategory: "see",
    subjectNp: "अनिवार्य गणित (Compulsory Mathematics)",
    subjectEn: "Compulsory Mathematics",
    curriculumYearNp: "२०८० (नयाँ पाठ्यक्रम)",
    fullMarks: 75,
    passMarks: 27,
    examTimeNp: "२:१५ घण्टा",
    cognitiveWeight: {
      knowledgePct: 20,
      understandingPct: 30,
      applicationPct: 30,
      higherAbilityPct: 20,
    },
    questionFormat: {
      mcqCount: 6,
      veryShortCount: 6,
      shortCount: 8,
      longCount: 3,
    },
    unitBreakdown: [
      { unitNo: "१", unitTitleNp: "समूह र चक्रवृद्धि ब्याज (Sets & Compound Interest)", weightMarks: 12, questionTypesNp: "१ अति छोटो + २ छोटो प्रश्न" },
      { unitNo: "२", unitTitleNp: "मुद्रा विनिमय र घरखाता (Currency & Household Arithmetic)", weightMarks: 8, questionTypesNp: "१ बहुवैकल्पिक + १ छोटो उत्तर" },
      { unitNo: "३", unitTitleNp: "क्षेत्रमिति तथा आयतन (Mensuration & Geometry)", weightMarks: 16, questionTypesNp: "२ छोटो + १ लामो उत्तर प्रश्न" },
      { unitNo: "४", unitTitleNp: "बीजगणित (Algebra - Equations & Indices)", weightMarks: 18, questionTypesNp: "२ बहुवैकल्पिक + २ छोटो + १ उच्च दक्षता" },
      { unitNo: "५", unitTitleNp: "ज्यामिति तथा त्रिकोणमिति (Geometry & Trigonometry)", weightMarks: 13, questionTypesNp: "१ साध्य प्रमाण + १ रचना" },
      { unitNo: "६", unitTitleNp: "सांख्यिकी र सम्भाव्यता (Statistics & Probability)", weightMarks: 8, questionTypesNp: "१ मध्यक/मध्यका + १ सम्भाव्यता" },
    ],
    instructionsNp: "प्रयोगशाला तथा आन्तरिक मूल्याङ्कन २५ अङ्क विद्यालयस्तरबाटै हुनेछ। सैद्धान्तिक परीक्षामा अनिवार्य २७ अङ्क ल्याउनुपर्छ।",
  },
  {
    id: "grid-see-science",
    classLevelNp: "कक्षा १० (SEE)",
    classLevelEn: "Class 10 (SEE)",
    levelCategory: "see",
    subjectNp: "विज्ञान तथा प्रविधि (Science & Technology)",
    subjectEn: "Science & Technology",
    curriculumYearNp: "२०८० (नयाँ पाठ्यक्रम)",
    fullMarks: 75,
    passMarks: 27,
    examTimeNp: "२:१५ घण्टा",
    cognitiveWeight: {
      knowledgePct: 20,
      understandingPct: 30,
      applicationPct: 30,
      higherAbilityPct: 20,
    },
    questionFormat: {
      mcqCount: 10,
      veryShortCount: 9,
      shortCount: 8,
      longCount: 2,
    },
    unitBreakdown: [
      { unitNo: "१", unitTitleNp: "भौतिक विज्ञान (Physics - Mechanics, Energy, Optics)", weightMarks: 24, questionTypesNp: "३ MCQ + ३ छोटो + १ चित्र/चित्रण" },
      { unitNo: "२", unitTitleNp: "रसायन विज्ञान (Chemistry - Periodic Table, Reactions)", weightMarks: 20, questionTypesNp: "३ MCQ + ३ अति छोटो + २ छोटो" },
      { unitNo: "३", unitTitleNp: "जीव विज्ञान (Biology - Life Processes & Genetics)", weightMarks: 21, questionTypesNp: "३ MCQ + २ छोटो + १ लामो प्रश्न" },
      { unitNo: "४", unitTitleNp: "भू-तथा खगोल विज्ञान (Earth & Space Science)", weightMarks: 10, questionTypesNp: "१ MCQ + २ छोटो उत्तर" },
    ],
    instructionsNp: "चित्रात्मक र चित्रसहित उत्तर दिनुपर्ने प्रश्नहरू अनिवार्य समावेश गरिएका छन्। प्रायोगिक परीक्षण २५ अङ्क अलग हुन्छ।",
  },
  {
    id: "grid-see-english",
    classLevelNp: "कक्षा १० (SEE)",
    classLevelEn: "Class 10 (SEE)",
    levelCategory: "see",
    subjectNp: "अनिवार्य अङ्ग्रेजी (Compulsory English)",
    subjectEn: "Compulsory English",
    curriculumYearNp: "२०८० (नयाँ पाठ्यक्रम)",
    fullMarks: 75,
    passMarks: 27,
    examTimeNp: "२:१५ घण्टा",
    cognitiveWeight: {
      knowledgePct: 15,
      understandingPct: 35,
      applicationPct: 30,
      higherAbilityPct: 20,
    },
    questionFormat: {
      mcqCount: 10,
      veryShortCount: 10,
      shortCount: 8,
      longCount: 2,
    },
    unitBreakdown: [
      { unitNo: "१", unitTitleNp: "Reading Comprehension I & II (Seen Texts)", weightMarks: 15, questionTypesNp: "True/False, Fill in Blanks, Short QA" },
      { unitNo: "२", unitTitleNp: "Reading Comprehension III & IV (Unseen Texts)", weightMarks: 25, questionTypesNp: "Vocabulary, Multiple Choice, Critical QA" },
      { unitNo: "३", unitTitleNp: "Guided Writing (Letter, Essay, Dialogue, News Report)", weightMarks: 12, questionTypesNp: "3 Guided Writing Prompts" },
      { unitNo: "४", unitTitleNp: "Free Writing (Opinion Essay, Story Completion)", weightMarks: 13, questionTypesNp: "1 Long Free Essay Writing" },
      { unitNo: "५", unitTitleNp: "Grammar & Structure (Tense, Voice, Reported Speech)", weightMarks: 10, questionTypesNp: "Transformation & Cloze Test" },
    ],
    instructionsNp: "Listening & Speaking internal assessment carries 25 marks conducted by school.",
  },
  {
    id: "grid-see-nepali",
    classLevelNp: "कक्षा १० (SEE)",
    classLevelEn: "Class 10 (SEE)",
    levelCategory: "see",
    subjectNp: "अनिवार्य नेपाली (Compulsory Nepali)",
    subjectEn: "Compulsory Nepali",
    curriculumYearNp: "२०८० (नयाँ पाठ्यक्रम)",
    fullMarks: 75,
    passMarks: 27,
    examTimeNp: "२:१५ घण्टा",
    cognitiveWeight: {
      knowledgePct: 20,
      understandingPct: 35,
      applicationPct: 25,
      higherAbilityPct: 20,
    },
    questionFormat: {
      mcqCount: 5,
      veryShortCount: 8,
      shortCount: 6,
      longCount: 2,
    },
    unitBreakdown: [
      { unitNo: "१", unitTitleNp: "शब्दवर्ग, पदवर्ग र शब्द निर्माण (Grammar)", weightMarks: 12, questionTypesNp: "पदवर्ग, उपसर्ग, प्रत्यय, समास" },
      { unitNo: "२", unitTitleNp: "बोद्ध र अभिव्यक्ति (Reading Comprehension)", weightMarks: 18, questionTypesNp: "गद्यांश प्रश्नोत्तर, सारलेखन" },
      { unitNo: "३", unitTitleNp: "साहित्यिक पाठहरू (कविता, कथा, निबन्ध, नाटक)", weightMarks: 25, questionTypesNp: "व्याख्या, समीक्षात्मक प्रश्न" },
      { unitNo: "४", unitTitleNp: "सिर्जनात्मक लेखन (पत्र, निवेदन, निबन्ध)", weightMarks: 20, questionTypesNp: "१ पत्र/निवेदन + १ लामो निबन्ध" },
    ],
    instructionsNp: "प्रायोगिक २४ अङ्क + १ अङ्क उपस्थिति गरी २५ अङ्क आन्तरिक मूल्याङ्कन निर्धारण गरिएको छ।",
  },
  {
    id: "grid-neb-physics",
    classLevelNp: "कक्षा १२ (NEB)",
    classLevelEn: "Class 12 (NEB)",
    levelCategory: "neb12",
    subjectNp: "भौतिक शास्त्र (Physics)",
    subjectEn: "Physics Grade 12",
    curriculumYearNp: "२०८० (NEB ग्रेड १२)",
    fullMarks: 75,
    passMarks: 27,
    examTimeNp: "३:०० घण्टा",
    cognitiveWeight: {
      knowledgePct: 20,
      understandingPct: 30,
      applicationPct: 30,
      higherAbilityPct: 20,
    },
    questionFormat: {
      mcqCount: 11,
      veryShortCount: 0,
      shortCount: 8,
      longCount: 3,
    },
    unitBreakdown: [
      { unitNo: "१", unitTitleNp: "Mechanics (Rotational Dynamics, SHM, Fluid Dynamics)", weightMarks: 20, questionTypesNp: "3 MCQs + 2 Short + 1 Long Numerical" },
      { unitNo: "२", unitTitleNp: "Heat & Thermodynamics (First & Second Laws, Heat Transfer)", weightMarks: 12, questionTypesNp: "2 MCQs + 1 Short + 1 Derivation" },
      { unitNo: "३", unitTitleNp: "Wave & Optics (Interference, Diffraction, Wave Motion)", weightMarks: 14, questionTypesNp: "2 MCQs + 2 Short QA" },
      { unitNo: "४", unitTitleNp: "Electricity & Magnetism (DC Circuits, Magnetic Effect, AC)", weightMarks: 18, questionTypesNp: "2 MCQs + 2 Short + 1 Long" },
      { unitNo: "५", unitTitleNp: "Modern Physics (Photons, Semiconductor, Radioactivity)", weightMarks: 11, questionTypesNp: "2 MCQs + 1 Short + 1 Numerical" },
    ],
    instructionsNp: "११ बहुवैकल्पिक प्रश्न (MCQ), ८ छोटो प्रश्न (५ अङ्क) र ३ लामो प्रश्न (८ अङ्क) गरी ७५ अङ्क निर्धारण।",
  },
  {
    id: "grid-neb-account",
    classLevelNp: "कक्षा १२ (NEB)",
    classLevelEn: "Class 12 (NEB)",
    levelCategory: "neb12",
    subjectNp: "लेखाविधि (Accountancy)",
    subjectEn: "Accountancy Grade 12",
    curriculumYearNp: "२०८० (NEB ग्रेड १२)",
    fullMarks: 75,
    passMarks: 27,
    examTimeNp: "३:०० घण्टा",
    cognitiveWeight: {
      knowledgePct: 15,
      understandingPct: 30,
      applicationPct: 35,
      higherAbilityPct: 20,
    },
    questionFormat: {
      mcqCount: 11,
      veryShortCount: 0,
      shortCount: 8,
      longCount: 3,
    },
    unitBreakdown: [
      { unitNo: "१", unitTitleNp: "Company Board & Share Capital (Accounting for Shares)", weightMarks: 18, questionTypesNp: "Journal Entries for Issue & Forfeiture" },
      { unitNo: "२", unitTitleNp: "Final Accounts of Company (NAS / NFRS Format)", weightMarks: 16, questionTypesNp: "Statement of Profit or Loss & Balance Sheet" },
      { unitNo: "३", unitTitleNp: "Cost Accounting & Ratio Analysis", weightMarks: 15, questionTypesNp: "Cost Sheet, Inventory Valuation & Ratios" },
      { unitNo: "४", unitTitleNp: "Cash Flow Statement (NAS 07)", weightMarks: 14, questionTypesNp: "Operating, Investing & Financing Cash Flow" },
      { unitNo: "५", unitTitleNp: "Accounting for Labour & Material", weightMarks: 12, questionTypesNp: "Stores Ledger & Payroll Accounting" },
    ],
    instructionsNp: "सैद्धान्तिक ७५ अङ्क र २५ अङ्क विद्यालयीय प्रोजेक्ट वर्क/आन्तरिक मूल्याङ्कन।",
  },
  {
    id: "grid-class8-math",
    classLevelNp: "कक्षा ८ (आधारभूत)",
    classLevelEn: "Class 8 (BLE)",
    levelCategory: "class8",
    subjectNp: "गणित (Mathematics Grade 8)",
    subjectEn: "Mathematics Grade 8",
    curriculumYearNp: "२०८० (स्थानीय परीक्षा)",
    fullMarks: 50,
    passMarks: 18,
    examTimeNp: "२:०० घण्टा",
    cognitiveWeight: {
      knowledgePct: 25,
      understandingPct: 35,
      applicationPct: 25,
      higherAbilityPct: 15,
    },
    questionFormat: {
      mcqCount: 10,
      veryShortCount: 5,
      shortCount: 5,
      longCount: 2,
    },
    unitBreakdown: [
      { unitNo: "१", unitTitleNp: "संख्या ज्ञान र बीजगणित (Numbers & Algebra)", weightMarks: 18, questionTypesNp: "गुणाङ्क, सरलीकरण र समीकरण" },
      { unitNo: "२", unitTitleNp: "ज्यामिति र नाप (Geometry & Measurement)", weightMarks: 16, questionTypesNp: "कोण, त्रिभुज र क्षेत्रफल" },
      { unitNo: "३", unitTitleNp: "अंकगणित (Arithmetic - Profit Loss, Interest)", weightMarks: 10, questionTypesNp: "नाफा नोक्सान र साधारण ब्याज" },
      { unitNo: "४", unitTitleNp: "तथ्याङ्क (Statistics)", weightMarks: 6, questionTypesNp: "स्तम्भचित्र र मध्यक" },
    ],
    instructionsNp: "पालिका स्तरीय परीक्षा (BLE) मा ५० अङ्कको लिखित र ५० अङ्कको निरन्तर आन्तरिक मूल्याङ्कन हुन्छ।",
  },
  {
    id: "grid-tsc-primary-p1",
    classLevelNp: "शिक्षक सेवा (TSC)",
    classLevelEn: "TSC Exam",
    levelCategory: "tsc",
    subjectNp: "प्राथमिक तह प्रथम पत्र (General Examination)",
    subjectEn: "Primary Level Paper 1",
    curriculumYearNp: "२०८०/२०८१ (TSC)",
    fullMarks: 100,
    passMarks: 50,
    examTimeNp: "१:०० घण्टा",
    cognitiveWeight: {
      knowledgePct: 30,
      understandingPct: 40,
      applicationPct: 20,
      higherAbilityPct: 10,
    },
    questionFormat: {
      mcqCount: 50,
      veryShortCount: 0,
      shortCount: 0,
      longCount: 0,
    },
    unitBreakdown: [
      { unitNo: "खंड क", unitTitleNp: "सामान्य ज्ञान (General Knowledge - Nepal Geography, History)", weightMarks: 30, questionTypesNp: "१५ बहुवैकल्पिक प्रश्न (२ अङ्क)" },
      { unitNo: "खंड ख", unitTitleNp: "शिक्षासम्बन्धी आधारभूत ज्ञान (Pedagogy & Child Psychology)", weightMarks: 40, questionTypesNp: "२० बहुवैकल्पिक प्रश्न (२ अङ्क)" },
      { unitNo: "खंड ग", unitTitleNp: "सूचना तथा सञ्चार प्रविधि (ICT in Education)", weightMarks: 10, questionTypesNp: "५ बहुवैकल्पिक प्रश्न (२ अङ्क)" },
      { unitNo: "खंड घ", unitTitleNp: "संविधान, शिक्षा ऐन र नियमहरू (Constitution & Education Acts)", weightMarks: 10, questionTypesNp: "५ बहुवैकल्पिक प्रश्न (२ अङ्क)" },
      { unitNo: "खंड ङ", unitTitleNp: "सामान्य बौद्धिक परीक्षण (General Mental Ability / IQ)", weightMarks: 10, questionTypesNp: "५ बहुवैकल्पिक प्रश्न (२ अङ्क)" },
    ],
    instructionsNp: "५० वटा वस्तुगत प्रश्न, प्रति प्रश्न २ अङ्क। २०% नेगेटिभ मार्किङ (०.४ अङ्क कट्टी)। न्यूनतम ५० अङ्क अनिवार्य।",
  }
];
