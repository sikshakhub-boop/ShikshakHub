export interface FreeToolItem {
  id: string;
  slug?: string;
  path?: string;
  title: string;
  titleNp: string;
  desc: string;
  descEn: string;
  category: 'calculator' | 'license' | 'exam' | 'classroom' | 'school' | 'student';
  icon: 'wallet' | 'certificate' | 'target' | 'location' | 'chart' | 'calendar' | 'users' | 'document' | 'book' | 'pension' | 'verified';
  status: 'live' | 'soon';
  cta?: string;
  interactiveToolId?: string;
}

export const getToolPath = (toolId: string) => {
  switch (toolId) {
    case 'salary':
      return '/free-tools/teacher-salary-calculator';
    case 'license-eligibility':
    case 'tsc-eligibility':
      return '/free-tools/nepal-government-teacher-license-eligibility-checker';
    case 'edcu':
      return '/free-tools/edcu-77-district-directory';
    case 'pension':
      return '/free-tools/teacher-pension-calculator';
    case 'gpa':
      return '/free-tools/gpa-calculator';
    case 'lesson-plan':
      return '/free-tools/lesson-plan-generator';
    case 'age-calculator':
      return '/free-tools/nepali-age-calculator';
    case 'pass-marks':
      return '/free-tools/tsc-pass-marks-calculator';
    case 'tsc-exam-center':
      return '/free-tools/tsc-exam-center-finder';
    case 'tsc-result':
      return '/free-tools/teacher-license-result-checker';
    case 'tpd':
    case 'tpd-directory':
    case 'tpd-training-directory':
      return '/free-tools/tpd-training-directory';
    case 'specification-grid':
    case 'specification-grid-directory':
      return '/free-tools/specification-grid-directory';
    case 'shikshak-nirdeshika':
    case 'shikshak-nirdeshika-directory':
    case 'teacher-guide':
      return '/free-tools/shikshak-nirdeshika';
    default:
      return ;
  }
};

export const FREE_TOOL_CATEGORIES = [
  { id: 'all', label: 'All Tools', labelNp: 'सबै औजारहरू' },
  { id: 'calculator', label: 'Calculators', labelNp: 'क्याल्कुलेटर' },
  { id: 'license', label: 'License & Eligibility', labelNp: 'लाइसेन्स तथा योग्यता' },
  { id: 'exam', label: 'TSC Exams', labelNp: 'शिक्षक सेवा परीक्षा' },
  { id: 'classroom', label: 'Classroom Tools', labelNp: 'कक्षाकोठा औजार' },
  { id: 'school', label: 'School Admin', labelNp: 'विद्यालय प्रशासन' },
  { id: 'student', label: 'Student Tools', labelNp: 'विद्यार्थी औजार' },
] as const;

