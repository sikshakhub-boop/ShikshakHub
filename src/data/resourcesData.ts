export interface SyllabusItem {
  id: string;
  title: string;
  titleEn: string;
  level: 'TSC' | 'SEE' | 'NEB' | 'BLE';
  levelLabel: string;
  subject: string;
  grade: string;
  fullMarks: number;
  passMarks: number;
  timeHours: string;
  creditHours?: number;
  publishedYear: string;
  curriculumBoard: 'CDC' | 'TSC' | 'NEB';
  fileSize: string;
  downloads: number;
  chapters: {
    unitNumber: number;
    unitName: string;
    weightageMarks: number;
    periods: number;
    keyTopics: string[];
  }[];
  description: string;
  downloadUrl?: string;
}

export interface OldQuestionItem {
  id: string;
  title: string;
  titleEn: string;
  level: 'TSC' | 'SEE' | 'NEB' | 'BLE';
  levelLabel: string;
  subject: string;
  grade: string;
  examYearBS: string;
  province?: string;
  hasSolution: boolean;
  fileSize: string;
  downloads: number;
  fullMarks: number;
  questionCount: number;
  sampleQuestions: {
    qNo: number;
    question: string;
    marks: number;
    type: 'MCQ' | 'Short' | 'Long';
    answerSnippet?: string;
  }[];
  description: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  titleEn: string;
  category: 'act_rule' | 'form' | 'circular' | 'template';
  categoryLabel: string;
  issuedBy: string;
  publishedDateBS: string;
  format: 'PDF' | 'DOCX' | 'XLSX';
  fileSize: string;
  downloads: number;
  isEditable: boolean;
  description: string;
  previewText?: string;
}

