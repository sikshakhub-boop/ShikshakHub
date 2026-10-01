export type TeachingPhase = 'pre_active' | 'interactive' | 'post_active' | 'administrative';

export type TeachingCategory =
  | 'lesson_planning'
  | 'tlm_materials'
  | 'pedagogy_methods'
  | 'assessment_cas'
  | 'action_research'
  | 'classroom_mgmt'
  | 'administrative_forms';

export interface TeachingPhaseResource {
  id: string;
  title: string;
  titleEn: string;
  phase: TeachingPhase;
  phaseLabel: string;
  phaseLabelEn: string;
  category: TeachingCategory;
  categoryLabel: string;
  categoryLabelEn: string;
  gradeLevel: string;
  subject?: string;
  format: 'DOCX' | 'PDF' | 'XLSX' | 'TOOL';
  fileSize: string;
  downloads: number;
  publishedDateBS: string;
  isEditable: boolean;
  tags: string[];
  description: string;
  objectives: string[];
  templateSnippet?: string;
  downloadUrl?: string;
}

export const TEACHING_PHASE_CONFIG: Record<
  TeachingPhase,
  { labelNp: string; labelEn: string; descNp: string; descEn: string; badgeColor: string }
> = {
  pre_active: {
    labelNp: 'शिक्षण पूर्व चरण (योजना तथा तयारी)',
    labelEn: 'Pre-Active Phase (Planning & Preparation)',
    descNp: 'कक्षाकोठा प्रवेश गर्नुअघि पाठ योजना, शैक्षिक सामग्री, एकाइ योजना र वार्षिक कार्ययोजना निर्माण।',
    descEn: 'Lesson plans, teaching learning materials (TLM), unit plans, and annual academic calendars.',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200'
  },
  interactive: {
    labelNp: 'शिक्षण प्रक्रिया चरण (कक्षा सञ्चालन तथा सहजीकरण)',
    labelEn: 'Interactive Phase (Classroom Execution & Engagement)',
    descNp: 'कक्षाकोठामा बालमैत्री सहजीकरण, सहभागितामूलक शिक्षण विधि, आईसीटी प्रयोग र कक्षा व्यवस्थापन।',
    descEn: 'Participatory teaching pedagogies, classroom ground rules, active student engagement, and ICT.',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200'
  },
  post_active: {
    labelNp: 'शिक्षण पश्चात् चरण (मूल्याङ्कन तथा लेखाजोखा)',
    labelEn: 'Post-Active Phase (Assessment, Reflection & Remedial)',
    descNp: 'निरन्तर विद्यार्थी मूल्याङ्कन (CAS), त्रैमासिक प्रश्नपत्र, उपचारात्मक शिक्षण र कार्यमूलक अनुसन्धान।',
    descEn: 'Continuous Assessment System (CAS), specification grid questions, remedial teaching, and action research.',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200'
  },
  administrative: {
    labelNp: 'प्रशासनिक तथा पेशागत चरण (कागजात र फारम)',
    labelEn: 'Administrative & Governance Phase (Forms & Records)',
    descNp: 'शिक्षक कार्यसम्पादन मूल्याङ्कन (कासमु), सम्पत्ति विवरण, बिदा निवेदन र सरुवा सिफारिस फारमहरू।',
    descEn: 'Teacher performance evaluation (TPE 3.2), property declaration, leave applications, and transfer requests.',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200'
  }
};

export const TEACHING_CATEGORY_CONFIG: Record<
  TeachingCategory,
  { labelNp: string; labelEn: string; icon: string }
> = {
  lesson_planning: { labelNp: 'पाठ तथा एकाइ योजना', labelEn: 'Lesson & Unit Plans', icon: 'FileText' },
  tlm_materials: { labelNp: 'शैक्षिक सामग्री (TLM)', labelEn: 'Teaching Materials (TLM)', icon: 'Layers' },
  pedagogy_methods: { labelNp: 'शिक्षण विधि र सहजीकरण', labelEn: 'Pedagogy & Facilitation', icon: 'Users' },
  assessment_cas: { labelNp: 'मूल्याङ्कन तथा CAS', labelEn: 'Assessment & CAS', icon: 'CheckCircle2' },
  action_research: { labelNp: 'कार्यमूलक अनुसन्धान', labelEn: 'Action Research', icon: 'Sparkles' },
  classroom_mgmt: { labelNp: 'कक्षाकोठा व्यवस्थापन', labelEn: 'Classroom Management', icon: 'Smile' },
  administrative_forms: { labelNp: 'सरकारी फारम तथा निवेदन', labelEn: 'Official Forms & Letters', icon: 'Building' }
};