export const SIKSHAKHUB_FREE_TOOLS: FreeToolItem[] = [
  {
    "id": "salary",
    "title": "Teacher Salary Calculator",
    "titleNp": "शिक्षक तलब क्याल्कुलेटर",
    "desc": "तह, श्रेणी र ग्रेडअनुसार नेपाल सरकारका शिक्षकहरूको मासिक सुरु तलब, ग्रेड रकम, कट्टी र खुद तलब गणना गर्नुहोस्।",
    "descEn": "Calculate monthly basic salary, grade increment, EPF/CIT deductions, and net take-home pay for Nepal government teachers.",
    "category": "calculator",
    "icon": "wallet",
    "status": "live",
    "cta": "तलब गणना गर्नुहोस्",
    "interactiveToolId": "salary"
  },
  {
    "id": "license-eligibility",
    "title": "Teacher License Eligibility Checker",
    "titleNp": "शिक्षक अध्यापन अनुमतिपत्र योग्यता जाँच",
    "desc": "शैक्षिक योग्यता र तालिम अनुसार प्रावि, निमावि र मावि तहको शिक्षक लाइसेन्स परीक्षा दिन पाइने वा नपाइने जाँच गर्नुहोस्।",
    "descEn": "Check your eligibility criteria for primary, lower secondary, and secondary teacher licensing examinations.",
    "category": "license",
    "icon": "certificate",
    "status": "live",
    "cta": "योग्यता जाँच गर्नुहोस्",
    "interactiveToolId": "license-eligibility"
  },
  {
    "id": "tsc-eligibility",
    "title": "TSC Open Exam Eligibility Checker",
    "titleNp": "शिक्षक सेवा आयोग खुला परीक्षा योग्यता परीक्षक",
    "desc": "तह, विषय र न्यूनतम शैक्षिक योग्यता अनुसार शिक्षक सेवा आयोगको खुला प्रतियोगितात्मक परीक्षाका लागि योग्यता जाँच गर्नुहोस्।",
    "descEn": "Verify your eligibility by level, subject, and minimum academic qualifications for TSC open competitive exams.",
    "category": "exam",
    "icon": "verified",
    "status": "live",
    "cta": "परीक्षा योग्यता जाँच्नुहोस्",
    "interactiveToolId": "tsc-eligibility"
  },
  {
    "id": "tsc-result",
    "title": "TSC License Result Checker",
    "titleNp": "शिक्षक सेवा आयोग नतिजा खोजी",
    "desc": "तह, प्रदेश र रोल नम्बर प्रविष्ट गरी शिक्षक लाइसेन्स तथा खुला परीक्षाको आधिकारिक नतिजा तुरुन्त हेर्नुहोस्।",
    "descEn": "Check official teacher license and competitive exam results instantly by level, province, and roll number.",
    "category": "exam",
    "icon": "target",
    "status": "live",
    "cta": "नतिजा हेर्नुहोस्",
    "interactiveToolId": "tsc-result"
  },
  {
    "id": "edcu",
    "title": "EDCU 77 District Directory",
    "titleNp": "शिक्षा विकास तथा समन्वय इकाई ७७ जिल्ला निर्देशिका",
    "desc": "नेपालका ७७ वटै जिल्लाका शिक्षा विकास तथा समन्वय इकाई (इकाइ) कार्यालयका प्रमुख, फोन नम्बर र इमेल सम्पर्क खोज्नुहोस्।",
    "descEn": "Find contact details, office heads, phone numbers, and emails for Education Development and Coordination Units across all 77 districts.",
    "category": "school",
    "icon": "location",
    "status": "live",
    "cta": "निर्देशिका खोल्नुहोस्",
    "interactiveToolId": "edcu"
  },
  {
    "id": "tpd",
    "title": "Teacher Professional Development Training Hub",
    "titleNp": "शिक्षक पेसागत विकास तालिम निर्देशिका",
    "desc": "नेपालभरका शिक्षक पेसागत विकास तालिम केन्द्र, १० दिने प्रमाणीकरण, पुनर्ताजगी र प्रविधि तालिम तालिका खोज्नुहोस्।",
    "descEn": "Find Teacher Professional Development training hubs, 10-day certification modules, refreshment, and ICT training schedules across Nepal.",
    "category": "school",
    "icon": "certificate",
    "status": "live",
    "cta": "तालिम निर्देशिका खोल्नुहोस्",
    "interactiveToolId": "tpd"
  },
  {
    "id": "specification-grid",
    "title": "Specification Grid Directory",
    "titleNp": "विशिष्टीकरण तालिका निर्देशिका",
    "desc": "कक्षा ८, कक्षा १०, कक्षा १२ र शिक्षक सेवा आयोगका परीक्षाको विशिष्टीकरण तालिका तथा पाठगत अङ्कभार हेर्नुहोस्।",
    "descEn": "View CDC specification grids, chapter weightage, and question distribution for Class 8, Class 10, Class 12, and TSC exams.",
    "category": "classroom",
    "icon": "document",
    "status": "live",
    "cta": "तालिका निर्देशिका खोल्नुहोस्",
    "interactiveToolId": "specification-grid"
  },
  {
    "id": "shikshak-nirdeshika",
    "title": "CDC Teacher Guide Directory",
    "titleNp": "शिक्षक निर्देशिका निर्देशिका",
    "desc": "पाठ्यक्रम विकास केन्द्रद्वारा स्वीकृत कक्षा १ देखि १२ सम्मका आधिकारिक शिक्षक निर्देशिका र सहजीकरण सामग्री डाउनलोड गर्नुहोस्।",
    "descEn": "Official Curriculum Development Center teacher guides for Grades 1-12 with lesson plans, solutions, and facilitation notes.",
    "category": "classroom",
    "icon": "book",
    "status": "live",
    "cta": "निर्देशिका खोल्नुहोस्",
    "interactiveToolId": "shikshak-nirdeshika"
  },
  {
    "id": "tsc-exam-center",
    "title": "TSC Exam Center Finder",
    "titleNp": "शिक्षक सेवा आयोग परीक्षा केन्द्र खोजी",
    "desc": "रोल नम्बर, प्रदेश र विषय प्रविष्ट गरी आफ्नो तोकिएको परीक्षा केन्द्र र स्थान तुरुन्त पत्ता लगाउनुहोस्।",
    "descEn": "Locate your designated examination center and hall by roll number, province, and subject.",
    "category": "exam",
    "icon": "location",
    "status": "live",
    "cta": "परीक्षा केन्द्र खोज्नुहोस्",
    "interactiveToolId": "tsc-exam-center"
  },
  {
    "id": "pass-marks",
    "title": "TSC First Paper Pass Marks Calculator",
    "titleNp": "शिक्षक सेवा आयोग उत्तीर्णाङ्क क्याल्कुलेटर",
    "desc": "सही र गलत उत्तरहरूको संख्या प्रविष्ट गरी २० प्रतिशत ऋणात्मक अंक कटाएर आफ्नो प्रथम पत्रको प्राप्ताङ्क निकाल्नुहोस्।",
    "descEn": "Calculate your net score for TSC First Paper with negative marking deduction (20% penalty per wrong answer).",
    "category": "exam",
    "icon": "target",
    "status": "live",
    "cta": "उत्तीर्णाङ्क निकाल्नुहोस्",
    "interactiveToolId": "pass-marks"
  },
  {
    "id": "pension",
    "title": "Teacher Pension & Gratuity Calculator",
    "titleNp": "शिक्षक पेन्सन तथा उपदान क्याल्कुलेटर",
    "desc": "स्थायी सेवा अवधि र अन्तिम खाईपाइ आएको तलबका आधारमा मासिक निवृत्तभरण वा एकमुष्ट उपदान रकम गणना गर्नुहोस्।",
    "descEn": "Estimate monthly retirement pension or lump-sum gratuity payout based on total permanent service years and last salary.",
    "category": "calculator",
    "icon": "pension",
    "status": "live",
    "cta": "पेन्सन गणना गर्नुहोस्",
    "interactiveToolId": "pension"
  },
  {
    "id": "lesson-plan",
    "title": "Daily Lesson Plan Generator",
    "titleNp": "दैनिक पाठ योजना ढाँचा",
    "desc": "कक्षा र विषय अनुसार पाठ्यक्रम विकास केन्द्रको ढाँचामा विशिष्ट उद्देश्य, सामग्री र सिकाइ क्रियाकलापसहितको पाठ योजना बनाउनुहोस्।",
    "descEn": "Create standard daily lesson plans with specific objectives, teaching materials, and classroom learning activities.",
    "category": "classroom",
    "icon": "book",
    "status": "live",
    "cta": "पाठ योजना बनाउनुहोस्",
    "interactiveToolId": "lesson-plan"
  },
  {
    "id": "question-paper-maker",
    "title": "Question Paper Maker",
    "titleNp": "प्रश्नपत्र निर्माता",
    "desc": "बहुवैकल्पिक वा विषयगत प्रश्नहरू समेटी विशिष्टीकरण तालिका अनुसार विद्यालयस्तरीय परीक्षा प्रश्नपत्र तयार गर्नुहोस्।",
    "descEn": "Generate standardized school examination question papers following CDC specification grid structures.",
    "category": "classroom",
    "icon": "document",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "gpa",
    "title": "Letter Grading GPA Calculator",
    "titleNp": "अक्षराङ्कन जीपीए क्याल्कुलेटर",
    "desc": "अक्षराङ्कन पद्धति २०७८ अनुसार सैद्धान्तिक र प्रयोगात्मक प्राप्ताङ्क प्रविष्ट गरी विषयगत ग्रेड र अन्तिम जीपीए गणना गर्नुहोस्।",
    "descEn": "Calculate subject grades and overall cumulative GPA based on the official Nepal Letter Grading System 2078.",
    "category": "student",
    "icon": "chart",
    "status": "live",
    "cta": "जीपीए गणना गर्नुहोस्",
    "interactiveToolId": "gpa"
  },
  {
    "id": "age-calculator",
    "title": "Nepali Age Calculator",
    "titleNp": "नेपाली उमेर क्याल्कुलेटर",
    "desc": "विक्रम संवत् वा ईस्वी संवत् अनुसार जन्म मिति प्रविष्ट गरी वर्ष, महिना, दिन, घण्टा र आगामी जन्मदिनको विवरण निकाल्नुहोस्।",
    "descEn": "Calculate exact age in years, months, and days with Bikram Sambat and Gregorian calendar conversion.",
    "category": "calculator",
    "icon": "calendar",
    "status": "live",
    "cta": "उमेर गणना गर्नुहोस्",
    "interactiveToolId": "age-calculator"
  },
  {
    "id": "attendance-percentage-calculator",
    "title": "Attendance Percentage Calculator",
    "titleNp": "हाजिरी प्रतिशत क्याल्कुलेटर",
    "desc": "उपस्थिति दिन र कुल कार्यदिनबाट विद्यार्थी तथा शिक्षकको वार्षिक हाजिरी प्रतिशत सजिलै निकाल्नुहोस्।",
    "descEn": "Calculate student and teacher attendance percentages quickly from total present days and school working days.",
    "category": "school",
    "icon": "users",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "student-result-sheet-generator",
    "title": "Student Result Sheet Generator",
    "titleNp": "विद्यार्थी परीक्षा नतिजा लेजर निर्माता",
    "desc": "अंक, ग्रेड र जीपीए सहित विद्यार्थीहरूको आवधिक परीक्षा नतिजा लेजर र ग्रेडसिट तयार गर्नुहोस्।",
    "descEn": "Generate student term exam mark ledgers and grade reports with automated subject grading and GPA.",
    "category": "school",
    "icon": "chart",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "school-timetable-generator",
    "title": "School Timetable Generator",
    "titleNp": "विद्यालय समयतालिका निर्माता",
    "desc": "कक्षा, विषय र शिक्षकको कार्यभार अनुसार द्वन्द्वरहित साप्ताहिक विद्यालय रुटिन तालिका तयार गर्नुहोस्।",
    "descEn": "Create clash-free weekly school timetables organized by class, subject, and teacher period allocations.",
    "category": "school",
    "icon": "calendar",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "meeting-minutes-generator",
    "title": "Meeting Minutes Generator",
    "titleNp": "बैठक माइन्युट तथा निर्णय ढाँचा",
    "desc": "विद्यालय व्यवस्थापन समिति, शिक्षक-अभिभावक संघ र स्टाफ बैठकका औपचारिक निर्णय माइन्युट तयार गर्नुहोस्।",
    "descEn": "Draft formal meeting minutes, agendas, and resolutions for School Management Committees and staff meetings.",
    "category": "school",
    "icon": "document",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "teacher-leave-calculator",
    "title": "Teacher Leave Calculator",
    "titleNp": "शिक्षक बिदा अभिलेख तथा हिसाब",
    "desc": "शिक्षा नियमावली अनुसार शिक्षकले पाउने आकस्मिक, पर्व, बिरामी र प्रसूति बिदाको मौज्दात हिसाब राख्नुहोस्।",
    "descEn": "Track teacher leave balances for casual, festival, medical, and maternity leaves as per Education Regulations.",
    "category": "school",
    "icon": "calendar",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "official-letter-generator",
    "title": "School Official Letter Generator",
    "titleNp": "विद्यालय औपचारिक पत्र तथा सिफारिस ढाँचा",
    "desc": "विद्यालयका औपचारिक पत्र, सिफारिस, अनुभव पत्र र निवेदनका मानक ढाँचाहरू तुरुन्त तयार गर्नुहोस्।",
    "descEn": "Draft standard official school letters, recommendations, experience certificates, and official applications.",
    "category": "school",
    "icon": "document",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "rubric-generator",
    "title": "Evaluation Rubric Generator",
    "titleNp": "मूल्याङ्कन रुब्रिक्स निर्माता",
    "desc": "परियोजना कार्य, प्रयोगात्मक अभ्यास र कक्षा सहभागिताको वस्तुनिष्ठ मूल्याङ्कनका लागि ४-स्तर मापदण्ड रुब्रिक्स बनाउनुहोस्।",
    "descEn": "Build comprehensive 4-level evaluation rubrics for project work, practical tasks, and continuous assessment.",
    "category": "classroom",
    "icon": "verified",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "report-card-comment-generator",
    "title": "Report Card Comment Generator",
    "titleNp": "विद्यार्थी प्रगति टिप्पणी निर्माता",
    "desc": "विद्यार्थीको शैक्षिक, संवेगात्मक र सिर्जनात्मक प्रगतिअनुसार प्रगति विवरण पत्रका लागि उपयुक्त टिप्पणीहरू तयार गर्नुहोस्।",
    "descEn": "Generate meaningful, constructive report card remarks aligned with student academic and behavioral growth.",
    "category": "classroom",
    "icon": "document",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "study-planner",
    "title": "Student Study Planner",
    "titleNp": "विद्यार्थी अध्ययन योजना निर्माता",
    "desc": "विषयको जटिलता र परीक्षाको मिति अनुसार दैनिक तथा साप्ताहिक अध्ययन तालिका योजना बनाउनुहोस्।",
    "descEn": "Create daily and weekly study schedules tailored to subject difficulty and upcoming exam dates.",
    "category": "student",
    "icon": "book",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "scholarship-eligibility-checker",
    "title": "Scholarship Eligibility Checker",
    "titleNp": "छात्रवृत्ति योग्यता परीक्षक",
    "desc": "नेपाल सरकार र स्थानीय तहका सामुदायिक विद्यालय लक्षित छात्रवृत्ति मापदण्ड अनुसार योग्यता जाँच गर्नुहोस्।",
    "descEn": "Check eligibility for Nepal government and municipal community school scholarship schemes.",
    "category": "student",
    "icon": "certificate",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "annual-teaching-plan-generator",
    "title": "Annual Teaching Plan Generator",
    "titleNp": "वार्षिक शिक्षण कार्ययोजना निर्माता",
    "desc": "शैक्षिक सत्रका कुल कार्यदिन र पाठभार अनुसार विषयगत वार्षिक शिक्षण कार्ययोजना तयार गर्नुहोस्।",
    "descEn": "Draft subject-wise annual teaching plans based on total school working days and curriculum credit hours.",
    "category": "classroom",
    "icon": "calendar",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "unit-plan-generator",
    "title": "Unit Plan Generator",
    "titleNp": "एकाइ शिक्षण योजना निर्माता",
    "desc": "विशिष्ट सिकाइ उपलब्धि, समय भार र क्रियाकलापसहित व्यवस्थित एकाइ शिक्षण योजना बनाउनुहोस्।",
    "descEn": "Generate structured unit plans with learning outcomes, estimated teaching hours, and assessment strategies.",
    "category": "classroom",
    "icon": "book",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "worksheet-generator",
    "title": "Classroom Worksheet Generator",
    "titleNp": "कक्षा अभ्यास कार्यपत्र निर्माता",
    "desc": "कक्षा र विषय अनुसार विद्यार्थीहरूका लागि तत्काल प्रिन्ट गर्न मिल्ने अभ्यास कार्यपत्र तयार गर्नुहोस्।",
    "descEn": "Generate printable classroom worksheets and practice exercises organized by subject and grade.",
    "category": "classroom",
    "icon": "document",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "seating-plan-generator",
    "title": "Exam Seating Plan Generator",
    "titleNp": "परीक्षा बैठक योजना निर्माता",
    "desc": "विद्यार्थी संख्या, कोठा क्षमता र रोल नम्बर अनुसार व्यवस्थित परीक्षा सिटिङ प्लान तयार गर्नुहोस्।",
    "descEn": "Organize exam room seating arrangements based on roll numbers, room capacity, and bench dimensions.",
    "category": "classroom",
    "icon": "users",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "student-progress-tracker",
    "title": "Student Progress Tracker",
    "titleNp": "विद्यार्थी सिकाइ प्रगति ट्र्याकर",
    "desc": "निरन्तर विद्यार्थी मूल्याङ्कन अन्तर्गत विद्यार्थीको आवधिक प्रगति र सुधारका क्षेत्रहरू अभिलेख राख्नुहोस्।",
    "descEn": "Track continuous student learning outcomes, term improvements, and remedial support records.",
    "category": "classroom",
    "icon": "chart",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "individual-education-plan-builder",
    "title": "Individual Education Plan Builder",
    "titleNp": "व्यक्तिगत सिकाइ योजना निर्माता",
    "desc": "विशेष सिकाइ आवश्यकता तथा कमजोर सिकाइ भएका विद्यार्थीहरूका लागि व्यक्तिगत उपचारात्मक सिकाइ योजना बनाउनुहोस्।",
    "descEn": "Develop personalized Individual Education Plans (IEP) for learners requiring differentiated support.",
    "category": "classroom",
    "icon": "users",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "school-academic-calendar-generator",
    "title": "School Academic Calendar Generator",
    "titleNp": "विद्यालय शैक्षिक पात्रो निर्माता",
    "desc": "वार्षिक परीक्षा, चाडपर्व बिदा र अतिरिक्त क्रियाकलाप तालिका समेटेर विद्यालय शैक्षिक पात्रो तयार गर्नुहोस्।",
    "descEn": "Build customized academic calendars including exam dates, official holidays, and extracurricular activities.",
    "category": "school",
    "icon": "calendar",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "teacher-duty-roster-generator",
    "title": "Teacher Duty Roster Generator",
    "titleNp": "शिक्षक दैनिक कार्य तालिका निर्माता",
    "desc": "प्रार्थना सभा, अनुशासन र अतिरिक्त क्रियाकलापका लागि शिक्षकहरूको दैनिक पालो तालिका तयार गर्नुहोस्।",
    "descEn": "Create weekly duty rosters assigning teachers to morning assemblies, discipline, and campus supervision.",
    "category": "school",
    "icon": "calendar",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "school-inventory-tracker",
    "title": "School Inventory Tracker",
    "titleNp": "विद्यालय भौतिक जिन्सी अभिलेख ट्र्याकर",
    "desc": "फर्निचर, कम्प्युटर, प्रयोगशाला सामग्री र पुस्तकालयका सामानहरूको जिन्सी खाता व्यवस्थापन गर्नुहोस्।",
    "descEn": "Maintain digital inventory logs for classroom furniture, computers, lab kits, and library assets.",
    "category": "school",
    "icon": "document",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "school-budget-planner",
    "title": "School Budget Planner",
    "titleNp": "विद्यालय वार्षिक बजेट योजनाकार",
    "desc": "सरकारी अनुदान, आन्तरिक आम्दानी र चालु खर्चका शीर्षकहरू अनुसार विद्यालय बजेट तयार गर्नुहोस्।",
    "descEn": "Plan annual school income and expenditure budgets across government grants and operating funds.",
    "category": "school",
    "icon": "wallet",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "school-improvement-plan-builder",
    "title": "School Improvement Plan Builder",
    "titleNp": "विद्यालय सुधार योजना निर्माता",
    "desc": "विद्यालय सुधार योजना (SIP) को आधिकारिक ढाँचामा लक्ष्य, बजेट र रणनीतिहरू समेटी योजना बनाउनुहोस्।",
    "descEn": "Construct official School Improvement Plans (SIP) with goals, priority activities, and budget timelines.",
    "category": "school",
    "icon": "target",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "teacher-transfer-checklist",
    "title": "Teacher Transfer Checklist",
    "titleNp": "शिक्षक सरुवा प्रक्रिया चेकलिस्ट",
    "desc": "आपसी तथा रिक्त दरबन्दीमा सरुवा हुन आवश्यक सहमति, निवेदन र कागजातहरूको चेकलिस्ट हेर्नुहोस्।",
    "descEn": "Verify mandatory consent letters, municipal NOCs, and document checklists for teacher transfers.",
    "category": "school",
    "icon": "certificate",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "teacher-promotion-checklist",
    "title": "Teacher Promotion Checklist",
    "titleNp": "शिक्षक बढुवा योग्यता तथा कागजात सूची",
    "desc": "कार्यसम्पादन मूल्याङ्कन, शैक्षिक योग्यता र तालिमका अंक गणना गरी बढुवा प्रक्रियाको तयारी गर्नुहोस्।",
    "descEn": "Audit performance evaluation points, academic marks, and training credits for teacher promotions.",
    "category": "school",
    "icon": "certificate",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "student-admission-form-builder",
    "title": "Student Admission Form Builder",
    "titleNp": "विद्यार्थी भर्ना फारम निर्माता",
    "desc": "नयाँ शैक्षिक सत्रका लागि विद्यार्थी तथा अभिभावकको पूर्ण विवरण समेट्ने भर्ना फारम तयार गर्नुहोस्।",
    "descEn": "Design standardized student admission and enrollment forms for new academic sessions.",
    "category": "school",
    "icon": "document",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "student-id-card-generator",
    "title": "Student ID Card Generator",
    "titleNp": "विद्यार्थी परिचयपत्र निर्माता",
    "desc": "विद्यार्थीको फोटो, ठेगाना र रक्तसमूह सहित प्रिन्ट गर्न मिल्ने आधिकारिक परिचयपत्र तयार गर्नुहोस्।",
    "descEn": "Generate print-ready school identity cards featuring photos, roll numbers, and blood groups.",
    "category": "school",
    "icon": "certificate",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "fee-receipt-generator",
    "title": "School Fee Receipt Generator",
    "titleNp": "विद्यालय शुल्क रसिद निर्माता",
    "desc": "मासिक शुल्क, परीक्षा शुल्क र अन्य शीर्षकको आधिकारिक विद्यालय भौचर रसिद तयार गर्नुहोस्।",
    "descEn": "Issue printable school fee receipts and payment vouchers with automated itemized billing.",
    "category": "school",
    "icon": "wallet",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "tsc-study-planner",
    "title": "TSC Examination Study Planner",
    "titleNp": "शिक्षक सेवा आयोग अध्ययन योजनाकार",
    "desc": "पाठ्यक्रमका खण्डहरू र उपलब्ध हप्ताहरूका आधारमा शिक्षक सेवा आयोगको व्यवस्थित तयारी तालिका बनाउनुहोस्।",
    "descEn": "Build structured weekly preparation timetables across all TSC syllabus domains and subjects.",
    "category": "exam",
    "icon": "book",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "tsc-mock-test-generator",
    "title": "TSC Mock Test Generator",
    "titleNp": "शिक्षक सेवा आयोग नमुना परीक्षा सेट निर्माता",
    "desc": "वस्तुगत परीक्षाका ५० वटा प्रश्नहरूको नमुना सेट र उत्तरपुस्तिका ओएमआर सिट तयार गर्नुहोस्।",
    "descEn": "Generate timed 50-question TSC objective mock tests complete with OMR answer sheets.",
    "category": "exam",
    "icon": "target",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "tsc-syllabus-finder",
    "title": "TSC Official Syllabus Finder",
    "titleNp": "शिक्षक सेवा आयोग पाठ्यक्रम खोजी",
    "desc": "प्रावि, निमावि र माविका प्रथम र दोस्रो पत्रका अध्यावधिक आधिकारिक पाठ्यक्रमहरू खोज्नुहोस् र हेर्नुहोस्।",
    "descEn": "Access current official TSC syllabi for Primary, Lower Secondary, and Secondary exam tiers.",
    "category": "exam",
    "icon": "document",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  },
  {
    "id": "tsc-annual-calendar-tracker",
    "title": "TSC Annual Schedule Tracker",
    "titleNp": "शिक्षक सेवा आयोग वार्षिक कार्यतालिका",
    "desc": "विज्ञापन प्रकाशन, परीक्षा सञ्चालन, नतिजा र अन्तर्वार्ताका आधिकारिक मितिहरूको वार्षिक तालिका हेर्नुहोस्।",
    "descEn": "Track official annual TSC recruitment timelines from vacancy notices to final interview schedules.",
    "category": "exam",
    "icon": "calendar",
    "status": "soon",
    "cta": "चाँडै आउँदैछ"
  }
];
