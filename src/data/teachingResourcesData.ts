export type TeachingPhaseId =
  | 'all'
  | 'planning'
  | 'delivery'
  | 'assessment'
  | 'reflection'
  | 'official_forms'
  | 'tsc_prep';

export interface TeachingResource {
  id: string;
  title: string;
  titleEn: string;
  phase: TeachingPhaseId;
  phaseLabel: string;
  phaseLabelEn: string;
  category: string;
  categoryEn: string;
  level: string;
  subject: string;
  fileFormat: 'DOCX' | 'PDF' | 'XLSX' | 'TEMPLATE';
  fileSize: string;
  downloads: number;
  rating: number;
  updatedDate: string;
  description: string;
  descriptionEn: string;
  tags: string[];
  previewContent: string;
  isFeatured?: boolean;
}

export const TEACHING_PHASES = [
  {
    id: 'all' as TeachingPhaseId,
    nameNp: 'सबै स्रोतहरू',
    nameEn: 'All Resources',
    icon: 'Layers',
    descNp: 'सबै शिक्षण चरणका सामग्रीहरू',
    descEn: 'All teaching phase materials',
  },
  {
    id: 'planning' as TeachingPhaseId,
    nameNp: '१. शिक्षण पूर्व / योजना चरण',
    nameEn: '1. Pre-Teaching & Planning',
    icon: 'Calendar',
    descNp: 'वार्षिक कार्यतालिका, एकाइ योजना र दैनिक पाठ योजना',
    descEn: 'Annual plans, unit plans & daily lesson frameworks',
  },
  {
    id: 'delivery' as TeachingPhaseId,
    nameNp: '२. कक्षा शिक्षण / सहजीकरण चरण',
    nameEn: '2. In-Class Interactive Delivery',
    icon: 'BookOpen',
    descNp: 'विद्यार्थी केन्द्रित शिक्षण विधि, कार्यपत्र र सामग्री',
    descEn: 'Student-centered pedagogy, worksheets & active learning',
  },
  {
    id: 'assessment' as TeachingPhaseId,
    nameNp: '३. मूल्याङ्कन तथा परीक्षण चरण',
    nameEn: '3. Assessment & Evaluation',
    icon: 'CheckSquare',
    descNp: 'CAS निरन्तर मूल्याङ्कन, प्रश्नपत्र ढाँचा र विशिष्टिकरण तालिका',
    descEn: 'CAS gradebook, exam paper designs & specification grids',
  },
  {
    id: 'reflection' as TeachingPhaseId,
    nameNp: '४. आत्म-मूल्याङ्कन तथा पेसागत विकास',
    nameEn: '4. Reflection & Action Research',
    icon: 'Award',
    descNp: 'कार्यमूलक अनुसन्धान (Action Research) र शिक्षक दैनिकी',
    descEn: 'Action research models, peer review & reflection logs',
  },
  {
    id: 'official_forms' as TeachingPhaseId,
    nameNp: '५. प्रशासनिक तथा सरकारी फारामहरू',
    nameEn: '5. Official Documents & Forms',
    icon: 'FileText',
    descNp: 'शिक्षक सरुवा, कासमू बढुवा, बिदा निवेदन र सम्पति विवरण',
    descEn: 'Transfer requests, promotion CASMU, leave letters & assets',
  },
  {
    id: 'tsc_prep' as TeachingPhaseId,
    nameNp: '६. शिक्षक सेवा आयोग तथा लाइसेन्स',
    nameEn: '6. TSC Exam & License Prep',
    icon: 'GraduationCap',
    descNp: 'पाठ्यक्रम, विगतका प्रश्नोत्तर, नमुना वस्तुगत सेटहरू',
    descEn: 'Syllabus, past exam sets & objective model MCQs',
  },
];