export const TEACHING_PHASE_RESOURCES: TeachingPhaseResource[] = [
  // =========================================================================
  // 1. PRE-ACTIVE PHASE (शिक्षण पूर्व: योजना तथा तयारी चरण)
  // =========================================================================
  {
    id: 'res-pre-lesson-plan-std',
    title: 'नेपाल सरकार पाठ्यक्रम ढाँचा अनुरूप दैनिक पाठ योजना मानक ढाँचा',
    titleEn: 'Standard Daily Lesson Plan Template (CDC Nepal Aligned)',
    phase: 'pre_active',
    phaseLabel: 'शिक्षण पूर्व (योजना तथा तयारी)',
    phaseLabelEn: 'Pre-Active Phase',
    category: 'lesson_planning',
    categoryLabel: 'पाठ तथा एकाइ योजना',
    categoryLabelEn: 'Lesson & Unit Plans',
    gradeLevel: 'कक्षा १-१२ (सबै तह)',
    subject: 'सबै विषय (All Subjects)',
    format: 'DOCX',
    fileSize: '145 KB',
    downloads: 38240,
    publishedDateBS: '२०८०/२०८१',
    isEditable: true,
    tags: ['पाठ योजना', 'दैनिक पाठ योजना', 'Lesson Plan', 'CDC Template'],
    description: 'विशिष्ट उद्देश्य, शैक्षिक सामग्री (दैनिक र विशेष), शिक्षण सिकाइ क्रियाकलाप, विद्यार्थी अभ्यास, मूल्याङ्कन र गृहकार्य सहितको पूर्ण आधिकारिक वर्ड ढाँचा।',
    objectives: [
      'पाठ्यक्रम विकास केन्द्रको राष्ट्रिय ढाँचा अनुसार दैनिक पाठ योजना निर्माण गर्न सहज बनाउने',
      'स्मार्ट (SMART) विशिष्ट उद्देश्य तथा व्यवहारिक क्रियापदहरूको सही प्रयोग सुनिश्चित गर्ने',
      'शिक्षक र विद्यार्थी दुवैको सक्रिय सहभागिता हुने क्रियाकलापबद्ध चरणहरू स्पष्ट पार्ने'
    ],
    templateSnippet: `दैनिक पाठ योजना (Daily Lesson Plan)
विद्यालयको नाम: ....................................................
शिक्षकको नाम: ....................................................
कक्षा: ............. विषय: .......................................
एकाइ: ............. पाठ/शीर्षक: .................................
घण्टी/समय: ४५ मिनेट    मिति: २०८..../..../....

१. विशिष्ट उद्देश्यहरू (Specific Objectives):
   यस पाठको अन्त्यमा विद्यार्थीहरू निम्न कार्य गर्न सक्षम हुनेछन्:
   क) ............................................................................
   ख) ............................................................................

२. शैक्षिक सामग्रीहरू (Teaching Learning Materials):
   क) दैनिक प्रयोगका सामग्री: चक, डस्टर, मार्कर, सेतोपाटी, पाठ्यपुस्तक
   ख) विशेष सामग्री: ............................................................

३. शिक्षण सिकाइ क्रियाकलापहरू (Teaching-Learning Activities):
   क) पूर्वज्ञान परीक्षण र उत्प्रेरणा (Engagement - ५ मिनेट):
      - अघिल्लो पाठको पुनरावलोकन र चित्र/प्रश्न मार्फत पाठ प्रवेश।
   ख) विषयवस्तु प्रस्तुतीकरण तथा अन्वेषण (Exploration - १५ मिनेट):
      - नयाँ अवधारणाहरूको व्याख्या, उदाहरण प्रदर्शन र समूह छलफल।
   ग) विद्यार्थी अभ्यास तथा सहजीकरण (Elaboration - १५ मिनेट):
      - विद्यार्थीहरूलाई जोडी वा समूहमा कार्य गराउने र शिक्षकद्वारा सहजीकरण।

४. मूल्याङ्कन (Evaluation - ७ मिनेट):
   - आज सिकेका प्रमुख बुँदाहरूमा आधारित मौखिक/लिखित प्रश्नोत्तर।

५. गृहकार्य वा परियोजना कार्य (Homework/Assignment - ३ मिनेट):
   - सिकाइ सुदृढीकरणका लागि सिर्जनात्मक कार्य प्रदान गर्ने।`
  },
  {
    id: 'res-pre-annual-action-plan',
    title: 'विद्यालय वार्षिक शैक्षिक कार्ययोजना तथा क्यालेन्डर ढाँचा (२२० कार्यदिन)',
    titleEn: 'Annual Academic Action Plan & School Calendar Template (220 Days)',
    phase: 'pre_active',
    phaseLabel: 'शिक्षण पूर्व (योजना तथा तयारी)',
    phaseLabelEn: 'Pre-Active Phase',
    category: 'lesson_planning',
    categoryLabel: 'पाठ तथा एकाइ योजना',
    categoryLabelEn: 'Lesson & Unit Plans',
    gradeLevel: 'विद्यालय समग्र (कक्षा १-१२)',
    format: 'XLSX',
    fileSize: '320 KB',
    downloads: 19450,
    publishedDateBS: '२०८१ वैशाख',
    isEditable: true,
    tags: ['वार्षिक कार्ययोजना', 'शैक्षिक क्यालेन्डर', 'Annual Plan', 'Work Schedule'],
    description: 'शिक्षा ऐन र नियमावली अनुसार २२० दिन विद्यालय खुल्ने र न्यूनतम १९२ दिन पठनपाठन हुने गरी त्रैमासिक परीक्षा, बिदा र अतिरिक्त क्रियाकलाप तालिका।',
    objectives: [
      'वर्षभरिको कुल १९२ शिक्षण दिनको विषयगत घण्टी बाँडफाँड गर्न',
      'त्रैमासिक, अर्धवार्षिक र वार्षिक परीक्षा समयमै सम्पन्न गर्न',
      'शुक्रबारका अतिरिक्त क्रियाकलाप (ECA) योजनाबद्ध सञ्चालन गर्न'
    ],
    templateSnippet: `वार्षिक कार्ययोजना ढाँचा (Academic Work Plan Outline):
महिना | सम्भावित पठनपाठन दिन | शिक्षण गरिने एकाइहरू | सम्भावित शिक्षण घण्टी | अतिरिक्त क्रियाकलाप / मूल्याङ्कन
वैशाख | २२ दिन | एकाइ १ र २ प्रारम्भ | २२ घण्टी | भर्ना अभियान, स्वागत कार्यक्रम
जेठ   | २४ दिन | एकाइ २ बाँकी र एकाइ ३ | २४ घण्टी | हाजिरीजवाफ प्रतियोगिता
असार  | २३ दिन | एकाइ ४ | २३ घण्टी | प्रथम त्रैमासिक परीक्षा
साउन  | १९ दिन | एकाइ ५ | १९ घण्टी | नतिजा प्रकाशन तथा समीक्षा`
  },
  {
    id: 'res-pre-unit-plan',
    title: 'विषयगत एकाइ योजना ढाँचा (Unit Plan Framework)',
    titleEn: 'Subject-wise Comprehensive Unit Plan Framework',
    phase: 'pre_active',
    phaseLabel: 'शिक्षण पूर्व (योजना तथा तयारी)',
    phaseLabelEn: 'Pre-Active Phase',
    category: 'lesson_planning',
    categoryLabel: 'पाठ तथा एकाइ योजना',
    categoryLabelEn: 'Lesson & Unit Plans',
    gradeLevel: 'कक्षा ४-१०',
    format: 'DOCX',
    fileSize: '110 KB',
    downloads: 14200,
    publishedDateBS: '२०८०',
    isEditable: true,
    tags: ['एकाइ योजना', 'Unit Plan', 'Syllabus Breakdown'],
    description: 'कुनै एक एकाइ अध्यापन गर्न आवश्यक समय (घण्टी), सिकाइ सक्षमता, उप-शीर्षकहरू, शिक्षण सामग्री र मूल्याङ्कन सूचकहरूको एकीकृत विवरण।',
    objectives: [
      'दैनिक पाठ योजनाहरूलाई एकाइको मूल उद्देश्यसँग जोड्न',
      'एकाइगत समय र सामग्रीको पूर्वव्यवस्थापन गर्न'
    ]
  },
  {
    id: 'res-pre-tlm-lowcost-guide',
    title: 'कम लागत र शून्य लागत शैक्षिक सामग्री निर्माण तथा प्रयोग दिग्दर्शन',
    titleEn: 'Low-Cost and No-Cost Teaching Learning Materials (TLM) Handbook',
    phase: 'pre_active',
    phaseLabel: 'शिक्षण पूर्व (योजना तथा तयारी)',
    phaseLabelEn: 'Pre-Active Phase',
    category: 'tlm_materials',
    categoryLabel: 'शैक्षिक सामग्री (TLM)',
    categoryLabelEn: 'Teaching Materials (TLM)',
    gradeLevel: 'कक्षा १-८ (आधारभूत तह)',
    format: 'PDF',
    fileSize: '4.2 MB',
    downloads: 27300,
    publishedDateBS: '२०७९',
    isEditable: false,
    tags: ['शैक्षिक सामग्री', 'TLM', 'Zero Cost Materials', 'Hands-on Learning'],
    description: 'स्थानीय स्तरमा पाइने कच्चा पदार्थ, माटो, काठका टुक्रा, बोतल, कागज र पातहरूबाट गणित, विज्ञान र भाषाका ५०+ सामग्री निर्माण विधि।',
    objectives: [
      'अमूर्त अवधारणाहरूलाई मूर्त रूप दिन स्थानीय सामग्रीको प्रयोग गर्ने',
      'विद्यालयको बजेट न्यून हुँदा पनि प्रभावकारी प्रयोगात्मक सिकाइ सम्भव बनाउने'
    ]
  },
  {
    id: 'res-pre-baseline-diagnostic',
    title: 'सत्र प्रारम्भिक विद्यार्थी पूर्वज्ञान तथा आधाररेखा परीक्षण फारम (FLN Tool)',
    titleEn: 'Student Baseline & Foundational Literacy/Numeracy Diagnostic Tool',
    phase: 'pre_active',
    phaseLabel: 'शिक्षण पूर्व (योजना तथा तयारी)',
    phaseLabelEn: 'Pre-Active Phase',
    category: 'assessment_cas',
    categoryLabel: 'मूल्याङ्कन तथा CAS',
    categoryLabelEn: 'Assessment & CAS',
    gradeLevel: 'कक्षा १-५',
    format: 'DOCX',
    fileSize: '190 KB',
    downloads: 11800,
    publishedDateBS: '२०८०',
    isEditable: true,
    tags: ['पूर्वज्ञान परीक्षण', 'FLN', 'Diagnostic Test', 'Baseline'],
    description: 'नयाँ शैक्षिक सत्र सुरु गर्दा विद्यार्थीको पठन, लेखन, संख्या ज्ञान र व्यवहारिक सीपको प्रारम्भिक स्तर नाप्ने रुब्रिक।',
    objectives: [
      'प्रत्येक विद्यार्थीको वास्तविक सिकाइ स्तर पत्ता लगाउन',
      'उपचारात्मक वा द्रुत सिकाइ (Bridging) कक्षाको योजना बनाउन'
    ]
  },
  {
    id: 'res-pre-tg-handbook',
    title: 'शिक्षक निर्देशिका (Teacher Guide - TG) प्रभावकारी प्रयोग विधि तथा मार्गचित्र',
    titleEn: 'Teacher Guide (TG) Effective Utilization Manual for Educators',
    phase: 'pre_active',
    phaseLabel: 'शिक्षण पूर्व (योजना तथा तयारी)',
    phaseLabelEn: 'Pre-Active Phase',
    category: 'pedagogy_methods',
    categoryLabel: 'शिक्षण विधि र सहजीकरण',
    categoryLabelEn: 'Pedagogy & Facilitation',
    gradeLevel: 'कक्षा १-१२',
    format: 'PDF',
    fileSize: '1.9 MB',
    downloads: 16500,
    publishedDateBS: '२०८०',
    isEditable: false,
    tags: ['शिक्षक निर्देशिका', 'TG Guide', 'Pedagogical Guidelines'],
    description: 'पाठ्यक्रम विकास केन्द्र (CDC) द्वारा प्रकाशित शिक्षक निर्देशिकालाई दैनिक कक्षाकोठामा अधिकतम सदुपयोग गर्ने तरिका।',
    objectives: [
      'पाठ्यक्रमका सिकाइ उपलब्धिलाई कक्षा शिक्षणसँग तालमेल मिलाउन',
      'पाठ्यपुस्तकका अभ्यासहरू कसरी सहजीकरण गर्ने भन्ने विधि बुझ्न'
    ]
  },

  // =========================================================================
  // 2. INTERACTIVE PHASE (शिक्षण प्रक्रिया: कक्षा सञ्चालन तथा सहजीकरण चरण)
  // =========================================================================
  {
    id: 'res-int-active-pedagogies',
    title: 'सक्रिय तथा बालमैत्री सहभागितामूलक शिक्षण विधिहरू (२० व्यवहारिक विधिहरू)',
    titleEn: 'Active and Child-Centered Participatory Teaching Methodologies Handbook',
    phase: 'interactive',
    phaseLabel: 'शिक्षण प्रक्रिया (कक्षा सञ्चालन)',
    phaseLabelEn: 'Interactive Phase',
    category: 'pedagogy_methods',
    categoryLabel: 'शिक्षण विधि र सहजीकरण',
    categoryLabelEn: 'Pedagogy & Facilitation',
    gradeLevel: 'कक्षा १-१०',
    format: 'PDF',
    fileSize: '2.5 MB',
    downloads: 31200,
    publishedDateBS: '२०८०',
    isEditable: false,
    tags: ['शिक्षण विधि', 'Active Learning', 'Think-Pair-Share', 'Jigsaw', 'Role Play'],
    description: 'थिङ्क-पेयर-सेयर (Think-Pair-Share), जिगस (Jigsaw), ग्यालरी वाक (Gallery Walk), भूमिका निर्वाह (Role Play) र समूह छलफल सञ्चालन दिग्दर्शन।',
    objectives: [
      'शिक्षक केन्द्रित परम्परागत प्रवचन विधिलाई विद्यार्थी केन्द्रित अन्तरक्रियामा बदल्न',
      'प्रत्येक बालबालिकालाई कक्षामा बोल्ने, सोच्ने र प्रश्न गर्ने अवसर सुनिश्चित गर्न'
    ],
    templateSnippet: `प्रमुख सक्रिय शिक्षण विधिहरूको सारांश:
१. Think-Pair-Share (सोच्नुहोस् - जोडी बन्नुहोस् - बाँड्नुहोस्):
   - शिक्षकले एक खुला प्रश्न सोध्ने।
   - विद्यार्थीलाई १ मिनेट एक्लै सोच्न दिने (Think)।
   - आफ्नो बेन्चको साथीसँग २ मिनेट छलफल गर्न लगाउने (Pair)।
   - सिंगो कक्षा वा समूहमा निष्कर्ष सुनाउन लगाउने (Share)।

२. Gallery Walk (चित्र प्रदर्शनी अवलोकन):
   - समूहहरूले चार्टपेपरमा आफ्नो कार्य प्रस्तुत गर्ने र भित्तामा टाँस्ने।
   - प्रत्येक समूह पालैपालो अर्को समूहको काम हेर्न जाने, प्रश्न सोध्ने र प्रतिक्रिया लेख्ने।`
  },
  {
    id: 'res-int-classroom-rules-norms',
    title: 'कक्षाकोठा आचारसंहिता तथा सकारात्मक अनुशासन नियम (Classroom Ground Rules)',
    titleEn: 'Classroom Ground Rules & Positive Discipline Framework (Zero Violence)',
    phase: 'interactive',
    phaseLabel: 'शिक्षण प्रक्रिया (कक्षा सञ्चालन)',
    phaseLabelEn: 'Interactive Phase',
    category: 'classroom_mgmt',
    categoryLabel: 'कक्षाकोठा व्यवस्थापन',
    categoryLabelEn: 'Classroom Management',
    gradeLevel: 'कक्षा १-१२',
    format: 'DOCX',
    fileSize: '95 KB',
    downloads: 22100,
    publishedDateBS: '२०८१',
    isEditable: true,
    tags: ['कक्षा व्यवस्थापन', 'सकारात्मक अनुशासन', 'Classroom Rules', 'Discipline'],
    description: 'शारीरिक वा मानसिक दण्डरहित, विद्यार्थीहरूकै सहभागितामा निर्माण गरिने कक्षा आचारसंहिता र आपसी सम्मानका नियमहरू।',
    objectives: [
      'कक्षाकोठामा भयमुक्त, सुरक्षित र मर्यादित सिकाइ वातावरण सिर्जना गर्न',
      'विद्यार्थीहरूलाई आफ्ना नियम आफैं पालना गर्ने जिम्मेवारी बोध गराउन'
    ],
    templateSnippet: `हाम्रो कक्षाको आचारसंहिता (Our Classroom Norms):
१. हामी एकअर्काको विचारलाई ध्यानपूर्वक सुन्छौं र सम्मान गर्छौं।
२. पालो पर्खेर हात उठाएर मात्र आफ्नो भनाइ राख्छौं।
३. गल्ती सिकाइको महत्त्वपूर्ण अवसर हो, त्यसैले प्रश्न सोध्न हिचकिचाउँदैनौं।
४. कक्षाकोठा र शैक्षिक सामग्रीलाई सधैं सफा र सुरक्षित राख्छौं।
५. कुनै पनि साथीलाई जिस्काउने, हेप्ने वा शारीरिक चोट पुर्‍याउने काम गर्दैनौं।`
  },
  {
    id: 'res-int-ict-multimedia-guide',
    title: 'कक्षा शिक्षणमा सूचना प्रविधि (ICT) र डिजिटल सामग्री प्रयोग निर्देशिका',
    titleEn: 'ICT & Digital Multimedia Integration Guide for Nepali Classrooms',
    phase: 'interactive',
    phaseLabel: 'शिक्षण प्रक्रिया (कक्षा सञ्चालन)',
    phaseLabelEn: 'Interactive Phase',
    category: 'pedagogy_methods',
    categoryLabel: 'शिक्षण विधि र सहजीकरण',
    categoryLabelEn: 'Pedagogy & Facilitation',
    gradeLevel: 'कक्षा ४-१२',
    format: 'PDF',
    fileSize: '3.1 MB',
    downloads: 18900,
    publishedDateBS: '२०८०',
    isEditable: false,
    tags: ['ICT in Education', 'GeoGebra', 'PhET Simulation', 'डिजिटल कक्षा'],
    description: 'कक्षाकोठामा स्मार्ट टिभी, कम्प्युटर, जियोजेब्रा (GeoGebra), PhET अन्तरक्रियात्मक सिमुलेसन र अनलाइन स्रोतहरूको सहज प्रयोग।',
    objectives: [
      'गणित र विज्ञानका जटिल सिद्धान्तलाई भिडियो र भर्चुअल प्रयोग मार्फत प्रष्ट पार्न',
      'विद्यार्थीहरूको डिजिटल साक्षरता र सिकाइ रुचि अभिवृद्धि गर्न'
    ]
  },
  {
    id: 'res-int-icebreakers-energizers',
    title: 'सिकाइ सहजीकरणका लागि १५ शैक्षिक खेल तथा वार्म-अप क्रियाकलाप सङ्ग्रह',
    titleEn: '15 Quick Classroom Energizers & Educational Icebreakers',
    phase: 'interactive',
    phaseLabel: 'शिक्षण प्रक्रिया (कक्षा सञ्चालन)',
    phaseLabelEn: 'Interactive Phase',
    category: 'classroom_mgmt',
    categoryLabel: 'कक्षाकोठा व्यवस्थापन',
    categoryLabelEn: 'Classroom Management',
    gradeLevel: 'कक्षा १-८',
    format: 'PDF',
    fileSize: '1.2 MB',
    downloads: 25400,
    publishedDateBS: '२०८०',
    isEditable: false,
    tags: ['Energizers', 'Icebreakers', 'शैक्षिक खेल', 'Brain Gym'],
    description: 'लामो कक्षामा विद्यार्थीहरू अल्छी हुँदा वा ध्यान भड्किँदा २ देखि ५ मिनेटमा ताजा बनाउने रमाइला शैक्षिक खेलहरू।',
    objectives: [
      'कक्षाकोठामा ऊर्जा, एकाग्रता र हँसिलो वातावरण पुनर्स्थापित गर्न',
      'भाषा र गणितका आधारभूत सीपलाई मनोरञ्जनात्मक तरिकाले दोहोर्‍याउन'
    ]
  },
  {
    id: 'res-int-inclusive-differentiation',
    title: 'समावेशी शिक्षा तथा बहुकक्षा बहुस्तर (MGML) विभेदीकृत शिक्षण योजना',
    titleEn: 'Inclusive Education & Multi-Grade Multi-Level (MGML) Strategy Guide',
    phase: 'interactive',
    phaseLabel: 'शिक्षण प्रक्रिया (कक्षा सञ्चालन)',
    phaseLabelEn: 'Interactive Phase',
    category: 'pedagogy_methods',
    categoryLabel: 'शिक्षण विधि र सहजीकरण',
    categoryLabelEn: 'Pedagogy & Facilitation',
    gradeLevel: 'कक्षा १-५',
    format: 'DOCX',
    fileSize: '210 KB',
    downloads: 13600,
    publishedDateBS: '२०७९',
    isEditable: true,
    tags: ['समावेशी शिक्षा', 'MGML', 'Differentiated Instruction'],
    description: 'फरक सिकाइ गति भएका, अपाङ्गता भएका र बहुकक्षा एउटै कोठामा पढाउनुपर्ने शिक्षकहरूका लागि व्यवहारिक रणनीति।',
    objectives: [
      'सिकाइमा पछाडि परेका विद्यार्थीलाई समूहमा समायोजन गर्न',
      'प्रतिभाशाली विद्यार्थीलाई थप चुनौतीपूर्ण कार्य दिन'
    ]
  },

  // =========================================================================
  // 3. POST-ACTIVE PHASE (शिक्षण पश्चात्: मूल्याङ्कन तथा लेखाजोखा चरण)
  // =========================================================================
  {
    id: 'res-post-cas-rubrics-portfolio',
    title: 'निरन्तर विद्यार्थी मूल्याङ्कन (CAS) व्यक्तिगत प्रोफाइल तथा रुब्रिक्स फारम',
    titleEn: 'Continuous Assessment System (CAS) Student Portfolio & Rubrics Form',
    phase: 'post_active',
    phaseLabel: 'शिक्षण पश्चात् (मूल्याङ्कन तथा लेखाजोखा)',
    phaseLabelEn: 'Post-Active Phase',
    category: 'assessment_cas',
    categoryLabel: 'मूल्याङ्कन तथा CAS',
    categoryLabelEn: 'Assessment & CAS',
    gradeLevel: 'कक्षा १-८ (आधारभूत तह)',
    format: 'XLSX',
    fileSize: '410 KB',
    downloads: 41200,
    publishedDateBS: '२०८०/२०८१',
    isEditable: true,
    tags: ['CAS', 'निरन्तर मूल्याङ्कन', 'Portfolio', 'Rubrics', 'Assessment'],
    description: 'सहभागिता (Attendance), कक्षाकार्य/गृहकार्य, परियोजना/प्रयोगात्मक कार्य, त्रैमासिक परीक्षा र व्यवहार परिवर्तनको ४-स्तर अङ्कन तालिका।',
    objectives: [
      'पाठ्यक्रम विकास केन्द्रको नयाँ लेटर ग्रेडिङ निर्देशिका २०७८ अनुरूप आन्तरिक मूल्याङ्कन व्यवस्थित गर्न',
      'विद्यार्थीको चौतर्फी विकासको वस्तुनिष्ठ अभिलेख राख्न'
    ],
    templateSnippet: `निरन्तर विद्यार्थी मूल्याङ्कन (CAS) अङ्कन मापदण्ड:
१. कक्षा सहभागिता तथा नियमितता (१०% भार):
   - ९०% भन्दा बढी उपस्थिति, सक्रिय प्रश्नोत्तर र अनुशासन: ४ अङ्क (उत्कृष्ट)
   - ८०%-८९% उपस्थिति र सामान्य सहभागिता: ३ अङ्क (राम्रो)
२. प्रयोगात्मक तथा परियोजना कार्य (३६% भार):
   - योजनाबद्ध कार्य सम्पादन, प्रतिवेदन लेखन र प्रस्तुतीकरण
३. सिर्जनात्मक अभिव्यक्ति तथा पोर्टफोलियो (२०% भार):
   - विद्यार्थीले तयार पारेका चित्र, हस्तकला, सिर्जनाहरूको सङ्ग्रह
४. टर्मिनल / आवधिक परीक्षा (३४% भार):
   - त्रैमासिक परीक्षाको प्राप्ताङ्क`
  },
  {
    id: 'res-post-specification-grid-guide',
    title: 'विशिष्टीकरण तालिका अनुसार प्रश्नपत्र निर्माण निर्देशिका (CDC Grid Standard)',
    titleEn: 'Question Paper Setting Guidelines Based on CDC Specification Grid',
    phase: 'post_active',
    phaseLabel: 'शिक्षण पश्चात् (मूल्याङ्कन तथा लेखाजोखा)',
    phaseLabelEn: 'Post-Active Phase',
    category: 'assessment_cas',
    categoryLabel: 'मूल्याङ्कन तथा CAS',
    categoryLabelEn: 'Assessment & CAS',
    gradeLevel: 'कक्षा ८ (BLE), कक्षा १० (SEE), कक्षा १२ (NEB)',
    format: 'DOCX',
    fileSize: '240 KB',
    downloads: 29800,
    publishedDateBS: '२०८०',
    isEditable: true,
    tags: ['विशिष्टीकरण तालिका', 'Specification Grid', 'Question Setting', 'SEE', 'BLE'],
    description: 'ज्ञानात्मक (Knowledge), बोधात्मक (Understanding), प्रयोगात्मक (Application), र उच्च दक्षता (Higher Ability) को भार बाँडफाँड र नमुना प्रश्न निर्माण ढाँचा।',
    objectives: [
      'बोर्ड परीक्षाको मानक अनुसार सन्तुलित र विश्वसनीय प्रश्नपत्र तयार गर्न',
      'रटाइमा आधारित नभई सीप र व्यवहारिक प्रयोग जाँच्ने प्रश्न बनाउन'
    ]
  },
  {
    id: 'res-post-remedial-teaching-plan',
    title: 'कमजोर सिकाइ भएका विद्यार्थीका लागि उपचारात्मक शिक्षण कार्ययोजना (Remedial Plan)',
    titleEn: 'Remedial Teaching Action Plan & Individual Progress Tracker',
    phase: 'post_active',
    phaseLabel: 'शिक्षण पश्चात् (मूल्याङ्कन तथा लेखाजोखा)',
    phaseLabelEn: 'Post-Active Phase',
    category: 'pedagogy_methods',
    categoryLabel: 'शिक्षण विधि र सहजीकरण',
    categoryLabelEn: 'Pedagogy & Facilitation',
    gradeLevel: 'कक्षा १-१०',
    format: 'DOCX',
    fileSize: '135 KB',
    downloads: 17400,
    publishedDateBS: '२०८०',
    isEditable: true,
    tags: ['उपचारात्मक शिक्षण', 'Remedial Teaching', 'Learning Gap', 'Slow Learners'],
    description: 'परीक्षा वा मूल्याङ्कन पछि पहिचान भएका सिकाइ कमजोरीहरूलाई समाधान गर्न व्यक्तिगत तथा समूहगत उपचारात्मक शिक्षण ढाँचा।',
    objectives: [
      'कुनै पनि विद्यार्थीलाई अनुत्तीर्ण हुनबाट जोगाउन पूर्व-हस्तक्षेप (Intervention) गर्न',
      'अभिभावकसँग निरन्तर समन्वय गरी गृह-सिकाइ वातावरण सुधार गर्न'
    ]
  },
  {
    id: 'res-post-action-research-format',
    title: 'शिक्षक कार्यमूलक अनुसन्धान (Action Research) आधिकारिक ढाँचा तथा नमुना प्रतिवेदन',
    titleEn: 'Teacher Action Research Official Format & Complete Sample Report',
    phase: 'post_active',
    phaseLabel: 'शिक्षण पश्चात् (मूल्याङ्कन तथा लेखाजोखा)',
    phaseLabelEn: 'Post-Active Phase',
    category: 'action_research',
    categoryLabel: 'कार्यमूलक अनुसन्धान',
    categoryLabelEn: 'Action Research',
    gradeLevel: 'शिक्षक पेशागत विकास (All Teachers)',
    format: 'DOCX',
    fileSize: '290 KB',
    downloads: 36700,
    publishedDateBS: '२०८०',
    isEditable: true,
    tags: ['कार्यमूलक अनुसन्धान', 'Action Research', 'कासमु', 'TPE Promotion', 'Teacher Research'],
    description: 'कासमु मूल्याङ्कन तथा कक्षाकोठा समस्या समाधानका लागि योजना (Plan), कार्य (Act), अवलोकन (Observe), र प्रतिबिम्बन (Reflect) सहितको पूर्ण प्रतिवेदन ढाँचा।',
    objectives: [
      'शिक्षक सेवा आयोगको कार्यसम्पादन मूल्याङ्कन (कासमु) मा अनुसन्धान बापत अङ्क प्राप्त गर्न',
      'कक्षाकोठामा देखिने विशिष्ट समस्या (जस्तै: गृहकार्य नगर्ने, गणितमा कमजोर, हिज्जे त्रुटि) को वैज्ञानिक समाधान निकाल्न'
    ],
    templateSnippet: `कार्यमूलक अनुसन्धानको मानक ढाँचा (Action Research Template):
१. अनुसन्धानको शीर्षक: (उदा: कक्षा ८ का विद्यार्थीहरूमा बीजगणित खण्डीकरण समस्या समाधानमा 'जोडी सिकाइ विधि' को प्रभावकारिता)
२. समस्याको पहिचान तथा पृष्ठभूमि (Identification of Problem)
३. अनुसन्धानका उद्देश्यहरू (Objectives of the Study)
४. अध्ययनको कार्यविधि (Action Plan - Plan, Act, Observe, Reflect)
   - चरण १: प्रारम्भिक अवस्थाको अवलोकन र परीक्षण (Pre-test)
   - चरण २: नयाँ शिक्षण विधिको प्रयोग (Intervention)
   - चरण ३: नतिजाको अवलोकन तथा तुलना (Post-test)
५. निष्कर्ष र सिकाइ उपलब्धि (Findings & Results)
६. शिक्षकको प्रतिबिम्बन तथा आगामी योजना (Reflection & Next Steps)`
  },
  {
    id: 'res-post-report-card-grading',
    title: 'अक्षराङ्कन पद्धति (Letter Grading 2078) अनुसार विद्यार्थी प्रगति विवरण / रिपोर्ट कार्ड ढाँचा',
    titleEn: 'CDC Letter Grading Directive 2078 Student Progress Report Card Template',
    phase: 'post_active',
    phaseLabel: 'शिक्षण पश्चात् (मूल्याङ्कन तथा लेखाजोखा)',
    phaseLabelEn: 'Post-Active Phase',
    category: 'assessment_cas',
    categoryLabel: 'मूल्याङ्कन तथा CAS',
    categoryLabelEn: 'Assessment & CAS',
    gradeLevel: 'कक्षा १-१२',
    format: 'XLSX',
    fileSize: '360 KB',
    downloads: 24800,
    publishedDateBS: '२०८०',
    isEditable: true,
    tags: ['रिपोर्ट कार्ड', 'Letter Grading', 'Grade Sheet', 'GPA Calculator'],
    description: 'सैद्धान्तिकमा न्यूनतम ३५% (GPA 1.6) र प्रयोगात्मकमा ४०% कट्टा गर्नुपर्ने नयाँ निर्देशिका अनुरूप स्वचालित GPA निकाल्ने एक्सेल सिट।',
    objectives: [
      'विद्यालयको त्रैमासिक तथा वार्षिक नतिजा छिटो र शुद्ध तरिकाले तयार पार्न',
      'अभिभावकलाई पारदर्शी र विस्तृत प्रगति विवरण हस्तान्तरण गर्न'
    ]
  },
  {
    id: 'res-post-reflection-diary',
    title: 'शिक्षक दैनिक प्रतिबिम्बन तथा आत्म-समीक्षा डायरी (Teacher Daily Reflection Journal)',
    titleEn: 'Teacher Daily Reflection Journal & Pedagogical Self-Audit Diary',
    phase: 'post_active',
    phaseLabel: 'शिक्षण पश्चात् (मूल्याङ्कन तथा लेखाजोखा)',
    phaseLabelEn: 'Post-Active Phase',
    category: 'action_research',
    categoryLabel: 'कार्यमूलक अनुसन्धान',
    categoryLabelEn: 'Action Research',
    gradeLevel: 'सबै शिक्षकहरू',
    format: 'DOCX',
    fileSize: '85 KB',
    downloads: 15300,
    publishedDateBS: '२०८१',
    isEditable: true,
    tags: ['प्रतिबिम्बन', 'Self Reflection', 'Teacher Journal', 'Audit'],
    description: 'आजको कक्षामा के राम्रो भयो? के सुधार गर्नुपर्छ? कुन विद्यार्थीलाई विशेष ध्यान चाहिन्छ? भन्ने दैनिक आत्म-समीक्षा ढाँचा।',
    objectives: [
      'शिक्षकको निरन्तर पेशागत दक्षता र सिकाइ क्षमता बढाउन'
    ]
  },

  // =========================================================================
  // 4. ADMINISTRATIVE & GOVERNANCE PHASE (प्रशासनिक तथा पेशागत चरण)
  // =========================================================================
  {
    id: 'res-adm-tpe-form-3-2',
    title: 'शिक्षक कार्यसम्पादन मूल्याङ्कन (कासमु) फारम अनुसूची ३.२ (बढुवा प्रयोजन)',
    titleEn: 'Teacher Performance Evaluation (TPE) Official Form Schedule 3.2',
    phase: 'administrative',
    phaseLabel: 'प्रशासनिक तथा पेशागत',
    phaseLabelEn: 'Administrative Phase',
    category: 'administrative_forms',
    categoryLabel: 'सरकारी फारम तथा निवेदन',
    categoryLabelEn: 'Official Forms & Letters',
    gradeLevel: 'स्थायी शिक्षक (Primary, Lower Sec, Sec)',
    format: 'DOCX',
    fileSize: '210 KB',
    downloads: 48900,
    publishedDateBS: '२०८०/२०८१',
    isEditable: true,
    tags: ['कासमु', 'TPE Form 3.2', 'शिक्षक बढुवा', 'कार्यसम्पादन मूल्याङ्कन'],
    description: 'शिक्षक सेवा आयोग नियमावली २०५७ को नियम ३२ अनुसार वार्षिक रूपमा विद्यालय निरीक्षक, प्रअ र समितिबाट भरिने आधिकारिक कासमु फारम।',
    objectives: [
      'शिक्षकको आवधिक कार्यसम्पादन मूल्याङ्कन गरी बढुवाको लागि आवश्यक अङ्क सुरक्षित गर्न',
      'विद्यार्थी उपलब्धि, तालिम, अनुशासन र अनुसन्धानको औपचारिक अभिलेखीकरण गर्न'
    ],
    templateSnippet: `शिक्षक कार्यसम्पादन मूल्याङ्कन फारम (कासमु फारम अनुसूची ३.२)
नेपाल सरकार, शिक्षक सेवा आयोग
आव: २०८..../२०८....
१. शिक्षकको पूरा नाम: ...........................................
२. संकेत नम्बर / सिटरोल नं: ...................................
३. पद र श्रेणी: ...............................................
४. विद्यालयको नाम र ठेगाना: ...................................
अङ्कभार विभाजन (कुल १०० अङ्क):
- विद्यार्थी सिकाइ उपलब्धि: २५ अङ्क
- शिक्षण सम्बन्धी अनुसन्धान/कृति: १० अङ्क
- सुपरिवेक्षक (प्रअ) बाट मूल्याङ्कन: २५ अङ्क
- पुनरावलोकन समितिबाट मूल्याङ्कन: २५ अङ्क
- पेशागत आचरण र अनुशासन: १५ अङ्क`
  },
  {
    id: 'res-adm-property-declaration',
    title: 'शिक्षक तथा कर्मचारी वार्षिक सम्पत्ति विवरण फारम (राष्ट्रिय सतर्कता केन्द्र ढाँचा)',
    titleEn: 'Teacher Annual Property Declaration Form (National Vigilance Centre)',
    phase: 'administrative',
    phaseLabel: 'प्रशासनिक तथा पेशागत',
    phaseLabelEn: 'Administrative Phase',
    category: 'administrative_forms',
    categoryLabel: 'सरकारी फारम तथा निवेदन',
    categoryLabelEn: 'Official Forms & Letters',
    gradeLevel: 'सबै सामुदायिक विद्यालय शिक्षकहरू',
    format: 'DOCX',
    fileSize: '160 KB',
    downloads: 32400,
    publishedDateBS: 'प्रत्येक आर्थिक वर्ष ६० दिनभित्र',
    isEditable: true,
    tags: ['सम्पत्ति विवरण', 'Property Details', 'सतर्कता केन्द्र', 'Teacher Compliance'],
    description: 'भ्रष्टाचार निवारण ऐन २०५९ बमोजिम आर्थिक वर्ष समाप्त भएको ६० दिनभित्र (भदौ मसान्तसम्म) विद्यालय मार्फत पेश गर्नुपर्ने अनिवार्य विवरण।',
    objectives: [
      'सम्पत्ति विवरण समयमै भरी जरिवाना र कानुनी कारबाहीबाट जोगिन'
    ]
  },
  {
    id: 'res-adm-leave-application-suite',
    title: 'शिक्षक सम्पूर्ण बिदा निवेदन फारम सङ्ग्रह (आकस्मिक, बिरामी, प्रसूति, असाधारण)',
    titleEn: 'Teacher Comprehensive Leave Application Suite (Education Regulations Aligned)',
    phase: 'administrative',
    phaseLabel: 'प्रशासनिक तथा पेशागत',
    phaseLabelEn: 'Administrative Phase',
    category: 'administrative_forms',
    categoryLabel: 'सरकारी फारम तथा निवेदन',
    categoryLabelEn: 'Official Forms & Letters',
    gradeLevel: 'सबै तहका शिक्षकहरू',
    format: 'DOCX',
    fileSize: '140 KB',
    downloads: 35100,
    publishedDateBS: '२०८१',
    isEditable: true,
    tags: ['बिदा निवेदन', 'Leave Application', 'शिक्षा नियमावली बिदा'],
    description: 'शिक्षा नियमावली २०५९ को नियम १०६ बमोजिम भैपरी आउने, पर्व, बिरामी, प्रसूति/प्रसूति स्याहार, किरिया, अध्ययन र असाधारण बिदाको आधिकारिक निवेदन ढाँचा।',
    objectives: [
      'कानुनी प्रक्रिया अनुसार बिदा स्वीकृत गराई तलब कट्टी हुनबाट जोगिन'
    ],
    templateSnippet: `बिदाको निवेदन ढाँचा:
मिति: २०८..../..../....
श्रीमान् प्रधानाध्यापकज्यू,
.................................................. विद्यालय,
ठेगाना: ..........................................।

विषय: बिदा स्वीकृत गरिपाऊँ।

महोदय,
उपरोक्त सम्बन्धमा म यस विद्यालयको ........................ तहको शिक्षक पदमा कार्यरत रहेकोमा मलाई निम्न कारणवश बिदा आवश्यक परेकाले शिक्षा नियमावली २०५९ को नियम १०६ अनुसार बिदा स्वीकृत गरिदिनुहुन यो निवेदन पेश गर्दछु।

१. बिदाको किसिम: (भैपरी / पर्व / बिरामी / प्रसूति / किरिया)
२. बिदा माग गरिएको अवधि: मिति २०८.../..../.... देखि २०८.../..../.... सम्म जम्मा ..... दिन।
३. बिदा बस्नुपरेको कारण: ............................................................................
४. मेरो अनुपस्थितिमा कक्षा सञ्चालनको वैकल्पिक व्यवस्था: ......................................

निवेदक,
नाम: ....................................................
पद: ....................................................`
  },
  {
    id: 'res-adm-teacher-transfer-request',
    title: 'द्वन्द्वरहित आपसी तथा संस्थागत शिक्षक सरुवा सहमति तथा सिफारिस फारम (EDCU)',
    titleEn: 'Teacher Mutual & Institutional Transfer School Consent & EDCU Letter',
    phase: 'administrative',
    phaseLabel: 'प्रशासनिक तथा पेशागत',
    phaseLabelEn: 'Administrative Phase',
    category: 'administrative_forms',
    categoryLabel: 'सरकारी फारम तथा निवेदन',
    categoryLabelEn: 'Official Forms & Letters',
    gradeLevel: 'स्थायी शिक्षकहरू',
    format: 'DOCX',
    fileSize: '175 KB',
    downloads: 26800,
    publishedDateBS: '२०८०',
    isEditable: true,
    tags: ['शिक्षक सरुवा', 'Transfer Letter', 'EDCU सिफारिस', 'वि.व्य.स. सहमति'],
    description: 'दुवै विद्यालयको वि.व्य.स. निर्णय, स्थानीय तहको सहमति र शिक्षा विकास तथा समन्वय एकाइमा पेश गरिने पूर्ण फाइल ढाँचा।',
    objectives: [
      'आपसी वा रिक्त दरबन्दीमा सहज शिक्षक सरुवा प्रक्रिया सम्पन्न गर्न'
    ]
  },
  {
    id: 'res-adm-pension-gratuity-forms',
    title: 'शिक्षक निवृत्तिभरण (पेन्सन), उपदान र औषधि उपचार सिफारिस फारम (नि.शि.कि.का. ढाँचा)',
    titleEn: 'Teacher Pension, Gratuity & Retirement Benefit Claim Forms Kit',
    phase: 'administrative',
    phaseLabel: 'प्रशासनिक तथा पेशागत',
    phaseLabelEn: 'Administrative Phase',
    category: 'administrative_forms',
    categoryLabel: 'सरकारी फारम तथा निवेदन',
    categoryLabelEn: 'Official Forms & Letters',
    gradeLevel: 'निवृत्त हुने स्थायी शिक्षकहरू',
    format: 'PDF',
    fileSize: '1.8 MB',
    downloads: 19200,
    publishedDateBS: '२०८०',
    isEditable: false,
    tags: ['पेन्सन', 'उपदान', 'Pension Form', 'किताबखाना ताहचल'],
    description: 'विद्यालय शिक्षक किताबखाना ताहचलको आधिकारिक चेकलिस्ट, सेवा प्रमाणित पत्र, नोकरी विवरण र पेन्सन पट्टा बनाउने निवेदन।',
    objectives: [
      'अवकाश प्राप्त शिक्षकहरूले समयमै पेन्सन र उपदान रकम भुक्तानी पाउन'
    ]
  },
  {
    id: 'res-adm-social-audit-tool',
    title: 'सामुदायिक विद्यालय वार्षिक सामाजिक परीक्षण (Social Audit) निर्देशिका तथा फारम',
    titleEn: 'Community School Annual Social Audit Guidelines & Checklist Tool',
    phase: 'administrative',
    phaseLabel: 'प्रशासनिक तथा पेशागत',
    phaseLabelEn: 'Administrative Phase',
    category: 'administrative_forms',
    categoryLabel: 'सरकारी फारम तथा निवेदन',
    categoryLabelEn: 'Official Forms & Letters',
    gradeLevel: 'विद्यालय व्यवस्थापन तथा प्रअ',
    format: 'DOCX',
    fileSize: '280 KB',
    downloads: 16100,
    publishedDateBS: '२०८०',
    isEditable: true,
    tags: ['सामाजिक परीक्षण', 'Social Audit', 'School Accountability', 'सुशासन'],
    description: 'विद्यालयको आर्थिक पारदर्शिता, शिक्षक उपस्थिति, शैक्षिक उपलब्धि र भौतिक स्रोतको समुदाय अगाडि सार्वजनिक लेखाजोखा गर्ने फारम।',
    objectives: [
      'विद्यालयप्रति समुदाय र अभिभावकको विश्वास एवं सहकार्य सुदृढ बनाउन'
    ]
  }
];
