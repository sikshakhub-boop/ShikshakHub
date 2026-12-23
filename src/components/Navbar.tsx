import React, { useState, useRef, useEffect } from 'react';
import {
  GraduationCap,
  Menu,
  X,
  ArrowRight,
  LogOut,
  LayoutDashboard,
  Globe,
  ChevronDown,
  BookOpen,
  FileText,
  Video,
  Award,
  Users,
  ClipboardList,
  HelpCircle,
  Phone,
  Mail,
  Sparkles,
  Calculator,
  CheckCircle2,
  Wrench,
  Download,
  Building2,
  TrendingUp,
  MapPin,
  Moon,
  Sun,
  Printer,
  Calendar,
  Wallet,
  ArrowLeftRight,
} from 'lucide-react';
import { User, WebsiteView } from '../types';
import { Language, TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  currentView: WebsiteView;
  setCurrentView: (view: WebsiteView) => void;
  currentUser: User | null;
  onLogout: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
}

interface MegaMenuItem {
  title: string;
  titleNp: string;
  desc: string;
  descNp: string;
  icon: any;
  tag?: string;
  href: string;
}

interface MegaMenuColumn {
  heading: string;
  headingNp: string;
  items: MegaMenuItem[];
}

interface MegaMenuDef {
  id: 'courses' | 'resources' | 'tools' | 'about';
  label: string;
  labelNp: string;
  columns: MegaMenuColumn[];
  highlight?: {
    badge: string;
    title: string;
    titleNp: string;
    desc: string;
    descNp: string;
    cta: string;
    ctaNp: string;
    href: string;
  };
}

