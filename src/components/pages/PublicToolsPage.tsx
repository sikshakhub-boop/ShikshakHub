import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Calculator,
  Wallet,
  Building2,
  GraduationCap,
  TrendingUp,
  FileText,
  Search,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Printer,
  Info,
  BadgeAlert,
  ShieldCheck,
  BookOpen,
  Users,
  Target,
  Calendar,
  Award,
  Send,
  X,
  ChevronDown,
  ExternalLink,
  HelpCircle,
  FileCheck,
} from 'lucide-react';
import { TEACHER_SALARY_TIERS } from '../../data/resourcesData';
import { EDCU_OFFICES, EdcuOffice } from '../../data/edcuDirectoryData';
import {
  SIKSHAKHUB_FREE_TOOLS,
  FREE_TOOL_CATEGORIES,
  FreeToolItem,
} from '../../data/freeToolsData';

interface PublicToolsPageProps {
  language: 'np' | 'en';
  onNavigate: (view: any) => void;
}

export const PublicToolsPage: React.FC<PublicToolsPageProps> = ({ language, onNavigate }) => {
  // Directory Search and Category Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [visibleLimit, setVisibleLimit] = useState<number>(12);

  // Active Interactive Tool (null when browsing general directory, or one of the interactive IDs)
  const [activeTool, setActiveTool] = useState<
    | 'salary'
    | 'edcu'
    | 'license-eligibility'
    | 'pension'
    | 'gpa'
    | 'lesson-plan'
    | 'age-calculator'
    | 'pass-marks'
    | 'tsc-exam-center'
    | 'tsc-result'
    | null
  >(() => {
    if (typeof window !== 'undefined' && window.location.hash.includes('tool=')) {
      const match = window.location.hash.match(/tool=([a-z-]+)/);
      if (match) {
        const id = match[1];
        if (
          [
            'salary',
            'edcu',
            'license-eligibility',
            'pension',
            'gpa',
            'lesson-plan',
            'age-calculator',
            'pass-marks',
            'tsc-exam-center',
            'tsc-result',
          ].includes(id)
        ) {
          return id as any;
        }
      }
    }
    return null;
  });

  const workspaceRef = useRef<HTMLDivElement>(null);
  const directoryRef = useRef<HTMLDivElement>(null);
  const requestFormRef = useRef<HTMLFormElement>(null);

  // Listen to hashchange if navigated via navbar mega menu while already on tools page
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash.includes('tool=')) {
        const match = window.location.hash.match(/tool=([a-z-]+)/);
        if (match) {
          const id = match[1];
          if (
            [
              'salary',
              'edcu',
              'license-eligibility',
              'pension',
              'gpa',
              'lesson-plan',
              'age-calculator',
              'pass-marks',
              'tsc-exam-center',
              'tsc-result',
            ].includes(id)
          ) {
            setActiveTool(id as any);
          }
        }
      } else if (!window.location.hash.includes('tool=')) {
        setActiveTool(null);
      }
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleSelectTool = (toolId: typeof activeTool) => {
    setActiveTool(toolId);
    if (toolId) {
      window.location.hash = `tools?tool=${toolId}`;
    } else {
      window.location.hash = 'tools';
    }
  };

  const handleCloseActiveTool = () => {
    setActiveTool(null);
    window.location.hash = 'tools';
  };

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  // =========================================================================
  // 1. SALARY CALCULATOR STATE
  // =========================================================================
  const [selectedLevelKey, setSelectedLevelKey] = useState<'secondary' | 'lower_secondary' | 'primary'>('secondary');
  const [selectedRankKey, setSelectedRankKey] = useState<'first' | 'second' | 'third'>('third');
  const [gradeCount, setGradeCount] = useState<number>(3);
  const [remoteAllowanceType, setRemoteAllowanceType] = useState<number>(0);
  const [citDeduction, setCitDeduction] = useState<number>(2000);
  const [principalAllowance, setPrincipalAllowance] = useState<number>(0);

  const currentLevelTier = useMemo(
    () => TEACHER_SALARY_TIERS.find((t) => t.levelKey === selectedLevelKey) || TEACHER_SALARY_TIERS[0],
    [selectedLevelKey]
  );
  const currentRankTier = useMemo(
    () => currentLevelTier.ranks.find((r) => r.rankKey === selectedRankKey) || currentLevelTier.ranks[2],
    [currentLevelTier, selectedRankKey]
  );

  const basicSalary = currentRankTier.baseSalary;
  const gradeRate = currentRankTier.gradeRate;
  const totalGradeAmount = gradeCount * gradeRate;
  const basicPlusGrade = basicSalary + totalGradeAmount;
  const dearnessAllowance = 2000;
  const grossSalary = basicPlusGrade + dearnessAllowance + remoteAllowanceType + principalAllowance;

  const pfDeduction = Math.round(basicSalary * 0.1);
  const insuranceDeduction = 400;
  const socialSecurityTax = Math.round(grossSalary > 50000 ? (grossSalary - 50000) * 0.01 + 417 : 417);
  const totalDeductions = pfDeduction + insuranceDeduction + citDeduction + socialSecurityTax;
  const netTakeHome = grossSalary - totalDeductions;

  // Salary Slip Copy text
  const salarySlipText = `
=== शिक्षक तलब विवरण (SikshakHub Nepal) ===
तह: ${currentLevelTier.levelName}
श्रेणी: ${currentRankTier.rankName}
सुरु तलब स्केल: रु ${basicSalary.toLocaleString()}
ग्रेड सङ्ख्या: ${gradeCount} (दर रु ${gradeRate} = रु ${totalGradeAmount.toLocaleString()})
जम्मा तलब: रु ${basicPlusGrade.toLocaleString()}
महंगी भत्ता: रु ${dearnessAllowance.toLocaleString()}
दुर्गम/स्थानीय भत्ता: रु ${remoteAllowanceType.toLocaleString()}
प्रअ/प्राविधिक भत्ता: रु ${principalAllowance.toLocaleString()}
------------------------------------------
कुल मासिक आम्दानी (Gross): रु ${grossSalary.toLocaleString()}
कर्मचारी सञ्चय कोष (१०%): रु ${pfDeduction.toLocaleString()}
सावधिक जीवन बीमा: रु ${insuranceDeduction.toLocaleString()}
नागरिक लगानी कोष: रु ${citDeduction.toLocaleString()}
सामाजिक सुरक्षा कर (१%): रु ${socialSecurityTax.toLocaleString()}
जम्मा कट्टी (Deductions): रु ${totalDeductions.toLocaleString()}
------------------------------------------
खातामा आउने खुद तलब (Net Pay): रु ${netTakeHome.toLocaleString()}
(स्रोत: sikshakhub.com)
  `.trim();

  // =========================================================================
  // 2. EDCU 77 DIRECTORY STATE
  // =========================================================================
  const [edcuSearch, setEdcuSearch] = useState('');
  const [selectedProvinceNo, setSelectedProvinceNo] = useState<number>(0);

  const filteredEdcuList = useMemo(() => {
    return EDCU_OFFICES.filter((office) => {
      const matchSearch =
        edcuSearch.trim() === '' ||
        office.districtEn.toLowerCase().includes(edcuSearch.toLowerCase()) ||
        office.districtNp.includes(edcuSearch) ||
        office.chiefNp.toLowerCase().includes(edcuSearch.toLowerCase()) ||
        office.chiefEn.toLowerCase().includes(edcuSearch.toLowerCase()) ||
        office.phone.includes(edcuSearch);
      const matchProvince = selectedProvinceNo === 0 || office.provinceNo === selectedProvinceNo;
      return matchSearch && matchProvince;
    });
  }, [edcuSearch, selectedProvinceNo]);

  // =========================================================================
  // 3. LICENSE ELIGIBILITY STATE
  // =========================================================================
  const [targetLevel, setTargetLevel] = useState<'primary' | 'lower_sec' | 'secondary'>('secondary');
  const [faculty, setFaculty] = useState<'education' | 'humanities' | 'science' | 'management' | 'law' | 'other'>('education');
  const [educationLevel, setEducationLevel] = useState<'slc' | 'plus2' | 'bachelor' | 'master'>('bachelor');
  const [hasPedagogyTraining, setHasPedagogyTraining] = useState<boolean>(true);
  const [academicGpa, setAcademicGpa] = useState<number>(2.8);

  const licenseEvaluation = useMemo(() => {
    let eligible = false;
    let reason = '';
    let recommendation = '';

    if (targetLevel === 'primary') {
      if (['plus2', 'bachelor', 'master'].includes(educationLevel)) {
        if (faculty === 'education' || hasPedagogyTraining) {
          eligible = true;
          reason = 'तपाईं प्राथमिक तह (कक्षा १-५) को शिक्षक अध्यापन अनुमति पत्र (License) परीक्षाका लागि पूर्ण रूपमा योग्य हुनुहुन्छ।';
          recommendation = 'आयोगको विज्ञापन खुल्नासाथ प्रवेश पत्रको लागि अनलाइन फाराम भर्न सक्नुहुन्छ।';
        } else {
          eligible = false;
          reason = 'शिक्षा संकाय बाहेक अन्य संकायबाट कम्तीमा १० महिने शिक्षक तालिम (Pedagogy Training) अनिवार्य छ।';
          recommendation = 'खुला विश्वविद्यालय वा तालिम केन्द्रबाट १० महिने शिक्षक तालिम पूरा गर्नुहोस्।';
        }
      } else {
        eligible = false;
        reason = 'प्राथमिक तहका लागि कम्तीमा कक्षा १२ (१०+२) वा सो सरह उत्तीर्ण हुनुपर्छ।';
        recommendation = 'कक्षा १२ वा प्रवीणता प्रमाणपत्र तह उत्तीर्ण गर्नुहोस्।';
      }
    } else if (targetLevel === 'lower_sec') {
      if (['bachelor', 'master'].includes(educationLevel)) {
        if (faculty === 'education' || hasPedagogyTraining) {
          eligible = true;
          reason = 'तपाईं निम्न माध्यमिक तह (कक्षा ६-८) को शिक्षक लाइसेन्स परीक्षाका लागि योग्य हुनुहुन्छ।';
          recommendation = 'आफ्नो मूल विषय (Major Subject) यकिन गरी परीक्षाको तयारी गर्नुहोस्।';
        } else {
          eligible = false;
          reason = 'स्नातक तहमा शिक्षा संकाय वा १० महिने शिक्षक तालिम आवश्यक पर्दछ।';
          recommendation = '१० महिने शिक्षक तालिम वा १ वर्षे बी.एड. (One Year B.Ed) कार्यक्रम गर्नुहोस्।';
        }
      } else {
        eligible = false;
        reason = 'निम्न माध्यमिक तहका लागि न्यूनतम स्नातक (Bachelor) तह उत्तीर्ण हुनुपर्छ।';
        recommendation = 'स्नातक तह उत्तीर्ण गरी आवेदन दिनुहोस्।';
      }
    } else {
      // Secondary Level
      if (['bachelor', 'master'].includes(educationLevel)) {
        if (faculty === 'education') {
          eligible = true;
          reason = 'तपाईं माध्यमिक तह (कक्षा ९-१२) को शिक्षक लाइसेन्स परीक्षाका लागि पूर्ण योग्य हुनुहुन्छ।';
          recommendation = 'मावि तहको प्रथम पत्र सामान्य तथा दोस्रो पत्र विषयगत पाठ्यक्रम अध्ययन सुरु गर्नुहोस्।';
        } else if (['science', 'management'].includes(faculty)) {
          eligible = true;
          reason = 'विज्ञान तथा गणित विषयका लागि १० महिने तालिम विना पनि माध्यमिक तहमा परीक्षा दिन पाउने विशेष व्यवस्था छ।';
          recommendation = 'आफ्नो विषय समूह अनुसारको पाठ्यक्रम डाउनलोड गर्नुहोस्।';
        } else if (hasPedagogyTraining) {
          eligible = true;
          reason = '१० महिने शिक्षक तालिम प्राप्त भएकोले तपाईं मावि तहका लागि योग्य हुनुहुन्छ।';
          recommendation = 'सम्बन्धित विषयगत पाठ्यक्रममा आधारित अभ्यास सेटहरू गर्नुहोस्।';
        } else {
          eligible = false;
          reason = 'माध्यमिक तहका लागि शिक्षा संकाय बाहेक अन्य विषयमा १० महिने शिक्षक तालिम वा १ वर्षे बीएड अनिवार्य छ।';
          recommendation = '१ वर्षे बी.एड. वा मान्यता प्राप्त संस्थाबाट तालिम लिनुहोस्।';
        }
      } else {
        eligible = false;
        reason = 'माध्यमिक तहका लागि न्यूनतम स्नातक वा स्नातकोत्तर तह उत्तीर्ण हुनुपर्दछ।';
        recommendation = 'स्नातक तह पूरा गरेपछि आवेदन दिनुहोस्।';
      }
    }

    return { eligible, reason, recommendation };
  }, [targetLevel, faculty, educationLevel, hasPedagogyTraining, academicGpa]);

  // =========================================================================
  // 4. RETIREMENT & PENSION ESTIMATOR STATE
  // =========================================================================
  const [pensionServiceYears, setPensionServiceYears] = useState<number>(25);
  const [pensionLastSalary, setPensionLastSalary] = useState<number>(45000);
  const [isPermanent, setIsPermanent] = useState<boolean>(true);

  const pensionCalculation = useMemo(() => {
    const isEligibleForPension = isPermanent && pensionServiceYears >= 20;
    const monthlyPension = isEligibleForPension
      ? Math.round((pensionLastSalary * pensionServiceYears) / 50)
      : 0;

    let gratuityAmount = 0;
    if (isPermanent && pensionServiceYears < 20) {
      if (pensionServiceYears >= 5 && pensionServiceYears < 10) {
        gratuityAmount = pensionServiceYears * (pensionLastSalary * 0.5);
      } else if (pensionServiceYears >= 10 && pensionServiceYears < 15) {
        gratuityAmount = pensionServiceYears * pensionLastSalary;
      } else if (pensionServiceYears >= 15 && pensionServiceYears < 20) {
        gratuityAmount = pensionServiceYears * (pensionLastSalary * 1.5);
      }
    }

    return { isEligibleForPension, monthlyPension, gratuityAmount };
  }, [pensionServiceYears, pensionLastSalary, isPermanent]);

  // =========================================================================
  // 5. GPA CALCULATOR STATE
  // =========================================================================
  const [theoryScore, setTheoryScore] = useState<number>(65);
  const [practicalScore, setPracticalScore] = useState<number>(22);

  const gpaResult = useMemo(() => {
    const totalMarks = Math.min(100, Math.max(0, theoryScore + practicalScore));
    const theoryPercentage = (theoryScore / 75) * 100;
    const practicalPercentage = (practicalScore / 25) * 100;

    const isPass = theoryPercentage >= 35 && practicalPercentage >= 40;

    let grade = 'NG';
    let gpa = 0.0;
    let remarks = 'Not Graded (अनुत्तीर्ण)';

    if (isPass) {
      if (totalMarks >= 90) {
        grade = 'A+';
        gpa = 4.0;
        remarks = 'उत्कृष्ट (Outstanding)';
      } else if (totalMarks >= 80) {
        grade = 'A';
        gpa = 3.6;
        remarks = 'सर्वोत्कृष्ट (Excellent)';
      } else if (totalMarks >= 70) {
        grade = 'B+';
        gpa = 3.2;
        remarks = 'धेरै राम्रो (Very Good)';
      } else if (totalMarks >= 60) {
        grade = 'B';
        gpa = 2.8;
        remarks = 'राम्रो (Good)';
      } else if (totalMarks >= 50) {
        grade = 'C+';
        gpa = 2.4;
        remarks = 'सन्तोषजनक (Satisfactory)';
      } else if (totalMarks >= 40) {
        grade = 'C';
        gpa = 2.0;
        remarks = 'स्वीकार्य (Acceptable)';
      } else if (totalMarks >= 35) {
        grade = 'D';
        gpa = 1.6;
        remarks = 'आधारभूत (Basic)';
      }
    }

    return { totalMarks, theoryPercentage, practicalPercentage, isPass, grade, gpa, remarks };
  }, [theoryScore, practicalScore]);

  // =========================================================================
  // 6. NEPALI AGE CALCULATOR STATE
  // =========================================================================
  const [birthYearBs, setBirthYearBs] = useState<number>(2055);
  const [birthMonthBs, setBirthMonthBs] = useState<number>(5);
  const [birthDayBs, setBirthDayBs] = useState<number>(18);
  const currentYearBs = 2081;
  const currentMonthBs = 12;
  const currentDayBs = 15;

  const calculatedAge = useMemo(() => {
    let y = currentYearBs - birthYearBs;
    let m = currentMonthBs - birthMonthBs;
    let d = currentDayBs - birthDayBs;

    if (d < 0) {
      m -= 1;
      d += 30;
    }
    if (m < 0) {
      y -= 1;
      m += 12;
    }

    const isTscAgeEligible = y >= 18 && y <= 40;
    return { years: Math.max(0, y), months: Math.max(0, m), days: Math.max(0, d), isTscAgeEligible };
  }, [birthYearBs, birthMonthBs, birthDayBs]);

  // =========================================================================
  // 7. TSC FIRST PAPER PASS MARKS CALCULATOR STATE
  // =========================================================================
  const [correctAnswers, setCorrectAnswers] = useState<number>(32);
  const [wrongAnswers, setWrongAnswers] = useState<number>(8);
  const totalQuestions = 50;

  const tscPassResult = useMemo(() => {
    const unattempted = Math.max(0, totalQuestions - (correctAnswers + wrongAnswers));
    const grossScore = correctAnswers * 2.0; // 2 marks each
    const negativeDeduction = wrongAnswers * 0.4; // 20% of 2 marks = 0.4 marks
    const netMarks = Math.max(0, Math.round((grossScore - negativeDeduction) * 10) / 10);
    const isPassed = netMarks >= 50.0;
    const requiredForPass = Math.max(0, Math.ceil((50 + wrongAnswers * 0.4) / 2));

    return {
      unattempted,
      grossScore,
      negativeDeduction,
      netMarks,
      isPassed,
      requiredForPass,
    };
  }, [correctAnswers, wrongAnswers]);

  // =========================================================================
  // 8. REQUEST A TOOL FORM STATE
  // =========================================================================
  const [requestName, setRequestName] = useState('');
  const [requestEmail, setRequestEmail] = useState('');
  const [requestPhone, setRequestPhone] = useState('');
  const [requestRole, setRequestRole] = useState('शिक्षक');
  const [requestToolName, setRequestToolName] = useState('');
  const [requestProblem, setRequestProblem] = useState('');
  const [requestSubmitted, setRequestSubmitted] = useState(false);

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestToolName.trim() || !requestName.trim()) return;

    const newRequest = {
      name: requestName,
      email: requestEmail,
      phone: requestPhone,
      role: requestRole,
      tool: requestToolName,
      problem: requestProblem,
      submittedAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('sikshakhub_tool_requests') || '[]');
      existing.push(newRequest);
      localStorage.setItem('sikshakhub_tool_requests', JSON.stringify(existing));
    } catch (err) {
      console.warn('Could not save tool request to localStorage');
    }

    setRequestSubmitted(true);
    setTimeout(() => {
      setRequestToolName('');
      setRequestProblem('');
      setRequestSubmitted(false);
    }, 5000);
  };

  const handleSuggestTool = (toolTitle: string) => {
    setRequestToolName(toolTitle);
    requestFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  // =========================================================================
  // DIRECTORY FILTERING & SEARCH
  // =========================================================================
  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SIKSHAKHUB_FREE_TOOLS.filter((tool) => {
      const matchCategory = selectedCategory === 'all' || tool.category === selectedCategory;
      const matchSearch =
        !q ||
        tool.title.toLowerCase().includes(q) ||
        tool.titleNp.toLowerCase().includes(q) ||
        tool.desc.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [searchQuery, selectedCategory]);

  const displayedTools = useMemo(() => {
    return filteredTools.slice(0, visibleLimit);
  }, [filteredTools, visibleLimit]);

  const getToolIcon = (iconName: FreeToolItem['icon']) => {
    switch (iconName) {
      case 'wallet':
        return <Wallet className="w-6 h-6" />;
      case 'certificate':
        return <GraduationCap className="w-6 h-6" />;
      case 'target':
        return <Target className="w-6 h-6" />;
      case 'location':
        return <MapPin className="w-6 h-6" />;
      case 'chart':
        return <TrendingUp className="w-6 h-6" />;
      case 'calendar':
        return <Calendar className="w-6 h-6" />;
      case 'users':
        return <Users className="w-6 h-6" />;
      case 'document':
        return <FileText className="w-6 h-6" />;
      case 'book':
        return <BookOpen className="w-6 h-6" />;
      case 'pension':
        return <Wallet className="w-6 h-6" />;
      case 'verified':
        return <ShieldCheck className="w-6 h-6" />;
      default:
        return <Calculator className="w-6 h-6" />;
    }
  };

  return (
    <div className="bg-[#f5f7fb] dark:bg-slate-950 min-h-screen pb-20 font-sans text-slate-900 dark:text-slate-100">
      {/* ===================================================================== */}
      {/* 1. HERO BANNER & STATS (Matching PublicResourcesPage & BlogPage layout)*/}
      {/* ===================================================================== */}
      <section className="bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        {/* Background Subtle Gradient Blobs */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/3 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb Bar */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-300 mb-3">
            <button
              onClick={() => onNavigate('home')}
              className="hover:underline text-slate-300 hover:text-white cursor-pointer"
            >
              {language === 'np' ? 'गृहपृष्ठ' : 'Home'}
            </button>
            <span>/</span>
            <span className="text-emerald-400 font-bold">
              {language === 'np' ? 'निःशुल्क शिक्षक औजारहरू (Free Tools)' : 'Free Tools'}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {language === 'np'
                  ? 'शिक्षक, विद्यालय र विद्यार्थीका उपयोगी उपकरणहरू'
                  : 'Useful Tools for Teachers, Schools & Students'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                {language === 'np'
                  ? 'पाठ योजना, प्रश्नपत्र, शिक्षक सेवा, तलब, GPA र विद्यालयका दैनिक कामका लागि चाहिएको उपकरण खोज्नुहोस्।'
                  : 'Free calculators, directories and generators for teacher salary, EDCU contacts, license eligibility, pension, and school admin.'}
              </p>
            </div>

            {/* Hub Quick Stats */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/15 shrink-0 text-center">
              <div className="px-3 py-1">
                <p className="text-2xl font-black text-emerald-400">४२+</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'डिजिटल उपकरण' : 'Free Tools'}
                </p>
              </div>
              <div className="px-3 py-1">
                <p className="text-2xl font-black text-rose-400">१०+</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'लाइभ क्याल्कुलेटर' : 'Live Tools'}
                </p>
              </div>
              <div className="px-3 py-1">
                <p className="text-2xl font-black text-amber-400">१००%</p>
                <p className="text-[11px] text-slate-300">
                  {language === 'np' ? 'निःशुल्क पहुँच' : 'Free Access'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. INTERACTIVE TOOL MODAL (Popup when a live tool is opened)          */}
      {/* ===================================================================== */}
      {activeTool && (
        <div
          ref={workspaceRef}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseActiveTool();
          }}
        >
          <div className="bg-white dark:bg-slate-900 w-full max-w-5xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white px-6 py-4 flex items-center justify-between gap-4 border-b border-slate-800 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 shrink-0">
                  <Sparkles className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-emerald-500 text-white shrink-0">
                      Live Tool
                    </span>
                    <h2 className="text-base sm:text-lg font-black text-white truncate">
                      {activeTool === 'salary' && 'शिक्षक तलब क्याल्कुलेटर (Teacher Salary Calculator 2081/82)'}
                      {activeTool === 'edcu' && 'EDCU ७७ जिल्ला सम्पर्क निर्देशिका (77 District Directory)'}
                      {activeTool === 'license-eligibility' && 'शिक्षक लाइसेन्स योग्यता जाँच (License Eligibility Checker)'}
                      {activeTool === 'pension' && 'शिक्षक पेन्सन तथा उपदान हिसाब (Retirement & Pension Estimator)'}
                      {activeTool === 'gpa' && 'अक्षराङ्कन GPA क्याल्कुलेटर (Letter Grading GPA Calculator)'}
                      {activeTool === 'lesson-plan' && 'डिजिटल दैनिक पाठ योजना ढाँचा (Lesson Plan Generator)'}
                      {activeTool === 'age-calculator' && 'नेपाली उमेर क्याल्कुलेटर (Nepali BS Age Calculator)'}
                      {activeTool === 'pass-marks' && 'प्रथम पत्र परीक्षा पास मार्क्स क्याल्कुलेटर (TSC First Paper Calculator)'}
                      {activeTool === 'tsc-exam-center' && 'TSC परीक्षा केन्द्र खोजी (Exam Center Finder)'}
                      {activeTool === 'tsc-result' && 'TSC लाइसेन्स नतिजा जाँच (Result Checker)'}
                    </h2>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCloseActiveTool}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer shrink-0"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Switcher Subnav */}
            <div className="bg-slate-100 dark:bg-slate-800/80 px-4 py-2 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 overflow-x-auto scrollbar-none shrink-0">
              <span className="text-xs font-bold text-slate-500 whitespace-nowrap pl-1">
                द्रुत उपकरण:
              </span>
              {[
                { id: 'salary', label: 'तलब', icon: Wallet },
                { id: 'edcu', label: 'EDCU ७७ जिल्ला', icon: Building2 },
                { id: 'license-eligibility', label: 'लाइसेन्स', icon: GraduationCap },
                { id: 'pension', label: 'पेन्सन', icon: TrendingUp },
                { id: 'gpa', label: 'GPA', icon: Calculator },
                { id: 'lesson-plan', label: 'पाठ योजना', icon: FileText },
                { id: 'age-calculator', label: 'उमेर', icon: Calendar },
                { id: 'pass-marks', label: 'पास मार्क्स', icon: Target },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelectTool(item.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    activeTool === item.id
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <item.icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            {/* Modal Body - Scrollable */}
            <div className="p-6 sm:p-8 overflow-y-auto max-h-[calc(92vh-130px)]">
              {/* TOOL 1: SALARY */}
              {activeTool === 'salary' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                        नेपालका सरकारी शिक्षकहरूको तलब क्याल्कुलेटर (२०८१/८२)
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        तह, श्रेणी, ग्रेड, महंगी भत्ता र सञ्चय कोष कट्टी अनुसारको यथार्थ खुद तलब हिसाब
                      </p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(salarySlipText, 'slip')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-bold hover:bg-blue-100 transition-colors"
                    >
                      {copiedKey === 'slip' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      <span>{copiedKey === 'slip' ? 'तलब विवरण कपी भयो!' : 'तलब स्लिप कपी गर्नुहोस्'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Controls */}
                    <div className="lg:col-span-2 space-y-4 bg-slate-50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                            शिक्षक तह (Level)
                          </label>
                          <select
                            value={selectedLevelKey}
                            onChange={(e) => setSelectedLevelKey(e.target.value as any)}
                            className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="secondary">माध्यमिक तह (Secondary Level 9-12)</option>
                            <option value="lower_secondary">निम्न माध्यमिक तह (Lower Secondary 6-8)</option>
                            <option value="primary">प्राथमिक तह (Primary Level 1-5)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                            श्रेणी (Rank)
                          </label>
                          <select
                            value={selectedRankKey}
                            onChange={(e) => setSelectedRankKey(e.target.value as any)}
                            className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="first">प्रथम श्रेणी (First Class / विशिष्ट)</option>
                            <option value="second">द्वितीय श्रेणी (Second Class)</option>
                            <option value="third">तृतीय श्रेणी (Third Class / प्रवेश तह)</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                              ग्रेड सङ्ख्या (Grades)
                            </label>
                            <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">
                              {gradeCount} ग्रेड (रु {totalGradeAmount.toLocaleString()})
                            </span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="8"
                            value={gradeCount}
                            onChange={(e) => setGradeCount(Number(e.target.value))}
                            className="w-full accent-blue-600"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                            स्थानीय / दुर्गम भत्ता (Remote Allowance)
                          </label>
                          <select
                            value={remoteAllowanceType}
                            onChange={(e) => setRemoteAllowanceType(Number(e.target.value))}
                            className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl"
                          >
                            <option value={0}>सुगम क्षेत्र (रु ०)</option>
                            <option value={1000}>मध्यम क्षेत्र (रु १,०००)</option>
                            <option value={2000}>दुर्गम क्षेत्र 'ख' (रु २,०००)</option>
                            <option value={3500}>अति दुर्गम क्षेत्र 'क' (रु ३,५००)</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                            प्रधानाध्यापक / विषयगत भत्ता
                          </label>
                          <select
                            value={principalAllowance}
                            onChange={(e) => setPrincipalAllowance(Number(e.target.value))}
                            className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl"
                          >
                            <option value={0}>छैन (रु ०)</option>
                            <option value={500}>प्राथमिक प्र.अ. (रु ५००)</option>
                            <option value={1000}>नि.मा.वि. प्र.अ. (रु १,०००)</option>
                            <option value={1500}>मा.वि. प्र.अ. (रु १,५००)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                            नागरिक लगानी कोष (CIT मासिक कट्टी)
                          </label>
                          <input
                            type="number"
                            min="0"
                            step="500"
                            value={citDeduction}
                            onChange={(e) => setCitDeduction(Number(e.target.value))}
                            className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Summary Pay Slip */}
                    <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white p-6 rounded-2xl shadow-lg flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between border-b border-white/20 pb-3">
                          <span className="text-xs uppercase tracking-wider text-blue-200 font-bold">मासिक तलब परिणाम</span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/30 text-emerald-300 font-bold">२०८१/८२</span>
                        </div>

                        <div className="mt-4 space-y-2 text-xs">
                          <div className="flex justify-between text-blue-100">
                            <span>सुरु स्केल:</span>
                            <span className="font-bold">रु {basicSalary.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-blue-100">
                            <span>ग्रेड रकम ({gradeCount}):</span>
                            <span className="font-bold">रु {totalGradeAmount.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-blue-100">
                            <span>महंगी भत्ता:</span>
                            <span className="font-bold">रु {dearnessAllowance.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-emerald-300 font-bold pt-1 border-t border-white/10">
                            <span>कुल आम्दानी (Gross):</span>
                            <span>रु {grossSalary.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-rose-300 pt-1">
                            <span>जम्मा कट्टी (Deductions):</span>
                            <span>- रु {totalDeductions.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-white/20">
                        <span className="text-xs text-blue-200 font-medium">खातामा आउने खुद तलब (Net Take-home):</span>
                        <div className="text-2xl sm:text-3xl font-black text-emerald-400 mt-1">
                          रु {netTakeHome.toLocaleString()}
                        </div>
                        <p className="text-[11px] text-blue-200/70 mt-1">
                          कर्मचारी सञ्चय कोष १०%, सावधिक जीवन बीमा र १% कर कट्टा सहित।
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TOOL 2: EDCU DIRECTORY */}
              {activeTool === 'edcu' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                        शिक्षा विकास तथा समन्वय इकाई (EDCU) ७७ जिल्ला सम्पर्क निर्देशिका
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        नेपालका सबै ७७ जिल्लाका शिक्षा प्रमुख, आधिकारिक कार्यालय फोन, इमेल र ठेगाना विवरण
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        placeholder="जिल्ला वा अधिकृतको नाम खोज्नुहोस् (उदा: काठमाडौं, पोखरा, झापा)..."
                        value={edcuSearch}
                        onChange={(e) => setEdcuSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm"
                      />
                    </div>
                    <select
                      value={selectedProvinceNo}
                      onChange={(e) => setSelectedProvinceNo(Number(e.target.value))}
                      className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                    >
                      <option value={0}>सबै प्रदेश (All Provinces)</option>
                      <option value={1}>कोशी प्रदेश (Koshi)</option>
                      <option value={2}>मधेश प्रदेश (Madhesh)</option>
                      <option value={3}>बागमती प्रदेश (Bagmati)</option>
                      <option value={4}>गण्डकी प्रदेश (Gandaki)</option>
                      <option value={5}>लुम्बिनी प्रदेश (Lumbini)</option>
                      <option value={6}>कर्णाली प्रदेश (Karnali)</option>
                      <option value={7}>सुदूरपश्चिम प्रदेश (Sudurpashchim)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[500px] overflow-y-auto pr-1">
                    {filteredEdcuList.map((office) => (
                      <div
                        key={office.id || office.districtEn}
                        className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs hover:border-blue-300 transition-all space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                            {office.districtNp} ({office.districtEn})
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[10px] font-bold">
                            {office.provinceNp}
                          </span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 font-medium">
                          इकाई प्रमुख: <strong>{office.chiefNp}</strong>
                        </p>
                        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1 text-slate-500 dark:text-slate-400">
                          <div className="flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-emerald-600" />
                            <a href={`tel:${office.phone}`} className="hover:underline text-slate-800 dark:text-slate-200 font-medium">
                              {office.phone}
                            </a>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-blue-600" />
                            <a href={`mailto:${office.email}`} className="hover:underline truncate text-slate-800 dark:text-slate-200">
                              {office.email}
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TOOL 3: LICENSE ELIGIBILITY */}
              {activeTool === 'license-eligibility' && (
                <div className="space-y-6">
                  <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                      शिक्षक अध्यापन अनुमति पत्र (License) योग्यता परीक्षक
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      शिक्षक सेवा आयोगको नियमानुसार आफ्नो शैक्षिक योग्यता र तालिमको आधारमा लाइसेन्स योग्यता जाँच्नुहोस्
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4 bg-slate-50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          आकांक्षा गरेको तह (Target Level)
                        </label>
                        <select
                          value={targetLevel}
                          onChange={(e) => setTargetLevel(e.target.value as any)}
                          className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl"
                        >
                          <option value="primary">प्राथमिक तह (कक्षा १-५)</option>
                          <option value="lower_sec">निम्न माध्यमिक तह (कक्षा ६-८)</option>
                          <option value="secondary">माध्यमिक तह (कक्षा ९-१२)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          उच्चतम शैक्षिक योग्यता (Education Level)
                        </label>
                        <select
                          value={educationLevel}
                          onChange={(e) => setEducationLevel(e.target.value as any)}
                          className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl"
                        >
                          <option value="plus2">कक्षा १२ / प्रवीणता प्रमाणपत्र तह (10+2 / PCL)</option>
                          <option value="bachelor">स्नातक तह (Bachelor Degree / B.A., B.Sc., B.Ed.)</option>
                          <option value="master">स्नातकोत्तर वा सोभन्दा माथि (Master Degree)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          अध्ययन संकाय (Faculty)
                        </label>
                        <select
                          value={faculty}
                          onChange={(e) => setFaculty(e.target.value as any)}
                          className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl"
                        >
                          <option value="education">शिक्षा शास्त्र संकाय (Faculty of Education - B.Ed)</option>
                          <option value="science">विज्ञान तथा प्रविधि संकाय (Science - B.Sc)</option>
                          <option value="management">व्यवस्थापन संकाय (Management - B.B.S / B.B.A)</option>
                          <option value="humanities">मानविकी तथा सामाजिक शास्त्र (Humanities - B.A)</option>
                          <option value="other">अन्य संकाय (Other Faculties)</option>
                        </select>
                      </div>

                      <div className="pt-2">
                        <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700 dark:text-slate-300">
                          <input
                            type="checkbox"
                            checked={hasPedagogyTraining}
                            onChange={(e) => setHasPedagogyTraining(e.target.checked)}
                            className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                          />
                          <span>१० महिने शिक्षक तालिम (१० Months Teacher Training) प्राप्त भएको छ</span>
                        </label>
                      </div>
                    </div>

                    <div className={`p-6 rounded-2xl border flex flex-col justify-between ${
                      licenseEvaluation.eligible
                        ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                        : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
                    }`}>
                      <div>
                        <div className="flex items-center gap-2.5">
                          {licenseEvaluation.eligible ? (
                            <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                          ) : (
                            <XCircle className="w-7 h-7 text-rose-600" />
                          )}
                          <h4 className="text-lg font-black text-slate-900 dark:text-white">
                            {licenseEvaluation.eligible ? 'लाइसेन्स परीक्षाका लागि योग्य (Eligible)' : 'तत्काल योग्य छैन (Not Yet Eligible)'}
                          </h4>
                        </div>
                        <p className="mt-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                          {licenseEvaluation.reason}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/80">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                          सुझाव / अर्को कदम:
                        </span>
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-1">
                          {licenseEvaluation.recommendation}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TOOL 4: PENSION & RETIREMENT */}
              {activeTool === 'pension' && (
                <div className="space-y-6">
                  <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                      शिक्षक पेन्सन तथा उपदान क्याल्कुलेटर (Pension Estimator)
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      शिक्षा नियमावली अनुसार २० वर्ष सेवा पुगेका स्थायी शिक्षकको मासिक निवृत्तभरण हिसाब
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4 bg-slate-50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          स्थायी सेवा अवधि (Service Years)
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="40"
                          value={pensionServiceYears}
                          onChange={(e) => setPensionServiceYears(Number(e.target.value))}
                          className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          अन्तिम महिनाको खाइपाइ आएको तलब (Last Basic Salary)
                        </label>
                        <input
                          type="number"
                          step="1000"
                          value={pensionLastSalary}
                          onChange={(e) => setPensionLastSalary(Number(e.target.value))}
                          className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl"
                        />
                      </div>

                      <div className="pt-2">
                        <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700 dark:text-slate-300">
                          <input
                            type="checkbox"
                            checked={isPermanent}
                            onChange={(e) => setIsPermanent(e.target.checked)}
                            className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                          />
                          <span>स्थायी दरबन्दीमा कार्यरत शिक्षक</span>
                        </label>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-6 rounded-2xl shadow-md flex flex-col justify-between">
                      <div>
                        <span className="text-xs uppercase tracking-wider text-indigo-200 font-bold">
                          निवृत्तभरण विश्लेषण (Pension Calculation)
                        </span>
                        {pensionCalculation.isEligibleForPension ? (
                          <div className="mt-4">
                            <span className="text-xs text-indigo-200">अनुमानित मासिक पेन्सन (Monthly Pension):</span>
                            <div className="text-3xl font-black text-emerald-400 mt-1">
                              रु {pensionCalculation.monthlyPension.toLocaleString()}
                            </div>
                            <p className="text-xs text-indigo-200/80 mt-2">
                              सूत्र: (अन्तिम तलब × सेवा वर्ष) ÷ ५० = ({pensionLastSalary.toLocaleString()} × {pensionServiceYears}) ÷ ५०
                            </p>
                          </div>
                        ) : (
                          <div className="mt-4">
                            <span className="text-xs text-amber-300 font-bold">
                              पेन्सनका लागि न्यूनतम २० वर्ष स्थायी सेवा आवश्यक पर्दछ।
                            </span>
                            {pensionCalculation.gratuityAmount > 0 && (
                              <div className="mt-3">
                                <span className="text-xs text-indigo-200">एकमुष्ठ उपदान (Gratuity):</span>
                                <div className="text-2xl font-bold text-amber-400">
                                  रु {pensionCalculation.gratuityAmount.toLocaleString()}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      <p className="text-[11px] text-indigo-200/70 pt-4 border-t border-white/20">
                        शिक्षा ऐन तथा राष्ट्रिय किताबखाना (शिक्षक) को पछिल्लो मापदण्डमा आधारित।
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* TOOL 5: GPA CALCULATOR */}
              {activeTool === 'gpa' && (
                <div className="space-y-6">
                  <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                      SEE तथा कक्षा ११-१२ अक्षराङ्कन पद्धति GPA क्याल्कुलेटर
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      सैद्धान्तिक (७५%) र आन्तरिक/प्रयोगात्मक (२५%) प्राप्ताङ्क अनुसार लेटर ग्रेड र ग्रेड पोइन्ट
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4 bg-slate-50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1.5 text-slate-700 dark:text-slate-300">
                          <span>सैद्धान्तिक प्राप्ताङ्क (Theory Marks - 75 Full Marks)</span>
                          <span className="text-blue-600 dark:text-blue-400">{theoryScore} / ७५</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="75"
                          value={theoryScore}
                          onChange={(e) => setTheoryScore(Number(e.target.value))}
                          className="w-full accent-blue-600"
                        />
                        <p className="text-[11px] text-slate-500 mt-1">
                          उत्तीर्ण हुन न्यूनतम २६.२५ अङ्क (३५%) अनिवार्य छ।
                        </p>
                      </div>

                      <div className="pt-2">
                        <div className="flex justify-between text-xs font-bold mb-1.5 text-slate-700 dark:text-slate-300">
                          <span>प्रयोगात्मक / आन्तरिक (Practical Marks - 25 Full Marks)</span>
                          <span className="text-blue-600 dark:text-blue-400">{practicalScore} / २५</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="25"
                          value={practicalScore}
                          onChange={(e) => setPracticalScore(Number(e.target.value))}
                          className="w-full accent-blue-600"
                        />
                        <p className="text-[11px] text-slate-500 mt-1">
                          उत्तीर्ण हुन न्यूनतम १० अङ्क (४०%) अनिवार्य छ।
                        </p>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white p-6 rounded-2xl shadow-md flex flex-col justify-between">
                      <div>
                        <span className="text-xs uppercase tracking-wider text-blue-200 font-bold">
                          अक्षराङ्कन नतिजा (Grading Result)
                        </span>
                        <div className="mt-4 flex items-baseline gap-4">
                          <div className="text-4xl font-black text-emerald-400">{gpaResult.grade}</div>
                          <div className="text-2xl font-bold text-white">GPA {gpaResult.gpa.toFixed(2)}</div>
                        </div>
                        <p className="text-sm font-semibold text-blue-100 mt-2">
                          कुल प्राप्ताङ्क: {gpaResult.totalMarks} / १०० • {gpaResult.remarks}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-white/20 text-xs text-blue-200/80">
                        {gpaResult.isPass ? (
                          <span className="text-emerald-400 font-bold">✓ दुवै खण्डमा उत्तीर्ण (Passed)</span>
                        ) : (
                          <span className="text-rose-400 font-bold">✗ न्यूनतम अङ्क नपुगेको (Non-Graded NG)</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TOOL 6: LESSON PLAN GENERATOR */}
              {activeTool === 'lesson-plan' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                        दैनिक पाठ योजना ढाँचा (CDC Competency Lesson Plan)
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        राष्ट्रिय पाठ्यक्रम प्रारूप २०७६ अनुसार कक्षा कोठामा प्रयोग गरिने मानक पाठ योजना
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        copyToClipboard(
                          `दैनिक पाठ योजना (Daily Lesson Plan)\nविद्यालय: ...\nशिक्षकको नाम: ...\nकक्षा: ... विषय: ... एकाइ: ... पाठ: ...\n१. विशिष्ट उद्देश्य (Specific Objectives)\n२. शैक्षिक सामग्री (Teaching Materials)\n३. शिक्षण सिकाइ क्रियाकलाप (Learning Activities)\n   क. पूर्वज्ञान र उत्प्रेरणा (Warm-up)\n   ख. खोजी तथा सहजीकरण (Facilitation)\n   ग. प्रस्तुतीकरण तथा अभ्यास (Practice)\n४. मूल्याङ्कन (Assessment)\n५. गृहकार्य वा थप परियोजना कार्य (Homework/Project)`,
                          'lesson'
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors shadow-xs"
                    >
                      {copiedKey === 'lesson' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'lesson' ? 'ढाँचा कपी भयो!' : 'पाठ योजना कपी गर्नुहोस्'}</span>
                    </button>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs leading-relaxed space-y-3">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 font-medium">
                      <div><strong>कक्षा:</strong> १ देखि १२</div>
                      <div><strong>समय:</strong> ४५ मिनेट</div>
                      <div><strong>ढाँचा:</strong> CDC प्रारूप २०७६</div>
                      <div><strong>मूल्याङ्कन:</strong> निरन्तर (CAS)</div>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                      <p className="font-bold text-blue-700 dark:text-blue-400">१. विशिष्ट उद्देश्यहरू (Specific Objectives)</p>
                      <p className="text-slate-600 dark:text-slate-400">पाठको समाप्तिमा विद्यार्थीहरूले अवधारणाहरू परिभाषित गर्न र समस्या समाधान गर्न सक्षम हुनेछन्।</p>
                      <p className="font-bold text-blue-700 dark:text-blue-400 pt-2">२. शिक्षण सिकाइ क्रियाकलाप (Learning Activities - ४५ मिनेट)</p>
                      <p className="text-slate-600 dark:text-slate-400">• पूर्वज्ञान परीक्षण (५ मिनेट) • खोजी तथा सहजीकरण (२५ मिनेट) • अभ्यास र पृष्ठपोषण (१० मिनेट) • मूल्याङ्कन (५ मिनेट)</p>
                    </div>
                  </div>
                </div>
              )}

              {/* TOOL 7: NEPALI AGE CALCULATOR */}
              {activeTool === 'age-calculator' && (
                <div className="space-y-6">
                  <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                      नेपाली उमेर क्याल्कुलेटर (Nepali BS Age Calculator)
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      वि.सं. जन्म मितिबाट वर्ष, महिना र दिनको यकिन उमेर गणना र शिक्षक सेवा परीक्षा उमेर सीमा जाँच
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4 bg-slate-50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                        जन्म मिति (वि.सं.)
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <span className="text-[11px] text-slate-500">वर्ष (Year)</span>
                          <input
                            type="number"
                            min="2010"
                            max="2081"
                            value={birthYearBs}
                            onChange={(e) => setBirthYearBs(Number(e.target.value))}
                            className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl"
                          />
                        </div>
                        <div>
                          <span className="text-[11px] text-slate-500">महिना (Month)</span>
                          <input
                            type="number"
                            min="1"
                            max="12"
                            value={birthMonthBs}
                            onChange={(e) => setBirthMonthBs(Number(e.target.value))}
                            className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl"
                          />
                        </div>
                        <div>
                          <span className="text-[11px] text-slate-500">दिन (Day)</span>
                          <input
                            type="number"
                            min="1"
                            max="32"
                            value={birthDayBs}
                            onChange={(e) => setBirthDayBs(Number(e.target.value))}
                            className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl"
                          />
                        </div>
                      </div>

                      <p className="text-xs text-slate-500 pt-2">
                        आजको मिति: <strong>२०८१ चैत १५ गते (2081/12/15 BS)</strong>
                      </p>
                    </div>

                    <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white p-6 rounded-2xl shadow-md flex flex-col justify-between">
                      <div>
                        <span className="text-xs uppercase tracking-wider text-blue-200 font-bold">तपाईंको उमेर (Calculated Age)</span>
                        <div className="mt-3 text-3xl sm:text-4xl font-black text-emerald-400">
                          {calculatedAge.years} वर्ष, {calculatedAge.months} महिना, {calculatedAge.days} दिन
                        </div>
                        <div className="mt-4 pt-3 border-t border-white/20">
                          {calculatedAge.isTscAgeEligible ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                              ✓ शिक्षक सेवा आयोगका लागि उमेर योग्य (१८ देखि ४० वर्षभित्र)
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold">
                              ! खुला प्रतियोगिताका लागि उमेर सीमा बाहिर
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-[11px] text-blue-200/70 pt-3">
                        नेपाल सरकारको निजामती तथा शिक्षक सेवा नियमावलीको उमेर गणना मापदण्ड।
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* TOOL 8: PASS MARKS CALCULATOR */}
              {activeTool === 'pass-marks' && (
                <div className="space-y-6">
                  <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                      शिक्षक सेवा प्रथम पत्र परीक्षा पास मार्क्स क्याल्कुलेटर
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      ५० वटा वस्तुगत प्रश्न, २०% नेगेटिभ मार्किङ (०.४ अङ्क कट्टी) सहित नेट प्राप्ताङ्क हिसाब
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4 bg-slate-50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1.5">
                          <span>सहि उत्तर संख्या (Correct - २ अङ्कका दरले)</span>
                          <span className="text-emerald-600 font-extrabold">{correctAnswers} प्रश्न</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="50"
                          value={correctAnswers}
                          onChange={(e) => setCorrectAnswers(Number(e.target.value))}
                          className="w-full accent-emerald-600"
                        />
                      </div>

                      <div className="pt-2">
                        <div className="flex justify-between text-xs font-bold mb-1.5">
                          <span>गलत उत्तर संख्या (Wrong - ०.४ अङ्क कट्टी)</span>
                          <span className="text-rose-600 font-extrabold">{wrongAnswers} प्रश्न</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max={50 - correctAnswers}
                          value={wrongAnswers}
                          onChange={(e) => setWrongAnswers(Number(e.target.value))}
                          className="w-full accent-rose-600"
                        />
                      </div>

                      <p className="text-xs text-slate-500">
                        छोडेका प्रश्न: <strong>{tscPassResult.unattempted} प्रश्न</strong> (कुनै अङ्क नकाटिने)
                      </p>
                    </div>

                    <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-6 rounded-2xl shadow-md flex flex-col justify-between">
                      <div>
                        <span className="text-xs uppercase tracking-wider text-blue-200 font-bold">
                          परीक्षा नतिजा प्रक्षेपण (Exam Score)
                        </span>
                        <div className="mt-3 flex items-baseline gap-4">
                          <div className="text-4xl font-black text-emerald-400">
                            {tscPassResult.netMarks} <span className="text-lg text-white font-normal">/ १००</span>
                          </div>
                          <div>
                            {tscPassResult.isPassed ? (
                              <span className="px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold">
                                उत्तीर्ण (Passed)
                              </span>
                            ) : (
                              <span className="px-3 py-1 rounded-full bg-rose-500 text-white text-xs font-bold">
                                अनुत्तीर्ण (Need 50)
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="mt-4 space-y-1 text-xs text-blue-100">
                          <p>कुल सहि अङ्क: रु {tscPassResult.grossScore}</p>
                          <p className="text-rose-300">नेगेटिभ मार्किङ कट्टी: -{tscPassResult.negativeDeduction} अङ्क</p>
                        </div>
                      </div>

                      <p className="text-[11px] text-blue-200/70 pt-3 border-t border-white/20">
                        शिक्षक सेवा आयोगको प्रथम पत्रमा न्यूनतम ५० अङ्क ल्याउन अनिवार्य छ।
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 3. DIRECTORY SECTION                                                 */}
      {/* ===================================================================== */}
      <div ref={directoryRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <section className="space-y-6">
          {/* Search Bar Controls */}
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="sh-search"
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleLimit(12);
              }}
              placeholder={
                language === 'np'
                  ? 'उपकरण खोज्नुहोस्… जस्तै: पाठ योजना, तलब, EDCU, लाइसेन्स, GPA'
                  : 'Search tools... e.g. lesson plan, salary, directory, license'
              }
              className="w-full min-h-[56px] pl-12 pr-12 text-sm sm:text-base text-slate-900 dark:text-white bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xs focus:ring-4 focus:ring-blue-500/15 focus:border-blue-600 outline-none transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Tabs */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin"
            role="group"
            aria-label="श्रेणीअनुसार उपकरण छान्नुहोस्"
          >
            {FREE_TOOL_CATEGORIES.map((cat) => {
              const count =
                cat.id === 'all'
                  ? SIKSHAKHUB_FREE_TOOLS.length
                  : SIKSHAKHUB_FREE_TOOLS.filter((t) => t.category === cat.id).length;
              const isSelected = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setVisibleLimit(12);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer shadow-2xs ${
                    isSelected
                      ? 'bg-[#1c273b] dark:bg-blue-600 text-white shadow-md'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <span>{language === 'np' ? cat.labelNp : cat.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Cards Grid */}
          {displayedTools.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
              {displayedTools.map((tool) => {
                const isLive = tool.status === 'live';
                return (
                  <article
                    key={tool.id}
                    className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 rounded-2xl p-6 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between min-h-[250px]"
                  >
                    <div>
                      {/* Top Row: Icon & Status */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shrink-0 group-hover:scale-105 transition-transform">
                          {getToolIcon(tool.icon)}
                        </div>

                        {isLive ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-[#e9f8ef] text-[#14753c] dark:bg-emerald-950/60 dark:text-emerald-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#14753c] animate-pulse" />
                            <span>Live</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#eef1f5] text-[#667085] dark:bg-slate-800 dark:text-slate-400">
                            <span>Coming Soon</span>
                          </span>
                        )}
                      </div>

                      {/* Title & Desc */}
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-4 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {language === 'np' ? tool.titleNp : tool.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                        {language === 'np' ? tool.desc : tool.descEn}
                      </p>
                    </div>

                    {/* Bottom CTA Action */}
                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      {isLive ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (tool.interactiveToolId) {
                              handleSelectTool(tool.interactiveToolId as any);
                            } else {
                              handleSelectTool('salary');
                            }
                          }}
                          className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 group/btn cursor-pointer"
                        >
                          <span>{tool.cta || (language === 'np' ? 'उपकरण खोल्नुहोस्' : 'Open Tool')}</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                        </button>
                      ) : (
                        <div className="w-full flex items-center justify-between text-xs">
                          <span className="text-slate-400 dark:text-slate-500 font-medium flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                            निर्माण सूचीमा
                          </span>
                          <button
                            type="button"
                            onClick={() => handleSuggestTool(tool.title)}
                            className="text-xs font-bold text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"
                          >
                            सुझाव दिनुहोस् →
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center space-y-3">
              <HelpCircle className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                मिल्दो उपकरण भेटिएन
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                अर्को शब्द प्रयोग गरी खोज्नुहोस् वा "सबै उपकरण" श्रेणी छान्नुहोस्।
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 cursor-pointer"
              >
                सबै उपकरण हेर्नुहोस्
              </button>
            </div>
          )}

          {/* Load More Button */}
          {filteredTools.length > visibleLimit && (
            <div className="flex justify-center pt-6">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 12)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#1c273b] dark:bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-extrabold shadow-md transition-all cursor-pointer"
              >
                <span>थप उपकरण हेर्नुहोस्</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          )}
        </section>
      </div>

      {/* ===================================================================== */}
      {/* 4. REQUEST A TOOL SECTION (Identical to sikshakhub.com sh-request)   */}
      {/* ===================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <section
          aria-labelledby="sh-request-title"
          className="bg-gradient-to-br from-[#eaf2ff] via-[#edf4ff] to-[#f5f7fb] dark:from-slate-900 dark:via-blue-950/40 dark:to-slate-900 rounded-3xl border border-blue-200/80 dark:border-blue-900/60 p-6 sm:p-12 shadow-sm"
        >
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/10 text-blue-700 dark:text-blue-300 text-xs font-bold">
              <span>सुझाव तथा माग</span>
            </div>
            <h2
              id="sh-request-title"
              className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight"
            >
              अर्को कुन उपकरण बनाऔँ?
            </h2>
            <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              तपाईंको दैनिक शिक्षण, अध्ययन वा विद्यालय प्रशासनको समय बचाउने tool सुझाव पठाउनुहोस्। धेरै माग भएको उपयोगी tool लाई प्राथमिकता दिइनेछ।
            </p>
          </div>

          {requestSubmitted && (
            <div className="max-w-xl mx-auto mb-6 p-4 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700 text-center text-sm font-bold flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>धन्यवाद! तपाईंको tool सुझाव प्राप्त भयो। हामी छिट्टै यसको निर्माण सुरु गर्नेछौं।</span>
            </div>
          )}

          <form
            ref={requestFormRef}
            onSubmit={handleRequestSubmit}
            className="max-w-4xl mx-auto bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {/* Name */}
            <fieldset className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
              <legend className="px-2 text-[11px] font-extrabold text-slate-600 dark:text-slate-400">
                नाम *
              </legend>
              <input
                type="text"
                required
                value={requestName}
                onChange={(e) => setRequestName(e.target.value)}
                placeholder="तपाईंको नाम"
                className="w-full px-2 py-1 text-sm bg-transparent outline-none text-slate-900 dark:text-white"
              />
            </fieldset>

            {/* Email */}
            <fieldset className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
              <legend className="px-2 text-[11px] font-extrabold text-slate-600 dark:text-slate-400">
                इमेल *
              </legend>
              <input
                type="email"
                required
                value={requestEmail}
                onChange={(e) => setRequestEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-2 py-1 text-sm bg-transparent outline-none text-slate-900 dark:text-white"
              />
            </fieldset>

            {/* Phone */}
            <fieldset className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
              <legend className="px-2 text-[11px] font-extrabold text-slate-600 dark:text-slate-400">
                फोन नम्बर
              </legend>
              <input
                type="tel"
                value={requestPhone}
                onChange={(e) => setRequestPhone(e.target.value)}
                placeholder="९८xxxxxxxx"
                className="w-full px-2 py-1 text-sm bg-transparent outline-none text-slate-900 dark:text-white"
              />
            </fieldset>

            {/* Role */}
            <fieldset className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
              <legend className="px-2 text-[11px] font-extrabold text-slate-600 dark:text-slate-400">
                तपाईंको भूमिका
              </legend>
              <select
                value={requestRole}
                onChange={(e) => setRequestRole(e.target.value)}
                className="w-full px-2 py-1 text-sm bg-transparent outline-none text-slate-900 dark:text-white"
              >
                <option value="शिक्षक">शिक्षक (Teacher)</option>
                <option value="विद्यार्थी">विद्यार्थी (Student)</option>
                <option value="प्रधानाध्यापक">प्रधानाध्यापक (Principal)</option>
                <option value="शिक्षक सेवा तयारीकर्ता">शिक्षक सेवा तयारीकर्ता (TSC Aspirant)</option>
                <option value="अन्य">अन्य (Other)</option>
              </select>
            </fieldset>

            {/* Tool Name */}
            <fieldset className="sm:col-span-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
              <legend className="px-2 text-[11px] font-extrabold text-slate-600 dark:text-slate-400">
                कस्तो उपकरण चाहिन्छ? *
              </legend>
              <input
                type="text"
                required
                value={requestToolName}
                onChange={(e) => setRequestToolName(e.target.value)}
                placeholder="जस्तै: हाजिरी प्रतिशत क्याल्कुलेटर, परीक्षा रुटिन मेकर"
                className="w-full px-2 py-1 text-sm bg-transparent outline-none text-slate-900 dark:text-white"
              />
            </fieldset>

            {/* Problem */}
            <fieldset className="sm:col-span-2 lg:col-span-3 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
              <legend className="px-2 text-[11px] font-extrabold text-slate-600 dark:text-slate-400">
                यसले कुन समस्या समाधान गर्नुपर्छ? *
              </legend>
              <textarea
                required
                rows={3}
                value={requestProblem}
                onChange={(e) => setRequestProblem(e.target.value)}
                placeholder="यस उपकरणले तपाईंको कुन दैनिक काम सजिलो बनाउँछ? छोटकरीमा लेख्नुहोस्..."
                className="w-full px-2 py-1 text-sm bg-transparent outline-none text-slate-900 dark:text-white resize-y"
              />
            </fieldset>

            {/* Submit */}
            <div className="sm:col-span-2 lg:col-span-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                सीधै इमेल पठाउन चाहनुहुन्छ?{' '}
                <a
                  href={`mailto:sikshakhub@gmail.com?subject=नयाँ Tool अनुरोध: ${encodeURIComponent(requestToolName)}`}
                  className="text-blue-600 dark:text-blue-400 font-bold hover:underline"
                >
                  sikshakhub@gmail.com
                </a>
              </p>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm transition-all shadow-md cursor-pointer"
              >
                <span>Tool अनुरोध पठाउनुहोस्</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </section>
      </div>

      {/* ===================================================================== */}
      {/* 5. OFFICIAL GOVERNMENT PORTALS LINKS                                 */}
      {/* ===================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
          <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-4 text-center">
            नेपाल सरकारका आधिकारिक शैक्षिक पोर्टलहरू (Official Portals)
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-center text-xs">
            <a
              href="https://cehrd.gov.np/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-blue-50 dark:hover:bg-blue-950 text-slate-700 dark:text-slate-300 font-bold border border-slate-200 dark:border-slate-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <span>CEHRD</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
            <a
              href="https://tsc.gov.np/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-blue-50 dark:hover:bg-blue-950 text-slate-700 dark:text-slate-300 font-bold border border-slate-200 dark:border-slate-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <span>शिक्षक सेवा (TSC)</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
            <a
              href="https://stro.gov.np/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-blue-50 dark:hover:bg-blue-950 text-slate-700 dark:text-slate-300 font-bold border border-slate-200 dark:border-slate-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <span>किताबखाना (STRO)</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
            <a
              href="https://moest.gov.np/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-blue-50 dark:hover:bg-blue-950 text-slate-700 dark:text-slate-300 font-bold border border-slate-200 dark:border-slate-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <span>मन्त्रालय (MOEST)</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
            <a
              href="https://moecdc.gov.np/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-blue-50 dark:hover:bg-blue-950 text-slate-700 dark:text-slate-300 font-bold border border-slate-200 dark:border-slate-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <span>पाठ्यक्रम (CDC)</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
