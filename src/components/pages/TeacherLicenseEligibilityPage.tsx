import React, { useState, useMemo, useEffect } from 'react';
import {
  GraduationCap,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Copy,
  Award,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Info,
  Lightbulb,
  Star,
  Users,
  Check,
  BookOpen,
  Building2,
  ShieldCheck,
  Zap,
  FileCheck2,
  BookmarkCheck,
  RotateCcw,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { ToolsInternalNav } from '../ToolsInternalNav';

interface TeacherLicenseEligibilityPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

export const TeacherLicenseEligibilityPage: React.FC<TeacherLicenseEligibilityPageProps> = ({
  language,
  onNavigate,
}) => {
  // Multi-step Wizard State
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Input Form States
  const [targetLevel, setTargetLevel] = useState<string>('basic');
  const [faculty, setFaculty] = useState<string>('education');
  const [majorSubject, setMajorSubject] = useState<string>('nepali');
  const [educationLevel, setEducationLevel] = useState<string>('bachelor');
  const [trainingOption, setTrainingOption] = useState<string>('yes');
  const [selectedProvince, setSelectedProvince] = useState<string>('bagmati');

  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);

  // FAQ Toggle State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const showCopyToast = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedNotification(label);
    setTimeout(() => setCopiedNotification(null), 2500);
  };

  // Evaluation Logic according to TSC Rules 2057 (Rule 9, 10 & 11) for 2 Levels
  const evaluation = useMemo(() => {
    let status: 'eligible' | 'conditional' | 'ineligible' = 'ineligible';
    let title = '';
    let description = '';
    let ruleCitation = '';
    let actionPlan = '';
    let specialNotes = '';

    const hasPedagogyTraining = trainingOption === 'yes';
    const isSpecialExemptionFaculty = ['science', 'management', 'engineering'].includes(faculty);

    if (targetLevel === 'basic') {
      // Basic Level (Grade 1-8) / आधारभूत तह (कक्षा १-८)
      ruleCitation = 'शिक्षक सेवा आयोग नियमावली २०५७ को नियम १० को उपनियम (१) र (२) बमोजिम';
      if (['plus2', 'bachelor', 'master'].includes(educationLevel)) {
        if (faculty === 'education' || hasPedagogyTraining) {
          status = 'eligible';
          title = 'आधारभूत तह (कक्षा १-८) लाइसेन्स परीक्षाका लागि पूर्ण योग्य';
          description =
            'तपाईंको शैक्षिक योग्यता (कक्षा १२ वा सोभन्दा माथि) र शिक्षा संकाय/१० महिने तालिम पूरा भएकोले आधारभूत तह (कक्षा १ देखि ८) को अध्यापन अनुमति पत्र परीक्षामा सहभागी हुन पाउने हुनुहुन्छ।';
          actionPlan =
            'शिक्षक सेवा आयोगको आधिकारिक पोर्टल (https://tsc.gov.np) मा आधारभूत तहको नयाँ विज्ञापन अनुसार अनलाइन आवेदन दिनुहोस्।';
        } else {
          status = 'ineligible';
          title = '१० महिने शिक्षक तालिम वा १ वर्षे B.Ed अनिवार्य';
          description =
            'आधारभूत तहमा शिक्षा संकाय बाहेक अन्य संकाय (मानविकी, व्यवस्थापन, विज्ञान) बाट कक्षा १२ वा स्नातक उत्तीर्ण गरेका उम्मेदवारहरूले १० महिने शिक्षक तालिम वा १ वर्षे B.Ed नलिई फाराम भर्न पाउने छैनन्।';
          actionPlan =
            'नेपाल खुला विश्वविद्यालय (NOU) वा त्रिभुवन विश्वविद्यालयबाट १ वर्षे बी.एड. (One Year B.Ed) वा १० महिने शिक्षक तालिम हासिल गर्नुहोस्।';
        }
      } else {
        status = 'ineligible';
        title = 'न्यूनतम कक्षा १२ (१०+२) उत्तीर्ण हुनुपर्ने';
        description =
          'आधारभूत तह (कक्षा १-८) को शिक्षक लाइसेन्सका लागि न्यूनतम उच्च माध्यमिक (कक्षा १२) वा प्रवीणता प्रमाणपत्र तह उत्तीर्ण हुनु अनिवार्य छ।';
        actionPlan = 'कक्षा १२ वा सो सरहको शैक्षिक योग्यता पूरा गरेपछि आवेदन दिन सकिनेछ।';
      }
    } else {
      // Secondary Level (Grade 9-12) / माध्यमिक तह (कक्षा ९-१२)
      ruleCitation = 'शिक्षक सेवा आयोग नियमावली २०५७ को नियम ९ को विशेष कानूनी व्यवस्था';
      if (['bachelor', 'master'].includes(educationLevel)) {
        if (faculty === 'education' || hasPedagogyTraining) {
          status = 'eligible';
          title = 'माध्यमिक तह (कक्षा ९-१२) लाइसेन्स परीक्षाका लागि पूर्ण योग्य';
          description =
            'तपाईंको न्यूनतम स्नातक/स्नातकोत्तर तह र शिक्षा संकाय/१० महिने तालिम पूरा भएकोले माध्यमिक तह (कक्षा ९ देखि १२ सम्म) को लाइसेन्स परीक्षाका लागि शतप्रतिशत योग्य हुनुहुन्छ।';
          actionPlan =
            'मावि तहको वस्तुगत (प्रथम पत्र) र विषयगत (दोस्रो पत्र) को आधिकारिक पाठ्यक्रम अनुसार परीक्षा तयारी सुरु गर्नुहोस्।';
        } else if (isSpecialExemptionFaculty) {
          status = 'conditional';
          title = 'ससर्त योग्य (विशेष छूट विषय: विज्ञान / गणित / लेखा / अंग्रेजी / कम्प्युटर)';
          description =
            'नेपाल सरकारको विशेष व्यवस्था अनुसार विज्ञान (B.Sc.), गणित, अंग्रेजी, व्यवस्थापन/लेखा (B.B.S.), कम्प्युटर विज्ञान वा इन्जिनियरिङ पढेका उम्मेदवारले १० महिने तालिम नभए पनि माध्यमिक तहको लाइसेन्स परीक्षा दिन पाउँछन्।';
          specialNotes =
            'नोट: नाम निकालेर स्थायी नियुक्ति भएको ५ वर्षभित्र शिक्षक तालिम पूरा गर्नुपर्ने कानूनी शर्त रहन्छ।';
          actionPlan =
            'तपाईं तालिम विना नै मावि लाइसेन्स परीक्षाको अनलाइन फाराम भर्न सक्नुहुन्छ। आयोगको सूचना अनुसार तयारी सुरु गर्नुहोस्।';
        } else {
          status = 'ineligible';
          title = 'माध्यमिक तहमा १० महिने शिक्षक तालिम वा १ वर्षे B.Ed अनिवार्य';
          description =
            'मानविकी (B.A.), कानून वा अन्य संकायबाट स्नातक गरेका उम्मेदवारहरूले माध्यमिक तहको लाइसेन्स भर्नका लागि १० महिने तालिम वा १ वर्षे बी.एड. अनिवार्य गरेको हुनुपर्छ।';
          actionPlan =
            '१ वर्षे B.Ed कार्यक्रम वा मान्यता प्राप्त तालिम केन्द्रबाट शिक्षक तालिम पूरा गर्नुहोस्।';
        }
      } else {
        status = 'ineligible';
        title = 'न्यूनतम स्नातक (Bachelor Degree) उत्तीर्ण हुनुपर्ने';
        description = 'माध्यमिक तहका लागि कम्तीमा स्नातक (Bachelor Degree) वा स्नातकोत्तर तह उत्तीर्ण हुनु अनिवार्य छ।';
        actionPlan = 'स्नातक तह उत्तीर्ण गरेपछि फाराम भर्न सकिनेछ।';
      }
    }

    return { status, title, description, ruleCitation, actionPlan, specialNotes };
  }, [targetLevel, educationLevel, faculty, trainingOption]);

  const certificateSummaryText = `
=== नेपाल सरकार शिक्षक लाइसेन्स योग्यता प्रतिवेदन ===
पोर्टल: SikshakHub Nepal (sikshakhub.com)
प्रमाणित मिति: ${new Date().toLocaleDateString('ne-NP')}
------------------------------------------------
तह: ${targetLevel === 'basic' ? 'आधारभूत तह (कक्षा १-८)' : 'माध्यमिक तह (कक्षा ९-१२)'}
शैक्षिक योग्यता: ${educationLevel === 'plus2' ? 'कक्षा १२ (10+2)' : educationLevel === 'bachelor' ? 'स्नातक (Bachelor)' : 'स्नातकोत्तर (Master)'}
संकाय: ${faculty} | तालिम: ${trainingOption === 'yes' ? '१० महिने तालिम छ' : 'तालिम छैन'}
------------------------------------------------
नतिजा: ${evaluation.title}
स्थिति: ${evaluation.status === 'eligible' ? 'पूर्ण योग्य (Eligible)' : evaluation.status === 'conditional' ? 'ससर्त योग्य (Special Exemption)' : 'अयोग्य (Training Required)'}
आधिकारिक नियम: ${evaluation.ruleCitation}
सिफारिस: ${evaluation.actionPlan}
------------------------------------------------
स्रोत: https://sikshakhub.com/free-tools/nepal-government-teacher-license-eligibility-checker/
  `.trim();

  // Inject Schema.org JSON-LD Structured Data for SEO Optimization
  useEffect(() => {
    const jsonLdData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          '@id': 'https://sikshakhub.com/free-tools/nepal-government-teacher-license-eligibility-checker/#webapp',
          'url': 'https://sikshakhub.com/free-tools/nepal-government-teacher-license-eligibility-checker/',
          'name': 'Nepal Government Teacher License Eligibility Checker 2081',
          'alternateName': 'नेपाल सरकार शिक्षक लाइसेन्स योग्यता परीक्षक',
          'applicationCategory': 'EducationalApplication',
          'operatingSystem': 'All',
          'browserRequirements': 'Requires JavaScript. Requires HTML5.',
          'description':
            'Check your eligibility for Primary, Lower Secondary, and Secondary Teacher License exams conducted by Teacher Service Commission (TSC) Nepal based on qualification and pedagogy training rules.',
          'offers': {
            '@type': 'Offer',
            'price': '0',
            'priceCurrency': 'NPR',
          },
          'publisher': {
            '@type': 'Organization',
            'name': 'SikshakHub Nepal',
            'url': 'https://sikshakhub.com',
          },
        },
        {
          '@type': 'FAQPage',
          '@id': 'https://sikshakhub.com/free-tools/nepal-government-teacher-license-eligibility-checker/#faq',
          'mainEntity': [
            {
              '@type': 'Question',
              'name': 'शिक्षा संकाय बाहेक अन्य विषय पढेकाले कसरी शिक्षक लाइसेन्स लिने?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text':
                  'मानविकी, विज्ञान वा व्यवस्थापन पढेका उम्मेदवारहरूले १ वर्षे B.Ed वा १० महिने शिक्षक तालिम पूरा गरेपछि लाइसेन्स परीक्षा दिन पाउँछन्। विज्ञान, गणित, अंग्रेजी र कम्प्युटर पढेकाहरूले मावि तहमा तालिम विना पनि सिधै परीक्षा दिन पाउँछन्।',
              },
            },
            {
              '@type': 'Question',
              'name': 'कक्षा १२ पास गरेपछि कुन तहको लाइसेन्स फाराम भर्न पाइन्छ?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'कक्षा १२ वा सो सरह उत्तीर्ण गरेका व्यक्तिहरूले प्राथमिक तह (कक्षा १-५) को शिक्षक लाइसेन्सका लागि आवेदन दिन पाउँछन्।',
              },
            },
          ],
        },
      ],
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(jsonLdData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const faqs = [
    {
      q: '१. शिक्षा संकाय बाहेक अन्य विषय (B.A., B.Sc., B.B.S.) पढेकाले कसरी शिक्षक लाइसेन्स लिने?',
      a: 'मानविकी (B.A.), विज्ञान (B.Sc.) वा व्यवस्थापन (B.B.S.) पढेका उम्मेदवारहरूले मान्यता प्राप्त विश्वविद्यालय (उदा. त्रिभुवन विश्वविद्यालय वा नेपाल खुला विश्वविद्यालय) बाट १ वर्षे बी.एड. (1 Year B.Ed) वा १० महिने शिक्षक तालिम पूरा गरेपछि सबै तहको शिक्षक लाइसेन्स परीक्षा दिन पाउँछन्। साथै विज्ञान, गणित, अंग्रेजी र कम्प्युटर पढेकाहरूले मावि तहमा तालिम विना पनि सिधै परीक्षा दिन पाउने विशेष व्यवस्था छ।',
    },
    {
      q: '२. कक्षा १२ पास गरेपछि कुन तहको लाइसेन्स फाराम भर्न पाइन्छ?',
      a: 'कक्षा १२ वा सो सरह उत्तीर्ण गरेका व्यक्तिहरूले प्राथमिक तह (कक्षा १ देखि ५ सम्म) को शिक्षक अध्यापन अनुमति पत्र (License) परीक्षाका लागि आवेदन दिन पाउँछन्। यदि शिक्षा संकाय बाहेक अन्य विषयबाट कक्षा १२ पास गर्नुभएको हो भने १० महिने शिक्षक तालिम आवश्यक पर्दछ।',
    },
    {
      q: '३. कुन कुन विषयमा १० महिने तालिम विना नै मावि शिक्षक लाइसेन्स फाराम भर्न पाइन्छ?',
      a: 'शिक्षक सेवा आयोगको नियमावली अनुसार माध्यमिक तह (कक्षा ९-१२) मा विज्ञान, गणित, अंग्रेजी, लेखा/व्यवस्थापन, कम्प्युटर विज्ञान, सिभिल/इलेक्ट्रिकल/मेकानिकल इन्जिनियरिङ विषयमा स्नातक गरेका उम्मेदवारहरूले १० महिने शिक्षक तालिम नभए पनि फाराम भर्न पाउँछन्।',
    },
    {
      q: '४. ग्रेडिङ प्रणालीमा कति GPA ल्याएकाले शिक्षक लाइसेन्स आवेदन दिन पाउँछन्?',
      a: 'अक्षराङ्कन पद्धति अनुसार कक्षा १२ वा स्नातक तहमा न्यूनतम D+ वा १.६ GPA ल्याएका उम्मेदवारहरूले आवेदन दिन पाउँछन्। सैद्धान्तिक र आन्तरिक मूल्याङ्कन दुवैमा उत्तीर्ण हुनु अनिवार्य छ।',
    },
    {
      q: '५. १० महिने शिक्षक तालिम कसरी र कहाँबाट लिन सकिन्छ?',
      a: 'नेपाल सरकार शिक्षा तथा मानव स्रोत विकास केन्द्र (CEHRD) बाट मान्यता प्राप्त तालिम केन्द्रहरू, नेपाल खुला विश्वविद्यालय (NOU) को दूर तथा खुला शिक्षा कार्यक्रम, वा त्रिभुवन विश्वविद्यालयका आङ्गीक क्याम्पसहरूबाट १ वर्षे बी.एड. वा १० महिने अनलाइन/भौतिक तालिम लिन सकिन्छ।',
    },
    {
      q: '६. शिक्षक सेवा आयोग (TSC) को लाइसेन्स विज्ञापन कहिले खुल्छ?',
      a: 'शिक्षक सेवा आयोगले वार्षिक कार्यतालिका (Annual Calendar) अनुसार सामान्यतया हरेक वर्षको वैशाखदेखि असार महिनाभित्र प्राथमिक, निम्न माध्यमिक र माध्यमिक तहको नयाँ अध्यापन अनुमति पत्र (License) को विज्ञापन खुलाउने गर्दछ।',
    },
  ];

  return (
    <main className="w-full bg-[#f8fafc] dark:bg-slate-950 min-h-screen pb-24 font-sans text-slate-900 dark:text-slate-100">
      {/* Toast Notification */}
      {copiedNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 dark:text-emerald-600 shrink-0" />
          <span className="text-sm font-semibold">{copiedNotification}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 1. ABOVE THE FOLD HERO BANNER                                             */}
      {/* ========================================================================= */}
      <header className="bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-950 text-white py-14 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-extrabold uppercase tracking-wider mb-5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>नेपाल सरकार • शिक्षक सेवा आयोग (TSC) आधिकारिक मापदण्ड २०८१</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight max-w-4xl">
            Nepal Government Teacher License Eligibility Checker
          </h1>

          <p className="mt-4 text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-3xl">
            कक्षा १२, स्नातक वा स्नातकोत्तर तहका उम्मेदवारहरूले आफ्नो संकाय, मूल विषय र १० महिने शिक्षक तालिमका आधारमा प्राथमिक, निमावि र मावि तहको शिक्षक अध्यापन अनुमति पत्र (License) योग्यता तुरुन्तै जाँच्नुहोस्।
          </p>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 2. MULTI-STEP WIZARD TOOL (COMPACT DESIGN - NO EXCESS HEIGHT)            */}
      {/* ========================================================================= */}
      <section id="eligibility-calculator" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl space-y-5">
          {/* Stepper Bar Header (Hidden on Result View) */}
          {currentStep !== 4 && (
            <div className="flex items-center justify-center gap-2 sm:gap-6 pt-1">
              {[
                { step: 1, label: 'तह छनोट', num: '१' },
                { step: 2, label: 'शिक्षक तालिम', num: '२' },
                { step: 3, label: 'शैक्षिक विवरण', num: '३' },
              ].map((st, idx, arr) => {
                const isActive = currentStep === st.step;
                const isCompleted = currentStep > st.step;
                return (
                  <React.Fragment key={st.step}>
                    <div
                      onClick={() => setCurrentStep(st.step)}
                      className="flex flex-col items-center gap-1 cursor-pointer group"
                    >
                      <div
                        className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all ${
                          isActive
                            ? 'bg-[#1e3a8a] text-white shadow-md ring-2 ring-blue-200/80 dark:ring-blue-900/60'
                            : isCompleted
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:bg-slate-300'
                        }`}
                      >
                        {st.num}
                      </div>
                      <span
                        className={`text-[11px] sm:text-xs font-bold ${
                          isActive ? 'text-[#1e3a8a] dark:text-blue-300' : 'text-slate-500'
                        }`}
                      >
                        {st.label}
                      </span>
                    </div>
                    {idx < arr.length - 1 && (
                      <div
                        className={`h-0.5 w-8 sm:w-16 transition-all mt-[-16px] ${
                          currentStep > st.step ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'
                        }`}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          )}

          {/* STEP 1: EXAM LEVEL */}
          {currentStep === 1 && (
            <div className="space-y-4 animate-in fade-in pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  { id: 'basic', label: 'आधारभूत तह', sub: 'कक्षा १ देखि ८ सम्म (Grades 1–8)' },
                  { id: 'secondary', label: 'माध्यमिक तह', sub: 'कक्षा ९ देखि १२ सम्म (Grades 9–12)' },
                ].map((lvl) => {
                  const isSelected = targetLevel === lvl.id;
                  return (
                    <div
                      key={lvl.id}
                      onClick={() => setTargetLevel(lvl.id)}
                      className={`p-3.5 sm:p-4 rounded-xl cursor-pointer transition-all flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'bg-blue-50 dark:bg-blue-950/80 text-blue-900 dark:text-blue-200 ring-2 ring-blue-600 dark:ring-blue-500'
                          : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="text-left space-y-0.5">
                        <p className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                          {lvl.label}
                        </p>
                        <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium">
                          {lvl.sub}
                        </p>
                      </div>

                      <span
                        className={`w-4 h-4 rounded-full shrink-0 flex items-center justify-center ${
                          isSelected ? 'bg-blue-600 text-white' : 'bg-slate-300 dark:bg-slate-600'
                        }`}
                      >
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="w-full py-3 px-5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-extrabold text-sm sm:text-base rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 mt-4"
              >
                अर्को चरण (शिक्षक तालिम) →
              </button>
            </div>
          )}

          {/* STEP 2: PERSONAL & TRAINING DETAILS (PROVINCE REMOVED) */}
          {currentStep === 2 && (
            <div className="space-y-4 animate-in fade-in pt-1">
              <div>
                <label className="block font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-sm mb-2 text-center">
                  १० महिने शिक्षक तालिम वा १ वर्षे B.Ed हासिल भएको छ? <span className="text-rose-500">*</span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { id: 'yes', label: 'हो, तालिम/B.Ed हासिल छ', sub: '१० महिने शिक्षक तालिम वा १ वर्षे B.Ed पूरा छ' },
                    { id: 'no', label: 'होइन, तालिम छैन', sub: 'कुनै शिक्षक तालिम हासिल भएको छैन' },
                  ].map((t) => {
                    const isSelected = trainingOption === t.id;
                    return (
                      <div
                        key={t.id}
                        onClick={() => setTrainingOption(t.id)}
                        className={`p-3.5 sm:p-4 rounded-xl cursor-pointer transition-all flex items-start gap-3 ${
                          isSelected
                            ? 'bg-blue-50 dark:bg-blue-950/80 text-blue-900 dark:text-blue-200 ring-2 ring-blue-600 dark:ring-blue-500'
                            : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full shrink-0 mt-0.5 flex items-center justify-center ${
                            isSelected ? 'bg-blue-600 text-white' : 'bg-slate-300 dark:bg-slate-600'
                          }`}
                        >
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
                        <div>
                          <p className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">{t.label}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">{t.sub}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="w-1/3 py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm rounded-xl transition-all cursor-pointer text-center"
                >
                  ← अघिल्लो
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="w-2/3 py-2.5 px-5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-extrabold text-xs sm:text-sm rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
                >
                  अर्को चरण (शैक्षिक विवरण) →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: ACADEMIC DEGREE, FACULTY & MAJOR SUBJECT */}
          {currentStep === 3 && (
            <div className="space-y-4 animate-in fade-in pt-1">
              <div className="space-y-3">
                <div>
                  <label className="block font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-sm mb-1.5">
                    उच्चतम शैक्षिक योग्यता <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="plus2">कक्षा १२ / प्रवीणता प्रमाणपत्र (10+2 / HSEB / PCL)</option>
                    <option value="bachelor">स्नातक तह (Bachelor Degree - B.Ed, B.Sc, B.B.S, B.A)</option>
                    <option value="master">स्नातकोत्तर तह वा सोभन्दा माथि (Master Degree - M.Ed, M.Sc, M.A)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-sm mb-1.5">
                    अध्ययन संकाय (Faculty) <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={faculty}
                    onChange={(e) => setFaculty(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="education">शिक्षा शास्त्र संकाय (Faculty of Education - B.Ed / M.Ed)</option>
                    <option value="science">विज्ञान तथा प्रविधि संकाय (Faculty of Science - B.Sc / M.Sc)</option>
                    <option value="management">व्यवस्थापन संकाय (Faculty of Management - B.B.S / B.B.A)</option>
                    <option value="humanities">मानविकी तथा सामाजिक संकाय (Humanities - B.A / M.A)</option>
                    <option value="engineering">इन्जिनियरिङ तथा कम्प्युटर (Engineering & IT - B.E / B.S.C.IT)</option>
                    <option value="other">अन्य संकाय (Law, Agriculture, etc.)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-sm mb-1.5">
                    मूल विषय (Major Subject) <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={majorSubject}
                    onChange={(e) => setMajorSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="nepali">नेपाली (Nepali)</option>
                    <option value="english">अंग्रेजी (English)</option>
                    <option value="math">गणित (Mathematics)</option>
                    <option value="science">विज्ञान (Science - Physics/Chemistry/Biology)</option>
                    <option value="social">सामाजिक अध्ययन (Social Studies)</option>
                    <option value="account">लेखा तथा व्यवस्थापन (Accountancy / Business)</option>
                    <option value="computer">कम्प्युटर विज्ञान (Computer Science)</option>
                    <option value="other">अन्य विषय (Other Subjects)</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="w-1/3 py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm rounded-xl transition-all cursor-pointer text-center"
                >
                  ← अघिल्लो
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  className="w-2/3 py-2.5 px-5 bg-[#059669] hover:bg-[#047857] text-white font-extrabold text-xs sm:text-sm rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
                >
                  योग्यता नतिजा हेर्नुहोस् (Check Result) →
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: IN-BOX RESULT DIAGNOSTIC VERDICT (त्यही बक्समै नतिजा देखाउने) */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-in fade-in pt-2">
              <h2 className="text-base sm:text-lg font-bold text-[#1e3a8a] dark:text-blue-300 flex items-center justify-center gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
                <span>🎓 लाइसेन्स योग्यता नतिजा विश्लेषण</span>
              </h2>

              <div
                className={`p-6 sm:p-8 rounded-2xl border-2 shadow-lg flex flex-col justify-between transition-all ${
                  evaluation.status === 'eligible'
                    ? 'bg-gradient-to-br from-emerald-900 via-teal-950 to-slate-900 text-white border-emerald-500/40'
                    : evaluation.status === 'conditional'
                    ? 'bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-900 text-white border-blue-500/40'
                    : 'bg-gradient-to-br from-slate-900 via-rose-950 to-slate-900 text-white border-rose-500/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/15 pb-4">
                    <div className="flex items-center gap-2">
                      {evaluation.status === 'eligible' && (
                        <span className="px-3 py-1.5 rounded-xl bg-emerald-500 text-white font-black text-xs uppercase flex items-center gap-1.5 shadow-sm">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>लाइसेन्स परीक्षाका लागि योग्य (ELIGIBLE)</span>
                        </span>
                      )}
                      {evaluation.status === 'conditional' && (
                        <span className="px-3 py-1.5 rounded-xl bg-blue-500 text-white font-black text-xs uppercase flex items-center gap-1.5 shadow-sm">
                          <Info className="w-4 h-4" />
                          <span>ससर्त योग्य (SPECIAL EXEMPTION)</span>
                        </span>
                      )}
                      {evaluation.status === 'ineligible' && (
                        <span className="px-3 py-1.5 rounded-xl bg-rose-500 text-white font-black text-xs uppercase flex items-center gap-1.5 shadow-sm">
                          <XCircle className="w-4 h-4" />
                          <span>लाइसेन्सका लागि अयोग्य (INELIGIBLE)</span>
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-300 font-bold">आधिकारिक TSC विश्लेषण</span>
                  </div>

                  <div className="mt-5 space-y-3">
                    <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
                      {evaluation.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                      {evaluation.description}
                    </p>
                  </div>

                  {evaluation.specialNotes && (
                    <div className="mt-4 p-3.5 rounded-xl bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold leading-relaxed">
                      {evaluation.specialNotes}
                    </div>
                  )}

                  <div className="mt-5 pt-4 border-t border-white/10 space-y-2 text-xs">
                    <p className="text-emerald-300 font-extrabold flex items-center gap-1.5">
                      <Award className="w-4 h-4" />
                      <span>{evaluation.ruleCitation}</span>
                    </p>
                    <p className="text-slate-300 font-medium">
                      <strong>सिफारिस / आगामी कदम:</strong> {evaluation.actionPlan}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/15 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>पुनः जाँच्नुहोस् (Reset)</span>
                  </button>

                  <a
                    href="https://tsc.gov.np"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs transition-all shadow-md cursor-pointer"
                  >
                    <span>TSC अनलाइन फाराम (tsc.gov.np)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. FULL DIV YOUTUBE VIDEO TUTORIAL SECTION                                */}
      {/* ========================================================================= */}
      <section id="video-tutorial" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950 rounded-2xl p-6 sm:p-10 text-white shadow-xl border border-slate-800">
          <div className="max-w-3xl text-center mx-auto space-y-3 mb-8">
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              शिक्षक लाइसेन्स योग्यता कसरी जाँच्ने?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm">
              नेपाल शिक्षक सेवा आयोगको लाइसेन्स फाराम भर्नु अघि १० महिने तालिम, B.Ed नियम र विशेष छूट विषयहरू बुझ्न यो भिडियो हेर्नुहोस्।
            </p>
          </div>

          <div className="w-full aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-700 shadow-2xl">
            <iframe
              className="w-full h-full rounded-2xl"
              src="https://www.youtube-nocookie.com/embed/K-djE7FyMtU?rel=0"
              title="नेपाल सरकार शिक्षक लाइसेन्स योग्यता गाइड (Teacher License Eligibility Guide)"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. FEATURES SECTION (मुख्य विशेषताहरू)                                    */}
      {/* ========================================================================= */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white">
            शिक्षक लाइसेन्स योग्यता चेकरका मुख्य विशेषताहरू
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            नेपाल शिक्षक सेवा आयोग (TSC) को नियमावलीमा आधारित अत्याधुनिक डिजिटल प्रणाली
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              १००% निःशुल्क तथा १ सेकेन्डमै यथार्थ नतिजा
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              कुनै शुल्क वा दर्ता विना नै आफ्नो तह, संकाय र तालिम छानी १ सेकेन्डमै आधिकारिक योग्यता विश्लेषण प्राप्त गर्नुहोस्।
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              TSC नियमावली २०५७ अनुसार शतप्रतिशत यथार्थ
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              नेपाल सरकार शिक्षक सेवा आयोग नियमावली २०५७ को नियम ९, १० र ११ को नवीनतम संशोधन अनुरूप भरपर्दो नतिजा।
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              विशेष छूट विषयहरूको स्वतः पहिचान
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              विज्ञान (B.Sc.), गणित, अंग्रेजी, लेखा (B.B.S.) र कम्प्युटर विज्ञान पढेकाहरूका लागि तालिम विना आवेदन दिने नियमको स्पष्ट विश्लेषण।
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              कानूनी धारा उद्धरण र सिफारिस
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              प्रत्येक नतिजासँगै सम्बन्धित कानूनी नियमको धारा र उम्मेदवारले चाल्नुपर्ने आगामी कदम (Action Plan) स्पष्ट उपलब्ध गराइन्छ।
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center">
              <BookmarkCheck className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              प्राथमिक, निमावि र मावि ३ वटै तह समावेश
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              कक्षा १२ उत्तीर्णदेखि स्नातकोत्तर (Master Degree) सम्मका सबै उम्मेदवारहरूका लागि ३ वटै शिक्षण स्तर समेटिएको छ।
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 flex items-center justify-center">
              <Copy className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              १-क्लिक प्रतिवेदन कपी तथा शेयर सुविधा
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              आफ्नो योग्यता प्रतिवेदन १ क्लिकमै कपी गरी साथीभाइ वा शिक्षक काउन्सिलरलाई सजिलै शेयर गर्न सकिन्छ।
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. WHO IS THIS FOR SECTION (कसका लागि हो?)                                */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white">
            यो उपकरण कसका लागि उपयोगी छ?
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            नेपालका ७७ वटै जिल्लाका शिक्षक उम्मेदवार, क्याम्पस विद्यार्थी र विद्यालय प्रशासनका लागि।
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: GraduationCap,
              title: 'B.Ed / M.Ed स्नातकहरू',
              desc: 'शिक्षा संकाय पढेका विद्यार्थीहरूले आफ्नो मूल विषय अनुसार निमावि वा मावि कुन तहमा फाराम भर्न पाइन्छ भनेर यकिन गर्न।',
            },
            {
              icon: BookOpen,
              title: 'B.Sc, B.B.S, B.A स्नातकहरू',
              desc: 'अन्य संकाय पढेका व्यक्तिहरूले १० महिने तालिम विना वा तालिमसहित फाराम भर्न पाइने कानूनी आधार बुझ्न।',
            },
            {
              icon: Users,
              title: 'कक्षा १२ उत्तीर्ण विद्यार्थीहरू',
              desc: 'उच्च माध्यमिक तह (10+2) उत्तीर्ण गरी प्राथमिक तह (कक्षा १-५) को लाइसेन्स तयारी सुरु गर्न चाहनेहरूका लागि।',
            },
            {
              icon: Building2,
              title: 'विद्यालय तथा क्याम्पस प्रशासन',
              desc: 'प्रधानाध्यापक तथा काउन्सिलरहरूले नयाँ शिक्षक नियुक्ति वा १ वर्षे B.Ed भर्ना सम्बन्धी परामर्श दिन।',
            },
          ].map((item, idx) => (
            <article
              key={idx}
              className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all space-y-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">{item.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. USE CASES SECTION (उपयोगिता तथा प्रयोग क्षेत्रहरू)                      */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center max-w-3xl mx-auto space-y-2 mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            वास्तविक उदाहरण तथा प्रयोगका क्षेत्रहरू (Use Cases)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            विभिन्न संकायका विद्यार्थीहरूले कसरी यो औजार प्रयोग गर्छन्?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-extrabold text-xs">
              Case 1: B.Sc Science Graduate
            </span>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              विज्ञान संकायबाट स्नातक पास उम्मेदवार
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              B.Sc. पास गरेका उम्मेदवारहरूले मावि तहमा १० महिने तालिम नभए पनि विज्ञान र गणित विषयमा फाराम भर्न पाउँछन्। तर निमावि तहका लागि १० महिने तालिम अनिवार्य हुन्छ।
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 font-extrabold text-xs">
              Case 2: B.B.S / Management Graduate
            </span>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              व्यवस्थापन (B.B.S) पास उम्मेदवार
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              माध्यमिक तहमा लेखा (Accountancy) विषयका लागि तालिम विना फाराम भर्न सकिन्छ। नाम निकालेपछि ५ वर्षभित्र तालिम पूरा गर्ने शर्त रहन्छ।
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 font-extrabold text-xs">
              Case 3: B.A Humanities Graduate
            </span>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              मानविकी (B.A) पास उम्मेदवार
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              B.A. पास गरेका उम्मेदवारहरूले अनिवार्य रूपमा १ वर्षे B.Ed. वा १० महिने शिक्षक तालिम पूरा गरेपछि मात्र लाइसेन्स फाराम भर्न पाउने कानूनी व्यवस्था छ।
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. TESTIMONIALS SECTION (अनुभवहरू)                                        */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center max-w-3xl mx-auto space-y-2 mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            प्रयोगकर्ता शिक्षक तथा परीक्षार्थीहरूको अनुभव
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            SikshakHub को योग्यता परीक्षक प्रयोग गरेपछि परीक्षार्थीहरूले व्यक्त गरेका प्रतिक्रियाहरू
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'रमेश शर्मा',
              role: 'B.Sc. स्नातक, काठमाडौँ',
              comment:
                'मलाई B.Sc. गरेपछि १० महिने तालिम विना मावि लाइसेन्स फाराम भर्न पाइन्छ भन्ने थाहा थिएन। यो औजारले १ सेकेन्डमै आधिकारिक नियमसहित प्रष्ट पारिदियो!',
              stars: 5,
            },
            {
              name: 'सुनिता गुरुङ',
              role: 'B.Ed. स्नातक, पोखरा',
              comment:
                'नेपाली र सामाजिक विषयमा निमावि र मावि कुनमा योग्य भइन्छ भनेर अन्योल थियो। सिक्षक हबको यो डिजिटल चेकर एकदमै उपयोगी र १००% यथार्थ लाग्यो।',
              stars: 5,
            },
            {
              name: 'प्रकाश अधिकारी',
              role: 'प्रधानाध्यापक, चितवन',
              comment:
                'हाम्रो विद्यालयका नयाँ शिक्षकहरूलाई काउन्सिलिङ गर्दा यो औजार देखाउने गरेका छौँ। TSC को आधिकारिक नियमावली अनुसार बनेकोले अति नै विश्वासिलो छ।',
              stars: 5,
            },
          ].map((t, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
                  "{t.comment}"
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <p className="font-extrabold text-xs text-slate-900 dark:text-white">{t.name}</p>
                <p className="text-[11px] text-slate-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. FREQUENTLY ASKED QUESTIONS (FAQS)                                      */}
      {/* ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto flex flex-col items-center justify-center space-y-1">
            <h2 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center justify-center gap-2">
              <HelpCircle className="w-6 h-6 text-emerald-600 shrink-0" />
              <span>शिक्षक लाइसेन्स सम्बन्धी धेरै सोधिने प्रश्नहरू (FAQs)</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              नेपालमा शिक्षक अध्यापन अनुमति पत्र परीक्षा फाराम सम्बन्धी सम्पूर्ण जिज्ञासाहरूको समाधान
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-all bg-white dark:bg-slate-900"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-4.5 text-left font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/60 flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-emerald-600 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="p-4.5 bg-slate-50/50 dark:bg-slate-950/50 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. FOOTER CALL TO ACTION (CTA)                                           */}
      {/* ========================================================================= */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 rounded-2xl p-8 sm:p-12 text-white text-center shadow-2xl relative overflow-hidden border border-emerald-500/30 flex flex-col items-center">
          <h2 className="text-2xl sm:text-4xl font-black text-white max-w-2xl leading-tight">
            आजै आफ्नो शिक्षक लाइसेन्स योग्यता जाँच्नुहोस् र TSC परीक्षा तयारी सुरु गर्नुहोस्
          </h2>

          <p className="mt-3 text-slate-300 text-xs sm:text-sm max-w-xl">
            SikshakHub Nepal ले शिक्षक सेवा आयोग तयारीका लागि निःशुल्क पाठ योजना, पाठ्यक्रम, नमुना प्रश्नोत्तर र तलब क्याल्कुलेटर उपलब्ध गराउँछ।
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#eligibility-calculator"
              className="px-8 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition-all shadow-lg hover:shadow-emerald-500/20 cursor-pointer"
            >
              अहिले नै योग्यता जाँच्नुहोस्
            </a>

            <button
              onClick={() => onNavigate('tools')}
              className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-extrabold text-sm border border-white/20 transition-all cursor-pointer"
            >
              सबै निःशुल्क औजारहरू हेर्नुहोस्
            </button>
          </div>
        </div>

        {/* Internal Cross-Linking to Other Tools */}
        <ToolsInternalNav currentToolId="license-eligibility" language={language} />
      </footer>
    </main>
  );
};
