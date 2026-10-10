import React, { useState, useMemo } from 'react';
import {
  Wallet,
  Printer,
  ChevronDown,
  Info,
  FileText,
  CheckCircle2,
  HelpCircle,
  Plus,
  Minus,
  BarChart3,
  Copy,
  Check,
  Play,
  Youtube,
  Share2,
  ArrowRight,
  BookOpen,
  Calendar,
  GraduationCap,
  Calculator,
  Download,
  ExternalLink,
  Sparkles,
  ShieldCheck,
  Search,
  FileSpreadsheet,
  School,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { TEACHER_SALARY_TIERS } from '../../data/resourcesData';
import { EDCU_OFFICES } from '../../data/edcuDirectoryData';

interface TeacherSalaryCalculatorPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

// Preset Quick Selection Shortcuts
interface PresetChoice {
  id: string;
  labelNp: string;
  labelEn: string;
  levelKey: 'secondary' | 'lower_secondary' | 'primary';
  typeKey: 'permanent' | 'rahat' | 'contract' | 'grant' | 'ecd' | 'helper' | 'lekha' | 'sespbasic' | 'sespsec';
  rankKey: 'first' | 'second' | 'third';
  grades: number;
}

const PRESET_CHOICES: PresetChoice[] = [
  { id: 'mavi-first', labelNp: 'मावि - स्थायी प्रथम', labelEn: 'Secondary - Permanent 1st', levelKey: 'secondary', typeKey: 'permanent', rankKey: 'first', grades: 0 },
  { id: 'mavi-grant', labelNp: 'मावि - अनुदान', labelEn: 'Secondary - Grant', levelKey: 'secondary', typeKey: 'grant', rankKey: 'third', grades: 0 },
  { id: 'nimavi-rahat', labelNp: 'निमावि - राहत', labelEn: 'Lower Sec - Rahat', levelKey: 'lower_secondary', typeKey: 'rahat', rankKey: 'third', grades: 0 },
  { id: 'nimavi-karar', labelNp: 'निमावि - करार', labelEn: 'Lower Sec - Contract', levelKey: 'lower_secondary', typeKey: 'contract', rankKey: 'third', grades: 0 },
  { id: 'pravi-third', labelNp: 'प्रावि - स्थायी तृतीय', labelEn: 'Primary - Permanent 3rd', levelKey: 'primary', typeKey: 'permanent', rankKey: 'third', grades: 0 },
  { id: 'bal', labelNp: 'बालविकास सहयोगी', labelEn: 'ECD Facilitator', levelKey: 'primary', typeKey: 'ecd', rankKey: 'third', grades: 0 },
  { id: 'school', labelNp: 'विद्यालय सहयोगी', labelEn: 'School Helper', levelKey: 'primary', typeKey: 'helper', rankKey: 'third', grades: 0 },
  { id: 'mavi-sesp', labelNp: 'मावि - शिक्षण अनुदान', labelEn: 'Secondary - SESP Grant', levelKey: 'secondary', typeKey: 'sespsec', rankKey: 'third', grades: 0 },
];

// Pure Translations
const LEVEL_NAMES = {
  primary: { np: 'प्राथमिक तह', en: 'Primary Level (Grades 1-5)' },
  lower_secondary: { np: 'निम्न माध्यमिक तह', en: 'Lower Secondary Level (Grades 6-8)' },
  secondary: { np: 'माध्यमिक तह', en: 'Secondary Level (Grades 9-12)' },
};

const TYPE_NAMES = {
  permanent: { np: 'स्थायी', en: 'Permanent' },
  rahat: { np: 'राहत', en: 'Rahat' },
  contract: { np: 'करार', en: 'Contract' },
  grant: { np: 'संघीय अनुदान', en: 'Federal Grant' },
  ecd: { np: 'बालविकास सहयोगी', en: 'Early Childhood (ECD)' },
  helper: { np: 'विद्यालय सहयोगी', en: 'School Staff / Helper' },
  lekha: { np: 'लेखा सहायक', en: 'Accounts Assistant' },
  sespbasic: { np: 'शिक्षण सहयोग अनुदान (आधारभूत ६-८)', en: 'SESP Grant (Basic 6-8)' },
  sespsec: { np: 'शिक्षण सहयोग अनुदान (माध्यमिक ९-१०)', en: 'SESP Grant (Secondary 9-10)' },
};

const RANK_NAMES = {
  first: { np: 'प्रथम श्रेणी', en: 'First Class' },
  second: { np: 'द्वितीय श्रेणी', en: 'Second Class' },
  third: { np: 'तृतीय श्रेणी', en: 'Third Class' },
};

// District Category Mappings for Remote Allowance and Tax Exemption (BS 2083)
const REMOTE_DISTRICT_MAP: Record<string, { cat: 'ka' | 'kha' | 'ga' | 'gha' | 'nga'; rate: number; exemptCap: number }> = {
  'मनाङ': { cat: 'ka', rate: 10000, exemptCap: 50000 },
  'कालिकोट': { cat: 'ka', rate: 10000, exemptCap: 50000 },
  'मुगु': { cat: 'ka', rate: 10000, exemptCap: 50000 },
  'डोल्पा': { cat: 'ka', rate: 10000, exemptCap: 50000 },
  'हुम्ला': { cat: 'ka', rate: 10000, exemptCap: 50000 },
  'बाजुरा': { cat: 'ka', rate: 10000, exemptCap: 50000 },

  'बझाङ': { cat: 'kha', rate: 8080, exemptCap: 40000 },
  'दार्चुला': { cat: 'kha', rate: 8080, exemptCap: 40000 },
  'जुम्ला': { cat: 'kha', rate: 8080, exemptCap: 40000 },
  'मुस्ताङ': { cat: 'kha', rate: 8080, exemptCap: 40000 },
  'ताप्लेजुङ': { cat: 'kha', rate: 8080, exemptCap: 40000 },
  'सोलुखुम्बु': { cat: 'kha', rate: 8080, exemptCap: 40000 },
  'संखुवासभा': { cat: 'kha', rate: 8080, exemptCap: 40000 },
  'रसुवा': { cat: 'kha', rate: 8080, exemptCap: 40000 },

  'अछाम': { cat: 'ga', rate: 6000, exemptCap: 30000 },
  'दैलेख': { cat: 'ga', rate: 6000, exemptCap: 30000 },
  'जाजरकोट': { cat: 'ga', rate: 6000, exemptCap: 30000 },
  'रुकुम पूर्व': { cat: 'ga', rate: 6000, exemptCap: 30000 },
  'रुकुम पश्चिम': { cat: 'ga', rate: 6000, exemptCap: 30000 },
  'रोल्पा': { cat: 'ga', rate: 6000, exemptCap: 30000 },
  'सल्यान': { cat: 'ga', rate: 6000, exemptCap: 30000 },
  'प्युठान': { cat: 'ga', rate: 6000, exemptCap: 30000 },
  'खोटाङ': { cat: 'ga', rate: 6000, exemptCap: 30000 },
  'भोजपुर': { cat: 'ga', rate: 6000, exemptCap: 30000 },
  'ओखलढुंगा': { cat: 'ga', rate: 6000, exemptCap: 30000 },

  'धनकुटा': { cat: 'gha', rate: 4000, exemptCap: 20000 },
  'तेह्रथुम': { cat: 'gha', rate: 4000, exemptCap: 20000 },
  'पाँचथर': { cat: 'gha', rate: 4000, exemptCap: 20000 },
  'रामेछाप': { cat: 'gha', rate: 4000, exemptCap: 20000 },
  'लमजुङ': { cat: 'gha', rate: 4000, exemptCap: 20000 },
  'पर्वत': { cat: 'gha', rate: 4000, exemptCap: 20000 },
  'गुल्मी': { cat: 'gha', rate: 4000, exemptCap: 20000 },
  'अर्घाखाँची': { cat: 'gha', rate: 4000, exemptCap: 20000 },
  'बागलुङ': { cat: 'gha', rate: 4000, exemptCap: 20000 },
  'बैतडी': { cat: 'gha', rate: 4000, exemptCap: 20000 },
  'डडेलधुरा': { cat: 'gha', rate: 4000, exemptCap: 20000 },

  'धादिङ': { cat: 'nga', rate: 2000, exemptCap: 10000 },
  'सिन्धुपाल्चोक': { cat: 'nga', rate: 2000, exemptCap: 10000 },
  'काभ्रेपलाञ्चोक': { cat: 'nga', rate: 2000, exemptCap: 10000 },
  'नुवाकोट': { cat: 'nga', rate: 2000, exemptCap: 10000 },
  'गोरखा': { cat: 'nga', rate: 2000, exemptCap: 10000 },
  'तनहुँ': { cat: 'nga', rate: 2000, exemptCap: 10000 },
};

// High Himalayan Districts for Rs. 15,000 Dress Allowance
const HIGH_HIMALAYAN_DRESS_DISTRICTS = new Set([
  'गोरखा', 'सोलुखुम्बु', 'संखुवासभा', 'मनाङ', 'मुस्ताङ', 'मुगु', 'डोल्पा', 'हुम्ला', 'जुम्ला', 'कालिकोट'
]);

// FY 2083/84 (2026/27) Resident Individual Progressive Income Tax Formula
function computeProgressiveTax(annualTaxableIncome: number): number {
  const slabs = [
    { upTo: 1000000, rate: 0.01 },   // Up to 10 Lakhs: 1% (Social Security)
    { upTo: 1500000, rate: 0.10 },   // 10L - 15L: 10%
    { upTo: 2500000, rate: 0.20 },   // 15L - 25L: 20%
    { upTo: 4000000, rate: 0.27 },   // 25L - 40L: 27%
    { upTo: Infinity, rate: 0.29 },  // Above 40L: 29%
  ];
  let tax = 0;
  let prevCap = 0;
  for (let i = 0; i < slabs.length; i++) {
    if (annualTaxableIncome <= prevCap) break;
    const slabPortion = Math.min(annualTaxableIncome, slabs[i].upTo) - prevCap;
    tax += slabPortion * slabs[i].rate;
    prevCap = slabs[i].upTo;
  }
  return tax;
}

// Leave Benefits Data
const TEACHER_LEAVES = [
  { icon: '🥳', nameNp: 'भैपरी आउने बिदा', nameEn: 'Casual Leave', daysNp: 'वर्षमा ६ दिन', daysEn: '6 days / year' },
  { icon: '🎪', nameNp: 'पर्व बिदा', nameEn: 'Festival Leave', daysNp: 'वर्षमा ६ दिन', daysEn: '6 days / year' },
  { icon: '🤒', nameNp: 'बिरामी बिदा', nameEn: 'Sick Leave', daysNp: 'वर्षमा १२ दिन', daysEn: '12 days / year' },
  { icon: '🍼', nameNp: 'सुत्केरी बिदा', nameEn: 'Maternity Leave', daysNp: '९८ दिन', daysEn: '98 days' },
  { icon: '👶', nameNp: 'पितृत्व बिदा', nameEn: 'Paternity Leave', daysNp: '१५ दिन', daysEn: '15 days' },
  { icon: '🕯️', nameNp: 'काजक्रिया बिदा', nameEn: 'Mourning Leave', daysNp: 'वर्षमा १५ दिन', daysEn: '15 days / year' },
  { icon: '📚', nameNp: 'अध्ययन बिदा', nameEn: 'Study Leave', daysNp: '३ वर्ष सम्म', daysEn: 'Up to 3 years' },
  { icon: '⏸️', nameNp: 'असाधारण बिदा', nameEn: 'Extraordinary Leave', daysNp: '१ वर्ष/पटक', daysEn: '1 year / term' },
];

export interface FaqItem {
  id: number;
  questionNp: string;
  questionEn: string;
  answerNp: string;
  answerEn: string;
  category: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    questionNp: 'नेपालमा शिक्षक तलबमानको निर्धारण कसरी हुन्छ र यसको कानुनी आधार के हो?',
    questionEn: 'How is teacher salary determined in Nepal and what is the legal framework?',
    answerNp: 'नेपाल सरकार मन्त्रिपरिषद्को निर्णय, अर्थ मन्त्रालयको तलबमान परिपत्र, शिक्षा ऐन २०२८ तथा शिक्षा नियमावली २०५९ (दशौं संशोधन) को आधारमा शिक्षकहरूको तलबमान निजामती कर्मचारी सरह निर्धारण गरिन्छ। प्रत्येक आर्थिक वर्षको बजेट वक्तव्य अनुसार तलब, भत्ता र ग्रेड दर अद्यावधिक गरिन्छ।',
    answerEn: 'Teacher salaries are determined by the Nepal Government Cabinet decisions, Ministry of Finance circulars, Education Act 2028, and Education Regulations 2059 (10th Amendment) on par with civil service pay scales.',
    category: 'तलबमान'
  },
  {
    id: 2,
    questionNp: 'शिक्षकको १ ग्रेड रकम कसरी हिसाब गरिन्छ र अधिकतम कति ग्रेड हुन्छ?',
    questionEn: 'How is teacher grade increment calculated and what is the maximum number of grades?',
    answerNp: 'शिक्षकको १ दिनको सुरु तलब (सुरु तलब ÷ ३०) लाई १ ग्रेड दर मानिन्छ। सेवा प्रवेश गरेको १ वर्ष पूरा भएपछि प्रत्येक वर्ष १ ग्रेड थपिन्छ। विशेष नियम अनुसार: प्राथमिक तह तृतीय श्रेणी र माध्यमिक तह प्रथम श्रेणीमा अधिकतम ६ ग्रेड हुन्छ। बाँकी सबै तह र श्रेणीहरू (मावि द्वितीय/तृतीय, निमावि प्रथम/द्वितीय/तृतीय, प्रावि प्रथम/द्वितीय) मा अधिकतम ८ ग्रेड हुन्छ।',
    answerEn: '1 grade rate equals 1 day of base salary (Base Salary / 30). After completing 1 year of service, 1 grade is added annually. Primary 3rd Class and Secondary 1st Class receive a maximum of 6 grades, while all other ranks receive up to 8 grades.',
    category: 'ग्रेड'
  },
  {
    id: 3,
    questionNp: 'मासिक रु. ५,००० महंगी भत्ता कस-कसले पाउँछन्?',
    questionEn: 'Who is eligible for the monthly Rs. 5,000 inflation allowance?',
    answerNp: 'नेपाल सरकारको पछिल्लो निर्णय अनुसार सामुदायिक विद्यालयमा कार्यरत स्थायी, राहत, विशेष, करार तथा शिक्षण सहयोग अनुदान (SESP) शिक्षकहरू सबैले मासिक रु. ५,००० एकमुष्ट महंगी भत्ता प्राप्त गर्छन्।',
    answerEn: 'Under current government rules, all permanent, relief (rahat), contract, and teaching grant (SESP) teachers working in community schools receive a flat monthly Rs. 5,000 inflation allowance.',
    category: 'भत्ता'
  },
  {
    id: 4,
    questionNp: 'राहत, करार तथा शिक्षण सहयोग अनुदान शिक्षकले स्थायी शिक्षक सरह तलब पाउँछन्?',
    questionEn: 'Do Relief, Contract, and Grant teachers receive the same salary as permanent teachers?',
    answerNp: 'हो, राहत, करार र शिक्षण सहयोग अनुदान शिक्षकहरूले आफ्नो सम्बन्धित तहको सुरु तलब (स्केल) र मासिक रु. ५,००० महंगी भत्ता स्थायी शिक्षक सरह नै पाउँछन्। साथै वार्षिक १ महिना बराबरको चाडपर्व (दशैं) भत्ता पनि प्राप्त गर्छन्। तर सञ्चय कोष कट्टी र पेन्सन सुविधा भने स्थायी शिक्षकलाई मात्र लागु हुन्छ।',
    answerEn: 'Yes, relief, contract, and grant teachers receive the same base pay scale and Rs. 5,000 monthly inflation allowance as permanent teachers, as well as 1-month festival bonus. However, provident fund matching and pensions apply to permanent teachers.',
    category: 'शिक्षक किसिम'
  },
  {
    id: 5,
    questionNp: 'बालविकास सहयोगी कार्यकर्ता (ECD) र विद्यालय सहयोगीको न्यूनतम तलब कति हो?',
    questionEn: 'What is the salary scale for ECD facilitators and school helpers?',
    answerNp: 'संघीय सरकारले बालविकास सहजकर्ता (ECD) र विद्यालय सहयोगीका लागि न्यूनतम मासिक रु. १७,३०० तोकेको छ। यसमा संघीय सरकारबाट रु. १०,००० र सम्बन्धित स्थानीय तह (गाउँपालिका वा नगरपालिका) ले कम्तीमा रु. ७,३०० थप गरी भुक्तानी गर्दछ। कतिपय स्थानीय तहहरूले आफ्नो स्रोतबाट थप गरी रु. १८,००० देखि २०,००० सम्म पनि दिने गरेका छन्।',
    answerEn: 'The government set a minimum wage of Rs. 17,300/month for ECD facilitators and school staff, comprising Rs. 10,000 from federal funding and at least Rs. 7,300 from local municipal budgets.',
    category: 'ईसीडी'
  },
  {
    id: 6,
    questionNp: 'चाडपर्व (दशैं) भत्ता कति पाइन्छ र कहिले भुक्तानी हुन्छ?',
    questionEn: 'How much is the festival (Dashain) allowance and when is it disbursed?',
    answerNp: 'शिक्षकले बडादशैंको अवसरमा वार्षिक १ पटक आफ्नो १ महिनाको आधार तलब (सुरु तलब + खाइपाइ आएको ग्रेड) बराबर रकम चाडपर्व भत्ताको रूपमा प्राप्त गर्छन्। यो रकम असोज वा कार्तिक महिनाको नियमित तलबसँगै विद्यालयको खातामा निकासा हुन्छ।',
    answerEn: 'Teachers receive an annual festival allowance equal to 1 month of their current base salary plus accrued grades, disbursed during Dashain in Ashwin/Kartik.',
    category: 'भत्ता'
  },
  {
    id: 7,
    questionNp: 'कुन-कुन १० जिल्लामा वार्षिक रु. १५,००० पोशाक भत्ता दिइन्छ?',
    questionEn: 'Which 10 districts receive Rs. 15,000 annual dress allowance?',
    answerNp: 'नेपाल सरकारले तोकेका १० वटा उच्च हिमाली जिल्लाहरू (मनाङ, मुस्ताङ, डोल्पा, हुम्ला, जुम्ला, कालिकोट, मुगु, संखुवासभा, सोलुखुम्बु र गोरखा) मा कार्यरत शिक्षकहरूलाई वार्षिक रु. १५,००० पोशाक भत्ता प्रदान गरिन्छ। अन्य सबै ६७ जिल्लाहरूमा भने सामान्यतया वार्षिक रु. १०,००० पोशाक भत्ता हुन्छ।',
    answerEn: 'Teachers working in 10 designated high-Himalayan districts (Manang, Mustang, Dolpa, Humla, Jumla, Kalikot, Mugu, Sankhuwasabha, Solukhumbu, Gorkha) receive Rs. 15,000/year, whereas teachers in other 67 districts receive Rs. 10,000/year.',
    category: 'पोशाक'
  },
  {
    id: 8,
    questionNp: 'दुर्गम भत्ता कुन कुन वर्गमा कति पाइन्छ र यसमा आयकर छुट कति हुन्छ?',
    questionEn: 'What are the remote area allowance rates and tax exemption limits?',
    answerNp: 'नेपाल सरकारको भौगोलिक वर्गीकरण अनुसार: वर्ग "क" (अति दुर्गम) मा मासिक रु. १०,००० (वार्षिक रु. ५०,००० सम्म कर छुट); वर्ग "ख" (दुर्गम) मा मासिक रु. ८,०८० (वार्षिक रु. ४०,००० सम्म कर छुट); वर्ग "ग" मा मासिक रु. ६,००० (वार्षिक रु. ३०,००० सम्म कर छुट); वर्ग "घ" मा रु. ४,०४० (रु. २०,००० कर छुट); र वर्ग "ङ" मा रु. २,००० (रु. १०,००० कर छुट) पाइन्छ।',
    answerEn: 'Remote allowance rates are: Cat A Rs. 10,000/mo (Rs. 50,000 tax exempt); Cat B Rs. 8,080/mo (Rs. 40,000 tax exempt); Cat C Rs. 6,000/mo (Rs. 30,000 tax exempt); Cat D Rs. 4,040/mo; Cat E Rs. 2,000/mo.',
    category: 'दुर्गम'
  },
  {
    id: 9,
    questionNp: 'कर्मचारी सञ्चय कोष र जीवन बीमामा सरकारले कति रकम थपिदिन्छ?',
    questionEn: 'How much does the government match for Provident Fund and Insurance?',
    answerNp: 'स्थायी शिक्षकको आधार तलब (सुरु तलब + ग्रेड) बाट १०% रकम कर्मचारी सञ्चय कोषमा कट्टा हुन्छ र नेपाल सरकारले शतप्रतिशत (१०%) रकम थप गरी कुल २०% सञ्चय कोषमा जम्मा गरिदिन्छ। साथै मासिक रु. ४०० सावधिक जीवन बीमा कट्टा हुन्छ र त्यसमा पनि सरकारले मासिक रु. ४०० थप गरिदिन्छ।',
    answerEn: 'For permanent teachers, 10% is deducted for Provident Fund and 100% matched by the Nepal Government (total 20%). In addition, Rs. 400 is deducted for term life insurance and matched with Rs. 400 by the government.',
    category: 'कट्टी'
  },
  {
    id: 10,
    questionNp: 'शिक्षकको तलबबाट आयकर (Income Tax) कसरी कट्टा गरिन्छ?',
    questionEn: 'How is income tax calculated on teacher salary in Nepal?',
    answerNp: 'वार्षिक कुल आयबाट कर्मचारी सञ्चय कोष, सावधिक जीवन बीमा, र दुर्गम भत्ता छुट घटाइसकेपछि बाँकी करयोग्य आयमा स्ल्याब अनुसार कर लाग्छ। अविवाहितका लागि सुरुको रु. ५ लाख (विवाहितका लागि रु. ६ लाख) सम्म १% सामाजिक सुरक्षा कर लाग्छ। त्यसपछिको रु. २ लाखमा १०%, त्यसपछिको रु. ३ लाखमा २०%, र बाँकीमा ३०% देखि ३६% सम्म प्रगतिशील आयकर लाग्छ।',
    answerEn: 'Income tax is applied progressively after deducting PF contributions, insurance premiums, and remote allowance exemptions. The first Rs. 500k (unmarried) or Rs. 600k (married) incurs 1% social security tax, followed by 10%, 20%, 30%, and 36% brackets.',
    category: 'आयकर'
  }
];