export const SYLLABUS_LIST: SyllabusItem[] = [
  {
    id: 'syl-tsc-sec-1',
    title: 'शिक्षक सेवा आयोग माध्यमिक तह प्रथम पत्र (सामान्य परीक्षा) पाठ्यक्रम',
    titleEn: 'TSC Secondary Level First Paper (General Examination) Syllabus',
    level: 'TSC',
    levelLabel: 'शिक्षक सेवा आयोग (TSC)',
    subject: 'सामान्य ज्ञान तथा शिक्षा सम्बन्धी आधारभूत ज्ञान (GK & Education)',
    grade: 'माध्यमिक तह (Secondary Level)',
    fullMarks: 100,
    passMarks: 50,
    timeHours: '१ घण्टा (50 MCQs × 2)',
    publishedYear: '२०७८ (परिमार्जित)',
    curriculumBoard: 'TSC',
    fileSize: '1.8 MB',
    downloads: 12480,
    description: 'नेपालको संविधान, सामान्य ज्ञान, शिक्षा सम्बन्धी आधारभूत ज्ञान, सूचना तथा सञ्चार प्रविधि, र ऐन नियमहरू समेटिएको आधिकारिक पाठ्यक्रम।',
    chapters: [
      { unitNumber: 1, unitName: 'सामान्य ज्ञान (नेपालको भूगोल, इतिहास, संस्कृति र समसामयिक)', weightageMarks: 40, periods: 20, keyTopics: ['नेपालको भौगोलिक अवस्था र हावापानी', 'प्राचीन तथा आधुनिक इतिहास', 'नेपालको सामाजिक तथा आर्थिक विकास', 'संयुक्त राष्ट्रसंघ र सार्क'] },
      { unitNumber: 2, unitName: 'शिक्षा सम्बन्धी आधारभूत ज्ञान (शिक्षण विधि र सिकाइ सिद्धान्त)', weightageMarks: 24, periods: 15, keyTopics: ['शिक्षाको अवधारणा र राष्ट्रिय उद्देश्य', 'सिकाइ सिद्धान्त र मनोविज्ञान', 'पाठ्यक्रम र पाठ्यपुस्तक', 'शिक्षण विधि र मूल्याङ्कन'] },
      { unitNumber: 3, unitName: 'सूचना तथा सञ्चार प्रविधि (ICT in Education)', weightageMarks: 10, periods: 10, keyTopics: ['कम्प्युटरको आधारभूत ज्ञान', 'शिक्षणमा डिजिटल साधनको प्रयोग', 'साइबर सुरक्षा र सामाजिक सञ्जाल'] },
      { unitNumber: 4, unitName: 'संविधान तथा शिक्षा सम्बन्धी ऐन तथा नियमहरू', weightageMarks: 16, periods: 12, keyTopics: ['नेपालको संविधान (मौलिक हक र शिक्षा)', 'शिक्षा ऐन २०२८', 'शिक्षा नियमावली २०५९', 'शिक्षक सेवा आयोग नियमावली २०५७'] },
      { unitNumber: 5, unitName: 'सामान्य बौद्धिक परीक्षण (General Mental Ability / IQ)', weightageMarks: 10, periods: 8, keyTopics: ['शाब्दिक र अशाब्दिक तर्क', 'श्रेणीक्रम', 'कोडिङ-डिकोडिङ'] }
    ]
  },
  {
    id: 'syl-tsc-lowsec-1',
    title: 'शिक्षक सेवा आयोग निम्न माध्यमिक तह खुला प्रतियोगिता पाठ्यक्रम',
    titleEn: 'TSC Lower Secondary Level Open Competition General Syllabus',
    level: 'TSC',
    levelLabel: 'शिक्षक सेवा आयोग (TSC)',
    subject: 'प्रथम पत्र सामान्य परीक्षा (GK, ICT & Pedagogy)',
    grade: 'निम्न माध्यमिक तह (Lower Secondary)',
    fullMarks: 100,
    passMarks: 50,
    timeHours: '१ घण्टा',
    publishedYear: '२०७९',
    curriculumBoard: 'TSC',
    fileSize: '1.4 MB',
    downloads: 9850,
    description: 'निम्न माध्यमिक तहका सबै विषयका शिक्षक उम्मेदवारहरूका लागि अनिवार्य पहिलो पत्र पाठ्यक्रम।',
    chapters: [
      { unitNumber: 1, unitName: 'सामान्य ज्ञान र समसामयिक घटनाक्रम', weightageMarks: 40, periods: 18, keyTopics: ['नेपालको भूगोल र हावापानी', 'इतिहास र संविधान', 'शिक्षाका नवीनतम प्रवृति'] },
      { unitNumber: 2, unitName: 'शिक्षा सम्बन्धी आधारभूत ज्ञान', weightageMarks: 24, periods: 14, keyTopics: ['सिकाइका चरण र मनोविज्ञान', 'दैनिक पाठ योजना', 'विद्यार्थी मूल्याङ्कन'] },
      { unitNumber: 3, unitName: 'सूचना प्रविधि तथा ऐन नियम', weightageMarks: 26, periods: 14, keyTopics: ['कम्प्युटर प्रयोग', 'शिक्षा ऐन २०२८', 'स्थानीय सरकार सञ्चालन ऐन २०७४ (शिक्षा खण्ड)'] },
      { unitNumber: 4, unitName: 'बौद्धिक परीक्षण (IQ)', weightageMarks: 10, periods: 6, keyTopics: ['तार्किक क्षमता', 'संख्यात्मक परीक्षण'] }
    ]
  },
  {
    id: 'syl-see-math-10',
    title: 'SEE कक्षा १० अनिवार्य गणित नयाँ पाठ्यक्रम र विशिष्टीकरण तालिका (Specification Grid)',
    titleEn: 'SEE Class 10 Compulsory Mathematics New Curriculum & Grid',
    level: 'SEE',
    levelLabel: 'SEE कक्षा १० (CDC)',
    subject: 'अनिवार्य गणित (Compulsory Mathematics)',
    grade: 'कक्षा १० (SEE Board)',
    fullMarks: 100,
    passMarks: 35,
    timeHours: '३ घण्टा (Theory: 75, Internal: 25)',
    creditHours: 5,
    publishedYear: '२०८०/२०८१',
    curriculumBoard: 'CDC',
    fileSize: '2.4 MB',
    downloads: 18420,
    description: 'पाठ्यक्रम विकास केन्द्र (CDC) द्वारा स्वीकृत नयाँ अक्षराङ्कन पद्धति अनुसार ७५ सैद्धान्तिक र २५ आन्तरिक/प्रयोगात्मक ढाँचा।',
    chapters: [
      { unitNumber: 1, unitName: 'समूह (Sets)', weightageMarks: 6, periods: 8, keyTopics: ['दुई र तीन समूहको भेनचित्र', 'समस्या समाधान'] },
      { unitNumber: 2, unitName: 'अङ्कगणित (कर र मुद्रा विनिमय, चक्रीय ब्याज र ह्रासकट्टी)', weightageMarks: 13, periods: 22, keyTopics: ['मूल्य अभिवृद्धि कर (VAT)', 'मुद्रा विनिमय', 'चक्रीय ब्याज र चक्रीय ह्रास'] },
      { unitNumber: 3, unitName: 'क्षेत्रमिति (बेलना, गोला, र पिरामिडको क्षेत्रफल र आयतन)', weightageMarks: 13, periods: 24, keyTopics: ['संयुक्त ठोस वस्तुहरूको वक्र तथा पुरा सतहको क्षेत्रफल', 'आयतन'] },
      { unitNumber: 4, unitName: 'बीजगणित (Algebra: खण्डीकरण, ल.स./म.स., समीकरण)', weightageMarks: 15, periods: 26, keyTopics: ['घाताङ्क', 'सुरुड', 'युगपत र वर्ग समीकरण'] },
      { unitNumber: 5, unitName: 'ज्यामिति (Geometry: त्रिभुज र चतुर्भुज, वृत्तका साध्य)', weightageMarks: 18, periods: 30, keyTopics: ['सैद्धान्तिक तथा प्रयोगात्मक साध्य', 'वृत्तको केन्द्रिय र परिधिको कोण', 'चक्रीय चतुर्भुज'] },
      { unitNumber: 6, unitName: 'त्रिकोणमिति (Trigonometry: उचाइ र दुरी)', weightageMarks: 5, periods: 10, keyTopics: ['उन्नतांश र अवनति कोण', 'व्यावहारिक समस्या'] },
      { unitNumber: 7, unitName: 'तथ्याङ्कशास्त्र र सम्भाव्यता (Statistics & Probability)', weightageMarks: 5, periods: 12, keyTopics: ['मध्यक, मध्यिका, र रित', 'वृक्षचित्र र सम्भाव्यता'] }
    ]
  },
  {
    id: 'syl-see-sci-10',
    title: 'SEE कक्षा १० विज्ञान तथा प्रविधि पाठ्यक्रम तथा प्रयोगात्मक विशिष्टीकरण',
    titleEn: 'SEE Class 10 Science & Technology Syllabus & Practical Specification',
    level: 'SEE',
    levelLabel: 'SEE कक्षा १० (CDC)',
    subject: 'विज्ञान तथा प्रविधि (Science & Technology)',
    grade: 'कक्षा १० (SEE Board)',
    fullMarks: 100,
    passMarks: 35,
    timeHours: '३ घण्टा (Theory: 75, Practical: 25)',
    creditHours: 5,
    publishedYear: '२०८०/२०८१',
    curriculumBoard: 'CDC',
    fileSize: '2.1 MB',
    downloads: 16290,
    description: 'भौतिक विज्ञान, रसायन विज्ञान, जीव विज्ञान, र खगोल तथा वातावरण विज्ञान समेटिएको नयाँ ग्रिड।',
    chapters: [
      { unitNumber: 1, unitName: 'भौतिक विज्ञान (बल, चाप, शक्ति, प्रकाश, विद्युत)', weightageMarks: 25, periods: 40, keyTopics: ['गुरुत्वाकर्षण बल', 'तरल पदार्थको चाप', 'प्रकाशको आवर्तन', 'विद्युत चुम्बकीय प्रभाव'] },
      { unitNumber: 2, unitName: 'रसायन विज्ञान (तत्वहरूको वर्गीकरण, रासायनिक प्रतिक्रिया, धातु)', weightageMarks: 18, periods: 32, keyTopics: ['आधुनिक आवर्त तालिका', 'अम्ल, क्षार र लवण', 'केही उपयोगी ग्याँसहरू'] },
      { unitNumber: 3, unitName: 'जीव विज्ञान (वंशाणुक्रम, मानव प्रणाली, वातावरण)', weightageMarks: 22, periods: 36, keyTopics: ['कोष विभाजन', 'मानव रक्तसञ्चार प्रणाली', 'वंशाणुक्रमका नियमहरू'] },
      { unitNumber: 4, unitName: 'भू तथा अन्तरिक्ष विज्ञान र सूचना प्रविधि', weightageMarks: 10, periods: 18, keyTopics: ['ब्रह्माण्डको उत्पत्ति', 'खगोलीय पिण्ड', 'डिजिटल प्रविधि र एआई'] }
    ]
  },
  {
    id: 'syl-neb-phy-12',
    title: 'NEB कक्षा १२ भौतिक विज्ञान (Physics) पाठ्यक्रम तथा एकाइ भार',
    titleEn: 'NEB Class 12 Physics Syllabus & Mark Distribution',
    level: 'NEB',
    levelLabel: 'NEB कक्षा ११-१२',
    subject: 'भौतिक विज्ञान (Physics 1021)',
    grade: 'कक्षा १२ (NEB Board)',
    fullMarks: 100,
    passMarks: 35,
    timeHours: '३ घण्टा (Theory: 75, Practical: 25)',
    creditHours: 5,
    publishedYear: '२०७९',
    curriculumBoard: 'NEB',
    fileSize: '3.1 MB',
    downloads: 11150,
    description: 'राष्ट्रिय परीक्षा बोर्ड (NEB) को नयाँ पाठ्यक्रम अनुसार Mechanics, Wave & Optics, Electricity & Magnetism र Modern Physics.',
    chapters: [
      { unitNumber: 1, unitName: 'Waves and Optics (ध्वनि तथा प्रकाश तरङ्ग)', weightageMarks: 18, periods: 30, keyTopics: ['Wave motion', 'Interference and Diffraction', 'Polarization', 'Acoustic phenomena'] },
      { unitNumber: 2, unitName: 'Electricity and Magnetism (विद्युत तथा चुम्बकत्व)', weightageMarks: 24, periods: 40, keyTopics: ['Kirchhoff laws & Wheatstone bridge', 'Thermoelectricity', 'Biot-Savart law', 'Faraday laws & AC circuits'] },
      { unitNumber: 3, unitName: 'Modern Physics (आधुनिक भौतिकी)', weightageMarks: 22, periods: 35, keyTopics: ['Photoelectric effect', 'Bohr atom model', 'Radioactivity & Nuclear reactions', 'Semiconductor devices'] },
      { unitNumber: 4, unitName: 'Recent Advances in Physics', weightageMarks: 11, periods: 15, keyTopics: ['Nanotechnology', 'Superconductivity', 'Cosmology and Universe expansion'] }
    ]
  }
];