export const TEACHING_RESOURCES: TeachingResource[] = [
  // PHASE 1: PLANNING
  {
    id: 'res-annual-workplan',
    title: 'शैक्षिक सत्र २०८१ वार्षिक कार्ययोजना ढाँचा (Annual Work Plan)',
    titleEn: 'Academic Session 2081 Annual Instructional Work Plan',
    phase: 'planning',
    phaseLabel: 'शिक्षण पूर्व / योजना चरण',
    phaseLabelEn: 'Pre-Teaching & Planning',
    category: 'वार्षिक योजना (Annual Plan)',
    categoryEn: 'Annual Planning',
    level: 'आधारभूत तथा माध्यमिक (कक्षा १-१२)',
    subject: 'सबै विषय (General Template)',
    fileFormat: 'DOCX',
    fileSize: '480 KB',
    downloads: 18450,
    rating: 4.9,
    updatedDate: '२०८१/०१/१५',
    isFeatured: true,
    description: 'नेपालको राष्ट्रिय पाठ्यक्रम प्रारूप अनुसार शैक्षिक कार्यदिन, विदा, परीक्षा र पाठभार बाँडफाँड सहितको वार्षिक कार्ययोजना।',
    descriptionEn: 'Official instructional calendar dividing 220 school days, 192 instructional days, term exams, and credit hours.',
    tags: ['वार्षिक कार्ययोजना', 'Annual Plan', 'CDC 2081', 'कार्यतालिका'],
    previewContent: `श्री ................................ माध्यमिक विद्यालय
शैक्षिक सत्र २०८१ को वार्षिक शिक्षण कार्ययोजना

१. विषय: नेपाली / गणित / विज्ञान / सामाजिक
२. कक्षा: ....................
३. शिक्षकको नाम: ........................................
४. जम्मा शैक्षिक कार्यदिन: २२० दिन (पठनपाठन दिन: १९२ दिन)
५. कुल पाठभार: १६० घण्टा (हप्ताको ५ घण्टा)

[महिनावारी कार्ययोजना तालिका]
- बैशाख: विद्यार्थी भर्ना, प्रारम्भिक मूल्याङ्कन, पाठ १ र २ (१६ घण्टी)
- जेठ: पाठ ३, ४ र एकाइ परीक्षा १ (२२ घण्टी)
- असार: पाठ ५, ६, प्रयोगात्मक कार्य (२४ घण्टी)
- साउन: प्रथम त्रैमासिक परीक्षा, नतिजा विश्लेषण (२० घण्टी)
- भदौ: पाठ ७, ८, परियोजना कार्य (२२ घण्टी)
- असोज/कार्तिक: पाठ ९, दशैँ/तिहार विदा, समीक्षा (१५ घण्टी)
- मंसिर: पाठ १०, ११ र दोस्रो त्रैमासिक परीक्षा (२२ घण्टी)
- पुस: पाठ १२, १३, उपचारात्मक शिक्षण (२४ घण्टी)
- माघ: पाठ १४, १५, प्रयोगात्मक मूल्याङ्कन (२२ घण्टी)
- फागुन: अन्तिम पाठहरू, पुनरावलोकन, नमुना परीक्षा (२० घण्टी)
- चैत: वार्षिक परीक्षा सञ्चालन, उत्तरपुस्तिका परीक्षण, नतिजा प्रकाशन

विषय शिक्षकको दस्तखत: ................    प्रधानाध्यापकको दस्तखत: ................`,
  },
  {
    id: 'res-unit-plan-cdc',
    title: 'एकाइ शिक्षण योजना नमुना ढाँचा (Unit Lesson Plan)',
    titleEn: 'Unit Instructional Plan Template (CDC Aligned)',
    phase: 'planning',
    phaseLabel: 'शिक्षण पूर्व / योजना चरण',
    phaseLabelEn: 'Pre-Teaching & Planning',
    category: 'एकाइ योजना (Unit Plan)',
    categoryEn: 'Unit Planning',
    level: 'आधारभूत (कक्षा ६-८)',
    subject: 'विज्ञान तथा प्रविधि / सामाजिक',
    fileFormat: 'DOCX',
    fileSize: '320 KB',
    downloads: 12100,
    rating: 4.8,
    updatedDate: '२०८१/०२/१०',
    isFeatured: false,
    description: 'एकाइगत सक्षमता, सिकाइ उपलब्धि, अनुमानित घण्टी, शिक्षण सिकाइ क्रियाकलाप र साधन सहितको एकाइ योजना।',
    descriptionEn: 'Comprehensive unit plan organizing competencies, learning objectives, estimated periods, and assessment tools.',
    tags: ['एकाइ योजना', 'Unit Plan', 'CDC Competency'],
    previewContent: `एकाइ शिक्षण योजना (Unit Lesson Plan)

विद्यालयको नाम: .............................................
विषय: .................................. कक्षा: .............. एकाइ: ......................
एकाइको शीर्षक: ................................................................
अनुमानित शिक्षण घण्टी: १५ घण्टी

१. एकाइगत सक्षमता (Competency):
- विद्यार्थीहरूले विषयवस्तुको आधारभूत नियम बुझी व्यवहारमा प्रयोग गर्न सक्नेछन्।

२. सिकाइ उपलब्धिहरू (Learning Outcomes):
क) ................................................................
ख) ................................................................

३. पाठगत घण्टी विभाजन र क्रियाकलाप:
- पाठ १ (२ घण्टी): छलफल र खोज विधि
- पाठ २ (३ घण्टी): प्रयोगात्मक कार्य तथा प्रदर्शन
- पाठ ३ (३ घण्टी): समूह कार्य र प्रस्तुतिकरण
- पाठ ४ (३ घण्टी): परियोजना कार्य प्रतिवेदन
- पाठ ५ (४ घण्टी): समीक्षा, एकाइ परीक्षा र पृष्ठपोषण

४. आवश्यक शैक्षिक सामग्रीहरू:
- पाठ्यपुस्तक, शिक्षक निर्देशिका, चार्ट, डिजिटल भिडियो सामग्री, स्थानीय स्तरमा उपलब्ध सामग्री।

५. मूल्याङ्कनका साधनहरू:
- अवलोकन रुब्रिक्स, मौखिक प्रश्न, कार्यपत्र, एकाइ लिखित परीक्षा।`,
  },
  {
    id: 'res-daily-lesson-plan',
    title: 'पाठ्यक्रम विकास केन्द्र (CDC) मानक दैनिक पाठ योजना ढाँचा',
    titleEn: 'Standard CDC Daily Lesson Plan Format (Grade 1-12)',
    phase: 'planning',
    phaseLabel: 'शिक्षण पूर्व / योजना चरण',
    phaseLabelEn: 'Pre-Teaching & Planning',
    category: 'पाठ योजना (Daily Lesson Plan)',
    categoryEn: 'Daily Lesson Plan',
    level: 'सबै तह (कक्षा १-१२)',
    subject: 'नेपाली, गणित, अङ्ग्रेजी, विज्ञान, सामाजिक',
    fileFormat: 'DOCX',
    fileSize: '410 KB',
    downloads: 34200,
    rating: 5.0,
    updatedDate: '२०८१/०३/०१',
    isFeatured: true,
    description: 'विशिष्ट उद्देश्य, आवश्यक सामग्री, शिक्षण सिकाइ क्रियाकलाप (प्रवेश, विकास, अन्त्य) र मूल्याङ्कन सहितको मानक पाठ योजना।',
    descriptionEn: 'The definitive daily lesson plan required for school supervision, teacher promotion evaluation, and classroom delivery.',
    tags: ['दैनिक पाठ योजना', 'Daily Lesson Plan', 'CDC Format', 'सुपरिवेक्षण'],
    previewContent: `दैनिक पाठ योजना (Daily Lesson Plan)

विद्यालयको नाम: .............................................
विषय: .................................. कक्षा: .............. मिति: .....................
पाठ / एकाइ: .................................... समय: ४५ मिनेट
शिक्षकको नाम: ...................................................

१. विशिष्ट उद्देश्यहरू (Specific Objectives):
यस पाठको अन्त्यमा विद्यार्थीहरू निम्न कार्य गर्न सक्षम हुनेछन्:
क) ................................................................
ख) ................................................................

२. आवश्यक शैक्षिक सामग्रीहरू (Teaching Materials):
- सामान्य: पाठ्यपुस्तक, सेतोपाटी, मार्कर/चक।
- विशिष्ट: चित्र चार्ट, नमुना सामग्री, कार्यपत्र, डिजिटल भिडियो।

३. शिक्षण सिकाइ क्रियाकलाप (Teaching Learning Activities):
क) पूर्वज्ञान परीक्षण तथा उत्प्रेरणा (५ मिनेट):
   - शिक्षकले पाठसँग सम्बन्धित चित्र वा घटना देखाएर २-३ वटा जिज्ञासात्मक प्रश्न सोध्ने।
ख) विषयवस्तुको प्रस्तुतीकरण तथा सहजीकरण (२५ मिनेट):
   - शिक्षकद्वारा मुख्य धारणाको स्पष्टीकरण र छलफल।
   - विद्यार्थीहरूलाई ४-४ जनाको समूहमा विभाजन गरी कार्यपत्र हल गर्न लगाउने।
   - प्रत्येक समूहबाट १-१ जनाले निष्कर्ष प्रस्तुत गर्ने।
ग) निष्कर्ष तथा संक्षेपीकरण (५ मिनेट):
   - शिक्षकले मुख्य बुँदाहरू सेतोपाटीमा लेखेर समीक्षा गर्ने।

४. मूल्याङ्कन (Evaluation) (७ मिनेट):
क) ................................................................?
ख) ................................................................?

५. गृहकार्य / परियोजना कार्य (Homework) (३ मिनेट):
- अभ्यासको प्रश्न नं. ३ र ४ सफा कापीमा गरेर ल्याउनुहोस्।`,
  },

  // PHASE 2: IN-CLASS DELIVERY
  {
    id: 'res-teaching-methods-guide',
    title: 'विद्यार्थी केन्द्रित २० आधुनिक शिक्षण विधि तथा प्रयोग निर्देशिका',
    titleEn: '20 Modern Student-Centered Teaching Methodologies Handbook',
    phase: 'delivery',
    phaseLabel: 'कक्षा शिक्षण / सहजीकरण चरण',
    phaseLabelEn: 'In-Class Interactive Delivery',
    category: 'शिक्षण विधि (Pedagogy)',
    categoryEn: 'Teaching Methods',
    level: 'सबै तह (कक्षा १-१२)',
    subject: 'शैक्षिक सिद्धान्त तथा विधि',
    fileFormat: 'PDF',
    fileSize: '1.4 MB',
    downloads: 16800,
    rating: 4.9,
    updatedDate: '२०८१/०२/२५',
    isFeatured: true,
    description: 'खोज विधि, परियोजना विधि, समस्या समाधान विधि, भूमिका निर्वाह, जिगस (Jigsaw), र सहयोगात्मक सिकाइको प्रयोग विधि।',
    descriptionEn: 'Practical guidance for implementing Inquiry-based learning, Project Method, Role Play, Jigsaw, and Think-Pair-Share.',
    tags: ['शिक्षण विधि', 'Student Centered', 'Jigsaw', 'सहयोगात्मक सिकाइ'],
    previewContent: `विद्यार्थी-केन्द्रित २० आधुनिक शिक्षण विधिहरू

१. सोच-जोडी-साझा गर (Think-Pair-Share):
- विद्यार्थीले पहिले एक्लै सोच्ने, त्यसपछि साथीसँग छलफल गर्ने र पूरै कक्षामा साझा गर्ने।

२. जिगस विधि (Jigsaw Method):
- मुख्य समूहलाई विभिन्न उप-विषयमा विशेषज्ञ बनाई पुनः मूल समूहमा फर्केर सिकाउने।

३. ग्यालरी हिँडाइ (Gallery Walk):
- समूहले तयार पारेको चार्ट भित्तामा टाँस्ने र अन्य विद्यार्थीहरूले अवलोकन गरी पृष्ठपोषण दिने।

४. भूमिका निर्वाह (Role Play):
- ऐतिहासिक पात्र, संवाद वा सामाजिक घटनाको अभिनय मार्फत धारणा प्रस्ट्याउने।

५. समस्यामा आधारित सिकाइ (PBL - Problem Based Learning):
- वास्तविक जीवनको समस्या प्रस्तुत गरी विद्यार्थीहरूलाई समाधान खोज्न लगाउने।`,
  },
  {
    id: 'res-classroom-management',
    title: 'सकारात्मक कक्षाकोठा अनुशासन र बहुकक्षा शिक्षण निर्देशिका',
    titleEn: 'Positive Classroom Discipline & Multi-Grade Teaching Manual',
    phase: 'delivery',
    phaseLabel: 'कक्षा शिक्षण / सहजीकरण चरण',
    phaseLabelEn: 'In-Class Interactive Delivery',
    category: 'कक्षा व्यवस्थापन (Classroom Management)',
    categoryEn: 'Classroom Management',
    level: 'आधारभूत तह (कक्षा १-५)',
    subject: 'कक्षा सञ्चालन',
    fileFormat: 'PDF',
    fileSize: '890 KB',
    downloads: 9400,
    rating: 4.7,
    updatedDate: '२०८१/०३/१२',
    isFeatured: false,
    description: 'बालमैत्री कक्षाकोठा, बसाइ व्यवस्थापन, शान्त वातावरण निर्माण र बहुवर्ग/बहुकक्षा शिक्षणका प्रभावकारी उपायहरू।',
    descriptionEn: 'Classroom seating arrangements, behavioral contracts, positive reinforcement, and multi-grade teaching strategies.',
    tags: ['कक्षा व्यवस्थापन', 'बालमैत्री', 'बहुकक्षा शिक्षण'],
    previewContent: `बालमैत्री र सकारात्मक कक्षाकोठा व्यवस्थापनका सूत्रहरू

१. कक्षा नियम निर्माणमा विद्यार्थीको सहभागिता:
- वर्षको पहिलो हप्तामा विद्यार्थीहरूसँगै मिलेर ५ वटा सकारात्मक नियम बनाउने र कक्षामा टाँस्ने।

२. बसाइ व्यवस्थापन (Seating Arrangement):
- 'U' आकार वा समूह आकारको बसाइले अन्तरक्रिया बढाउँछ।
- दृष्टि वा श्रवण समस्या भएका बालबालिकालाई अगाडिको बेन्चमा राख्ने।

३. बहुकक्षा शिक्षण (Multi-grade Teaching):
- कक्षा २ र ३ लाई एकै कोठामा पढाउँदा एउटा कक्षालाई स्वाध्ययन कार्यपत्र दिने र अर्कोलाई प्रत्यक्ष सहजीकरण गर्ने।`,
  },
  {
    id: 'res-graphic-organizers',
    title: 'कक्षाकार्यका लागि १० वटा ग्राफिक अर्गनाइजर र धारणा नक्सा (Mind Maps)',
    titleEn: '10 Printable Graphic Organizers & Concept Maps for Active Learning',
    phase: 'delivery',
    phaseLabel: 'कक्षा शिक्षण / सहजीकरण चरण',
    phaseLabelEn: 'In-Class Interactive Delivery',
    category: 'कार्यपत्र (Worksheets)',
    categoryEn: 'Worksheets & Tools',
    level: 'कक्षा ४-१०',
    subject: 'नेपाली, सामाजिक, विज्ञान, अङ्ग्रेजी',
    fileFormat: 'PDF',
    fileSize: '1.8 MB',
    downloads: 14600,
    rating: 4.8,
    updatedDate: '२०८१/०४/०५',
    isFeatured: false,
    description: 'भेन रेखाचित्र (Venn Diagram), कारण र प्रभाव चार्ट (Cause & Effect), समयरेखा (Timeline) र KWL चार्ट।',
    descriptionEn: 'Ready-to-print Venn diagrams, Cause-Effect webs, KWL charts, and Story Maps for interactive classroom tasks.',
    tags: ['Venn Diagram', 'Concept Map', 'KWL Chart', 'कार्यपत्र'],
    previewContent: `KWL चार्ट ढाँचा (KWL Graphic Organizer)

विषय: ............................................ विद्यार्थीको नाम: ................................
पाठको शीर्षक: ................................... मिति: .........................................

[K - मलाई पहिले नै के थाहा छ? (What I Know)]
१. ................................................................
२. ................................................................

[W - म के जान्न चाहन्छु? (What I Want to Know)]
१. ................................................................
२. ................................................................

[L - मैले आज के सिकेँ? (What I Learned)]
१. ................................................................
२. ................................................................`,
  },

  // PHASE 3: ASSESSMENT & EVALUATION
  {
    id: 'res-cas-grade1-8',
    title: 'निरन्तर विद्यार्थी मूल्याङ्कन (CAS) पुस्तिका तथा अङ्क लेजर ढाँचा',
    titleEn: 'Continuous Assessment System (CAS) Gradebook & Portfolio Rubrics',
    phase: 'assessment',
    phaseLabel: 'मूल्याङ्कन तथा परीक्षण चरण',
    phaseLabelEn: 'Assessment & Evaluation',
    category: 'निरन्तर मूल्याङ्कन (CAS)',
    categoryEn: 'Continuous Assessment',
    level: 'आधारभूत तह (कक्षा १-८)',
    subject: 'सबै विषय (कक्षा १-८)',
    fileFormat: 'XLSX',
    fileSize: '750 KB',
    downloads: 29800,
    rating: 5.0,
    updatedDate: '२०८१/०२/१८',
    isFeatured: true,
    description: 'सहभागिता (४ अङ्क), प्रयोगात्मक/परियोजना (३६ अङ्क) र त्रैमासिक परीक्षा (५० अङ्क) स्वतः हिसाब हुने एक्सेल लेजर।',
    descriptionEn: 'Automated Excel sheet calculating 50% internal (CAS participation, projects, portfolio) and 50% terminal exam scores.',
    tags: ['CAS Sheet', 'निरन्तर मूल्याङ्कन', 'एक्सेल लेजर', 'कक्षा १-८'],
    previewContent: `निरन्तर विद्यार्थी मूल्याङ्कन (CAS) अङ्क प्रविष्टि फाराम (कक्षा १-८)

१. आन्तरिक मूल्याङ्कन (५०% भार):
- नियमितता तथा कक्षा सहभागिता: ४ अङ्क
- कक्षाकार्य तथा गृहकार्य: १० अङ्क
- परियोजना कार्य / प्रयोगात्मक कार्य: १६ अङ्क
- सिर्जनात्मक तथा व्यवहार परिवर्तन: १० अङ्क
- त्रैमासिक परीक्षाको औषत: १० अङ्क

२. बाह्य / आवधिक परीक्षा (५०% भार):
- लिखित परीक्षा: ५० अङ्क

कुल प्राप्ताङ्क १०० मा गणना गरी अक्षराङ्कन पद्धति २०७८ अनुसार ग्रेड (A+, A, B+, B, C+, C, D, NG) निर्धारण गरिन्छ।`,
  },
  {
    id: 'res-spec-grid-see-neb',
    title: 'SEE तथा कक्षा १२ विशिष्टिकरण तालिका (Specification Grid)',
    titleEn: 'SEE & Grade 12 National Curriculum Specification Grids',
    phase: 'assessment',
    phaseLabel: 'मूल्याङ्कन तथा परीक्षण चरण',
    phaseLabelEn: 'Assessment & Evaluation',
    category: 'विशिष्टिकरण तालिका (Specification Grid)',
    categoryEn: 'Specification Grid',
    level: 'माध्यमिक तह (कक्षा १० र १२)',
    subject: 'अनिवार्य नेपाली, गणित, अङ्ग्रेजी, विज्ञान',
    fileFormat: 'PDF',
    fileSize: '2.1 MB',
    downloads: 24300,
    rating: 4.9,
    updatedDate: '२०८१/०५/२०',
    isFeatured: true,
    description: 'ज्ञान (Knowledge), बोध (Comprehension), प्रयोग (Application) र उच्च दक्षता (Higher Ability) को भार बाँडफाँड।',
    descriptionEn: 'CDC official blueprint for test development detailing cognitive weightings: Knowledge, Understanding, Application, and HA.',
    tags: ['विशिष्टिकरण तालिका', 'SEE Grid', 'NEB 12', 'प्रश्नपत्र निर्माण'],
    previewContent: `विशिष्टिकरण तालिका अनुसार प्रश्नपत्र निर्माण निर्देशिका

१. संज्ञानात्मक तह अनुसार अङ्कभार:
- ज्ञान (Knowledge / Recall): २०%
- बोध (Comprehension): ३०%
- प्रयोग (Application): ३०%
- उच्च दक्षता (Higher Ability / Creativity): २०%

२. प्रश्नका प्रकारहरू:
- अति संक्षिप्त उत्तरात्मक प्रश्न (१ अङ्क): छोटो तथ्य र परिभाषा।
- संक्षिप्त उत्तरात्मक प्रश्न (४ वा ५ अङ्क): प्रक्रिया, विश्लेषण, उदाहरण।
- लामो उत्तरात्मक प्रश्न (८ अङ्क): समालोचनात्मक विवेचना, समस्या समाधान।`,
  },
  {
    id: 'res-terminal-exam-paper',
    title: 'त्रैमासिक परीक्षा मानक प्रश्नपत्र निर्माण ढाँचा (Word Template)',
    titleEn: 'Terminal Examination Question Paper Standard Word Template',
    phase: 'assessment',
    phaseLabel: 'मूल्याङ्कन तथा परीक्षण चरण',
    phaseLabelEn: 'Assessment & Evaluation',
    category: 'प्रश्नपत्र ढाँचा (Question Template)',
    categoryEn: 'Exam Question Templates',
    level: 'कक्षा १ देखि १२',
    subject: 'सबै विषय',
    fileFormat: 'DOCX',
    fileSize: '290 KB',
    downloads: 19100,
    rating: 4.8,
    updatedDate: '२०८१/०३/२५',
    isFeatured: false,
    description: 'विद्यालयको नाम, लोगो, पूर्णाङ्क, उत्तीर्णाङ्क, समय र समूहगत प्रश्नहरूको सम्पादनयोग्य वर्ड फर्म्याट।',
    descriptionEn: 'Ready-to-use editable DOCX exam layout formatted with school header, instructions, marks distribution, and sections.',
    tags: ['प्रश्नपत्र ढाँचा', 'Exam Template', 'Word File'],
    previewContent: `श्री ..................................................... माध्यमिक विद्यालय
प्रथम त्रैमासिक परीक्षा - २०८१

विषय: ....................................... कक्षा: ...................... समय: २ घण्टा १५ मिनेट
पूर्णाङ्क: ५०                                                          उत्तीर्णाङ्क: १८

[परीक्षार्थीहरूले सकेसम्म आफ्नै शब्दमा मौलिक उत्तर दिनुपर्नेछ। दायाँ किनारमा अङ्क दिइएको छ।]

समूह 'क' (अति संक्षिप्त उत्तरात्मक प्रश्नहरू) [१० × १ = १०]
१. .....................................................................................
२. .....................................................................................

समूह 'ख' (संक्षिप्त उत्तरात्मक प्रश्नहरू) [६ × ४ = २४]
११. ....................................................................................
१२. ....................................................................................

समूह 'ग' (लामो उत्तरात्मक प्रश्नहरू) [२ × ८ = १६]
१७. ....................................................................................
१८. ....................................................................................`,
  },
  {
    id: 'res-remedial-teaching-plan',
    title: 'कमजोर विद्यार्थीका लागि उपचारात्मक शिक्षण कार्ययोजना ढाँचा',
    titleEn: 'Remedial Teaching Action Plan & Diagnostic Test Rubrics',
    phase: 'assessment',
    phaseLabel: 'मूल्याङ्कन तथा परीक्षण चरण',
    phaseLabelEn: 'Assessment & Evaluation',
    category: 'उपचारात्मक शिक्षण (Remedial)',
    categoryEn: 'Remedial Pedagogy',
    level: 'सबै तह (कक्षा १-१०)',
    subject: 'गणित, अङ्ग्रेजी, विज्ञान, नेपाली',
    fileFormat: 'DOCX',
    fileSize: '310 KB',
    downloads: 8700,
    rating: 4.7,
    updatedDate: '२०८१/०४/१०',
    isFeatured: false,
    description: "त्रैमासिक परीक्षामा 'NG' वा 'D' ग्रेड ल्याएका बालबालिकाको समस्या पहिचान र सुधारात्मक शिक्षण योजना।",
    descriptionEn: 'Diagnostic checklist and tailored remedial schedule for students scoring Non-Graded (NG) or Grade D.',
    tags: ['उपचारात्मक शिक्षण', 'Remedial Plan', 'सिकाइ सुधार'],
    previewContent: `उपचारात्मक शिक्षण कार्ययोजना (Remedial Action Plan)

१. समस्याको पहिचान:
- त्रैमासिक परीक्षामा गणित विषयमा बीजगणितका सुत्र प्रयोग गर्न नसकेका विद्यार्थीहरूको सूची।

२. लक्षित विद्यार्थीहरूको संख्या: ८ जना
३. समयावधि: १५ दिन (दैनिक ३० मिनेट अतिरिक्त समय)

४. सुधारात्मक क्रियाकलापहरू:
- ठोस शैक्षिक सामग्री प्रयोग गरी सुत्रको ज्यामितीय प्रमाणीकरण सिकाउने।
- साथी शिक्षण (Peer Tutoring): राम्रो जान्ने साथीसँग जोडी बनाएर अभ्यास गराउने।
- व्यक्तिगत ध्यान र नियमित पृष्ठपोषण।

५. पुन: परीक्षण र नतिजा:
- १५ दिनपछि लिइएको निदान परीक्षामा ८ जनामध्ये ७ जनाले ५०% भन्दा बढी अङ्क प्राप्त गरी सुधार देखाए।`,
  },

  // PHASE 4: REFLECTION & ACTION RESEARCH
  {
    id: 'res-action-research-format',
    title: 'शिक्षक बढुवा तथा पेसागत विकासका लागि कार्यमूलक अनुसन्धान ढाँचा (Action Research)',
    titleEn: 'Standard Action Research Report Template for Teacher Promotion',
    phase: 'reflection',
    phaseLabel: 'आत्म-मूल्याङ्कन तथा पेसागत विकास',
    phaseLabelEn: 'Reflection & Action Research',
    category: 'कार्यमूलक अनुसन्धान (Action Research)',
    categoryEn: 'Action Research',
    level: 'सबै शिक्षक (स्थायी तथा अस्थायी)',
    subject: 'शिक्षक पेसागत विकास (TPD)',
    fileFormat: 'DOCX',
    fileSize: '520 KB',
    downloads: 27600,
    rating: 5.0,
    updatedDate: '२०८१/०३/१५',
    isFeatured: true,
    description: 'शिक्षक सेवा आयोगको कार्यसम्पादन मूल्याङ्कनमा अङ्क प्राप्त हुने योजना (Plan), कार्य (Act), अवलोकन (Observe), र प्रतिबिम्बन (Reflect) चक्र।',
    descriptionEn: 'Complete PAOR cycle action research template eligible for TSC promotion points, validated by EDCU inspectors.',
    tags: ['Action Research', 'कार्यमूलक अनुसन्धान', 'बढुवा कासमू', 'PAOR Cycle'],
    previewContent: `कार्यमूलक अनुसन्धान प्रतिवेदन (Action Research Report)

शीर्षक: "कक्षा ७ का विद्यार्थीहरूमा गणित विषयको ज्यामिति सिकाइमा सुधार ल्याउन प्रयोगात्मक विधिको प्रभावकारिता"

१. पृष्ठभूिम तथा समस्याको पहिचान:
- कक्षा ७ का ३२ जना विद्यार्थीमध्ये अधिकांशले कोणको मापन र त्रिभुजका प्रकार पहिचानमा द्विविधा देखाएको।

२. अनुसन्धानका उद्देश्यहरू:
क) प्रयोगात्मक सामग्री मार्फत कोणको मापन सीप विकास गर्नु।
ख) विद्यार्थीहरूको ज्यामिति प्रतिको डर हटाई सक्रिय सहभागिता बढाउनु।

३. कार्यमूलक अनुसन्धान चक्र (PAOR Cycle):
क) योजना (Plan): कागज पट्याउने र जियोबोर्ड विधिको पाठ योजना तर्जुमा।
ख) कार्य (Act): १० दिनसम्म दैनिक ज्यामितीय सामग्री निर्माण र अभ्यास।
ग) अवलोकन (Observe): विद्यार्थीहरूको सहभागिता र कार्यसम्पादन रुब्रिक्सद्वारा रेकर्ड।
घ) प्रतिबिम्बन (Reflect): नतिजा विश्लेषण गर्दा ८५% विद्यार्थीले सही कोण नाप्न सकेको पाइयो।

४. प्राप्त निष्कर्ष तथा आगामी योजना:
- ठोस सामग्री प्रयोग गर्दा अमूर्त धारणा सजिलै बुझिने पुष्टि भयो। यसलाई अन्य पाठहरूमा पनि निरन्तरता दिइनेछ।

अनुसन्धानकर्ता शिक्षक: .............................   प्रधानाध्यापक प्रमाणीकरण: .............................`,
  },
  {
    id: 'res-teacher-reflection-log',
    title: 'दैनिक शिक्षक आत्म-समीक्षा दैनिकी तथा पोर्टफोलियो फाराम',
    titleEn: 'Teacher Daily Self-Reflection Journal & Portfolio Checklist',
    phase: 'reflection',
    phaseLabel: 'आत्म-मूल्याङ्कन तथा पेसागत विकास',
    phaseLabelEn: 'Reflection & Action Research',
    category: 'शिक्षक दैनिकी (Reflection Log)',
    categoryEn: 'Reflective Teaching',
    level: 'सबै शिक्षक',
    subject: 'पेसागत सक्षमता',
    fileFormat: 'DOCX',
    fileSize: '340 KB',
    downloads: 7200,
    rating: 4.8,
    updatedDate: '२०८१/०२/०५',
    isFeatured: false,
    description: 'आजको कक्षामा के राम्रो भयो? कहाँ कमजोरी रह्यो? भोलि के सुधार गर्ने? भन्ने ३ बुँदे आत्म-चिन्तन ढाँचा।',
    descriptionEn: 'Daily reflective journal helping teachers record successes, difficulties encountered, and tomorrow’s improvements.',
    tags: ['शिक्षक दैनिकी', 'Self Reflection', 'पोर्टफोलियो'],
    previewContent: `दैनिक शिक्षक आत्म-समीक्षा दैनिकी (Teacher Reflection Log)

मिति: ........................... कक्षा: ................ विषय: ........................... पाठ: .................................

१. आजको कक्षामा सबैभन्दा प्रभावकारी के भयो? (What went well today?)
- विद्यार्थीहरूले समूह कार्यमा उत्साहपूर्वक सहभागिता जनाए र उदाहरणहरू आफ्नै गाउँघरबाट दिए।

२. कहाँ अवरोध वा कठिनाइ आयो? (What challenges arose?)
- समय व्यवस्थापनमा केही ढिलाइ भयो, जसले गर्दा अन्तिम मूल्याङ्कन हतारमा गर्नुपर्यो।

३. भोलिको पाठमा म के सुधार गर्छु? (What will I do differently tomorrow?)
- समूह छलफलको समय १० मिनेटमा सीमित गर्ने र समय जनाउ घण्टी प्रयोग गर्ने।`,
  },

  // PHASE 5: OFFICIAL FORMS & ADMINISTRATION
  {
    id: 'res-transfer-application-forms',
    title: 'शिक्षक सरुवा निवेदन, सहमति पत्र र सिफारिस ढाँचा (Teacher Transfer Pack)',
    titleEn: 'Teacher Inter-District & Local Transfer Application Form Pack',
    phase: 'official_forms',
    phaseLabel: 'प्रशासनिक तथा सरकारी फारामहरू',
    phaseLabelEn: 'Official Documents & Forms',
    category: 'शिक्षक सरुवा (Teacher Transfer)',
    categoryEn: 'Teacher Transfer',
    level: 'सामुदायिक विद्यालयका स्थायी शिक्षक',
    subject: 'शिक्षा नियमावली २०५९ नियम ९९',
    fileFormat: 'DOCX',
    fileSize: '580 KB',
    downloads: 38900,
    rating: 5.0,
    updatedDate: '२०८१/०४/०१',
    isFeatured: true,
    description: 'विद्यालय सहमति पत्र (छाड्ने र लिने), स्थानीय तह शिक्षा शाखाको सिफारिस, र EDCU मा दिइने आधिकारिक निवेदन।',
    descriptionEn: 'Complete legal paperwork for inter-district and intra-district school teacher transfers under Rule 99.',
    tags: ['शिक्षक सरुवा', 'सहमति पत्र', 'सरुवा निवेदन', 'नियम ९९'],
    previewContent: `शिक्षक सरुवाको लागि निवेदन (आधिकारिक ढाँचा)

मिति: २०८१/..../....
श्रीमान् प्रमुख,
शिक्षा विकास तथा समन्वय इकाई, ................................।
(मार्फत: ................................ गाउँपालिका / नगरपालिका, शिक्षा युवा तथा खेलकुद शाखा)

विषय: शिक्षक सरुवा गरिपाउँ।

महोदय,
उपरोक्त सम्बन्धमा म निवेदक यस ..................................... जिल्लाको ............................. नगरपालिका वडा नं. ...... मा अवस्थित श्री ........................................ माध्यमिक विद्यालयमा मिति .......................... देखि स्थायी ........................ तहको शिक्षक पदमा कार्यरत छु।

मेरो घरायसी व्यवहार तथा ................................................................ कारणले गर्दा यस विद्यालयबाट ............................. जिल्ला ............................. नगरपालिका स्थित श्री ........................................ माध्यमिक विद्यालयको रिक्त ........................ पदमा सरुवा हुन चाहेको छु।

उक्त दुवै विद्यालय व्यवस्थापन समिति र सम्बन्धित स्थानीय तहको सरुवा सहमति पत्र यसै साथ संलग्न राखी यो निवेदन पेश गरेको छु। कानुन बमोजिम सरुवाको आवश्यक निर्णय गरिदिनुहुन सादर अनुरोध गर्दछु।

संलग्न कागजातहरू:
१. कार्यरत विद्यालयको छाड्ने सहमति पत्र
२. सरुवा हुन चाहेको विद्यालयको लिने सहमति पत्र
३. दुवै स्थानीय तहको सिफारिस
४. स्थायी नियुक्ति पत्र तथा पदस्थापन पत्रको प्रतिलिपि
५. नागरिकताको प्रतिलिपि

निवेदक:
नाम: ....................................................
पद/तह: .................................................
संकेत नं. (रोल नं.): .................................
फोन नं.: ................................................`,
  },
  {
    id: 'res-promotion-kasamu-form',
    title: 'शिक्षक कार्यसम्पादन मूल्याङ्कन फाराम (कासमू - अनुसूची १४)',
    titleEn: 'Teacher Performance Evaluation Form (CASMU - Schedule 14)',
    phase: 'official_forms',
    phaseLabel: 'प्रशासनिक तथा सरकारी फारामहरू',
    phaseLabelEn: 'Official Documents & Forms',
    category: 'बढुवा फाराम (Promotion CASMU)',
    categoryEn: 'Teacher Promotion',
    level: 'सबै स्थायी शिक्षक',
    subject: 'शिक्षा नियमावली नियम ३४',
    fileFormat: 'PDF',
    fileSize: '620 KB',
    downloads: 31200,
    rating: 5.0,
    updatedDate: '२०८१/०४/१५',
    isFeatured: true,
    description: 'शिक्षक सेवा आयोगको कार्यसम्पादन मूल्याङ्कन (कासमू) फाराम। सुपरिवेक्षक (पुनरावलोकनकर्ता) का अङ्क र निर्देशन सहित।',
    descriptionEn: 'Official TSC Schedule 14 CASMU evaluation document essential for seniority and performance promotion.',
    tags: ['कासमू फाराम', 'शिक्षक बढुवा', 'अनुसूची १४', 'TSC Promotion'],
    previewContent: `अनुसूची - १४ (नियम ३४ सँग सम्बन्धित)
शिक्षकको कार्यसम्पादन मूल्याङ्कन फाराम (कासमू)

मूल्याङ्कन अवधि: शैक्षिक सत्र २०८०/०८१

खण्ड 'क' - शिक्षकले भर्ने विवरण:
१. शिक्षकको पूरा नाम: ....................................................
२. शिक्षक संकेत नम्बर (क.सं.को.): .....................................
३. कार्यरत विद्यालय: ....................................................
४. पद, श्रेणी र तह: ....................................................
५. स्थायी नियुक्तिको मिति: .............................................

खण्ड 'ख' - कार्यसम्पादन अङ्क विभाजन (कुल १०० अङ्क):
- १. कार्यसम्पादन (शिक्षण सिकाइ उपलब्धि): ३५ अङ्क
- २. ज्येष्ठता (स्थायी सेवा वर्ष): ३५ अङ्क
- ३. शैक्षिक योग्यता: २० अङ्क
- ४. तालिम: १० अङ्क

सुपरिवेक्षकको मूल्याङ्कन तथा दस्तखत: ................................
पुनरावलोकन समितिको निर्णय: ........................................`,
  },
  {
    id: 'res-teacher-leave-application',
    title: 'शिक्षक बिदा निवेदन ढाँचा (आकस्मिक, बिरामी, प्रसूति, किरिया, अध्ययन)',
    titleEn: 'Official Teacher Leave Application Forms & Leave Record Ledger',
    phase: 'official_forms',
    phaseLabel: 'प्रशासनिक तथा सरकारी फारामहरू',
    phaseLabelEn: 'Official Documents & Forms',
    category: 'बिदा निवेदन (Leave Application)',
    categoryEn: 'Teacher Leave',
    level: 'सबै शिक्षक तथा कर्मचारी',
    subject: 'शिक्षा नियमावली बिदा नियम',
    fileFormat: 'DOCX',
    fileSize: '240 KB',
    downloads: 22100,
    rating: 4.8,
    updatedDate: '२०८१/०२/०१',
    isFeatured: false,
    description: 'शिक्षा नियमावली अनुसार शिक्षकले पाउने ६ प्रकारका बिदाहरू (भैपरी, पर्व, बिरामी, प्रसूति/प्रसूति स्याहार, किरिया, अध्ययन) को आधिकारिक ढाँचा।',
    descriptionEn: 'Ready-to-print leave application formats according to Nepal Education Regulations.',
    tags: ['बिदा निवेदन', 'Leave Form', 'आकस्मिक बिदा'],
    previewContent: `शिक्षक बिदाको निवेदन ढाँचा

मिति: .....................................
श्रीमान् प्रधानाध्यापकज्यू,
.................................................. माध्यमिक विद्यालय, ................................।

विषय: बिदा स्वीकृत गरिपाउँ।

महोदय,
म यस विद्यालयमा कार्यरत ............................ तहको शिक्षक हुँ। मलाई मिति .......................... देखि मिति .......................... सम्म जम्मा ...... दिन ................................................................ कारणले गर्दा विद्यालयमा उपस्थित भई अध्यापन गर्न असमर्थ भएको छु।

अतः मेरो सञ्चित ................................. (भैपरी/बिरामी/किरिया/प्रसूति) बिदाबाट कट्टा हुने गरी उक्त ...... दिनको बिदा स्वीकृत गरिदिनुहुन सादर अनुरोध गर्दछु।

निवेदक:
दस्तखत: .......................................
नाम: ...........................................
पद: ............................................`,
  },
  {
    id: 'res-property-declaration-form',
    title: 'शिक्षक सम्पत्ति विवरण फाराम (Property Declaration Form)',
    titleEn: 'Annual Property Declaration Form for Teachers (Schedule 1)',
    phase: 'official_forms',
    phaseLabel: 'प्रशासनिक तथा सरकारी फारामहरू',
    phaseLabelEn: 'Official Documents & Forms',
    category: 'सम्पत्ति विवरण (Property Form)',
    categoryEn: 'Administrative Forms',
    level: 'सबै स्थायी तथा राहत शिक्षक',
    subject: 'भ्रष्टाचार निवारण ऐन २०५९',
    fileFormat: 'PDF',
    fileSize: '410 KB',
    downloads: 18500,
    rating: 4.9,
    updatedDate: '२०८१/०४/२०',
    isFeatured: false,
    description: 'प्रत्येक आर्थिक वर्ष सकिएको ६० दिनभित्र अनिवार्य रूपमा बुझाउनुपर्ने राष्ट्रिय सतर्कता केन्द्रको सम्पत्ति विवरण फाराम।',
    descriptionEn: 'Mandatory annual asset declaration form for all government school teachers under Anti-Corruption Act.',
    tags: ['सम्पत्ति विवरण', 'सतर्कता केन्द्र', 'Property Form'],
    previewContent: `सम्पत्ति विवरण फाराम (भ्रष्टाचार निवारण ऐन, २०५९ को दफा ५० बमोजिम)

आर्थिक वर्ष: २०८०/०८१

१. कर्मचारीको नाम: ........................................................
२. पद/तह: ................................... संकेत नं.: ....................
३. कार्यरत कार्यालय/विद्यालय: ............................................

विवरणमा समावेश हुने शीर्षकहरू:
- घर/जग्गा (घर नम्बर, कित्ता नम्बर, क्षेत्रफल, आर्जनको स्रोत)
- सुन/चाँदी, बहुमूल्य धातु र नगद मौज्दात
- बैंक तथा वित्तीय संस्थामा रहेको शेयर/खाता
- ऋण तथा दायित्व विवरण`,
  },

  // PHASE 6: TSC & LICENSING PREPARATION
  {
    id: 'res-tsc-primary-syllabus',
    title: 'शिक्षक सेवा आयोग (TSC) प्रावि तह खुला प्रतियोगितात्मक परीक्षा पाठ्यक्रम',
    titleEn: 'TSC Primary Level Open Competition Complete Syllabus & Marks Scheme',
    phase: 'tsc_prep',
    phaseLabel: 'शिक्षक सेवा आयोग तथा लाइसेन्स',
    phaseLabelEn: 'TSC Exam & License Prep',
    category: 'पाठ्यक्रम (TSC Syllabus)',
    categoryEn: 'TSC Syllabus',
    level: 'प्राथमिक तह (कक्षा १-५)',
    subject: 'सामान्य तथा विषयगत परीक्षा',
    fileFormat: 'PDF',
    fileSize: '950 KB',
    downloads: 36500,
    rating: 5.0,
    updatedDate: '२०८१/०५/०१',
    isFeatured: true,
    description: 'प्रथम पत्र (सामान्य परीक्षा १०० अङ्क) र द्वितीय पत्र (विषयगत १०० अङ्क) को विस्तृत पाठ्यक्रम र अङ्कभार।',
    descriptionEn: 'Official syllabus for Primary level TSC teachers: General paper (GK, Education, ICT, Constitution) and Pedagogy.',
    tags: ['TSC प्रावि', 'TSC Syllabus', 'प्रथम पत्र', 'शिक्षक सेवा'],
    previewContent: `शिक्षक सेवा आयोग - प्राथमिक तह खुला प्रतियोगिता परीक्षा पाठ्यक्रम

प्रथम पत्र: सामान्य परीक्षा (पूर्णाङ्क: १००, उत्तीर्णाङ्क: ५०, समय: १ घण्टा)
- खण्ड 'क': सामान्य ज्ञान (GK) - २० प्रश्न (४० अङ्क)
  (नेपालको भूगोल, इतिहास, आर्थिक तथा सामाजिक अवस्था, वातावरण, समसामयिक)
- खण्ड 'ख': शिक्षा सम्बन्धी आधारभूत ज्ञान - १५ प्रश्न (३० अङ्क)
  (शिक्षा मनोविज्ञान, सिकाइ सिद्धान्त, पाठ्यक्रम, शिक्षण विधि र मूल्याङ्कन)
- खण्ड 'ग': सूचना तथा सञ्चार प्रविधि (ICT) - ५ प्रश्न (१० अङ्क)
- खण्ड 'घ': संविधान, शिक्षा ऐन तथा नियमहरू - ५ प्रश्न (१० अङ्क)
- खण्ड 'ङ': सामान्य बौद्धिक परीक्षण (IQ) - ५ प्रश्न (१० अङ्क)

द्वितीय पत्र: विषयगत परीक्षा (पूर्णाङ्क: १००, उत्तीर्णाङ्क: ४०, समय: ३ घण्टा)
- नेपाली, अङ्ग्रेजी, गणित, विज्ञान र सामाजिक अध्ययनको शिक्षण विधि र विषयवस्तु।`,
  },
  {
    id: 'res-tsc-model-set-gk-edu',
    title: 'TSC सामान्य परीक्षा (GK, शिक्षा, ऐन र ICT) ५०० वस्तुगत प्रश्नोत्तर हातेपुस्तिका',
    titleEn: '500 TSC General Exam Model MCQ Questions with Answers',
    phase: 'tsc_prep',
    phaseLabel: 'शिक्षक सेवा आयोग तथा लाइसेन्स',
    phaseLabelEn: 'TSC Exam & License Prep',
    category: 'नमुना प्रश्नोत्तर (Model Questions)',
    categoryEn: 'Model Questions',
    level: 'प्रावि, निमावि र मावि',
    subject: 'सामान्य परीक्षा (Paper 1)',
    fileFormat: 'PDF',
    fileSize: '2.8 MB',
    downloads: 42100,
    rating: 5.0,
    updatedDate: '२०८१/०६/०५',
    isFeatured: true,
    description: 'नेपालको संविधान, शिक्षा ऐन २०२८, शिक्षा नियमावली २०५९ र नवीनतम समसामयिक घटनाहरू समेटिएको नमुना सेट।',
    descriptionEn: '500 high-yield multiple-choice questions for Paper 1 preparation with answer keys and rationale.',
    tags: ['TSC MCQ', 'वस्तुगत प्रश्नोत्तर', 'शिक्षा ऐन २०२८', 'सामान्य ज्ञान'],
    previewContent: `शिक्षक सेवा आयोग प्रथम पत्र नमुना वस्तुगत प्रश्नहरू

प्रश्न १: शिक्षा ऐन, २०२८ (संशोधन सहित) अनुसार प्राथमिक शिक्षा भन्नाले कुन कक्षासम्मको शिक्षालाई बुझाउँछ?
क) कक्षा १ देखि ३
ख) कक्षा १ देखि ५ (सही उत्तर)
ग) कक्षा १ देखि ८
घ) बालविकास देखि कक्षा ५

प्रश्न २: 'शिक्षा मनोविज्ञान शिक्षकका लागि किन आवश्यक छ?'
क) बालबालिकाको सिकाइ क्षमता र आवश्यकता बुझ्न (सही उत्तर)
ख) कडा अनुशासन कायम गर्न
ग) परीक्षा सञ्चालन गर्न
घ) तलब निर्धारण गर्न

प्रश्न ३: अक्षराङ्कन पद्धति, २०७८ अनुसार 'NG' (Non-Graded) प्राप्त गर्न सैद्धान्तिकतर्फ न्यूनतम कति अङ्क ल्याउनुपर्छ?
क) ३२% भन्दा कम
ख) ३५% भन्दा कम (सही उत्तर)
ग) ४०% भन्दा कम
घ) ५०% भन्दा कम`,
  },
  {
    id: 'res-license-nimawi-mawi',
    title: 'शिक्षक अध्यापन अनुमतिपत्र (License) नमुना परीक्षा सेट तथा हल',
    titleEn: 'Teaching License Model Exam Set & Solved Explanations',
    phase: 'tsc_prep',
    phaseLabel: 'शिक्षक सेवा आयोग तथा लाइसेन्स',
    phaseLabelEn: 'TSC Exam & License Prep',
    category: 'लाइसेन्स तयारी (License Prep)',
    categoryEn: 'License Exam',
    level: 'निम्न माध्यमिक र माध्यमिक तह',
    subject: 'अध्यापन अनुमतिपत्र',
    fileFormat: 'PDF',
    fileSize: '1.9 MB',
    downloads: 38400,
    rating: 4.9,
    updatedDate: '२०८१/०५/१२',
    isFeatured: false,
    description: '५० वटा बहुवैकल्पिक प्रश्नहरूको वास्तविक परीक्षा ढाँचाको सेट, उत्तरपुस्तिका र विस्तृत समाधान।',
    descriptionEn: 'Official mock exam matching the 50 MCQ format (100 marks) required to obtain the permanent teaching license.',
    tags: ['शिक्षक लाइसेन्स', 'License Model Set', 'निमावि मावि लाइसेन्स'],
    previewContent: `शिक्षक अध्यापन अनुमतिपत्र (Teaching License) नमुना सेट

१. राष्ट्रिय पाठ्यक्रम प्रारूप, २०७६ अनुसार आधारभूत तह (कक्षा १-३) को पाठ्यक्रम कुन ढाँचामा आधारित छ?
क) विषयगत ढाँचा
ख) अन्तरविषयक (एकीकृत) ढाँचा (सही उत्तर)
ग) बहुविषयक ढाँचा
घ) कार्यमूलक ढाँचा

२. दैनिक पाठ योजनाको सबैभन्दा महत्त्वपूर्ण अङ्ग कुन हो?
क) शिक्षण सामग्री
ख) विशिष्ट उद्देश्य (सही उत्तर)
ग) गृहकार्य
घ) पूर्वज्ञान परीक्षण

३. कुनै शिक्षकले असाधारण बिदा बढीमा कति अवधिसम्म पाउन सक्ने कानुनी व्यवस्था छ?
क) १ वर्ष
ख) २ वर्ष
ग) ३ वर्ष (सही उत्तर)
घ) ५ वर्ष`,
  },
];