const MEGA_MENUS: MegaMenuDef[] = [
  {
    id: 'courses',
    label: 'Courses',
    labelNp: 'कक्षाहरू',
    highlight: {
      badge: 'TSC 2081/82',
      title: 'Shikshak Sewa Aayog License & Open Competition',
      titleNp: 'शिक्षक सेवा आयोग अध्यापन अनुमतिपत्र तथा खुला प्रतियोगिता',
      desc: 'Complete model sets, pedagogical methods, and Nepal education acts.',
      descNp: 'नयाँ पाठ्यक्रम अनुसार नमुना सेट, शिक्षण विधि र शिक्षा ऐन नियम संग्रह।',
      cta: 'Explore Courses',
      ctaNp: 'कक्षाहरू हेर्नुहोस्',
      href: '#features',
    },
    columns: [
      {
        heading: 'Teacher Service Commission',
        headingNp: 'शिक्षक सेवा आयोग',
        items: [
          {
            title: 'Primary Level Preparation',
            titleNp: 'प्राथमिक तह तयारी',
            desc: 'General knowledge, pedagogy & model question sets',
            descNp: 'सामान्य ज्ञान, बालमनोविज्ञान र नमुना प्रश्नपत्र',
            icon: GraduationCap,
            tag: 'Popular',
            href: '#features',
          },
          {
            title: 'Lower Secondary Level',
            titleNp: 'निम्न माध्यमिक तह तयारी',
            desc: 'Curriculum syllabus & past solved question sets',
            descNp: 'पाठ्यक्रममा आधारित हल गरिएका विगतका प्रश्नहरू',
            icon: BookOpen,
            href: '#features',
          },
          {
            title: 'Secondary Level Preparation',
            titleNp: 'माध्यमिक तह तयारी',
            desc: 'Mathematics, Science, English, Nepali, Social',
            descNp: 'गणित, विज्ञान, अंग्रेजी, नेपाली र सामाजिक अध्ययन',
            icon: Award,
            href: '#features',
          },
          {
            title: 'Teaching License Examination',
            titleNp: 'अध्यापन अनुमतिपत्र तयारी',
            desc: 'Objective sets for Primary & Secondary licenses',
            descNp: 'लाइसेन्स विशेष ५०+ अब्जेक्टिभ सेटहरू',
            icon: ClipboardList,
            tag: 'New',
            href: '#features',
          },
        ],
      },
      {
        heading: 'School & Board Exams',
        headingNp: 'विद्यालय तथा बोर्ड परीक्षा',
        items: [
          {
            title: 'SEE Class 10 (कक्षा १०)',
            titleNp: 'SEE कक्षा १० नमुना प्रश्नपत्र',
            desc: 'Compulsory Math, Science & English model sets',
            descNp: 'अनिवार्य गणित, विज्ञान र अंग्रेजीको नयाँ ढाँचा',
            icon: FileText,
            href: '#resources',
          },
          {
            title: 'NEB Grades 11 & 12 (कक्षा ११-१२)',
            titleNp: 'NEB कक्षा ११ र १२ (Science / Management)',
            desc: 'Physics, Chemistry, Calculus & Accounting notes',
            descNp: 'भौतिकशास्त्र, रसायन, क्यालकुलस र लेखा नोटहरू',
            icon: BookOpen,
            href: '#resources',
          },
          {
            title: 'Bridge Course & Scholarship',
            titleNp: 'ब्रिज कोर्स तथा छात्रवृत्ति तयारी',
            desc: '+2 Science & Management entrance prep tests',
            descNp: '+२ छात्रवृत्ति र इन्ट्रान्स परीक्षा तयारी सामग्री',
            icon: Sparkles,
            href: '#resources',
          },
        ],
      },
      {
        heading: 'Live Classes & Practice',
        headingNp: 'लाइभ कक्षा तथा अभ्यास',
        items: [
          {
            title: 'Daily Live Virtual Batches',
            titleNp: 'दैनिक बिहानी र साँझका लाइभ कक्षाहरू',
            desc: 'Direct interaction with experienced instructors',
            descNp: 'अनुभवी सहजकर्ताहरूसँग प्रत्यक्ष अन्तरक्रिया',
            icon: Video,
            tag: 'Live',
            href: '#features',
          },
          {
            title: 'Weekly OMR Mock Tests',
            titleNp: 'साप्ताहिक अनलाइन OMR नमुना परीक्षा',
            desc: 'Instant scoring, ranking, and answer explanations',
            descNp: 'तुरुन्त नतिजा, विश्लेषण र व्याख्या सहितको परीक्षा',
            icon: ClipboardList,
            href: '#features',
          },
        ],
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    labelNp: 'स्रोत सामग्री',
    highlight: {
      badge: 'Free Utilities',
      title: 'CDC Daily Lesson Plans & Free Teacher Tools',
      titleNp: 'दैनिक पाठ योजना तथा निःशुल्क शिक्षक टुल्स',
      desc: 'Competency-based daily lesson plans, GPA calculator, and question bank.',
      descNp: 'सक्षमतामा आधारित पाठ योजना, GPA क्याल्कुलेटर र ५०+ नमुना सेटहरू।',
      cta: 'Explore Resources',
      ctaNp: 'स्रोत सामग्री हेर्नुहोस्',
      href: '#resources',
    },
    columns: [
      {
        heading: 'Free Tools',
        headingNp: 'निःशुल्क शिक्षक औजारहरू',
        items: [
          {
            title: 'Salary in Nepal (All Sectors Hub)',
            titleNp: 'Salary in Nepal (नेपालको तलबमान हब)',
            desc: 'PM, Ministers, Mayor, Civil Service, Army, Police & Teacher Salary',
            descNp: 'प्रधानमन्त्री, मन्त्री, मेयर, निजामती, सेना, प्रहरी र शिक्षकको नयाँ तलबमान',
            icon: Wallet,
            tag: 'नयाँ हब',
            href: '/salary-in-nepal',
          },
          {
            title: 'Teacher Salary Calculator',
            titleNp: 'शिक्षक तलब क्याल्कुलेटर',
            desc: 'Calculate basic salary, grades, allowances and deductions',
            descNp: 'नेपाल सरकारको नयाँ तलबमान, ग्रेड र खुद तलबको हिसाब',
            icon: Calculator,
            tag: 'लोकप्रिय',
            href: '/free-tools/teacher-salary-calculator',
          },
          {
            title: 'EDCU 77 District Directory',
            titleNp: 'शिक्षा विकास तथा समन्वय इकाई निर्देशिका',
            desc: 'Official phone, email & location of all 77 EDCU offices',
            descNp: 'सबै जिल्लाका इकाई प्रमुख, ठेगाना, फोन र इमेल',
            icon: Building2,
            tag: '७७ जिल्ला',
            href: '/free-tools/edcu-77-district-directory',
          },
          {
            title: 'TSC License Eligibility',
            titleNp: 'शिक्षक लाइसेन्स योग्यता परीक्षक',
            desc: 'Check eligibility by faculty, degree, age and 10-month training',
            descNp: 'संकाय, उमेर, तालिम र न्यूनतम योग्यता प्रमाणीकरण',
            icon: GraduationCap,
            href: '/free-tools/nepal-government-teacher-license-eligibility-checker',
          },
          {
            title: 'Pension & Gratuity Calculator',
            titleNp: 'शिक्षक पेन्सन तथा उपदान हिसाब',
            desc: 'Pension calculation as per Education Regulation 2059',
            descNp: '२० वर्ष स्थायी सेवाको पेन्सन तथा औषधोपचार भत्ता',
            icon: TrendingUp,
            href: '/free-tools/teacher-pension-calculator',
          },
          {
            title: 'Lesson Plan Generator',
            titleNp: 'दैनिक पाठ योजना ढाँचा',
            desc: 'Standard CDC competency template for Nepali schools',
            descNp: 'नेपालको राष्ट्रिय पाठ्यक्रम ढाँचामा आधारित योजना',
            icon: Wrench,
            tag: 'निःशुल्क',
            href: '/free-tools/lesson-plan-generator',
          },
          {
            title: 'SEE & NEB GPA Calculator',
            titleNp: 'अक्षराङ्कन जीपीए क्याल्कुलेटर',
            desc: 'Calculate letter grades & GPA with NG / Pass verification',
            descNp: 'नयाँ अक्षराङ्कन पद्धति अनुसार GPA हिसाब गर्नुहोस्',
            icon: Calculator,
            href: '/free-tools/gpa-calculator',
          },
        ],
      },
      {
        heading: 'CDC Daily Lesson Plans',
        headingNp: 'दैनिक पाठ योजना',
        items: [
          {
            title: 'Basic Level (Grades 1-5)',
            titleNp: 'आधारभूत तह कक्षा १–५ पाठ योजना',
            desc: 'Integrated curriculum & activity-based lesson plans',
            descNp: 'एकीकृत पाठ्यक्रम र बालकेन्द्रित शिक्षण योजना',
            icon: BookOpen,
            href: '#resources?tab=lesson-plans',
          },
          {
            title: 'Lower Secondary (Grades 6-8)',
            titleNp: 'आधारभूत तह कक्षा ६–८ पाठ योजना',
            desc: 'Math, Science, Social & Nepali daily plans',
            descNp: 'गणित, विज्ञान, सामाजिक र नेपाली विषयगत योजना',
            icon: FileText,
            href: '#resources?tab=lesson-plans',
          },
          {
            title: 'Secondary (Grades 9-10)',
            titleNp: 'माध्यमिक तह कक्षा ९–१० पाठ योजना',
            desc: 'Standard plans with homework worksheets & rubrics',
            descNp: 'सक्षमता र कार्यपत्र सहितको विस्तृत योजना',
            icon: GraduationCap,
            href: '#resources?tab=lesson-plans',
          },
          {
            title: 'Subject Teacher Guides',
            titleNp: 'विषयगत शिक्षक निर्देशिका',
            desc: 'Curriculum Development Centre Sanothimi guides',
            descNp: 'पाठ्यक्रम विकास केन्द्र सानोठिमीका निर्देशिकाहरू',
            icon: BookOpen,
            href: '#resources?tab=syllabus',
          },
        ],
      },
      {
        heading: 'Question Bank & Grids',
        headingNp: 'प्रश्न बैंक र विशिष्टीकरण तालिका',
        items: [
          {
            title: 'Specification Grids 2081/82',
            titleNp: 'विशिष्टीकरण तालिका',
            desc: 'Official mark weightage & question layout schemes',
            descNp: 'अङ्कभार, प्रश्न ढाँचा र उत्तरपुस्तिका परीक्षण तालिका',
            icon: ClipboardList,
            href: '#resources?tab=syllabus',
          },
          {
            title: 'Past Solved Question Papers',
            titleNp: 'विगतका प्रश्नपत्रहरू र समाधान',
            desc: 'SEE, NEB and TSC previous years solved collections',
            descNp: 'विगत वर्षहरूमा सोधिएका प्रश्नहरू र आधिकारिक समाधान',
            icon: FileText,
            href: '#resources?tab=old-questions',
          },
          {
            title: '50+ Curated Model Sets',
            titleNp: '५०+ नमुना प्रश्नपत्र संग्रह',
            desc: 'Downloadable PDF & editable Word formats for exams',
            descNp: 'विद्यालयको परीक्षामा प्रयोग गर्न सकिने सम्पादनयोग्य सेट',
            icon: Download,
            tag: 'Download',
            href: '#resources?tab=old-questions',
          },
          {
            title: 'TSC OMR Sheet & Guide',
            titleNp: 'शिक्षक सेवा आयोग OMR Sheet & प्रिन्ट',
            desc: 'A4 Printable OMR Answer Sheet with filling guidelines',
            descNp: 'आधिकारिक OMR उत्तरपुस्तिका, रोल नं. ग्रिड र प्रिन्ट व्यवस्था',
            icon: Printer,
            tag: 'प्रिन्ट OMR',
            href: '#tsc-omr-sheet',
          },
          {
            title: 'TSC Annual Calendar',
            titleNp: 'शिक्षक सेवा आयोग वार्षिक कार्यतालिका',
            desc: 'Official annual timeline for license, open exam & promotion',
            descNp: 'नेपाल सरकार शिक्षक सेवा आयोगको स्वीकृत वार्षिक कार्यतालिका',
            icon: Calendar,
            tag: 'वार्षिक कार्यतालिका',
            href: '#teacher-service-commision-annual-calendar',
          },
          {
            title: 'Teacher Transfer Portal',
            titleNp: 'शिक्षक सरुवा पोर्टल',
            desc: 'Rules, process, documents, notices & mutual transfer info',
            descNp: 'सरुवा नियम, प्रक्रिया, कागजात, सूचना र पारस्परिक सरुवा जानकारी',
            icon: ArrowLeftRight,
            tag: 'नयाँ पोर्टल',
            href: '/teacher-transfer/',
          },
        ],
      },
    ],
  },
  {
    id: 'tools',
    label: 'Free Tools',
    labelNp: 'निःशुल्क औजारहरू',
    highlight: {
      badge: '१००% निःशुल्क',
      title: 'Teacher Salary & 77 District EDCU Directory',
      titleNp: 'शिक्षक तलब क्याल्कुलेटर तथा EDCU ७७ जिल्ला निर्देशिका',
      desc: 'Accurate net salary, pension estimations, license eligibility and official phone contacts directly on the website.',
      descNp: '२०८१/८२ को आधिकारिक तलबमान, पेन्सन, लाइसेन्स योग्यता र ७७ वटै जिल्ला समन्वय इकाई सम्पर्क वेबसाइटमै।',
      cta: 'Explore All Tools',
      ctaNp: 'सबै औजारहरू खोल्नुहोस्',
      href: '#tools',
    },
    columns: [
      {
        heading: 'Calculators (हिसाब तथा क्याल्कुलेटर)',
        headingNp: 'तलब तथा पेन्सन क्याल्कुलेटर',
        items: [
          {
            title: 'Salary in Nepal (All Sectors Hub)',
            titleNp: 'Salary in Nepal (तलबमान हब)',
            desc: 'PM, Ministers, Mayor, Civil, Army, Police & Teacher Salary',
            descNp: 'नेपालका सबै क्षेत्रको आधिकारिक तलबमान तथा तुलना',
            icon: Wallet,
            tag: 'नयाँ हब',
            href: '/salary-in-nepal',
          },
          {
            title: 'Teacher Salary Calculator',
            titleNp: 'शिक्षक तलब क्याल्कुलेटर',
            desc: 'Calculate basic salary, grades, allowances and deductions',
            descNp: 'नेपाल सरकारको नयाँ तलबमान, ग्रेड र खुद तलबको हिसाब',
            icon: Calculator,
            tag: 'लोकप्रिय',
            href: '#tools?tool=salary',
          },
          {
            title: 'Pension & Gratuity Calculator',
            titleNp: 'शिक्षक पेन्सन तथा उपदान हिसाब',
            desc: 'Pension calculation as per Education Regulation 2059',
            descNp: '२० वर्ष स्थायी सेवाको पेन्सन तथा औषधोपचार भत्ता',
            icon: TrendingUp,
            href: '#tools?tool=pension',
          },
          {
            title: 'SEE & NEB GPA Calculator',
            titleNp: 'अक्षराङ्कन जीपीए क्याल्कुलेटर',
            desc: 'Calculate letter grades & GPA with NG / Pass verification',
            descNp: 'नयाँ अक्षराङ्कन पद्धति अनुसार GPA हिसाब गर्नुहोस्',
            icon: Calculator,
            href: '#tools?tool=gpa',
          },
        ],
      },
      {
        heading: 'Directories & Verification',
        headingNp: 'निर्देशिका तथा योग्यता प्रमाणीकरण',
        items: [
          {
            title: 'EDCU 77 District Directory',
            titleNp: 'शिक्षा विकास तथा समन्वय इकाई निर्देशिका',
            desc: 'Official phone, email & location of all 77 EDCU offices',
            descNp: 'सबै जिल्लाका इकाई प्रमुख, ठेगाना, फोन र इमेल',
            icon: Building2,
            tag: '७७ जिल्ला',
            href: '#tools?tool=edcu',
          },
          {
            title: 'TSC License Eligibility',
            titleNp: 'शिक्षक लाइसेन्स योग्यता परीक्षक',
            desc: 'Check eligibility by faculty, degree, age and training',
            descNp: 'संकाय, उमेर, तालिम र न्यूनतम योग्यता प्रमाणीकरण',
            icon: GraduationCap,
            tag: 'Verify',
            href: '#tools?tool=license-eligibility',
          },
          {
            title: 'Lesson Plan Generator',
            titleNp: 'दैनिक पाठ योजना ढाँचा',
            desc: 'Standard CDC competency template for Nepali schools',
            descNp: 'नेपालको राष्ट्रिय पाठ्यक्रम ढाँचामा आधारित योजना',
            icon: Wrench,
            tag: 'निःशुल्क',
            href: '#tools?tool=lesson-plan',
          },
          {
            title: 'Teacher Transfer Portal',
            titleNp: 'शिक्षक सरुवा पोर्टल',
            desc: 'Transfer rules, process, checklist & EDCU directory',
            descNp: 'नियम, प्रक्रिया, कागजात, सूचना तथा पारस्परिक सरुवा जानकारी',
            icon: ArrowLeftRight,
            tag: 'नयाँ',
            href: '/teacher-transfer/',
          },
        ],
      },
      {
        heading: '100% Free on Website',
        headingNp: 'वेबसाइटमै निःशुल्क सुविधा',
        items: [
          {
            title: 'No Sign-In or App Required',
            titleNp: 'लगइन वा एप नचाहिने • तुरुन्त हिसाब',
            desc: 'Instant, private, client-side calculations directly in browser',
            descNp: 'कुनै खाता नखोली सिधै ब्राउजरमै प्रयोग गर्न मिल्ने',
            icon: Sparkles,
            tag: 'Free',
            href: '#tools',
          },
          {
            title: 'Verified Nepal Gov Formulas',
            titleNp: 'नेपाल सरकारको नियमावली अनुसार',
            desc: 'Updated per 2081/82 budget & Education Regulation 2059',
            descNp: 'आधिकारिक तलबमान र ग्रेड वृद्धि नियम अनुसार',
            icon: CheckCircle2,
            href: '#tools',
          },
          {
            title: 'Printable Salary Slips',
            titleNp: 'प्रिन्ट तथा कपी गर्न मिल्ने स्लिप',
            desc: 'Generate printable payslips and lesson plan drafts',
            descNp: 'विवरण सिधै कपी वा प्रिन्ट गर्नुहोस्',
            icon: Download,
            href: '#tools',
          },
        ],
      },
    ],
  },
  {
    id: 'about',
    label: 'About',
    labelNp: 'हाम्रोबारे',
    columns: [
      {
        heading: 'About SikshakHub',
        headingNp: 'हाम्रोबारे (About Us)',
        items: [
          {
            title: 'Our Vision for Nepal',
            titleNp: 'हाम्रो उद्देश्य र परिकल्पना',
            desc: 'Empowering educators and students across all 77 districts',
            descNp: 'नेपालका हरेक शिक्षकको सारथी र विद्यार्थीको साथी',
            icon: Sparkles,
            href: '#about',
          },
          {
            title: 'Teacher Community Network',
            titleNp: 'शिक्षक समुदाय सञ्जाल (Network)',
            desc: '24,000+ educators sharing lesson plans & best practices',
            descNp: '२४,०००+ शिक्षकहरू र ६५०+ विद्यालयहरू आबद्ध',
            icon: Users,
            href: '#testimonials',
          },
        ],
      },
      {
        heading: 'Help & Knowledge Base',
        headingNp: 'सहयोग र निर्देशिका',
        items: [
          {
            title: 'User Guide & Tutorials',
            titleNp: 'प्रयोगकर्ता निर्देशिका (User Guide)',
            desc: 'How to download materials and manage classes',
            descNp: 'पाठ योजना डाउनलोड र अनलाइन कक्षा सञ्चालन विधि',
            icon: HelpCircle,
            href: '#about',
          },
          {
            title: 'Frequently Asked Questions (FAQ)',
            titleNp: 'बारम्बार सोधिने प्रश्नहरू (FAQs)',
            desc: 'Common questions on accounts, TSC notes, and tools',
            descNp: 'खाता, डाउनलोड र सेवा आयोग सम्बन्धी जानकारी',
            icon: FileText,
            href: '#about',
          },
        ],
      },
      {
        heading: 'Contact & Support',
        headingNp: 'सम्पर्क तथा सहयोग',
        items: [
          {
            title: 'Contact Us & Support Desk',
            titleNp: 'हामीलाई सम्पर्क गर्नुहोस् (Contact Us)',
            desc: 'Online message form, phone & Kathmandu office address',
            descNp: 'सम्पर्क फाराम, प्रत्यक्ष सहायता र काठमाडौँ ठेगाना',
            icon: Phone,
            href: '#contact',
          },
          {
            title: 'Email Support',
            titleNp: 'इमेल सहायता',
            desc: 'sikshakhub@gmail.com',
            descNp: 'sikshakhub@gmail.com',
            icon: Mail,
            href: 'mailto:sikshakhub@gmail.com',
          },
          {
            title: 'Kathmandu Headquarters',
            titleNp: 'केन्द्रीय कार्यालय (काठमाडौँ, नेपाल)',
            desc: 'Bagmati Province, Nepal • +977 9851024820',
            descNp: 'बागमती प्रदेश, नेपाल • ९८५१०२४८२०',
            icon: MapPin,
            href: '#contact',
          },
        ],
      },
    ],
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  currentUser,
  onLogout,
  language,
  setLanguage,
  theme = 'light',
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const t = TRANSLATIONS[language];

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'np' : 'en');
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMegaMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMouseEnter = (menuId: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMegaMenu(menuId);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 180);
  };

  const handleLinkClick = (href: string) => {
    setActiveMegaMenu(null);
    setMobileMenuOpen(false);

    if (href.includes('annual-calendar') || href.includes('tsc-calendar')) {
      setCurrentView('tsc-annual-calendar');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href.includes('tsc-omr-sheet') || href.includes('omr')) {
      setCurrentView('tsc-omr-sheet');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href.includes('teacher-transfer') || href.includes('mutual-transfer')) {
      setCurrentView('teacher-transfer');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href.includes('salary-in-nepal') || href.startsWith('/salary-in-nepal')) {
      setCurrentView('salary-in-nepal');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href.startsWith('#tools') || href.startsWith('tools') || href.includes('free-tools')) {
      setCurrentView('tools');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href.startsWith('#resources') || href.startsWith('resources')) {
      setCurrentView('resources');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href === '#contact' || href === 'contact') {
      setCurrentView('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href === '#about' || href === 'about' || href === '#about-us' || href === 'about-us') {
      setCurrentView('about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href === '#blog' || href === 'blog') {
      setCurrentView('blog');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href === '#disclaimer' || href === 'disclaimer') {
      setCurrentView('disclaimer');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href === '#privacy-policy' || href === 'privacy-policy' || href === '#privacy' || href === 'privacy') {
      setCurrentView('privacy-policy');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        if (href.startsWith('#')) {
          const el = document.querySelector(href);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header ref={navRef} className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-20 gap-1.5 sm:gap-3">
          {/* Brand Logo - STRICTLY SikshakHub & Logo Only. Never wrapped. */}
          <div
            id="brand-logo-btn"
            onClick={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 sm:gap-2.5 cursor-pointer group select-none shrink-0 min-w-0"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform shrink-0">
              <GraduationCap className="w-4.5 h-4.5 sm:w-5 sm:h-5 md:w-6 md:h-6" />
            </div>
            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
              Sikshak<span className="text-emerald-600 dark:text-emerald-400">Hub</span>
            </span>
          </div>

          {/* Navigation Menus (Desktop & Large Tablets: Courses | Resources | Tools | Blog) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
            {MEGA_MENUS.map((menu) => {
              const isOpen = activeMegaMenu === menu.id;
              const isTools = menu.id === 'tools';
              const isCurrentActive =
                currentView === menu.id || (isTools && currentView === 'tools');

              return (
                <div
                  key={menu.id}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(menu.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    id={`nav-menu-${menu.id}-btn`}
                    onClick={() => {
                      if (isTools) {
                        setCurrentView('tools');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else {
                        setActiveMegaMenu(isOpen ? null : menu.id);
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer text-xs xl:text-sm ${
                      isCurrentActive
                        ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 font-bold'
                        : isOpen
                        ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60'
                        : 'hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-slate-900'
                    }`}
                  >
                    <span className="whitespace-nowrap">{language === 'np' ? menu.labelNp : menu.label}</span>
                    {isTools && (
                      <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-extrabold">
                        {language === 'np' ? 'निःशुल्क' : 'Free'}
                      </span>
                    )}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 text-slate-400 ${
                        isOpen ? 'rotate-180 text-emerald-600 dark:text-emerald-400' : ''
                      }`}
                    />
                  </button>
                </div>
              );
            })}

            {/* Dedicated Blog Link */}
            <button
              id="nav-blog-btn"
              onClick={() => {
                setCurrentView('blog');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-lg transition-colors whitespace-nowrap text-xs xl:text-sm font-semibold cursor-pointer ${
                currentView === 'blog'
                  ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 font-bold'
                  : 'text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-slate-900'
              }`}
            >
              <span>{language === 'np' ? 'ब्लग' : 'Blog'}</span>
            </button>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1 sm:gap-2 lg:gap-2.5 shrink-0">
            {/* Language Switcher Pill (Shifted below in mobile only) */}
            <button
              id="language-toggle-btn"
              onClick={toggleLanguage}
              className="hidden sm:inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors shadow-2xs whitespace-nowrap cursor-pointer touch-manipulation"
              title="Switch language (NP / EN)"
              aria-label="Switch language"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="whitespace-nowrap font-bold">{language === 'en' ? 'NP' : 'EN'}</span>
            </button>

            {/* Theme Toggle Button (Shifted below in mobile only) */}
            {onToggleTheme && (
              <button
                id="theme-toggle-btn"
                onClick={onToggleTheme}
                className="hidden sm:inline-flex items-center justify-center p-1.5 sm:p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors shadow-2xs cursor-pointer touch-manipulation"
                title={theme === 'dark' ? 'Switch to Default Mode' : 'Switch to Dark Mode'}
                aria-label="Toggle dark or light mode"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400 shrink-0" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-600 dark:text-slate-300 shrink-0" />
                )}
              </button>
            )}

            {currentUser ? (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  id="nav-to-dashboard-btn"
                  onClick={() => setCurrentView('dashboard')}
                  className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap touch-manipulation ${
                    currentView === 'dashboard'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-800'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span className="hidden xs:inline whitespace-nowrap">{t.nav.dashboard}</span>
                </button>

                <div className="hidden md:flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
                  <img
                    src={currentUser.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100'}
                    alt={currentUser.name}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                  />
                  <div className="text-left hidden xl:block leading-tight">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[110px]">
                      {currentUser.name.split(' ')[0]}
                    </p>
                    <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium capitalize">
                      {currentUser.district ? `${currentUser.district}` : 'Nepal'}
                    </p>
                  </div>
                </div>

                <button
                  id="nav-logout-btn"
                  onClick={onLogout}
                  title={t.nav.logout}
                  className="p-1.5 sm:p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-lg transition-colors touch-manipulation"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1 sm:gap-2">
                {currentView !== 'login' && (
                  <button
                    id="nav-login-btn"
                    onClick={() => setCurrentView('login')}
                    className="hidden sm:inline-flex px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap touch-manipulation"
                  >
                    {t.nav.login}
                  </button>
                )}
                {currentView !== 'register' && (
                  <button
                    id="nav-register-btn"
                    onClick={() => setCurrentView('register')}
                    className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm shadow-emerald-600/20 transition-all whitespace-nowrap touch-manipulation"
                  >
                    <span>{t.nav.register}</span>
                    <ArrowRight className="w-3.5 h-3.5 hidden sm:inline" />
                  </button>
                )}
              </div>
            )}

            {/* Mobile / Tablet menu trigger (visible up to lg) */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 sm:p-2 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden touch-manipulation"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* DESKTOP MEGA MENU DROPDOWN PANEL (lg and above) */}
      {activeMegaMenu && (
        <div
          onMouseEnter={() => handleMouseEnter(activeMegaMenu)}
          onMouseLeave={handleMouseLeave}
          className="hidden lg:block absolute left-0 right-0 top-full bg-white dark:bg-slate-900 border-b border-slate-200/90 dark:border-slate-800 shadow-2xl shadow-slate-900/10 animate-in fade-in slide-in-from-top-2 duration-150"
        >
          {MEGA_MENUS.filter((m) => m.id === activeMegaMenu).map((menu) => (
            <div key={menu.id} className="max-w-7xl mx-auto px-6 lg:px-8 py-7">
              {/* 3-Column Mega Menu Content */}
              <div className="grid grid-cols-3 gap-8">
                {menu.columns.map((col, cIdx) => (
                  <div key={cIdx} className="space-y-3">
                    <h4 className="text-xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2">
                      {language === 'np' ? col.headingNp : col.heading}
                    </h4>
                    <div className="space-y-1.5">
                      {col.items.map((item, iIdx) => {
                        const ItemIcon = item.icon;
                        return (
                          <div
                            key={iIdx}
                            onClick={() => handleLinkClick(item.href)}
                            className="group p-2.5 rounded-xl hover:bg-emerald-50/70 dark:hover:bg-emerald-950/40 border border-transparent hover:border-emerald-200/70 dark:hover:border-emerald-800/70 transition-all cursor-pointer"
                          >
                            <div className="flex items-start gap-3">
                              <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-emerald-600 group-hover:text-white text-slate-600 dark:text-slate-300 transition-colors shrink-0">
                                <ItemIcon className="w-4 h-4" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors truncate">
                                    {language === 'np' ? item.titleNp : item.title}
                                  </p>
                                  {item.tag && (
                                    <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 whitespace-nowrap">
                                      {item.tag}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5 leading-tight">
                                  {language === 'np' ? item.descNp : item.desc}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Highlight CTA Banner */}
              {menu.highlight && (
                <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-emerald-50 via-teal-50/40 to-slate-50 dark:from-emerald-950/30 dark:via-teal-950/20 dark:to-slate-900 border border-emerald-200/80 dark:border-emerald-800/60 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                      {menu.highlight.badge}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {language === 'np' ? menu.highlight.titleNp : menu.highlight.title}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        {language === 'np' ? menu.highlight.descNp : menu.highlight.desc}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleLinkClick(menu.highlight!.href)}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-xs transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>{language === 'np' ? menu.highlight.ctaNp : menu.highlight.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* MOBILE & TABLET DRAWER (for screens below lg) */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 max-h-[calc(100vh-4rem)] overflow-y-auto space-y-3 shadow-xl">
          {/* Quick Preferences Bar (Shifted below in mobile only) */}
          <div className="flex sm:hidden items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-900/90 rounded-xl border border-slate-200/80 dark:border-slate-800">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
              {language === 'np' ? 'भाषा तथा थिम:' : 'Preferences:'}
            </span>
            <div className="flex items-center gap-2">
              <button
                id="mobile-language-toggle-btn"
                onClick={toggleLanguage}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100 transition-colors shadow-2xs"
                title="Switch language (NP / EN)"
              >
                <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{language === 'en' ? 'नेपाली (NP)' : 'English (EN)'}</span>
              </button>
              {onToggleTheme && (
                <button
                  id="mobile-theme-toggle-btn"
                  onClick={onToggleTheme}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100 transition-colors shadow-2xs"
                  title={theme === 'dark' ? 'Switch to Default Mode' : 'Switch to Dark Mode'}
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{language === 'np' ? 'लाइट' : 'Light'}</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300 shrink-0" />
                      <span>{language === 'np' ? 'डार्क' : 'Dark'}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="flex flex-col space-y-1 text-sm font-medium text-slate-700 dark:text-slate-200">
            <button
              onClick={() => {
                setCurrentView('home');
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left py-2 px-3 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg font-bold text-slate-900 dark:text-white"
            >
              {language === 'np' ? 'गृहपृष्ठ (Home)' : 'Home'}
            </button>

            {/* Quick Login for Small Mobile Phones */}
            {!currentUser && currentView !== 'login' && (
              <button
                onClick={() => {
                  setCurrentView('login');
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="sm:hidden text-left py-2 px-3 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between"
              >
                <span>{language === 'np' ? 'लगइन (Sign In)' : 'Sign In'}</span>
                <span className="text-xs text-emerald-600 font-semibold">{t.nav.login}</span>
              </button>
            )}

            {/* Salary in Nepal Hub Direct Highlight */}
            <button
              onClick={() => {
                setCurrentView('salary-in-nepal');
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left py-2.5 px-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 text-blue-900 dark:text-blue-200 rounded-lg font-bold flex items-center justify-between border border-blue-200/80 dark:border-blue-900"
            >
              <span className="flex items-center gap-2">
                <Wallet className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>{language === 'np' ? 'Salary Hub (नेपालको तलबमान हब)' : 'Salary in Nepal Hub'}</span>
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-600 text-white font-extrabold">२०८३/८४</span>
            </button>

            <button
              onClick={() => {
                setCurrentView('tools');
                setMobileMenuOpen(false);
                window.location.hash = 'tools';
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left py-2 px-3 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 rounded-lg font-bold flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <Calculator className="w-4 h-4 text-emerald-600" />
                <span>{language === 'np' ? 'निःशुल्क शिक्षक औजारहरू (Tools)' : 'Free Teacher Tools'}</span>
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 font-extrabold">Free</span>
            </button>

            <button
              onClick={() => {
                setCurrentView('blog');
                setMobileMenuOpen(false);
                window.location.hash = 'blog';
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left py-2 px-3 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg font-bold text-slate-900 dark:text-white flex items-center justify-between"
            >
              <span>{language === 'np' ? 'ब्लग तथा लेखहरू (Blog)' : 'Blog & Articles'}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 font-extrabold">नयाँ</span>
            </button>

            {/* Accordion Menus */}
            {MEGA_MENUS.map((menu) => {
              const isExpanded = mobileAccordion === menu.id;
              return (
                <div key={menu.id} className="border-b border-slate-100 dark:border-slate-800 py-1">
                  <button
                    onClick={() => setMobileAccordion(isExpanded ? null : menu.id)}
                    className="w-full flex items-center justify-between py-2 px-3 text-left font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg"
                  >
                    <span>{language === 'np' ? menu.labelNp : menu.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform ${
                        isExpanded ? 'rotate-180 text-emerald-600' : ''
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="pl-3 sm:pl-4 pr-2 py-2 space-y-3 bg-slate-50/70 dark:bg-slate-900/70 rounded-lg mt-1 border border-slate-200/60 dark:border-slate-800">
                      {menu.columns.map((col, cIdx) => (
                        <div key={cIdx} className="space-y-1.5">
                          <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                            {language === 'np' ? col.headingNp : col.heading}
                          </p>
                          <div className="space-y-1">
                            {col.items.map((item, iIdx) => (
                              <button
                                key={iIdx}
                                onClick={() => handleLinkClick(item.href)}
                                className="w-full text-left py-2 px-2.5 text-xs text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-white dark:hover:bg-slate-800 rounded font-medium flex items-center justify-between transition-colors"
                              >
                                <span>{language === 'np' ? item.titleNp : item.title}</span>
                                {item.tag && (
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded">
                                    {item.tag}
                                  </span>
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}

                      {menu.highlight && (
                        <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                          <button
                            onClick={() => {
                              handleLinkClick(menu.highlight!.href);
                              setMobileMenuOpen(false);
                            }}
                            className="w-full p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-left flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <div className="min-w-0">
                              <span className="inline-block px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[9px] font-bold uppercase mb-1">
                                {menu.highlight.badge}
                              </span>
                              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                {language === 'np' ? menu.highlight.titleNp : menu.highlight.title}
                              </p>
                            </div>
                            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 shrink-0 flex items-center gap-1">
                              {language === 'np' ? menu.highlight.ctaNp : menu.highlight.cta}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {currentUser && (
              <button
                onClick={() => {
                  setCurrentView('dashboard');
                  setMobileMenuOpen(false);
                }}
                className="text-left mt-3 py-2.5 px-3 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-bold rounded-lg flex items-center gap-2 border border-emerald-200 dark:border-emerald-800"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>{t.nav.dashboard}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