export const OLD_QUESTIONS_LIST: OldQuestionItem[] = [
  {
    id: 'oq-tsc-sec-2080',
    title: 'शिक्षक सेवा आयोग माध्यमिक तह खुला प्रतियोगिता २०८० (प्रथम पत्र हल सहित)',
    titleEn: 'TSC Secondary Level Open Exam 2080 First Paper with Full Solutions',
    level: 'TSC',
    levelLabel: 'शिक्षक सेवा आयोग (TSC)',
    subject: 'सामान्य परीक्षा (GK, Education, ICT & Act)',
    grade: 'माध्यमिक तह (Secondary Level)',
    examYearBS: '२०८०/०१/०९',
    hasSolution: true,
    fileSize: '3.4 MB',
    downloads: 14500,
    fullMarks: 100,
    questionCount: 50,
    description: 'आयोग द्वारा २०८० वैशाख ९ गते लिइएको वास्तविक प्रश्नपत्र र विषय विज्ञहरू द्वारा प्रमाणित उत्तरकुञ्जिका।',
    sampleQuestions: [
      { qNo: 1, question: 'नेपालको संविधानको कुन धारामा शिक्षा सम्बन्धी हकको व्यवस्था गरिएको छ?', marks: 2, type: 'MCQ', answerSnippet: 'उत्तर: धारा ३१ (प्रत्येक नागरिकलाई आधारभूत शिक्षामा पहुँचको हक हुनेछ)' },
      { qNo: 2, question: 'शिक्षा ऐन २०२८ (संशोधन सहित) अनुसार राष्ट्रिय परीक्षा बोर्डको अध्यक्षको पदावधि कति वर्षको हुनेछ?', marks: 2, type: 'MCQ', answerSnippet: 'उत्तर: ४ वर्ष (पुनः एक पटक नियुक्त हुन सक्ने)' },
      { qNo: 3, question: 'सिकाइमा सकारात्मक पुनर्बल (Positive Reinforcement) को प्रयोग कसको सिकाइ सिद्धान्तसँग सम्बन्धित छ?', marks: 2, type: 'MCQ', answerSnippet: 'उत्तर: बि.एफ. स्किनर (कार्यपरक सम्बन्धन सिद्धान्त)' },
      { qNo: 4, question: 'कम्प्युटरमा प्रयोग हुने "URL" को पूरा रूप के हो?', marks: 2, type: 'MCQ', answerSnippet: 'उत्तर: Uniform Resource Locator' }
    ]
  },
  {
    id: 'oq-tsc-lowsec-2080',
    title: 'शिक्षक सेवा आयोग निम्न माध्यमिक तह खुला प्रतियोगिता २०८० (वस्तुगत ५० प्रश्न)',
    titleEn: 'TSC Lower Secondary Open Exam 2080 Original 50 MCQs with Keys',
    level: 'TSC',
    levelLabel: 'शिक्षक सेवा आयोग (TSC)',
    subject: 'सामान्य परीक्षा प्रथम पत्र',
    grade: 'निम्न माध्यमिक तह (Lower Secondary)',
    examYearBS: '२०८०/०२/०९',
    hasSolution: true,
    fileSize: '2.8 MB',
    downloads: 11200,
    fullMarks: 100,
    questionCount: 50,
    description: 'नि.मा.वि. तहको परीक्षामा सोधिएका ५० वटै प्रश्नहरू र समाधान।',
    sampleQuestions: [
      { qNo: 1, question: 'नेपालमा अनिवार्य तथा निःशुल्क आधारभूत शिक्षा ऐन कहिले जारी भएको हो?', marks: 2, type: 'MCQ', answerSnippet: 'उत्तर: वि.सं. २०७५ असोज २ गते' },
      { qNo: 2, question: 'बालकेन्द्रित शिक्षण विधिको प्रतिपादन कसले गरेका हुन्?', marks: 2, type: 'MCQ', answerSnippet: 'उत्तर: जोन डिउवे (John Dewey)' }
    ]
  },
  {
    id: 'oq-see-math-2080-all',
    title: 'SEE 2080 अनिवार्य गणित बोर्ड परीक्षा प्रश्नपत्र (सातै प्रदेशको संयुक्त संग्रह)',
    titleEn: 'SEE 2080 Compulsory Math Board Exam Papers (All 7 Provinces)',
    level: 'SEE',
    levelLabel: 'SEE कक्षा १० (CDC)',
    subject: 'अनिवार्य गणित (Compulsory Math)',
    grade: 'कक्षा १० (SEE Board)',
    examYearBS: '२०८०/१२/१५',
    province: 'All 7 Provinces (कोशी, मधेश, बागमती, गण्डकी, लुम्बिनी, कर्णाली, सुदूरपश्चिम)',
    hasSolution: true,
    fileSize: '4.6 MB',
    downloads: 22100,
    fullMarks: 75,
    questionCount: 16,
    description: 'बागमती, कोशी, गण्डकी लगायत सातै प्रदेशमा सोधिएका १६ वटा नयाँ ग्रिड अनुसारका प्रश्नहरूको पूर्ण समाधान सहितको पुस्तिक।',
    sampleQuestions: [
      { qNo: 1, question: 'एक बैंकले वार्षिक १०% चक्रीय ब्याजदरमा २ वर्षका लागि रु १,००,००० ऋण लगानी गर्दा साधारण ब्याज र चक्रीय ब्याज बीचको अन्तर पत्ता लगाउनुहोस्।', marks: 4, type: 'Short', answerSnippet: 'समाधान: साधारण ब्याज = रु २०,०००, चक्रीय ब्याज = रु २१,०००, अन्तर = रु १,०००।' },
      { qNo: 2, question: 'उही आधार र उही समानान्तर रेखाहरू बीच बनेका त्रिभुज र समानान्तर चतुर्भुजको क्षेत्रफल बीचको सम्बन्ध सैद्धान्तिक रूपमा प्रमाणित गर्नुहोस्।', marks: 5, type: 'Long', answerSnippet: 'प्रमाण: त्रिभुजको क्षेत्रफल समानान्तर चतुर्भुजको क्षेत्रफलको आधा हुन्छ।' }
    ]
  },
  {
    id: 'oq-see-sci-2080',
    title: 'SEE 2080 विज्ञान तथा प्रविधि वास्तविक बोर्ड प्रश्नपत्र (नयाँ पाठ्यक्रम)',
    titleEn: 'SEE 2080 Science & Technology Actual Board Exam Paper with Marking Scheme',
    level: 'SEE',
    levelLabel: 'SEE कक्षा १० (CDC)',
    subject: 'विज्ञान तथा प्रविधि (Science & Tech)',
    grade: 'कक्षा १० (SEE Board)',
    examYearBS: '२०८०/१२/१७',
    province: 'National Board (राष्ट्रिय परीक्षा)',
    hasSolution: true,
    fileSize: '3.1 MB',
    downloads: 19800,
    fullMarks: 75,
    questionCount: 24,
    description: 'नयाँ पाठ्यक्रम २०८० अनुसार पहिलो पटक लिइएको SEE विज्ञान बोर्ड परीक्षाको आधिकारिक प्रश्न र मार्किङ स्किम।',
    sampleQuestions: [
      { qNo: 1, question: 'गुरुत्वाकर्षणको विश्वव्यापी नियम लेख्नुहोस् र G को एकाइ प्रमाणित गर्नुहोस्।', marks: 3, type: 'Short', answerSnippet: 'उत्तर: F = G(m1·m2)/d²; SI एकाइ N·m²/kg² हो।' },
      { qNo: 2, question: 'मेन्डेलको एकजोडी विपरित गुण सम्बन्धी प्रयोग (Monohybrid cross) लाई रेखाचित्र सहित व्याख्या गर्नुहोस्।', marks: 4, type: 'Long', answerSnippet: 'उत्तर: F2 पुस्तामा बाहिरी अनुपात ३:१ र आन्तरिक अनुपात १:२:१ प्राप्त हुन्छ।' }
    ]
  },
  {
    id: 'oq-neb-math-2080',
    title: 'NEB Class 12 Compulsory / Major Mathematics 2080 Board Question Paper',
    titleEn: 'NEB Class 12 Board Exam 2080 Mathematics Question Paper with Hints',
    level: 'NEB',
    levelLabel: 'NEB कक्षा ११-१२',
    subject: 'Mathematics (Sub Code: 0081)',
    grade: 'कक्षा १२ (NEB Board)',
    examYearBS: '२०८०/०१/२६',
    hasSolution: true,
    fileSize: '2.5 MB',
    downloads: 13400,
    fullMarks: 75,
    questionCount: 22,
    description: 'ग्रुप A (११ MCQs), ग्रुप B (८ छोटो प्रश्नहरू), र ग्रुप C (३ लामो प्रश्नहरू) सहित पूर्ण बोर्ड पेपर।',
    sampleQuestions: [
      { qNo: 1, question: 'Evaluate: lim(x→0) (sin ax / sin bx)', marks: 1, type: 'MCQ', answerSnippet: 'Solution: a / b' },
      { qNo: 2, question: 'Find the area bounded by the parabola y² = 4ax and its latus rectum.', marks: 5, type: 'Short', answerSnippet: 'Solution: Area = (8/3) a² square units.' }
    ]
  }
];