// Helper to convert numbers to Nepali Digits
const toNepaliDigits = (numStr: string | number): string => {
  const nepaliDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  return String(numStr).replace(/[0-9]/g, (w) => nepaliDigits[Number(w)]);
};

export const TeacherSalaryCalculatorPage: React.FC<TeacherSalaryCalculatorPageProps> = ({
  language,
  onNavigate,
}) => {
  // Preset Selection
  const [activePreset, setActivePreset] = useState<string>('pravi-third');

  // Core Form Controls
  const [selectedLevelKey, setSelectedLevelKey] = useState<'secondary' | 'lower_secondary' | 'primary'>('primary');
  const [selectedTypeKey, setSelectedTypeKey] = useState<'permanent' | 'rahat' | 'contract' | 'grant' | 'ecd' | 'helper' | 'lekha' | 'sespbasic' | 'sespsec'>('permanent');
  const [selectedRankKey, setSelectedRankKey] = useState<'first' | 'second' | 'third'>('third');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Kathmandu');
  const [gradeCount, setGradeCount] = useState<number>(0);

  // Period View State (Monthly, Quarterly, Annual)
  const [periodView, setPeriodView] = useState<'monthly' | 'quarterly' | 'annual'>('monthly');

  // Allowances Checklist + Custom Local Input
  const [hasHeadmaster, setHasHeadmaster] = useState<boolean>(false);
  const [hasDashain, setHasDashain] = useState<boolean>(true);
  const [hasDress, setHasDress] = useState<boolean>(true);
  const [hasRemote, setHasRemote] = useState<boolean>(false);
  const [hasMahangi, setHasMahangi] = useState<boolean>(true);
  const [hasIncentive, setHasIncentive] = useState<boolean>(true);
  const [hasLocal, setHasLocal] = useState<boolean>(false);
  const [localAmountInput, setLocalAmountInput] = useState<number>(0);
  const [hasTechnical, setHasTechnical] = useState<boolean>(false);

  // Collapsible Leave Box State (closed by default)
  const [showLeavesBox, setShowLeavesBox] = useState<boolean>(false);

  // Toast Notification
  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);

  // FAQ Accordion & Search State
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [faqSearchQuery, setFaqSearchQuery] = useState<string>('');

  // Filtered FAQs
  const filteredFaqs = useMemo(() => {
    if (!faqSearchQuery.trim()) return FAQ_ITEMS;
    const q = faqSearchQuery.toLowerCase();
    return FAQ_ITEMS.filter(
      (item) =>
        item.questionNp.toLowerCase().includes(q) ||
        item.questionEn.toLowerCase().includes(q) ||
        item.answerNp.toLowerCase().includes(q) ||
        item.answerEn.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [faqSearchQuery]);

  // District Selection Change Handler (auto-detects Remote Allowance Category)
  const handleDistrictChange = (districtName: string) => {
    setSelectedDistrict(districtName);
    if (REMOTE_DISTRICT_MAP[districtName]) {
      setHasRemote(true);
    }
  };

  // Apply Preset
  const handleApplyPreset = (preset: PresetChoice) => {
    setActivePreset(preset.id);
    setSelectedLevelKey(preset.levelKey);
    setSelectedTypeKey(preset.typeKey);
    setSelectedRankKey(preset.rankKey);
    setGradeCount(preset.grades);
  };

  // Type Configuration Lookup
  const typeConfig = useMemo(() => {
    switch (selectedTypeKey) {
      case 'permanent':
        return { hasPF: true, hasIns: true, hasTax: true, hasInf: true, hasPerf: true, hasTech: true, fixed: null, showGrade: true };
      case 'rahat':
        return { hasPF: false, hasIns: false, hasTax: true, hasInf: true, hasPerf: true, hasTech: true, fixed: null, showGrade: false };
      case 'contract':
        return { hasPF: false, hasIns: false, hasTax: true, hasInf: true, hasPerf: true, hasTech: true, fixed: null, showGrade: false };
      case 'grant':
        return { hasPF: false, hasIns: false, hasTax: true, hasInf: true, hasPerf: true, hasTech: true, fixed: null, showGrade: false };
      case 'ecd':
        return { hasPF: false, hasIns: false, hasTax: true, hasInf: false, hasPerf: false, hasTech: false, fixed: 17000, showGrade: false };
      case 'helper':
        return { hasPF: false, hasIns: false, hasTax: true, hasInf: false, hasPerf: false, hasTech: false, fixed: 15000, showGrade: false };
      case 'lekha':
        return { hasPF: false, hasIns: false, hasTax: true, hasInf: false, hasPerf: false, hasTech: false, fixed: 20000, showGrade: false };
      case 'sespbasic':
        return { hasPF: false, hasIns: false, hasTax: true, hasInf: false, hasPerf: false, hasTech: false, fixed: 38203, showGrade: false };
      case 'sespsec':
        return { hasPF: false, hasIns: false, hasTax: true, hasInf: false, hasPerf: false, hasTech: false, fixed: 48058, showGrade: false };
      default:
        return { hasPF: true, hasIns: true, hasTax: true, hasInf: true, hasPerf: true, hasTech: true, fixed: null, showGrade: true };
    }
  }, [selectedTypeKey]);

  // Base Salary & Grades Calculation
  const { baseSalary, gradeRate, maxGrades, rankLabel, levelLabel } = useMemo(() => {
    if (typeConfig.fixed !== null) {
      return {
        baseSalary: typeConfig.fixed,
        gradeRate: 0,
        maxGrades: 0,
        rankLabel: language === 'np' ? 'नियत तलब' : 'Fixed Scale',
        levelLabel: LEVEL_NAMES[selectedLevelKey][language],
      };
    }

    const tierLevel = TEACHER_SALARY_TIERS.find((t) => t.levelKey === selectedLevelKey) || TEACHER_SALARY_TIERS[2];
    const rankTier = tierLevel.ranks.find((r) => r.rankKey === selectedRankKey) || tierLevel.ranks[2];

    return {
      baseSalary: rankTier.baseSalary,
      gradeRate: rankTier.gradeRate,
      maxGrades: rankTier.maxGrades,
      rankLabel: language === 'np' ? RANK_NAMES[selectedRankKey].np : RANK_NAMES[selectedRankKey].en,
      levelLabel: LEVEL_NAMES[selectedLevelKey][language],
    };
  }, [selectedLevelKey, selectedRankKey, typeConfig.fixed, language]);

  // Adjust grade count
  const safeGradeCount = typeConfig.showGrade ? Math.min(gradeCount, maxGrades) : 0;
  const totalGradeAmount = safeGradeCount * gradeRate;
  const basicPlusGrade = baseSalary + totalGradeAmount;

  // Remote Allowance calculation for current district
  const remoteInfo = REMOTE_DISTRICT_MAP[selectedDistrict] || { cat: 'kha', rate: 8080, exemptCap: 40000 };
  const remoteAmount = hasRemote ? remoteInfo.rate : 0;

  // Dress Allowance calculation (High Himalayan vs Standard)
  const isHighHimalayan = HIGH_HIMALAYAN_DRESS_DISTRICTS.has(selectedDistrict);
  const dressAnnualAmt = isHighHimalayan ? 15000 : 10000;
  const dressBonus = hasDress ? dressAnnualAmt : 0;

  // Principal Allowance
  const headmasterAmount = (hasHeadmaster && typeConfig.fixed === null)
    ? (selectedLevelKey === 'primary' ? 1000 : selectedLevelKey === 'lower_secondary' ? 2000 : 3000)
    : 0;

  // Monthly Allowances
  const incentiveAmount = (hasIncentive && typeConfig.hasPerf) ? Math.round(basicPlusGrade * 0.10) : 0;
  const mahangiAmount = (hasMahangi && typeConfig.hasInf) ? 5000 : 0;
  const technicalAmount = (hasTechnical && typeConfig.hasTech) ? 3000 : 0;
  const localAmount = hasLocal ? (localAmountInput || 0) : 0;

  // Gross Monthly Base (without annual lump sums)
  const grossMonthlyBase = basicPlusGrade + incentiveAmount + mahangiAmount + headmasterAmount + remoteAmount + localAmount + technicalAmount;

  // Festival Bonus
  const festBonus = hasDashain ? basicPlusGrade : 0;

  // Annual Gross Earnings for Tax calculation
  const grossAnnual = (grossMonthlyBase * 12) + festBonus + dressBonus;

  // Deductions for Tax Calculation
  const isPFApplicable = typeConfig.hasPF;
  const pfMonthly = isPFApplicable ? Math.round(baseSalary * 0.10) : 0;
  const insMonthly = isPFApplicable ? 400 : 0;

  const annualEmployeePF = pfMonthly * 12;
  const annualEmployeeIns = insMonthly * 12;
  const annualRemoteExemption = hasRemote ? Math.min(remoteAmount * 12, remoteInfo.exemptCap) : 0;

  const totalAnnualTaxDeductions = annualEmployeePF + annualEmployeeIns + annualRemoteExemption;
  const taxableAnnualIncome = Math.max(0, grossAnnual - totalAnnualTaxDeductions);

  // Annual Progressive Income Tax & Period Pro-rating
  const annualTax = typeConfig.hasTax ? computeProgressiveTax(taxableAnnualIncome) : 0;

  // Period Multiplier (Monthly / Quarterly / Annual)
  const dm = periodView === 'monthly' ? 1 : periodView === 'quarterly' ? 3 : 12;

  // Display Calculations
  const periodFestBonus = (periodView === 'annual' && hasDashain) ? festBonus : 0;
  const periodDressBonus = (periodView === 'annual' && hasDress) ? dressBonus : 0;

  const displayGross = (grossMonthlyBase * dm) + periodFestBonus + periodDressBonus;
  const periodTax = Math.round(annualTax * (dm / 12));

  const displayPFEmployee = pfMonthly * dm;
  const displayInsuranceEmployee = insMonthly * dm;

  const displayDeductions = displayPFEmployee + displayInsuranceEmployee + periodTax;
  const displayNet = displayGross - displayDeductions;

  // Govt Matching Contributions
  const pfGovtMonthly = isPFApplicable ? Math.round(baseSalary * 0.10) : 0;
  const insuranceGovtMonthly = isPFApplicable ? 400 : 0;
  const govtPfDisplay = pfGovtMonthly * dm;
  const govtInsDisplay = insuranceGovtMonthly * dm;

  const displayGovtPackage = displayGross + govtPfDisplay + govtInsDisplay;

  // Formatting Number Helper
  const fmtNum = (val: number): string => {
    const formatted = val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return language === 'np' ? toNepaliDigits(formatted) : formatted;
  };

  const fmtInt = (val: number): string => {
    const formatted = Math.round(val).toLocaleString('en-US');
    return language === 'np' ? toNepaliDigits(formatted) : formatted;
  };

  const currencySymbol = language === 'np' ? 'रु.' : 'Rs.';

  // Construct Header Title
  const typeLabel = TYPE_NAMES[selectedTypeKey][language];
  const gradeLabel = language === 'np' ? `${safeGradeCount} ग्रेड` : `${safeGradeCount} Grades`;
  const headerSubtitle = language === 'np' ? 'तलब तथा सेवा सुविधा' : 'Salary & Service Benefits';

  const fullTitleText = `${levelLabel} (${typeLabel} • ${rankLabel} • ${gradeLabel}): ${headerSubtitle}`;

  // Copy Slip Handler
  const showCopyToast = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedNotification(label);
    setTimeout(() => setCopiedNotification(null), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const scrollToCalculator = () => {
    const el = document.getElementById('calculator-tool');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Salary Slip Raw Text
  const salarySlipText = `
=== ${language === 'np' ? 'शिक्षक तलब तथा सेवा सुविधा विवरण (२०८३)' : 'Teacher Salary Details (2083)'} (SikshakHub) ===
${fullTitleText}
${language === 'np' ? 'जिल्ला' : 'District'}: ${selectedDistrict}
------------------------------------------------
${language === 'np' ? 'हात्मा आउने खुद' : 'Net Take-Home Pay'}: ${currencySymbol} ${fmtNum(displayNet)}
${language === 'np' ? 'कुल तलब' : 'Gross Earnings'}: ${currencySymbol} ${fmtNum(displayGross)}
${language === 'np' ? 'सरकारी कुल प्याकेज' : 'Total Govt Package'}: ${currencySymbol} ${fmtNum(displayGovtPackage)}
${language === 'np' ? 'कर्मचारी कट्टी' : 'Total Deductions'}: ${currencySymbol} ${fmtNum(displayDeductions)}
  `.trim();

  // Bar Chart Scale
  const maxBarValue = Math.max(displayGovtPackage, displayGross, displayNet, 1000);

  return (
    <div className="w-full bg-[#f4f6fa] dark:bg-slate-950 min-h-screen text-slate-900 dark:text-slate-100 font-sans">
      {/* Toast Notification */}
      {copiedNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 dark:bg-slate-800 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-bold">{copiedNotification}</span>
        </div>
      )}

      {/* Hero Banner Header */}
      <section className="bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <button
                onClick={() => onNavigate('home')}
                className="hover:underline text-slate-300 hover:text-white cursor-pointer"
              >
                {language === 'np' ? 'गृहपृष्ठ' : 'Home'}
              </button>
              <span>/</span>
              <button
                onClick={() => onNavigate('tools')}
                className="hover:underline text-slate-300 hover:text-white cursor-pointer"
              >
                {language === 'np' ? 'निःशुल्क औजारहरू' : 'Free Tools'}
              </button>
              <span>/</span>
              <span className="text-emerald-400 font-bold">
                {language === 'np' ? 'शिक्षक तलब क्याल्कुलेटर २०८३' : 'Teacher Salary Calculator 2083'}
              </span>
            </nav>

            <button
              onClick={() => onNavigate('tools')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-all cursor-pointer"
            >
              ← {language === 'np' ? 'सबै औजारहरूमा फर्कनुहोस्' : 'Back to All Tools'}
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-3">
                <Wallet className="w-4 h-4" />
                <span>
                  {language === 'np' ? 'अन्तिम अपडेट: २०८३/०५/०३ (अद्यावधिक तलबमान २०८३)' : 'Last Updated: 2083/05/03 (Official Rates)'}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {language === 'np'
                  ? 'नेपाल सरकार शिक्षक सेवा आयोग शिक्षकको तलब २०८३'
                  : 'Nepal Government Teacher Salary Calculator 2083'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
                {language === 'np'
                  ? 'तह, श्रेणी, र ग्रेडको आधारमा सरकारी योगदान सहितको तलब विवरण निकाल्नुहोस्।'
                  : 'Calculate base salary, grade increments, allowances, provident fund, progressive tax deductions, and govt contribution package for teachers in Nepal.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{language === 'np' ? 'प्रिन्ट / सेभ' : 'Print Salary Slip'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Workspace */}
      <div id="calculator-tool" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-5 sm:space-y-6">
        {/* PRESET QUICK SELECTION BAR */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 whitespace-nowrap uppercase tracking-wider">
              {language === 'np' ? 'छिटो छनौट:' : 'Quick Select:'}
            </span>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
              {PRESET_CHOICES.map((preset) => {
                const isSelected = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-400/30'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {language === 'np' ? preset.labelNp : preset.labelEn}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* TWO-COLUMN CALCULATOR GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT FORM PANEL */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                <span className="text-lg">⚙️</span>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  {language === 'np' ? 'शिक्षक विवरण छान्नुहोस्' : 'Select Teacher Details'}
                </h2>
              </div>

              {/* 2x2 Grid Form Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1. शिक्षक तह */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    {language === 'np' ? 'शिक्षक तह' : 'Teacher Level'}
                  </label>
                  <select
                    value={selectedLevelKey}
                    onChange={(e) => setSelectedLevelKey(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold"
                  >
                    <option value="primary">{LEVEL_NAMES.primary[language]}</option>
                    <option value="lower_secondary">{LEVEL_NAMES.lower_secondary[language]}</option>
                    <option value="secondary">{LEVEL_NAMES.secondary[language]}</option>
                  </select>
                </div>

                {/* 2. शिक्षक किसिम */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    {language === 'np' ? 'शिक्षक किसिम' : 'Teacher Type'}
                  </label>
                  <select
                    value={selectedTypeKey}
                    onChange={(e) => {
                      const newType = e.target.value as any;
                      setSelectedTypeKey(newType);
                      if (newType === 'sespbasic') setSelectedLevelKey('lower_secondary');
                      if (newType === 'sespsec') setSelectedLevelKey('secondary');
                    }}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold"
                  >
                    <option value="permanent">{TYPE_NAMES.permanent[language]}</option>
                    <option value="rahat">{TYPE_NAMES.rahat[language]}</option>
                    <option value="contract">{TYPE_NAMES.contract[language]}</option>
                    <option value="grant">{TYPE_NAMES.grant[language]}</option>
                    <option value="ecd">{TYPE_NAMES.ecd[language]}</option>
                    <option value="helper">{TYPE_NAMES.helper[language]}</option>
                    <option value="lekha">{TYPE_NAMES.lekha[language]}</option>
                    <option value="sespbasic">{TYPE_NAMES.sespbasic[language]}</option>
                    <option value="sespsec">{TYPE_NAMES.sespsec[language]}</option>
                  </select>
                </div>

                {/* 3. शिक्षक श्रेणी */}
                {typeConfig.fixed === null && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      {language === 'np' ? 'शिक्षक श्रेणी' : 'Teacher Rank'}
                    </label>
                    <select
                      value={selectedRankKey}
                      onChange={(e) => setSelectedRankKey(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold"
                    >
                      <option value="third">{RANK_NAMES.third[language]}</option>
                      <option value="second">{RANK_NAMES.second[language]}</option>
                      <option value="first">{RANK_NAMES.first[language]}</option>
                    </select>
                  </div>
                )}

                {/* 4. कार्यरत जिल्ला */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {language === 'np' ? 'कार्यरत जिल्ला' : 'Working District'}
                    </label>
                    <span className="text-slate-400 cursor-help" title="Select working district from 77 districts">
                      <HelpCircle className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <select
                    value={selectedDistrict}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold"
                  >
                    {EDCU_OFFICES.map((office) => (
                      <option key={office.id} value={office.districtNp}>
                        {language === 'np' ? `${office.districtNp} (${office.provinceNp})` : `${office.districtEn} (${office.provinceEn})`}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* GRADE SLIDER */}
              {typeConfig.showGrade && (
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <span>{language === 'np' ? `ग्रेड (०-${toNepaliDigits(maxGrades)}):` : `Grade (0-${maxGrades}):`}</span>
                      <span className="text-blue-600 font-black">
                        {language === 'np' ? toNepaliDigits(safeGradeCount) : safeGradeCount}
                      </span>
                    </label>
                    <span className="text-[11px] font-bold text-slate-500">
                      {language === 'np' ? 'दर:' : 'Rate:'} {currencySymbol} {fmtInt(gradeRate)} ({safeGradeCount * gradeRate > 0 ? `+${currencySymbol} ${fmtInt(safeGradeCount * gradeRate)}` : language === 'np' ? '० ग्रेड' : '0 Grade'})
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setGradeCount((prev) => Math.max(0, prev - 1))}
                      disabled={safeGradeCount <= 0}
                      className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-black flex items-center justify-center shrink-0 disabled:opacity-30 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>

                    <input
                      type="range"
                      min="0"
                      max={maxGrades || 1}
                      value={safeGradeCount}
                      onChange={(e) => setGradeCount(Number(e.target.value))}
                      disabled={maxGrades === 0}
                      className="w-full accent-blue-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-800 rounded-lg"
                    />

                    <button
                      type="button"
                      onClick={() => setGradeCount((prev) => Math.min(maxGrades, prev + 1))}
                      disabled={safeGradeCount >= maxGrades}
                      className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-black flex items-center justify-center shrink-0 disabled:opacity-30 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* ALLOWANCES CHECKLIST */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🎁</span>
                    <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                      {language === 'np' ? 'भत्ता तथा सुविधाहरू' : 'Allowances & Benefits'}
                    </h3>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {language === 'np' ? 'आधिकारिक दर अनुसार' : 'Official 2083 Rates'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {/* 1. प्रधानाध्यापक भत्ता */}
                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={hasHeadmaster}
                        onChange={(e) => setHasHeadmaster(e.target.checked)}
                        className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                        {language === 'np'
                          ? `प्रधानाध्यापक भत्ता (रु. ${fmtInt(selectedLevelKey === 'primary' ? 1000 : selectedLevelKey === 'lower_secondary' ? 2000 : 3000)})`
                          : `Headteacher Allowance (${currencySymbol} ${fmtInt(selectedLevelKey === 'primary' ? 1000 : selectedLevelKey === 'lower_secondary' ? 2000 : 3000)})`}
                      </span>
                    </div>
                    <div className="relative group shrink-0">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                        {language === 'np'
                          ? 'प्रावि: रु. १,०००, निमावि: रु. २,०००, मावि: रु. ३,००० प्रधानाध्यापक भत्ता।'
                          : 'Primary: Rs. 1,000, Lower Sec: Rs. 2,000, Secondary: Rs. 3,000.'}
                      </div>
                    </div>
                  </label>

                  {/* 2. चाडपर्व भत्ता */}
                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={hasDashain}
                        onChange={(e) => setHasDashain(e.target.checked)}
                        className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                        {language === 'np' ? 'चाडपर्व भत्ता (१ महिना)' : 'Festival Allowance (1 Mo)'}
                      </span>
                    </div>
                    <div className="relative group shrink-0">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                        {language === 'np'
                          ? '१ महिनाको आधार + ग्रेड तलब बराबर (वार्षिक १ पटक)।'
                          : 'Annual festival allowance equal to 1 month base + grade salary.'}
                      </div>
                    </div>
                  </label>

                  {/* 3. पोशाक भत्ता */}
                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={hasDress}
                        onChange={(e) => setHasDress(e.target.checked)}
                        className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                        {language === 'np' ? `पोशाक भत्ता (वार्षिक ${currencySymbol} ${fmtInt(dressAnnualAmt)})` : `Dress Allowance (${currencySymbol} ${fmtInt(dressAnnualAmt)}/yr)`}
                      </span>
                    </div>
                    <div className="relative group shrink-0">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                        {isHighHimalayan
                          ? (language === 'np'
                              ? 'उच्च हिमाली जिल्लाहरूमा (गोरखा, सोलुखुम्बु, संखुवासभा, मनाङ, मुस्ताङ, मुगु, डोल्पा, हुम्ला, जुम्ला, कालिकोट) वार्षिक रु. १५,००० पोशाक भत्ता।'
                              : 'High Himalayan district dress allowance of Rs. 15,000/year.')
                          : (language === 'np'
                              ? 'सामान्यतया वार्षिक रु. १०,००० पोशाक भत्ता।'
                              : 'Standard annual dress allowance of Rs. 10,000/year.')}
                      </div>
                    </div>
                  </label>

                  {/* 4. दुर्गम क्षेत्र भत्ता */}
                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={hasRemote}
                        onChange={(e) => setHasRemote(e.target.checked)}
                        className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                        {language === 'np'
                          ? `दुर्गम क्षेत्र भत्ता (${currencySymbol} ${fmtInt(remoteInfo.rate)})`
                          : `Remote Area Allowance (${currencySymbol} ${fmtInt(remoteInfo.rate)})`}
                      </span>
                    </div>
                    <div className="relative group shrink-0">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                        {language === 'np'
                          ? 'जिल्लाको दुर्गम वर्गीकरण अनुसार रु. २,००० देखि रु. १०,००० सम्म भत्ता स्वतः लागु हुन्छ।'
                          : 'Monthly remote area allowance from Rs. 2,000 to Rs. 10,000 based on district classification.'}
                      </div>
                    </div>
                  </label>

                  {/* 5. महंगी भत्ता */}
                  <label className="flex items-center justify-between p-3 rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/40 dark:bg-blue-950/30 hover:bg-blue-100/50 dark:hover:bg-blue-900/40 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={hasMahangi}
                        onChange={(e) => setHasMahangi(e.target.checked)}
                        className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-extrabold text-blue-900 dark:text-blue-300 truncate">
                        {language === 'np' ? 'महंगी भत्ता (रु. ५,०००)' : 'Inflation Allowance (Rs. 5,000)'}
                      </span>
                    </div>
                    <div className="relative group shrink-0">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                        {language === 'np'
                          ? 'स्थायी, राहत, करार र अनुदान शिक्षकहरूलाई मासिक रु. ५,००० महंगी भत्ता।'
                          : 'Flat Rs. 5,000/month inflation allowance for eligible teachers.'}
                      </div>
                    </div>
                  </label>

                  {/* 6. प्रोत्साहन भत्ता */}
                  <label className="flex items-center justify-between p-3 rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/40 dark:bg-blue-950/30 hover:bg-blue-100/50 dark:hover:bg-blue-900/40 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={hasIncentive}
                        onChange={(e) => setHasIncentive(e.target.checked)}
                        className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-extrabold text-blue-900 dark:text-blue-300 truncate">
                        {language === 'np' ? 'प्रोत्साहन भत्ता (१०%)' : 'Incentive Allowance (10%)'}
                      </span>
                    </div>
                    <div className="relative group shrink-0">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                        {language === 'np'
                          ? 'आधार + ग्रेड तलबको १०% प्रोत्साहन भत्ता मासिक लागु हुन्छ।'
                          : 'Monthly performance bonus equal to 10% of base + grade salary.'}
                      </div>
                    </div>
                  </label>

                  {/* 7. स्थानीय भत्ता (CUSTOM INPUT FIELD) */}
                  <div className="p-3 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/30 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <input
                        type="checkbox"
                        checked={hasLocal}
                        onChange={(e) => setHasLocal(e.target.checked)}
                        className="w-4 h-4 accent-emerald-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-extrabold text-emerald-950 dark:text-emerald-200 truncate">
                        {language === 'np' ? 'स्थानीय भत्ता' : 'Local Allowance'}
                      </span>
                      <div className="relative group shrink-0">
                        <HelpCircle className="w-3.5 h-3.5 text-emerald-600 hover:text-emerald-700 cursor-pointer" />
                        <div className="absolute left-0 sm:left-auto sm:right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                          {language === 'np'
                            ? 'स्थानीय तहले तोकेको मासिक भत्ता रकम यहाँ आफैं प्रविष्ट गर्नुहोस्।'
                            : 'Enter the monthly allowance amount set by your local municipality.'}
                        </div>
                      </div>
                    </div>

                    <input
                      type="number"
                      disabled={!hasLocal}
                      value={localAmountInput || ''}
                      onChange={(e) => setLocalAmountInput(Number(e.target.value))}
                      placeholder={`${currencySymbol} ०`}
                      className="w-24 px-2 py-1 text-xs bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 rounded-lg text-right font-bold disabled:opacity-40 focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  {/* 8. प्राविधिक भत्ता */}
                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={hasTechnical}
                        onChange={(e) => setHasTechnical(e.target.checked)}
                        className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                        {language === 'np' ? 'प्राविधिक भत्ता (रु. ३,०००)' : 'Technical Allowance (Rs. 3,000)'}
                      </span>
                    </div>
                    <div className="relative group shrink-0">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                        {language === 'np'
                          ? 'प्राविधिक विषय अध्यापन गराउने शिक्षकहरूका लागि मासिक रु. ३,००० प्राविधिक भत्ता।'
                          : 'Flat Rs. 3,000/month technical allowance.'}
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* TEACHER LEAVE BENEFITS SUMMARY BOX */}
              <div className="pt-2">
                <div
                  onClick={() => setShowLeavesBox(!showLeavesBox)}
                  className="flex items-center justify-between p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/80 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">📅</span>
                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-blue-950 dark:text-blue-200">
                        {language === 'np' ? 'शिक्षक बिदा सुविधा' : 'Teacher Leave Quotas'} <span className="text-[10px] font-normal text-slate-500 dark:text-slate-400">({language === 'np' ? 'स्रोत: शिक्षा नियमावली, २०५९, दशौं संशोधन' : 'Education Rules 2059, 10th Amendment'})</span>
                      </h4>
                    </div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-blue-600 transition-transform ${showLeavesBox ? 'rotate-180' : ''}`} />
                </div>

                {showLeavesBox && (
                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs animate-in fade-in duration-200">
                    {TEACHER_LEAVES.map((item, index) => (
                      <div
                        key={index}
                        className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-col justify-between"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm">{item.icon}</span>
                          <span className="font-bold text-[11px] text-slate-800 dark:text-slate-200 line-clamp-1">
                            {language === 'np' ? item.nameNp : item.nameEn}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] font-black text-blue-600 dark:text-blue-400">
                          {language === 'np' ? item.daysNp : item.daysEn}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            </div>
          </div>

          {/* RIGHT PANEL: DYNAMIC SALARY DISPLAY & BREAKDOWN */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 flex-1 flex flex-col justify-between">
              {/* HEADER WITH TITLE & PERIOD TOGGLES */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-snug">
                    {fullTitleText}
                  </h3>
                </div>

                {/* PERIOD TOGGLES */}
                <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPeriodView('monthly')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      periodView === 'monthly'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {language === 'np' ? 'मासिक' : 'Monthly'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPeriodView('quarterly')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      periodView === 'quarterly'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {language === 'np' ? 'त्रैमासिक' : 'Quarterly'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPeriodView('annual')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      periodView === 'annual'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {language === 'np' ? 'वार्षिक' : 'Annual'}
                  </button>
                </div>
              </div>

              {/* 3 HIGHLIGHT KPI CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                {/* 1. हात्मा आउने */}
                <div className="p-3.5 sm:p-3.5 md:p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 flex flex-col justify-between min-h-[105px]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    {language === 'np' ? 'हात्मा आउने खुद' : 'Take-Home (Net)'}
                  </span>
                  <div
                    className="mt-2 flex items-baseline flex-nowrap font-black text-emerald-600 dark:text-emerald-300 tracking-tight"
                    title={`${currencySymbol} ${fmtNum(displayNet)}`}
                  >
                    <span className="text-xs sm:text-sm font-bold mr-1 shrink-0">{currencySymbol}</span>
                    <span className={`font-black tabular-nums tracking-tight whitespace-nowrap ${periodView === 'annual' ? 'text-base sm:text-base lg:text-lg xl:text-xl' : 'text-lg sm:text-xl md:text-2xl'}`}>
                      {fmtNum(displayNet)}
                    </span>
                  </div>
                </div>

                {/* 2. कुल तलब */}
                <div className="p-3.5 sm:p-3.5 md:p-4 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-300 dark:border-blue-800 text-blue-900 dark:text-blue-200 flex flex-col justify-between min-h-[105px]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                    {language === 'np' ? 'कुल तलब' : 'Gross Earnings'}
                  </span>
                  <div
                    className="mt-2 flex items-baseline flex-nowrap font-black text-blue-600 dark:text-blue-300 tracking-tight"
                    title={`${currencySymbol} ${fmtNum(displayGross)}`}
                  >
                    <span className="text-xs sm:text-sm font-bold mr-1 shrink-0">{currencySymbol}</span>
                    <span className={`font-black tabular-nums tracking-tight whitespace-nowrap ${periodView === 'annual' ? 'text-base sm:text-base lg:text-lg xl:text-xl' : 'text-lg sm:text-xl md:text-2xl'}`}>
                      {fmtNum(displayGross)}
                    </span>
                  </div>
                </div>

                {/* 3. सरकारी कुल प्याकेज */}
                <div className="p-3.5 sm:p-3.5 md:p-4 rounded-2xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-300 dark:border-purple-800 text-purple-900 dark:text-purple-200 flex flex-col justify-between min-h-[105px]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
                    {language === 'np' ? 'सरकारी कुल प्याकेज' : 'Total Govt Package'}
                  </span>
                  <div
                    className="mt-2 flex items-baseline flex-nowrap font-black text-purple-600 dark:text-purple-300 tracking-tight"
                    title={`${currencySymbol} ${fmtNum(displayGovtPackage)}`}
                  >
                    <span className="text-xs sm:text-sm font-bold mr-1 shrink-0">{currencySymbol}</span>
                    <span className={`font-black tabular-nums tracking-tight whitespace-nowrap ${periodView === 'annual' ? 'text-base sm:text-base lg:text-lg xl:text-xl' : 'text-lg sm:text-xl md:text-2xl'}`}>
                      {fmtNum(displayGovtPackage)}
                    </span>
                  </div>
                </div>
              </div>

              {/* SALARY BREAKDOWN TABLE */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {/* 1. Earnings */}
                <div className="p-4 bg-slate-50/60 dark:bg-slate-800/40 space-y-2">
                  <div className="font-extrabold text-slate-900 dark:text-white pb-1 border-b border-slate-200 dark:border-slate-700 flex justify-between">
                    <span>➕ {language === 'np' ? 'आम्दानी तथा भत्ता' : 'Earnings & Allowances'}</span>
                    <span>{currencySymbol} {fmtNum(displayGross)}</span>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between text-slate-600 dark:text-slate-300">
                      <span>{language === 'np' ? 'आधार तलब:' : 'Base Salary:'}</span>
                      <span className="font-bold">{currencySymbol} {fmtNum(baseSalary * dm)}</span>
                    </div>

                    {typeConfig.showGrade && totalGradeAmount > 0 && (
                      <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>{language === 'np' ? 'ग्रेड भत्ता:' : 'Grade Allowance:'}</span>
                        <span className="font-bold">{currencySymbol} {fmtNum(totalGradeAmount * dm)}</span>
                      </div>
                    )}

                    {incentiveAmount > 0 && (
                      <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>{language === 'np' ? 'प्रोत्साहन भत्ता (१०%):' : 'Performance Allowance (10%):'}</span>
                        <span className="font-bold">{currencySymbol} {fmtNum(incentiveAmount * dm)}</span>
                      </div>
                    )}

                    {mahangiAmount > 0 && (
                      <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>{language === 'np' ? 'महंगी भत्ता:' : 'Inflation Allowance:'}</span>
                        <span className="font-bold">{currencySymbol} {fmtNum(mahangiAmount * dm)}</span>
                      </div>
                    )}

                    {headmasterAmount > 0 && (
                      <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>{language === 'np' ? 'प्रधानाध्यापक भत्ता:' : 'Headteacher Allowance:'}</span>
                        <span className="font-bold">{currencySymbol} {fmtNum(headmasterAmount * dm)}</span>
                      </div>
                    )}

                    {remoteAmount > 0 && (
                      <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>{language === 'np' ? 'दुर्गम क्षेत्र भत्ता:' : 'Remote Area Allowance:'}</span>
                        <span className="font-bold">{currencySymbol} {fmtNum(remoteAmount * dm)}</span>
                      </div>
                    )}

                    {periodFestBonus > 0 && (
                      <div className="flex justify-between text-emerald-700 dark:text-emerald-400 font-bold">
                        <span>{language === 'np' ? 'चाडपर्व भत्ता (१ महिना):' : 'Festival Bonus (1 Mo):'}</span>
                        <span>{currencySymbol} {fmtNum(periodFestBonus)}</span>
                      </div>
                    )}

                    {periodDressBonus > 0 && (
                      <div className="flex justify-between text-emerald-700 dark:text-emerald-400 font-bold">
                        <span>{language === 'np' ? 'पोशाक भत्ता:' : 'Dress Allowance:'}</span>
                        <span>{currencySymbol} {fmtNum(periodDressBonus)}</span>
                      </div>
                    )}

                    {localAmount > 0 && (
                      <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>{language === 'np' ? 'स्थानीय भत्ता:' : 'Local Allowance:'}</span>
                        <span className="font-bold">{currencySymbol} {fmtNum(localAmount * dm)}</span>
                      </div>
                    )}

                    {technicalAmount > 0 && (
                      <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>{language === 'np' ? 'प्राविधिक भत्ता:' : 'Technical Allowance:'}</span>
                        <span className="font-bold">{currencySymbol} {fmtNum(technicalAmount * dm)}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* 2. Deductions */}
                <div className="p-4 bg-rose-50/30 dark:bg-rose-950/20 space-y-2">
                  <div className="font-extrabold text-rose-950 dark:text-rose-200 pb-1 border-b border-rose-200 dark:border-rose-900 flex justify-between">
                    <span>➖ {language === 'np' ? 'कर्मचारी कट्टी' : 'Employee Deductions'}</span>
                    <span>{currencySymbol} {fmtNum(displayDeductions)}</span>
                  </div>

                  <div className="space-y-1.5 pt-1 text-slate-700 dark:text-slate-300">
                    {displayPFEmployee > 0 && (
                      <div className="flex justify-between text-rose-600 dark:text-rose-400 font-medium">
                        <span>{language === 'np' ? 'सञ्चय कोष (कर्मचारी १०%):' : 'Provident Fund (10%):'}</span>
                        <span>-{currencySymbol} {fmtNum(displayPFEmployee)}</span>
                      </div>
                    )}

                    {displayInsuranceEmployee > 0 && (
                      <div className="flex justify-between text-rose-600 dark:text-rose-400 font-medium">
                        <span>{language === 'np' ? 'नागरिक लगानी कोष / बीमा:' : 'Insurance:'}</span>
                        <span>-{currencySymbol} {fmtNum(displayInsuranceEmployee)}</span>
                      </div>
                    )}

                    {periodTax > 0 && (
                      <div className="flex justify-between text-rose-600 dark:text-rose-400 font-bold">
                        <span>{language === 'np' ? 'आयकर (२०८३/८४ श्रेणीगत दर):' : 'Income Tax (Progressive):'}</span>
                        <span>-{currencySymbol} {fmtNum(periodTax)}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* 3. Govt Contributions */}
                <div className="p-4 bg-purple-50/30 dark:bg-purple-950/20 space-y-2">
                  <div className="font-extrabold text-purple-950 dark:text-purple-200 pb-1 border-b border-purple-200 dark:border-purple-900 flex justify-between">
                    <span>🏛️ {language === 'np' ? 'सरकारी थप योगदान' : 'Govt Matching Contribution'}</span>
                    <span>+{currencySymbol} {fmtNum(govtPfDisplay + govtInsDisplay)}</span>
                  </div>

                  <div className="space-y-1.5 pt-1 text-slate-700 dark:text-slate-300">
                    {govtPfDisplay > 0 && (
                      <div className="flex justify-between text-purple-700 dark:text-purple-300 font-medium">
                        <span>{language === 'np' ? 'सरकारी थप सञ्चय कोष (१०%):' : 'Govt Matching PF (10%):'}</span>
                        <span>+{currencySymbol} {fmtNum(govtPfDisplay)}</span>
                      </div>
                    )}

                    {govtInsDisplay > 0 && (
                      <div className="flex justify-between text-purple-700 dark:text-purple-300 font-medium">
                        <span>{language === 'np' ? 'सरकारी थप बीमा:' : 'Govt Matching Insurance:'}</span>
                        <span>+{currencySymbol} {fmtNum(govtInsDisplay)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  onClick={handlePrint}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>{language === 'np' ? 'प्रिन्ट / सेभ' : 'Print / Save PDF'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => showCopyToast(salarySlipText, language === 'np' ? 'तलब विवरण कपी भयो!' : 'Salary Slip Copied!')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{language === 'np' ? 'कपी गर्नुहोस्' : 'Copy Slip'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* COMPARATIVE VISUAL BAR CHART */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                {language === 'np' ? 'तलब तथा सरकारी कोष तुलनात्मक ग्राफ (२०८३)' : 'Salary & Govt Fund Comparison Graph'}
              </h3>
            </div>

            <span className="text-xs font-extrabold text-slate-500 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
              {periodView === 'monthly' ? (language === 'np' ? 'मासिक' : 'Monthly') : periodView === 'quarterly' ? (language === 'np' ? 'त्रैमासिक' : 'Quarterly') : (language === 'np' ? 'वार्षिक' : 'Annual')}
            </span>
          </div>

          <div className="pt-2">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4 items-end h-72 border-b border-slate-200 dark:border-slate-800 pb-3 px-2">
              {/* Bar 1: Net */}
              <div className="flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[11px] font-black text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                  {currencySymbol} {fmtInt(displayNet)}
                </span>
                <div
                  style={{ height: `${Math.min(100, Math.max(14, (displayNet / maxBarValue) * 100))}%` }}
                  className="w-full max-w-[48px] bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-2xl transition-all duration-500 shadow-md group-hover:scale-105"
                />
                <span className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300 text-center line-clamp-1">
                  {language === 'np' ? 'हात्मा आउने' : 'Take-Home'}
                </span>
              </div>

              {/* Bar 2: Gross */}
              <div className="flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[11px] font-black text-blue-600 dark:text-blue-400 whitespace-nowrap">
                  {currencySymbol} {fmtInt(displayGross)}
                </span>
                <div
                  style={{ height: `${Math.min(100, Math.max(14, (displayGross / maxBarValue) * 100))}%` }}
                  className="w-full max-w-[48px] bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-2xl transition-all duration-500 shadow-md group-hover:scale-105"
                />
                <span className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300 text-center line-clamp-1">
                  {language === 'np' ? 'कुल तलब' : 'Gross Pay'}
                </span>
              </div>

              {/* Bar 3: Total Package */}
              <div className="flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[11px] font-black text-purple-600 dark:text-purple-400 whitespace-nowrap">
                  {currencySymbol} {fmtInt(displayGovtPackage)}
                </span>
                <div
                  style={{ height: `${Math.min(100, Math.max(14, (displayGovtPackage / maxBarValue) * 100))}%` }}
                  className="w-full max-w-[48px] bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-2xl transition-all duration-500 shadow-md group-hover:scale-105"
                />
                <span className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300 text-center line-clamp-1">
                  {language === 'np' ? 'सरकारी प्याकेज' : 'Govt Package'}
                </span>
              </div>

              {/* Bar 4: Total PF */}
              <div className="flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[11px] font-black text-cyan-600 dark:text-cyan-400 whitespace-nowrap">
                  {currencySymbol} {fmtInt(displayPFEmployee + govtPfDisplay)}
                </span>
                <div
                  style={{ height: `${Math.min(100, Math.max(10, ((displayPFEmployee + govtPfDisplay) / maxBarValue) * 100))}%` }}
                  className="w-full max-w-[48px] bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t-2xl transition-all duration-500 shadow-md group-hover:scale-105"
                />
                <span className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300 text-center line-clamp-1">
                  {language === 'np' ? 'सञ्चय कोष (२०%)' : 'Total PF (20%)'}
                </span>
              </div>

              {/* Bar 5: Tax */}
              <div className="flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[11px] font-black text-rose-600 dark:text-rose-400 whitespace-nowrap">
                  {currencySymbol} {fmtInt(periodTax)}
                </span>
                <div
                  style={{ height: `${Math.min(100, Math.max(8, (periodTax / maxBarValue) * 100))}%` }}
                  className="w-full max-w-[48px] bg-gradient-to-t from-rose-600 to-rose-400 rounded-t-2xl transition-all duration-500 shadow-md group-hover:scale-105"
                />
                <span className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300 text-center line-clamp-1">
                  {language === 'np' ? 'आयकर' : 'Income Tax'}
                </span>
              </div>

              {/* Bar 6: Insurance */}
              <div className="flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[11px] font-black text-amber-600 dark:text-amber-400 whitespace-nowrap">
                  {currencySymbol} {fmtInt(displayInsuranceEmployee + govtInsDisplay)}
                </span>
                <div
                  style={{ height: `${Math.min(100, Math.max(8, ((displayInsuranceEmployee + govtInsDisplay) / maxBarValue) * 100))}%` }}
                  className="w-full max-w-[48px] bg-gradient-to-t from-amber-600 to-amber-400 rounded-t-2xl transition-all duration-500 shadow-md group-hover:scale-105"
                />
                <span className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300 text-center line-clamp-1">
                  {language === 'np' ? 'कुल बीमा' : 'Insurance'}
                </span>
              </div>
            </div>
          </div>
        </section>

        </div>

      {/* 1. VIDEO WALKTHROUGH LANDING SECTION */}
      <section id="video-tutorial" className="w-full bg-slate-900 text-white py-16 sm:py-24 border-t border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold">
              <Youtube className="w-4 h-4" />
              <span>{language === 'np' ? 'भिडियो दिग्दर्शन • YouTube Guide' : 'Video Walkthrough'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              {language === 'np'
                ? 'शिक्षक तलब क्याल्कुलेटर भिडियो गाइड'
                : 'How to Use SikshakHub Salary Calculator'}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {language === 'np'
                ? 'नेपाल सरकारको नयाँ शिक्षक तलबमान, ग्रेड दर र महंगी तथा दुर्गम भत्ता कसरी निकाल्ने? १ मिनेटको यो छोटो भिडियो हेर्नुहोस्।'
                : 'Watch this quick video walkthrough to learn how base salary, earned grades, inflation allowance, and PF deductions are calculated in seconds.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-5xl mx-auto">
            {/* Embedded YouTube Shorts Player */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[320px] aspect-[9/16] rounded-3xl overflow-hidden border-2 border-slate-700 bg-black shadow-2xl relative">
                <iframe
                  src="https://www.youtube.com/embed/GCpTnPDDClU"
                  title="SikshakHub Teacher Salary Calculator Tutorial"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>

            {/* 4 Step Walkthrough Feature Cards */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-extrabold text-blue-400 uppercase tracking-wider">
                  {language === 'np' ? 'प्रयोग गर्ने सरल विधि' : 'How It Works'}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  {language === 'np' ? '४ सरल चरणमा आफ्नो तलब निकाल्नुहोस्' : 'Calculate Your Salary in 4 Simple Steps'}
                </h3>
              </div>

              <div className="space-y-3.5">
                <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/80 flex items-start gap-3.5 hover:bg-slate-800 transition-colors">
                  <span className="w-7 h-7 rounded-xl bg-blue-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                    १
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      {language === 'np' ? 'शिक्षक तह र नियुक्ति किसिम छान्नुहोस्' : 'Choose Level & Appointment Type'}
                    </h4>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      {language === 'np'
                        ? 'माध्यमिक, निम्न माध्यमिक वा प्राथमिक तह तथा स्थायी, राहत वा करार छान्नुहोस्।'
                        : 'Select Secondary, Lower Secondary, or Primary, and specify permanent, relief, or contract.'}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/80 flex items-start gap-3.5 hover:bg-slate-800 transition-colors">
                  <span className="w-7 h-7 rounded-xl bg-blue-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                    २
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      {language === 'np' ? 'श्रेणी र ग्रेड सङ्ख्या समायोजन गर्नुहोस्' : 'Adjust Rank & Grade Increments'}
                    </h4>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      {language === 'np'
                        ? 'प्रथम, द्वितीय वा तृतीय श्रेणी र ० देखि ८ सम्म पाइसकेको ग्रेड सङ्ख्या छान्नुहोस्।'
                        : 'Choose your rank and adjust the earned grades slider (0 up to 8 grades).'}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/80 flex items-start gap-3.5 hover:bg-slate-800 transition-colors">
                  <span className="w-7 h-7 rounded-xl bg-blue-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                    ३
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      {language === 'np' ? 'कार्यरत जिल्ला छान्नुहोस् — दुर्गम तथा पोशाक भत्ता स्वतः जोडिन्छ' : 'Select Working District'}
                    </h4>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      {language === 'np'
                        ? 'जिल्ला अनुसार दुर्गम भत्ता तथा उच्च १० हिमाली जिल्लाको पोशाक भत्ता स्वतः समायोजन हुन्छ।'
                        : 'Remote allowance rates and high-Himalayan dress allowances are auto-calculated by district.'}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/80 flex items-start gap-3.5 hover:bg-slate-800 transition-colors">
                  <span className="w-7 h-7 rounded-xl bg-blue-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                    ४
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      {language === 'np' ? 'मासिक तथा वार्षिक तलब स्लिप प्रिन्ट गर्नुहोस्' : 'Print or Share Salary Slip'}
                    </h4>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      {language === 'np'
                        ? 'हात्मा आउने खुद तलब, सञ्चय कोष, कर कट्टी र सरकारी कुल प्याकेज तुरुन्त हेर्नुहोस् वा प्रिन्ट गर्नुहोस्।'
                        : 'View take-home net pay, employee PF, tax deduction, and official print-ready salary slip.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://youtube.com/shorts/GCpTnPDDClU?si=3HatuM0aIjCWlRhO"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-600/30 transition-all cursor-pointer"
                >
                  <Youtube className="w-4 h-4" />
                  <span>{language === 'np' ? 'युट्युबमा भिडियो हेर्नुहोस्' : 'Watch on YouTube Shorts'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href="https://www.youtube.com/@shikshak_hub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs sm:text-sm border border-slate-700 transition-all cursor-pointer"
                >
                  <span>{language === 'np' ? 'च्यानल सब्स्क्राइब गर्नुहोस् (@shikshak_hub)' : 'Subscribe @shikshak_hub'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEMANTIC SEO EDITORIAL ARTICLE SECTION */}
      <article id="salary-guide" className="w-full bg-white dark:bg-slate-950 py-16 sm:py-24 border-t border-slate-100 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Editorial Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
              <BookOpen className="w-4 h-4" />
              <span>{language === 'np' ? 'कानुनी आधार तथा संरचना' : 'Legal Framework & Pay Structure'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              {language === 'np'
                ? 'नेपालमा शिक्षकको तलब तथा सेवा सुविधा: पूर्ण दिग्दर्शन'
                : 'Teacher Salary Structure & Service Benefits in Nepal'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {language === 'np'
                ? 'नेपाल सरकार, अर्थ मन्त्रालय तथा शिक्षा मन्त्रालयद्वारा स्वीकृत आधिकारिक तलबमान, ग्रेड दर, महंगी तथा दुर्गम भत्ता, र सञ्चय कोषको कानुनी विवरण।'
                : 'Complete overview of official pay scales, grade increments, allowances, and provident fund rules under Nepal Education Regulations.'}
            </p>
          </div>

          {/* 3-Column Feature Cards: Levels & Base Scales */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 border-t-4 border-t-blue-600">
              <span className="text-xs font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">तह १</span>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {language === 'np' ? 'माध्यमिक तह (मा.वि.)' : 'Secondary Level (Grades 9-12)'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'np'
                  ? 'प्रथम श्रेणी सुरु तलब रु. ६२,४६६ (अधिकतम ६ ग्रेड), द्वितीय श्रेणी रु. ५३,६११ (८ ग्रेड), र तृतीय श्रेणी रु. ४८,०५८ (८ ग्रेड)।'
                  : '1st Class starts at Rs. 62,466 (max 6 grades), 2nd Class at Rs. 53,611 (8 grades), and 3rd Class at Rs. 48,058 (8 grades).'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 border-t-4 border-t-emerald-600">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">तह २</span>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {language === 'np' ? 'निम्न माध्यमिक तह (नि.मा.वि.)' : 'Lower Secondary Level (Grades 6-8)'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'np'
                  ? 'प्रथम श्रेणी सुरु तलब रु. ५०,४४८ (८ ग्रेड), द्वितीय श्रेणी रु. ४८,०५८ (८ ग्रेड), र तृतीय श्रेणी सुरु तलब रु. ३८,२०३ (८ ग्रेड)।'
                  : '1st Class starts at Rs. 50,448 (8 grades), 2nd Class at Rs. 48,058 (8 grades), and 3rd Class at Rs. 38,203 (8 grades).'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 border-t-4 border-t-purple-600">
              <span className="text-xs font-black uppercase tracking-wider text-purple-600 dark:text-purple-400">तह ३</span>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {language === 'np' ? 'प्राथमिक तह (प्रा.वि.)' : 'Primary Level (Grades 1-5)'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'np'
                  ? 'प्रथम श्रेणी सुरु तलब रु. ४८,०५८ (८ ग्रेड), द्वितीय श्रेणी रु. ३८,२०३ (८ ग्रेड), र तृतीय श्रेणी सुरु तलब रु. ३६,१९२ (अधिकतम ६ ग्रेड)।'
                  : '1st Class starts at Rs. 48,058 (8 grades), 2nd Class at Rs. 38,203 (8 grades), and 3rd Class at Rs. 36,192 (max 6 grades).'}
              </p>
            </div>
          </div>

          {/* Grade Increment Formula Callout */}
          <div className="p-6 sm:p-8 rounded-3xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/80 space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-base sm:text-lg font-black text-emerald-950 dark:text-emerald-200">
                {language === 'np' ? 'ग्रेड वृद्धि (Grade Increment) को कानुनी नियम तथा सूत्र' : 'Grade Increment Formula'}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-300 leading-relaxed font-semibold">
              {language === 'np'
                ? 'नियम: १ ग्रेड रकम = सुरु तलब ÷ ३० (दिन)। सेवा प्रवेश गरेको १ वर्ष पूरा भएपछि प्रत्येक वर्ष १ ग्रेड थपिन्छ।'
                : 'Formula: 1 Grade Rate = Base Salary ÷ 30. Each completed year of service adds 1 grade.'}
            </p>
            <p className="text-xs text-emerald-800 dark:text-emerald-400 leading-relaxed">
              {language === 'np'
                ? 'महत्वपूर्ण नियम: प्राथमिक तह तृतीय श्रेणी (सुरु तलब रु. ३६,१९२, ग्रेड दर रु. १,२०६) र माध्यमिक तह प्रथम श्रेणी (सुरु तलब रु. ६२,४६६, ग्रेड दर रु. २,०८२) मा अधिकतम ६ ग्रेड हुन्छ। बाँकी सबै तह र श्रेणीहरूमा अधिकतम ८ ग्रेड हुन्छ।'
                : 'Key Regulation: Primary 3rd Class (base Rs. 36,192) and Secondary 1st Class (base Rs. 62,466) receive a maximum of 6 grades, while all other categories receive up to 8 grades.'}
            </p>
          </div>

          {/* Allowances Visual Comparison Grid */}
          <div className="space-y-4">
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              {language === 'np' ? 'मासिक तथा वार्षिक भत्ताहरूको आधिकारिक विवरण' : 'Official Allowances & Benefits'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 space-y-1">
                <span className="font-bold text-slate-900 dark:text-white">१. महंगी भत्ता (Inflation Allowance)</span>
                <p className="text-slate-600 dark:text-slate-400">स्थायी, राहत, करार र अनुदान शिक्षकहरू सबैलाई मासिक रु. ५,००० एकमुष्ट।</p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 space-y-1">
                <span className="font-bold text-slate-900 dark:text-white">२. पोशाक भत्ता (Dress Allowance)</span>
                <p className="text-slate-600 dark:text-slate-400">सामान्यतया वार्षिक रु. १०,०००; १० उच्च हिमाली जिल्लाहरूमा वार्षिक रु. १५,०००।</p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 space-y-1">
                <span className="font-bold text-slate-900 dark:text-white">३. चाडपर्व भत्ता (Festival Bonus)</span>
                <p className="text-slate-600 dark:text-slate-400">दशैंको समयमा वार्षिक १ पटक १ महिनाको आधार तलब (सुरु तलब + ग्रेड)।</p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 space-y-1">
                <span className="font-bold text-slate-900 dark:text-white">४. प्रधानाध्यापक भत्ता (Principal Allowance)</span>
                <p className="text-slate-600 dark:text-slate-400">प्रावि रु. १,०००, निमावि रु. २,०००, र मावि रु. ३,००० मासिक।</p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 space-y-1">
                <span className="font-bold text-slate-900 dark:text-white">५. दुर्गम क्षेत्र भत्ता (Remote Allowance)</span>
                <p className="text-slate-600 dark:text-slate-400">भौगोलिक वर्गीकरण अनुसार मासिक रु. २,००० देखि रु. १०,००० सम्म।</p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 space-y-1">
                <span className="font-bold text-slate-900 dark:text-white">६. प्राविधिक तथा प्रोत्साहन भत्ता</span>
                <p className="text-slate-600 dark:text-slate-400">प्राविधिक शिक्षकलाई मासिक रु. ३,००० र तोकिएका विद्यालयमा १०% प्रोत्साहन भत्ता।</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* 3. OFFICIAL SALARY SCALE REFERENCE TABLE SECTION */}
      <section id="salary-scales" className="w-full bg-slate-50 dark:bg-slate-900/60 py-16 sm:py-20 border-t border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 text-xs font-bold mb-1.5">
                <FileText className="w-4 h-4" />
                <span>{language === 'np' ? 'आधिकारिक तलब स्केल तालिका' : 'Official Pay Scales'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {language === 'np' ? 'नेपाल सरकार शिक्षक तलब स्केल तालिका (२०८३/८४)' : 'Nepal Government Official Teacher Salary Table (2083)'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {language === 'np' ? 'सबै तह र श्रेणीका शिक्षकहरूको सुरु तलब, प्रति ग्रेड दर, र अधिकतम ग्रेड रकम विवरण' : 'Official base scale and grade increment rates for all levels and ranks'}
              </p>
            </div>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all cursor-pointer shrink-0"
            >
              <Printer className="w-4 h-4" />
              <span>{language === 'np' ? 'तालिका प्रिन्ट गर्नुहोस्' : 'Print Table'}</span>
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-extrabold uppercase border-b-2 border-slate-300 dark:border-slate-700">
                  <th className="py-3 px-3">{language === 'np' ? 'शिक्षक तह' : 'Level'}</th>
                  <th className="py-3 px-3">{language === 'np' ? 'श्रेणी' : 'Class / Rank'}</th>
                  <th className="py-3 px-3">{language === 'np' ? 'सुरु तलब' : 'Base Scale'}</th>
                  <th className="py-3 px-3">{language === 'np' ? 'प्रति ग्रेड दर' : 'Grade Rate'}</th>
                  <th className="py-3 px-3">{language === 'np' ? 'अधिकतम ग्रेड सङ्ख्या' : 'Max Grades'}</th>
                  <th className="py-3 px-3">{language === 'np' ? 'अधिकतम ग्रेड रकम' : 'Max Grade Amt'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-semibold text-slate-800 dark:text-slate-200">
                {TEACHER_SALARY_TIERS.flatMap((level) =>
                  level.ranks.map((rank) => (
                    <tr key={`${level.levelKey}-${rank.rankKey}`} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="py-3 px-3 font-bold">{language === 'np' ? level.levelName : level.levelNameEn || level.levelKey.replace('_', ' ').toUpperCase()}</td>
                      <td className="py-3 px-3">{language === 'np' ? rank.rankName : rank.rankNameEn || rank.rankKey.toUpperCase()}</td>
                      <td className="py-3 px-3 font-bold text-emerald-700 dark:text-emerald-400">{currencySymbol} {fmtInt(rank.baseSalary)}</td>
                      <td className="py-3 px-3">{currencySymbol} {fmtInt(rank.gradeRate)}</td>
                      <td className="py-3 px-3 font-bold">{language === 'np' ? `${toNepaliDigits(rank.maxGrades)} वटा` : `${rank.maxGrades}`}</td>
                      <td className="py-3 px-3">{currencySymbol} {fmtInt(rank.gradeRate * rank.maxGrades)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. FAQ ACCORDION SECTION WITH STRUCTURED DATA */}
      <section id="faq-section" className="w-full bg-white dark:bg-slate-950 py-16 sm:py-24 border-t border-slate-100 dark:border-slate-800/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 text-xs font-bold">
              <HelpCircle className="w-4 h-4" />
              <span>{language === 'np' ? 'जिज्ञासा तथा आधिकारिक उत्तरहरू' : 'FAQ Guide'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              {language === 'np' ? 'अक्सर सोधिने प्रश्नहरू (Frequently Asked Questions)' : 'Frequently Asked Questions'}
            </h2>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
              {language === 'np'
                ? 'शिक्षक तलबमान, ग्रेड, भत्ता, सञ्चय कोष र कर सम्बन्धी १० महत्वपूर्ण प्रश्न र आधिकारिक उत्तरहरू।'
                : 'Official answers to common questions regarding teacher salaries, allowances, and taxes in Nepal.'}
            </p>
          </div>

          {/* Centered Search Filter */}
          <div className="relative max-w-md mx-auto">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={faqSearchQuery}
              onChange={(e) => setFaqSearchQuery(e.target.value)}
              placeholder={language === 'np' ? 'प्रश्न खोज्नुहोस्...' : 'Search questions...'}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 font-medium"
            />
          </div>

          {/* Clean Border-Separated Accordion */}
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {filteredFaqs.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div key={faq.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="w-full flex items-center justify-between text-left gap-4 font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer select-none"
                  >
                    <span className="text-sm sm:text-base flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 text-xs font-black flex items-center justify-center shrink-0">
                        {faq.id}
                      </span>
                      <span>{language === 'np' ? faq.questionNp : faq.questionEn}</span>
                    </span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-blue-600' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="mt-3.5 pl-10 pr-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed animate-in fade-in duration-200">
                      <p>{language === 'np' ? faq.answerNp : faq.answerEn}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Embedded Schema.org FAQPage for Google SEO */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: FAQ_ITEMS.map((item) => ({
                  '@type': 'Question',
                  name: item.questionNp,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: item.answerNp,
                  },
                })),
              }),
            }}
          />
        </div>
      </section>

      {/* 5. CHECKOUT OTHER FREE TOOLS SECTION */}
      <section id="free-tools-ecosystem" className="w-full bg-slate-50 dark:bg-slate-900/40 py-16 sm:py-24 border-t border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              {language === 'np' ? 'अन्य उपयोगी निःशुल्क शिक्षक औजारहरू' : 'Other Free Tools for Teachers'}
            </h2>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
              {language === 'np'
                ? 'दैनिक शिक्षण सिकाइ, विदा, परीक्षा अभ्यास र पेन्सन व्यवस्थापनका निःशुल्क साधनहरू।'
                : 'Free calculators, academic trackers, assessment sheets, and TSC mock tests.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Tool 1: Pension Calculator */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                  <Calculator className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {language === 'np' ? 'शिक्षक निवृत्तिभरण (पेन्सन) क्याल्कुलेटर' : 'Teacher Pension Calculator'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {language === 'np'
                    ? '२० वर्ष सेवा अवधि पूरा गरेका स्थायी शिक्षकहरूको मासिक पेन्सन र उपदान रकम तुरुन्त निकाल्नुहोस्।'
                    : 'Calculate monthly retirement pension and gratuity amounts based on completed service years.'}
                </p>
              </div>
              <button
                onClick={() => onNavigate('tools')}
                className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold transition-all cursor-pointer text-center"
              >
                {language === 'np' ? 'पेन्सन हिसाब गर्नुहोस् →' : 'Calculate Pension →'}
              </button>
            </div>

            {/* Tool 2: Academic Calendar & Leave */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                  <Calendar className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {language === 'np' ? 'शैक्षिक क्यालेन्डर तथा विदा ट्र्याकर' : 'Academic Calendar & Leave Tracker'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {language === 'np'
                    ? 'शिक्षा नियमावली अनुसारका वार्षिक विदा कोटा र नेपाल सरकारका सार्वजनिक विदाहरूको आधिकारिक पात्रो।'
                    : 'Track annual leave quotas, gazetted holidays, and school academic schedules.'}
                </p>
              </div>
              <button
                onClick={() => onNavigate('calendar')}
                className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold transition-all cursor-pointer text-center"
              >
                {language === 'np' ? 'क्यालेन्डर हेर्नुहोस् →' : 'View Calendar →'}
              </button>
            </div>

            {/* Tool 3: CAS-50 Sheet */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                  <FileSpreadsheet className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {language === 'np' ? 'CAS-50 विद्यार्थी मूल्याङ्कन सिट' : 'CAS-50 Assessment Ledger'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {language === 'np'
                    ? 'कक्षा १ देखि १० सम्मका ५० अङ्कको आन्तरिक मूल्याङ्कन स्वतः गणना हुने आधिकारिक एक्सेल टेम्प्लेट।'
                    : 'Automatic Excel ledger for continuous student assessment (CAS 50 marks).'}
                </p>
              </div>
              <button
                onClick={() => onNavigate('resources')}
                className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold transition-all cursor-pointer text-center"
              >
                {language === 'np' ? 'टेम्प्लेट डाउनलोड →' : 'Download Template →'}
              </button>
            </div>

            {/* Tool 4: TSC Mock Exam Quiz */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {language === 'np' ? 'TSC शिक्षक सेवा आयोग अनलाइन अभ्यास' : 'TSC Online Exam Practice'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {language === 'np'
                    ? 'मावि, निमावि र प्रावि खुला प्रतियोगिता परीक्षाका वस्तुगत ५० प्रश्नहरूको अनलाइन मोडल परीक्षा।'
                    : 'Interactive 50-MCQ mock test sets with instant score and answer explanations.'}
                </p>
              </div>
              <button
                onClick={() => onNavigate('materials')}
                className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold transition-all cursor-pointer text-center"
              >
                {language === 'np' ? 'अनलाइन परीक्षा दिनुहोस् →' : 'Start Practice →'}
              </button>
            </div>

            {/* Tool 5: Teacher Forms & Applications */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {language === 'np' ? 'शिक्षक विदा तथा सरुवा फारम टेम्प्लेट' : 'Leave & Transfer Forms'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {language === 'np'
                    ? 'प्रधानाध्यापक, वि.व्य.स. र शिक्षा एकाईमा पेश गर्ने आधिकारिक विदा निवेदन र आपसी सरुवा ढाँचा।'
                    : 'Editable Word and PDF official templates for mutual transfer and leave requests.'}
                </p>
              </div>
              <button
                onClick={() => onNavigate('resources')}
                className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold transition-all cursor-pointer text-center"
              >
                {language === 'np' ? 'फारमहरू हेर्नुहोस् →' : 'View Templates →'}
              </button>
            </div>

            {/* Tool 6: Curriculum & Question Bank */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-cyan-100 dark:bg-cyan-950/50 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {language === 'np' ? 'पाठ्यक्रम तथा SEE/NEB पुराना प्रश्नपत्र' : 'Curriculum & Question Bank'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {language === 'np'
                    ? 'CDC नयाँ पाठ्यक्रम विशिष्टीकरण तालिका र सातै प्रदेशका SEE र कक्षा १२ का वास्तविक बोर्ड पेपरहरू।'
                    : 'Download new specification grids and 7-province board exam papers with hints.'}
                </p>
              </div>
              <button
                onClick={() => onNavigate('resources')}
                className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold transition-all cursor-pointer text-center"
              >
                {language === 'np' ? 'प्रश्नपत्रहरू हेर्नुहोस् →' : 'Browse Bank →'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION (MATCHING HOMEPAGE FOOTER CTA) */}
      <section id="bottom-cta" className="py-16 bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {language === 'np'
              ? 'आफ्नो शिक्षक तलब र सेवा सुविधा आजै यकिन गर्नुहोस्'
              : 'Calculate Your Exact Teacher Salary Today'}
          </h2>

          <p className="text-emerald-100 text-sm sm:text-base max-w-xl mx-auto">
            {language === 'np'
              ? 'आधिकारिक तलबमान अनुसार सुरु तलब, ग्रेड, महंगी भत्ता र सञ्चय कोषको हिसाब सेकेन्डमै निकाल्नुहोस् वा साथी शिक्षकहरूलाई सेयर गर्नुहोस्।'
              : 'Compute base salary, earned grades, inflation allowance, provident fund, and net take-home pay in seconds, or share with your teacher colleagues.'}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={scrollToCalculator}
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-emerald-900 hover:bg-slate-100 font-bold text-sm rounded-xl shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <Calculator className="w-4 h-4 text-emerald-800" />
              <span>{language === 'np' ? 'आफ्नो तलब हिसाब गर्नुहोस्' : 'Calculate Your Salary'}</span>
            </button>
            <button
              onClick={() => showCopyToast(window.location.href, language === 'np' ? 'लिङ्क कपी भयो!' : 'Link copied!')}
              className="w-full sm:w-auto px-7 py-3.5 bg-emerald-900/80 hover:bg-emerald-900 text-white font-semibold text-sm rounded-xl border border-emerald-600 transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <Share2 className="w-4 h-4 text-emerald-200" />
              <span>{language === 'np' ? 'साथी शिक्षकलाई सेयर गर्नुहोस्' : 'Share with Friends'}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