export const DOCUMENTS_LIST: DocumentItem[] = [
  {
    id: 'doc-act-1',
    title: 'शिक्षा ऐन, २०२८ (आठौं संशोधन सहित पूर्ण पाठ)',
    titleEn: 'Education Act 2028 (with 8th Amendment Complete Text)',
    category: 'act_rule',
    categoryLabel: 'ऐन तथा कानुन (Acts & Laws)',
    issuedBy: 'नेपाल सरकार / कानून मन्त्रालय',
    publishedDateBS: '२०७३ (आठौं संशोधन)',
    format: 'PDF',
    fileSize: '1.2 MB',
    downloads: 16500,
    isEditable: false,
    description: 'विद्यालय व्यवस्थापन समिति, राष्ट्रिय परीक्षा बोर्ड, शिक्षक सेवा आयोग, र शिक्षकको सेवा सर्त सम्बन्धी मूल ऐन।',
    previewText: 'प्रस्तावना: नेपाल राज्यभर शिक्षाको विकास गर्न तथा विद्यालयहरूको सञ्चालन र व्यवस्थापनमा सुधार गर्न बनेको ऐन...'
  },
  {
    id: 'doc-rule-2',
    title: 'शिक्षा नियमावली, २०५९ (संशोधन सहित)',
    titleEn: 'Education Regulations 2059 (Updated Version)',
    category: 'act_rule',
    categoryLabel: 'ऐन तथा कानुन (Acts & Laws)',
    issuedBy: 'शिक्षा, विज्ञान तथा प्रविधि मन्त्रालय',
    publishedDateBS: '२०५९ (पछिल्लो परिमार्जन)',
    format: 'PDF',
    fileSize: '2.4 MB',
    downloads: 13900,
    isEditable: false,
    description: 'शिक्षक नियुक्ति, विदा सम्बन्धी नियम, आचारसंहिता, विद्यालय समय र विद्यार्थी मूल्याङ्कन सम्बन्धी नियमावली।',
    previewText: 'नियम १०६: शिक्षकले पाउने विदाहरू (भइपरी आउने, पर्व, बिरामी, प्रसूति, प्रसूति स्याहार, किरिया, असाधारण विदा)...'
  },
  {
    id: 'doc-tsc-rule-3',
    title: 'शिक्षक सेवा आयोग नियमावली, २०५७ (एघारौं संशोधन सहित)',
    titleEn: 'Teacher Service Commission Rules 2057 (11th Amendment)',
    category: 'act_rule',
    categoryLabel: 'ऐन तथा कानुन (Acts & Laws)',
    issuedBy: 'शिक्षक सेवा आयोग, सानोठिमी भक्तपुर',
    publishedDateBS: '२०७८/०९/१९ (एघारौं संशोधन)',
    format: 'PDF',
    fileSize: '1.6 MB',
    downloads: 18900,
    isEditable: false,
    description: 'शिक्षक बढुवा (कार्यसम्पादन मूल्याङ्कन, आन्तरिक प्रतियोगिता), अध्यापन अनुमतिपत्र, र खुला छनोट प्रक्रिया।',
    previewText: 'नियम ३२: कार्यसम्पादन मूल्याङ्कन वापत १०० अङ्क (सुपरिवेक्षक र पुनरावलोकन समिति द्वारा मूल्याङ्कन)...'
  },
  {
    id: 'doc-template-leave',
    title: 'सामुदायिक तथा निजी विद्यालय शिक्षक विदा निवेदन फारम ढाँचा',
    titleEn: 'Teacher Leave Application Form Template (Official Nepali Format)',
    category: 'form',
    categoryLabel: 'फारम तथा निवेदन (Forms & Letters)',
    issuedBy: 'SikshakHub Resource Cell',
    publishedDateBS: '२०८१',
    format: 'DOCX',
    fileSize: '120 KB',
    downloads: 24500,
    isEditable: true,
    description: 'प्रधानाध्यापक तथा विद्यालय व्यवस्थापन समितिलाई पेश गर्ने आधिकारिक विदा निवेदन ढाँचा (Word फाइल - सिधै सम्पादन गर्न मिल्ने)।',
    previewText: 'मिति: २०८१/..../....\nश्री प्रधानाध्यापक ज्यू,\nविषय: विदा स्वीकृत गरिपाऊँ।\nमहोदय,\nम यस विद्यालयमा कार्यरत शिक्षक... घरायसी विशेष कामका कारण मिति ... देखि ... सम्म अनुपस्थित हुने भएकाले...'
  },
  {
    id: 'doc-template-cas',
    title: 'निरन्तर विद्यार्थी मूल्याङ्कन (CAS-50) विद्यार्थी लेजर सिट टेम्प्लेट (Excel + Word)',
    titleEn: 'Continuous Assessment System (CAS-50) Ledger Sheet Template',
    category: 'template',
    categoryLabel: 'शिक्षण टेम्प्लेट (Teaching Templates)',
    issuedBy: 'पाठ्यक्रम विकास केन्द्र (CDC ढाँचा)',
    publishedDateBS: '२०८१',
    format: 'XLSX',
    fileSize: '340 KB',
    downloads: 31200,
    isEditable: true,
    description: 'कक्षा १ देखि १० सम्मका विद्यार्थीहरूको ५० अङ्कको आन्तरिक मूल्याङ्कन (सहभागिता ४, परियोजना कार्य ३६, त्रैमासिक परीक्षा १०) स्वतः हिसाब हुने एक्सेल सिट।',
    previewText: 'रोल नं | विद्यार्थीको नाम | सहभागिता (४) | प्रयोगात्मक/परियोजना (३६) | त्रैमासिक परीक्षा (१०) | जम्मा (५०) | ग्रेड'
  },
  {
    id: 'doc-salary-scale-2081',
    title: 'नेपाल सरकार शिक्षक नयाँ तलबमान तथा ग्रेड तालिका २०८१/८२ आधिकारिक सूचना',
    titleEn: 'Nepal Government Teacher Official Salary & Grade Increment Scale 2081/82',
    category: 'circular',
    categoryLabel: 'परिपत्र र सूचना (Circulars & Orders)',
    issuedBy: 'अर्थ मन्त्रालय / शिक्षा मन्त्रालय',
    publishedDateBS: '२०८१ श्रावण १ देखि लागू',
    format: 'PDF',
    fileSize: '890 KB',
    downloads: 29800,
    isEditable: false,
    description: 'प्राथमिक, निम्न माध्यमिक, र माध्यमिक तहका तृतीय, द्वितीय, र प्रथम श्रेणी शिक्षकहरूको सुरु तलब र ग्रेड दर विवरण।',
    previewText: 'मावि प्रथम श्रेणी: सुरु तलब रु ५६,७८७ | मावि द्वितीय: रु ४८,७३७ | मावि तृतीय: रु ४३,६८९ | निमावि तृतीय: रु ३४,७३० | प्रावि तृतीय: रु ३२,९०२...'
  },
  {
    id: 'doc-transfer-form',
    title: 'शिक्षक सरुवा सहमति तथा सिफारिस निवेदन फारम (द्वन्द्वरहित आपसी सरुवा)',
    titleEn: 'Teacher Mutual & Institutional Transfer Request Form Template',
    category: 'form',
    categoryLabel: 'फारम तथा निवेदन (Forms & Letters)',
    issuedBy: 'शिक्षा विकास तथा समन्वय एकाई (EDCU ढाँचा)',
    publishedDateBS: '२०८०',
    format: 'DOCX',
    fileSize: '180 KB',
    downloads: 14200,
    isEditable: true,
    description: 'जिल्ला भित्र तथा अन्तर-जिल्ला शिक्षक सरुवाका लागि विद्यालय वि.व्य.स. सहमति र एकाईमा पेश गर्ने निवेदन ढाँचा।',
    previewText: 'श्रीमान प्रमुख, शिक्षा विकास तथा समन्वय एकाई... विषय: आपसी सहमतिमा शिक्षक सरुवा गरिपाऊँ...'
  }
];

export interface TeacherSalaryTier {
  id: string;
  levelName: string;
  levelNameEn: string;
  levelKey: 'secondary' | 'lower_secondary' | 'primary';
  ranks: {
    rankName: string;
    rankNameEn: string;
    rankKey: 'first' | 'second' | 'third';
    baseSalary: number;
    gradeRate: number;
    maxGrades: number;
  }[];
}

export const TEACHER_SALARY_TIERS: TeacherSalaryTier[] = [
  {
    id: 'lvl-sec',
    levelName: 'माध्यमिक तह (Secondary Level - मा.वि.)',
    levelNameEn: 'Secondary Level (Grades 9-12)',
    levelKey: 'secondary',
    ranks: [
      {
        rankName: 'प्रथम श्रेणी (First Class / Special)',
        rankNameEn: '1st Class',
        rankKey: 'first',
        baseSalary: 56787,
        gradeRate: 1893,
        maxGrades: 8
      },
      {
        rankName: 'द्वितीय श्रेणी (Second Class)',
        rankNameEn: '2nd Class',
        rankKey: 'second',
        baseSalary: 48737,
        gradeRate: 1625,
        maxGrades: 8
      },
      {
        rankName: 'तृतीय श्रेणी (Third Class / Officer Level Entry)',
        rankNameEn: '3rd Class',
        rankKey: 'third',
        baseSalary: 43689,
        gradeRate: 1456,
        maxGrades: 8
      }
    ]
  },
  {
    id: 'lvl-lowsec',
    levelName: 'निम्न माध्यमिक तह (Lower Secondary Level - नि.मा.वि.)',
    levelNameEn: 'Lower Secondary (Grades 6-8)',
    levelKey: 'lower_secondary',
    ranks: [
      {
        rankName: 'प्रथम श्रेणी (First Class)',
        rankNameEn: '1st Class',
        rankKey: 'first',
        baseSalary: 48737,
        gradeRate: 1625,
        maxGrades: 8
      },
      {
        rankName: 'द्वितीय श्रेणी (Second Class)',
        rankNameEn: '2nd Class',
        rankKey: 'second',
        baseSalary: 43689,
        gradeRate: 1456,
        maxGrades: 8
      },
      {
        rankName: 'तृतीय श्रेणी (Third Class)',
        rankNameEn: '3rd Class',
        rankKey: 'third',
        baseSalary: 34730,
        gradeRate: 1158,
        maxGrades: 8
      }
    ]
  },
  {
    id: 'lvl-pri',
    levelName: 'प्राथमिक तह (Primary Level - प्रा.वि.)',
    levelNameEn: 'Primary Level (Grades 1-5)',
    levelKey: 'primary',
    ranks: [
      {
        rankName: 'प्रथम श्रेणी (First Class)',
        rankNameEn: '1st Class',
        rankKey: 'first',
        baseSalary: 43689,
        gradeRate: 1456,
        maxGrades: 8
      },
      {
        rankName: 'द्वितीय श्रेणी (Second Class)',
        rankNameEn: '2nd Class',
        rankKey: 'second',
        baseSalary: 34730,
        gradeRate: 1158,
        maxGrades: 8
      },
      {
        rankName: 'तृतीय श्रेणी (Third Class)',
        rankNameEn: '3rd Class',
        rankKey: 'third',
        baseSalary: 32902,
        gradeRate: 1097,
        maxGrades: 8
      }
    ]
  }
];
