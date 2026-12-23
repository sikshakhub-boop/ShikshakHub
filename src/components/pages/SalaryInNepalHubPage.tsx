import React, { useState, useMemo, useEffect } from 'react';
import {
  Wallet,
  Building2,
  Shield,
  GraduationCap,
  Users,
  Search,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Share2,
  Check,
  CheckCircle2,
  Sparkles,
  Info,
  ExternalLink,
  Printer,
  Calculator,
  ArrowLeft,
  Crown,
  MapPin,
  TrendingUp,
  FileSpreadsheet,
  Award,
  Layers,
  HelpCircle,
  Clock,
  HeartPulse,
  Scale,
  ArrowUpDown,
  User,
  DollarSign,
  Video,
  BookOpen,
  Briefcase,
  ShieldCheck,
  FileText,
  Receipt,
  Lightbulb,
  Plus,
  Minus,
  Copy,
  Calendar
} from 'lucide-react';
import { Language } from '../../data/translations';
import { EDCU_OFFICES } from '../../data/edcuDirectoryData';
import {
  POPULAR_VIP_SALARIES,
  CIVIL_SERVICE_SALARIES,
  NEPAL_ARMY_SALARIES,
  NEPAL_POLICE_SALARIES,
  HEALTH_SERVICE_SALARIES,
  JUDICIARY_SERVICE_SALARIES,
  TEACHER_SERVICE_SALARIES,
  CROSS_SECTOR_COMPARISON,
  SALARY_IN_NEPAL_FAQS,
  PopularVipSalary,
  SalaryPositionItem
} from '../../data/nepalSalaryData';

import {
  CIVIL_2083_POSITIONS,
  CIVIL_CATEGORIES,
  CIVIL_2083_PRESETS,
  REMOTE_CATEGORY_RATES,
  CivilPosition2083,
  CivilCategory,
  CivilPresetItem,
  DisplayPeriod,
  EmploymentType,
  computeCivilSalary,
  getSelectedPosition,
  getCleanDistrictName,
  getDistrictRemoteInfo,
  computeProgressiveTax,
  safeParseAmount,
  getCivilPositionSlug,
  getCivilPositionBySlug,
  getCivilPositionSeoMeta,
} from '../../utils/civilSalaryEngine';
import { ArmySalarySection } from '../salary/ArmySalarySection';
import { PoliceSalarySection } from '../salary/PoliceSalarySection';
import { TeacherSalarySection } from '../salary/TeacherSalarySection';
import { HealthSalarySection } from '../salary/HealthSalarySection';
import { JudiciarySalarySection } from '../salary/JudiciarySalarySection';

export type SalarySubSpoke =
  | 'overview'
  | 'teacher'
  | 'civil-service'
  | 'army'
  | 'police'
  | 'health'
  | 'judiciary'
  | 'vip';

export type Civil2083Position = CivilPosition2083;
export const CIVIL_2083_CATEGORIES = CIVIL_CATEGORIES;

export const CIVIL_UNIFORM_CATEGORIES = new Set([
  'हेभी सवारी चालक',
  'हलुका सवारी चालक',
  'हल्कारा',
  'हुलाकी',
  'कार्यालय सहयोगी',
]);

export const CIVIL_PRESETS = [
  { id: 'chief-sec', labelNp: 'मुख्य सचिव', labelEn: 'Chief Secretary', rankIndex: 0, grades: 0 },
  { id: 'sec', labelNp: 'सचिव', labelEn: 'Secretary', rankIndex: 1, grades: 0 },
  { id: 'joint-sec', labelNp: 'सहसचिव', labelEn: 'Joint Secretary', rankIndex: 2, grades: 0 },
  { id: 'under-sec', labelNp: 'उपसचिव', labelEn: 'Under Secretary', rankIndex: 3, grades: 0 },
  { id: 'officer-entry', labelNp: 'शाखा अधिकृत - सुरु', labelEn: 'Section Officer - Entry', rankIndex: 4, grades: 0 },
  { id: 'officer-3g', labelNp: 'शाखा अधिकृत - ३ ग्रेड', labelEn: 'Section Officer - 3 Grades', rankIndex: 4, grades: 3 },
  { id: 'subba', labelNp: 'नायब सुब्बा', labelEn: 'Nayab Subba', rankIndex: 5, grades: 0 },
  { id: 'kharidar', labelNp: 'खरिदार', labelEn: 'Kharidar', rankIndex: 6, grades: 0 },
  { id: 'assistant', labelNp: 'कार्यालय सहयोगी', labelEn: 'Office Helper', rankIndex: 8, grades: 0 },
];

export const CIVIL_SERVICE_GROUPS = [
  { id: 'admin', nameNp: 'नेपाल प्रशासन सेवा', nameEn: 'Nepal Administrative Service' },
  { id: 'accounts', nameNp: 'नेपाल लेखा / राजस्व सेवा', nameEn: 'Nepal Accounts & Revenue' },
  { id: 'engineering', nameNp: 'नेपाल इन्जिनियरिङ सेवा', nameEn: 'Nepal Engineering Service' },
  { id: 'justice', nameNp: 'नेपाल न्याय सेवा', nameEn: 'Nepal Judicial Service' },
  { id: 'foreign', nameNp: 'नेपाल परराष्ट्र सेवा', nameEn: 'Nepal Foreign Affairs' },
  { id: 'forest', nameNp: 'नेपाल वन तथा वातावरण सेवा', nameEn: 'Nepal Forestry Service' },
  { id: 'agriculture', nameNp: 'नेपाल कृषि सेवा', nameEn: 'Nepal Agriculture Service' },
  { id: 'misc', nameNp: 'नेपाल विविध सेवा', nameEn: 'Nepal Miscellaneous Service' },
];

export const CIVIL_LEAVES = [
  { nameNp: 'भैपरी आउने बिदा', nameEn: 'Casual Leave', daysNp: '६ दिन', daysEn: '6 Days', icon: '⚡' },
  { nameNp: 'पर्व बिदा', nameEn: 'Festival Leave', daysNp: '६ दिन', daysEn: '6 Days', icon: '🎉' },
  { nameNp: 'घर बिदा', nameEn: 'Home Leave', daysNp: '३० दिन', daysEn: '30 Days', icon: '🏠' },
  { nameNp: 'बिरामी बिदा', nameEn: 'Sick Leave', daysNp: '१२ दिन', daysEn: '12 Days', icon: '💊' },
  { nameNp: 'प्रसूति बिदा', nameEn: 'Maternity Leave', daysNp: '९८ दिन', daysEn: '98 Days', icon: '👶' },
  { nameNp: 'प्रसूति स्याहार', nameEn: 'Paternity Leave', daysNp: '१५ दिन', daysEn: '15 Days', icon: '🍼' },
  { nameNp: 'किरिया बिदा', nameEn: 'Mourning Leave', daysNp: '१५ दिन', daysEn: '15 Days', icon: '🕯️' },
  { nameNp: 'अध्ययन बिदा', nameEn: 'Study Leave', daysNp: '३ वर्ष सम्म', daysEn: 'Up to 3 Yrs', icon: '📚' },
];

export const CIVIL_REMOTE_DISTRICTS: Record<string, { cat: 'ka' | 'kha' | 'ga' | 'gha' | 'nga' | 'none'; rate: number; exemptCap: number; labelNp: string; labelEn: string }> = {
  // क वर्ग (मासिक रु १०,०००, वार्षिक रु ५०,००० सम्म कर छुट)
  'हुम्ला': { cat: 'ka', rate: 10000, exemptCap: 50000, labelNp: 'क वर्ग (रु १०,०००)', labelEn: 'Tier A (NPR 10,000)' },
  'जुम्ला': { cat: 'kha', rate: 8080, exemptCap: 40000, labelNp: 'ख वर्ग (रु ८,०८०)', labelEn: 'Tier B (NPR 8,080)' },
  'डोल्पा': { cat: 'ka', rate: 10000, exemptCap: 50000, labelNp: 'क वर्ग (रु १०,०००)', labelEn: 'Tier A (NPR 10,000)' },
  'मुगु': { cat: 'ka', rate: 10000, exemptCap: 50000, labelNp: 'क वर्ग (रु १०,०००)', labelEn: 'Tier A (NPR 10,000)' },
  'कालिकोट': { cat: 'ka', rate: 10000, exemptCap: 50000, labelNp: 'क वर्ग (रु १०,०००)', labelEn: 'Tier A (NPR 10,000)' },
  'मनाङ': { cat: 'ka', rate: 10000, exemptCap: 50000, labelNp: 'क वर्ग (रु १०,०००)', labelEn: 'Tier A (NPR 10,000)' },
  'बाजुरा': { cat: 'ka', rate: 10000, exemptCap: 50000, labelNp: 'क वर्ग (रु १०,०००)', labelEn: 'Tier A (NPR 10,000)' },

  // ख वर्ग (मासिक रु ८,०८०, वार्षिक रु ४०,००० सम्म कर छुट)
  'बझाङ': { cat: 'kha', rate: 8080, exemptCap: 40000, labelNp: 'ख वर्ग (रु ८,०८०)', labelEn: 'Tier B (NPR 8,080)' },
  'दार्चुला': { cat: 'kha', rate: 8080, exemptCap: 40000, labelNp: 'ख वर्ग (रु ८,०८०)', labelEn: 'Tier B (NPR 8,080)' },
  'मुस्ताङ': { cat: 'kha', rate: 8080, exemptCap: 40000, labelNp: 'ख वर्ग (रु ८,०८०)', labelEn: 'Tier B (NPR 8,080)' },
  'ताप्लेजुङ': { cat: 'kha', rate: 8080, exemptCap: 40000, labelNp: 'ख वर्ग (रु ८,०८०)', labelEn: 'Tier B (NPR 8,080)' },
  'सोलुखुम्बु': { cat: 'kha', rate: 8080, exemptCap: 40000, labelNp: 'ख वर्ग (रु ८,०८०)', labelEn: 'Tier B (NPR 8,080)' },
  'संखुवासभा': { cat: 'kha', rate: 8080, exemptCap: 40000, labelNp: 'ख वर्ग (रु ८,०८०)', labelEn: 'Tier B (NPR 8,080)' },
  'सङ्खुवासभा': { cat: 'kha', rate: 8080, exemptCap: 40000, labelNp: 'ख वर्ग (रु ८,०८०)', labelEn: 'Tier B (NPR 8,080)' },
  'रसुवा': { cat: 'kha', rate: 8080, exemptCap: 40000, labelNp: 'ख वर्ग (रु ८,०८०)', labelEn: 'Tier B (NPR 8,080)' },

  // ग वर्ग (मासिक रु ६,०००, वार्षिक रु ३०,००० सम्म कर छुट)
  'अछाम': { cat: 'ga', rate: 6000, exemptCap: 30000, labelNp: 'ग वर्ग (रु ६,०००)', labelEn: 'Tier C (NPR 6,000)' },
  'दैलेख': { cat: 'ga', rate: 6000, exemptCap: 30000, labelNp: 'ग वर्ग (रु ६,०००)', labelEn: 'Tier C (NPR 6,000)' },
  'जाजरकोट': { cat: 'ga', rate: 6000, exemptCap: 30000, labelNp: 'ग वर्ग (रु ६,०००)', labelEn: 'Tier C (NPR 6,000)' },
  'रुकुम पूर्व': { cat: 'ga', rate: 6000, exemptCap: 30000, labelNp: 'ग वर्ग (रु ६,०००)', labelEn: 'Tier C (NPR 6,000)' },
  'पूर्वी रुकुम': { cat: 'ga', rate: 6000, exemptCap: 30000, labelNp: 'ग वर्ग (रु ६,०००)', labelEn: 'Tier C (NPR 6,000)' },
  'रुकुम पश्चिम': { cat: 'ga', rate: 6000, exemptCap: 30000, labelNp: 'ग वर्ग (रु ६,०००)', labelEn: 'Tier C (NPR 6,000)' },
  'पश्चिम रुकुम': { cat: 'ga', rate: 6000, exemptCap: 30000, labelNp: 'ग वर्ग (रु ६,०००)', labelEn: 'Tier C (NPR 6,000)' },
  'रोल्पा': { cat: 'ga', rate: 6000, exemptCap: 30000, labelNp: 'ग वर्ग (रु ६,०००)', labelEn: 'Tier C (NPR 6,000)' },
  'सल्यान': { cat: 'ga', rate: 6000, exemptCap: 30000, labelNp: 'ग वर्ग (रु ६,०००)', labelEn: 'Tier C (NPR 6,000)' },
  'प्युठान': { cat: 'ga', rate: 6000, exemptCap: 30000, labelNp: 'ग वर्ग (रु ६,०००)', labelEn: 'Tier C (NPR 6,000)' },
  'खोटाङ': { cat: 'ga', rate: 6000, exemptCap: 30000, labelNp: 'ग वर्ग (रु ६,०००)', labelEn: 'Tier C (NPR 6,000)' },
  'भोजपुर': { cat: 'ga', rate: 6000, exemptCap: 30000, labelNp: 'ग वर्ग (रु ६,०००)', labelEn: 'Tier C (NPR 6,000)' },
  'ओखलढुंगा': { cat: 'ga', rate: 6000, exemptCap: 30000, labelNp: 'ग वर्ग (रु ६,०००)', labelEn: 'Tier C (NPR 6,000)' },

  // घ वर्ग (मासिक रु ४,०००, वार्षिक रु २०,००० सम्म कर छुट)
  'धनकुटा': { cat: 'gha', rate: 4000, exemptCap: 20000, labelNp: 'घ वर्ग (रु ४,०००)', labelEn: 'Tier D (NPR 4,000)' },
  'तेह्रथुम': { cat: 'gha', rate: 4000, exemptCap: 20000, labelNp: 'घ वर्ग (रु ४,०००)', labelEn: 'Tier D (NPR 4,000)' },
  'पाँचथर': { cat: 'gha', rate: 4000, exemptCap: 20000, labelNp: 'घ वर्ग (रु ४,०००)', labelEn: 'Tier D (NPR 4,000)' },
  'रामेछाप': { cat: 'gha', rate: 4000, exemptCap: 20000, labelNp: 'घ वर्ग (रु ४,०००)', labelEn: 'Tier D (NPR 4,000)' },
  'लमजुङ': { cat: 'gha', rate: 4000, exemptCap: 20000, labelNp: 'घ वर्ग (रु ४,०००)', labelEn: 'Tier D (NPR 4,000)' },
  'पर्वत': { cat: 'gha', rate: 4000, exemptCap: 20000, labelNp: 'घ वर्ग (रु ४,०००)', labelEn: 'Tier D (NPR 4,000)' },
  'गुल्मी': { cat: 'gha', rate: 4000, exemptCap: 20000, labelNp: 'घ वर्ग (रु ४,०००)', labelEn: 'Tier D (NPR 4,000)' },
  'अर्घाखाँची': { cat: 'gha', rate: 4000, exemptCap: 20000, labelNp: 'घ वर्ग (रु ४,०००)', labelEn: 'Tier D (NPR 4,000)' },
  'बागलुङ': { cat: 'gha', rate: 4000, exemptCap: 20000, labelNp: 'घ वर्ग (रु ४,०००)', labelEn: 'Tier D (NPR 4,000)' },
  'बैतडी': { cat: 'gha', rate: 4000, exemptCap: 20000, labelNp: 'घ वर्ग (रु ४,०००)', labelEn: 'Tier D (NPR 4,000)' },
  'डडेलधुरा': { cat: 'gha', rate: 4000, exemptCap: 20000, labelNp: 'घ वर्ग (रु ४,०००)', labelEn: 'Tier D (NPR 4,000)' },

  // ङ वर्ग (मासिक रु २,०००, वार्षिक रु १०,००० सम्म कर छुट)
  'धादिङ': { cat: 'nga', rate: 2000, exemptCap: 10000, labelNp: 'ङ वर्ग (रु २,०००)', labelEn: 'Tier E (NPR 2,000)' },
  'सिन्धुपाल्चोक': { cat: 'nga', rate: 2000, exemptCap: 10000, labelNp: 'ङ वर्ग (रु २,०००)', labelEn: 'Tier E (NPR 2,000)' },
  'काभ्रेपलाञ्चोक': { cat: 'nga', rate: 2000, exemptCap: 10000, labelNp: 'ङ वर्ग (रु २,०००)', labelEn: 'Tier E (NPR 2,000)' },
  'काभ्रे': { cat: 'nga', rate: 2000, exemptCap: 10000, labelNp: 'ङ वर्ग (रु २,०००)', labelEn: 'Tier E (NPR 2,000)' },
  'नुवाकोट': { cat: 'nga', rate: 2000, exemptCap: 10000, labelNp: 'ङ वर्ग (रु २,०००)', labelEn: 'Tier E (NPR 2,000)' },
  'गोरखा': { cat: 'nga', rate: 2000, exemptCap: 10000, labelNp: 'ङ वर्ग (रु २,०००)', labelEn: 'Tier E (NPR 2,000)' },
  'तनहुँ': { cat: 'nga', rate: 2000, exemptCap: 10000, labelNp: 'ङ वर्ग (रु २,०००)', labelEn: 'Tier E (NPR 2,000)' },
};

// 10 High Himalayan Districts for Higher Dress Allowance (Rs. 15,000 vs standard Rs. 10,000)
export const HIGH_HIMALAYAN_DRESS_DISTRICTS = new Set([
  'गोरखा', 'सोलुखुम्बु', 'संखुवासभा', 'सङ्खुवासभा', 'मनाङ', 'मुस्ताङ', 'मुगु', 'डोल्पा', 'हुम्ला', 'जुम्ला', 'कालिकोट'
]);

// 2083 Progressive Income Tax Formula (अनुसूची-१ अनुसार)
export function computeProgressiveTax2083(annualTaxableIncome: number): number {
  const slabs = [
    { upTo: 1000000, rate: 0.01 },
    { upTo: 1500000, rate: 0.10 },
    { upTo: 2500000, rate: 0.20 },
    { upTo: 4000000, rate: 0.27 },
    { upTo: Infinity, rate: 0.29 }
  ];
  let tax = 0;
  let prevCap = 0;
  for (let i = 0; i < slabs.length; i++) {
    if (annualTaxableIncome <= prevCap) break;
    const portion = Math.min(annualTaxableIncome, slabs[i].upTo) - prevCap;
    tax += portion * slabs[i].rate;
    prevCap = slabs[i].upTo;
  }
  return tax;
}

export const CIVIL_DISTRICT_REMOTE_MAP: Record<string, 'ka' | 'kha' | 'ga' | 'gha' | 'nga'> = {
  'मनाङ':'ka','कालिकोट':'ka','मुगु':'ka','डोल्पा':'ka','हुम्ला':'ka','बाजुरा':'ka',
  'बझाङ':'kha','दार्चुला':'kha','जुम्ला':'kha','मुस्ताङ':'kha','ताप्लेजुङ':'kha','सोलुखुम्बु':'kha','संखुवासभा':'kha','सङ्खुवासभा':'kha','रसुवा':'kha',
  'अछाम':'ga','दैलेख':'ga','जाजरकोट':'ga','रुकुम पूर्व':'ga','पूर्वी रुकुम':'ga','रुकुम पश्चिम':'ga','पश्चिम रुकुम':'ga','रोल्पा':'ga','सल्यान':'ga','प्युठान':'ga','खोटाङ':'ga','भोजपुर':'ga','ओखलढुंगा':'ga',
  'धनकुटा':'gha','तेह्रथुम':'gha','पाँचथर':'gha','रामेछाप':'gha','लमजुङ':'gha','पर्वत':'gha','गुल्मी':'gha','अर्घाखाँची':'gha','बागलुङ':'gha','बैतडी':'gha','डडेलधुरा':'gha',
  'धादिङ':'nga','सिन्धुपाल्चोक':'nga','काभ्रेपलाञ्चोक':'nga','काभ्रे':'nga','नुवाकोट':'nga','गोरखा':'nga','तनहुँ':'nga'
};

export const CIVIL_ALL_DISTRICTS = [
  'काठमाडौँ','ललितपुर','भक्तपुर','कास्की','चितवन','मोरङ','झापा','सुनसरी','रुपन्देही','पर्सा',
  'अछाम','अर्घाखाँची','इलाम','उदयपुर','कपिलवस्तु','कालिकोट','काभ्रेपलाञ्चोक','खोटाङ','गुल्मी','गोरखा',
  'दाङ','दार्चुला','दैलेख','दोलखा','धनुषा','धनकुटा','धादिङ','ताप्लेजुङ','तनहुँ','तेह्रथुम',
  'डोटी','डोल्पा','नवलपुर','परासी','नुवाकोट','पर्वत','पाँचथर','प्युठान','बझाङ','बर्दिया',
  'बाँके','बागलुङ','बाजुरा','बारा','बैतडी','भोजपुर','मनाङ','महोत्तरी','मुगु','मुस्ताङ',
  'म्याग्दी','रामेछाप','रुकुम पूर्व','रुकुम पश्चिम','रोल्पा','लमजुङ','सल्यान','संखुवासभा','सिरहा','सिन्धुली',
  'सिन्धुपाल्चोक','सुर्खेत','सोलुखुम्बु','हुम्ला','ओखलढुंगा','रौतहट','सप्तरी','सर्लाही','मकवानपुर','रसुवा',
  'स्याङ्जा','पाल्पा','जाजरकोट','जुम्ला','डडेलधुरा','कैलाली','कञ्चनपुर'
];

// Resident Individual Progressive Income Tax Formula (Nepal Income Tax Act & FY Slabs)
export function computeCivilProgressiveTax(
  annualTaxableIncome: number,
  maritalStatus: 'unmarried' | 'married' = 'unmarried'
): number {
  const isMarried = maritalStatus === 'married';
  const firstSlabCap = isMarried ? 600000 : 500000;
  const secondSlabCap = firstSlabCap + 200000; // 8L (married) or 7L (single)
  const thirdSlabCap = secondSlabCap + 300000;  // 11L (married) or 10L (single)
  const fourthSlabCap = 2000000;                 // 20L
  const fifthSlabCap = 5000000;                  // 50L

  const slabs = [
    { upTo: firstSlabCap, rate: 0.01 },   // 1% Social Security Tax
    { upTo: secondSlabCap, rate: 0.10 },  // 10%
    { upTo: thirdSlabCap, rate: 0.20 },   // 20%
    { upTo: fourthSlabCap, rate: 0.30 },  // 30%
    { upTo: fifthSlabCap, rate: 0.36 },   // 36%
    { upTo: Infinity, rate: 0.39 },       // 39%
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

interface SalaryInNepalHubPageProps {
  language: Language;
  onNavigate: (view: any) => void;
  initialSpoke?: SalarySubSpoke;
}

// Comparison Preset Options for Comparison Calculator (matching Image 3)
interface ComparisonOption {
  id: string;
  nameNp: string;
  nameEn: string;
  categoryNp: string;
  categoryEn: string;
  baseSalary: number;
  netSalary: number;
}

const COMPARISON_OPTIONS: ComparisonOption[] = [
  { id: 'subba', nameNp: 'नायव सुब्बा (निजामती)', nameEn: 'Nayab Subba (Civil Service)', categoryNp: 'निजामती सेवा', categoryEn: 'Civil Service', baseSalary: 34730, netSalary: 32509.7 },
  { id: 'colonel', nameNp: 'महासेनानी (नेपाली सेना)', nameEn: 'Colonel / Mahasenani (Nepal Army)', categoryNp: 'नेपाल सेना', categoryEn: 'Nepal Army', baseSalary: 49380, netSalary: 50779.6 },
  { id: 'officer', nameNp: 'शाखा अधिकृत (निजामती)', nameEn: 'Section Officer (Civil Service)', categoryNp: 'निजामती सेवा', categoryEn: 'Civil Service', baseSalary: 43688, netSalary: 40388.2 },
  { id: 'inspector', nameNp: 'प्रहरी निरीक्षक (प्रहरी)', nameEn: 'Police Inspector (Nepal Police)', categoryNp: 'नेपाल प्रहरी', categoryEn: 'Nepal Police', baseSalary: 43688, netSalary: 42188.0 },
  { id: 'teacher-mavi', nameNp: 'माध्यमिक शिक्षक (शिक्षा)', nameEn: 'Secondary Teacher (Education Service)', categoryNp: 'शिक्षा सेवा', categoryEn: 'Education Service', baseSalary: 43688, netSalary: 40388.2 },
  { id: 'kharidar', nameNp: 'खरिदार (निजामती)', nameEn: 'Kharidar (Civil Service)', categoryNp: 'निजामती सेवा', categoryEn: 'Civil Service', baseSalary: 32902, netSalary: 30840.5 },
  { id: 'sipahi', nameNp: 'सिपाही (नेपाली सेना)', nameEn: 'Soldier / Sipahi (Nepal Army)', categoryNp: 'नेपाल सेना', categoryEn: 'Nepal Army', baseSalary: 24702, netSalary: 23650.0 },
  { id: 'jawan', nameNp: 'प्रहरी जवान (प्रहरी)', nameEn: 'Police Constable (Nepal Police)', categoryNp: 'नेपाल प्रहरी', categoryEn: 'Nepal Police', baseSalary: 24702, netSalary: 23650.0 },
  { id: 'doctor-8th', nameNp: 'मेडिकल अधिकृत डाक्टर', nameEn: 'Medical Officer / Doctor (Health)', categoryNp: 'स्वास्थ्य सेवा', categoryEn: 'Health Service', baseSalary: 43688, netSalary: 44250.0 },
  { id: 'bench-officer', nameNp: 'इजलास अधिकृत (न्याय)', nameEn: 'Bench Officer (Judiciary)', categoryNp: 'न्याय सेवा', categoryEn: 'Judicial Service', baseSalary: 43688, netSalary: 52400.0 },
  { id: 'mayor-kmc', nameNp: 'महानगरपालिका मेयर', nameEn: 'Metropolitan Mayor (Local Govt)', categoryNp: 'स्थानीय तह', categoryEn: 'Local Government', baseSalary: 60000, netSalary: 58200.0 },
  { id: 'ward-chief', nameNp: 'वडा अध्यक्ष (स्थानीय तह)', nameEn: 'Ward Chairperson (Local Govt)', categoryNp: 'स्थानीय तह', categoryEn: 'Local Government', baseSalary: 35000, netSalary: 34100.0 },
];

export const SalaryInNepalHubPage: React.FC<SalaryInNepalHubPageProps> = ({
  language,
  onNavigate,
  initialSpoke = 'overview',
}) => {
  const isNp = language === 'np';

  // Format currency based on language
  const formatCurrency = (amount: number, showPrefix: boolean = true) => {
    if (isNp) {
      return `${showPrefix ? 'रु ' : ''}${amount.toLocaleString('ne-NP')}`;
    }
    return `${showPrefix ? 'NPR ' : ''}${amount.toLocaleString('en-US')}`;
  };

  const formatNumber = (num: number) => {
    return isNp ? num.toLocaleString('ne-NP') : num.toLocaleString('en-US');
  };

  // Helper to extract clean position title without English parentheses in Nepali mode
  const getPositionTitle = (p: SalaryPositionItem) => {
    if (isNp) {
      return p.titleNp.replace(/\s*\([A-Za-z0-9\s\/\.,\+-]+\)$/, '').trim();
    }
    return p.titleEn || p.titleNp;
  };

  const getPositionRank = (p: SalaryPositionItem) => {
    if (isNp) {
      return p.levelRankNp.replace(/\s*\([A-Za-z0-9\s\/\.,\+-]+\)$/, '').trim();
    }
    return p.levelRankEn || p.levelRankNp;
  };

  // Helper to extract civil position from URL path or search query
  const getCivilPositionFromUrl = (): string | null => {
    if (typeof window === 'undefined') return null;
    const path = window.location.pathname.toLowerCase();
    // Matches /civil-services/:slug or /civil-service/:slug or /salary-in-nepal/civil-service/:slug
    const match = path.match(/\/(?:civil-services?|salary-in-nepal\/civil-service)\/([a-z0-9-]+)/);
    if (match && match[1]) {
      const pos = getCivilPositionBySlug(match[1]);
      if (pos) return pos.id;
    }
    const params = new URLSearchParams(window.location.search);
    const slugParam = params.get('post') || params.get('pos') || params.get('slug');
    if (slugParam) {
      const pos = getCivilPositionBySlug(slugParam.toLowerCase());
      if (pos) return pos.id;
    }
    return null;
  };

  // Sync spoke with current URL path or hash
  const getSpokeFromUrl = (): SalarySubSpoke => {
    if (typeof window === 'undefined') return initialSpoke;
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    const full = path + ' ' + hash;

    if (
      full.includes('/teacher') ||
      full.includes('nepal-teacher') ||
      full.includes('shikshak') ||
      full.includes('spoke=teacher')
    ) return 'teacher';
    if (
      full.includes('/civil') ||
      full.includes('spoke=civil') ||
      full.includes('nijamati') ||
      full.includes('civil-service') ||
      full.includes('civil-services')
    ) return 'civil-service';
    if (full.includes('/army') || full.includes('nepal-army') || full.includes('spoke=army')) return 'army';
    if (full.includes('/police') || full.includes('nepal-police') || full.includes('spoke=police')) return 'police';
    if (
      full.includes('/health') ||
      full.includes('nepal-health') ||
      full.includes('swasthya') ||
      full.includes('spoke=health')
    ) return 'health';
    if (
      full.includes('/judiciary') ||
      full.includes('nepal-judiciary') ||
      full.includes('court') ||
      full.includes('nyaya') ||
      full.includes('spoke=judiciary') ||
      full.includes('spoke=justice')
    ) return 'judiciary';
    if (full.includes('/vip') || full.includes('spoke=vip')) return 'vip';
    return 'overview';
  };

  const [activeSpoke, setActiveSpoke] = useState<SalarySubSpoke>(getSpokeFromUrl);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVipCategory, setSelectedVipCategory] = useState<'all' | 'national_executive' | 'parliament' | 'judiciary' | 'local_government'>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Global Calculator State (Image 1)
  const [calcServiceGroup, setCalcServiceGroup] = useState<'civil' | 'teacher' | 'police' | 'army' | 'health' | 'judiciary'>('civil');
  const [calcSelectedRankIndex, setCalcSelectedRankIndex] = useState<number>(0);
  const [calcGradeYears, setCalcGradeYears] = useState<number>(0);
  const [calcMaritalStatus, setCalcMaritalStatus] = useState<'unmarried' | 'married'>('unmarried');
  const [calcLocationAllowance, setCalcLocationAllowance] = useState<number>(0);
  const [hasCalculated, setHasCalculated] = useState<boolean>(true);

  // Dedicated Civil Service Spoke State (Official 2083 Engine)
  const initialCivilPosId = getCivilPositionFromUrl() || 'p06';
  const initialCivilPosObj = getSelectedPosition(initialCivilPosId);
  const [civilCategory, setCivilCategory] = useState<CivilCategory>(initialCivilPosObj.cat);
  const [civilPosId, setCivilPosId] = useState<string>(initialCivilPosId);
  const [civilRankIndex, setCivilRankIndex] = useState<number>(4); // legacy compatibility
  const [civilGradeYears, setCivilGradeYears] = useState<number>(3);
  const [civilActivePreset, setCivilActivePreset] = useState<string>('officer-3g');
  const [civilEmploymentType, setCivilEmploymentType] = useState<EmploymentType>('permanent');
  const [civilSelectedDistrict, setCivilSelectedDistrict] = useState<string>('ताप्लेजुङ');
  const [civilSelectedServiceGroup, setCivilSelectedServiceGroup] = useState<string>('admin');
  const [civilPeriodView, setCivilPeriodView] = useState<DisplayPeriod>('monthly');
  const [civilHasSpecial, setCivilHasSpecial] = useState<boolean>(false);
  const [civilHasDashain, setCivilHasDashain] = useState<boolean>(true);
  const [civilHasDress, setCivilHasDress] = useState<boolean>(true);
  const [civilHasRemote, setCivilHasRemote] = useState<boolean>(true);
  const [civilHasMahangi, setCivilHasMahangi] = useState<boolean>(true);
  const [civilHasIncentive, setCivilHasIncentive] = useState<boolean>(true);
  const [civilHasLocal, setCivilHasLocal] = useState<boolean>(false);
  const [civilLocalAmountInput, setCivilLocalAmountInput] = useState<number>(0);
  const [civilTransportAmountInput, setCivilTransportAmountInput] = useState<number>(0);
  const [civilTelephoneAmountInput, setCivilTelephoneAmountInput] = useState<number>(0);
  const [civilHousingAmountInput, setCivilHousingAmountInput] = useState<number>(0);
  const [civilPositionAmountInput, setCivilPositionAmountInput] = useState<number>(0);
  const [civilShowExtraAllowances, setCivilShowExtraAllowances] = useState<boolean>(true);
  const [civilHasTechnical, setCivilHasTechnical] = useState<boolean>(false);
  const [civilShowLeavesBox, setCivilShowLeavesBox] = useState<boolean>(false);
  const [civilRemoteAllowance, setCivilRemoteAllowance] = useState<number>(0);
  const [civilMaritalStatus, setCivilMaritalStatus] = useState<'unmarried' | 'married'>('unmarried');
  const [civilCitAmount, setCivilCitAmount] = useState<number>(1000);
  const [civilTableSearch, setCivilTableSearch] = useState<string>('');
  const [civilOpenFaqIndex, setCivilOpenFaqIndex] = useState<number | null>(0);
  const [civilFaqCategory, setCivilFaqCategory] = useState<'all' | 'grades' | 'allowance' | 'deduction' | 'pension'>('all');

  // Dynamic SEO Meta for Civil Position
  const civilSeoMeta = useMemo(() => {
    return getCivilPositionSeoMeta(civilPosId, isNp);
  }, [civilPosId, isNp]);

  // Synchronize document.title, meta tags, and OpenGraph dynamically
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (activeSpoke === 'civil-service') {
      document.title = civilSeoMeta.title;

      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', civilSeoMeta.metaDesc);

      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', civilSeoMeta.title);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', civilSeoMeta.metaDesc);
    }
  }, [civilSeoMeta, activeSpoke]);

  // Handler for user position change (updates state and dynamic URL pattern)
  const handleCivilPositionChange = (id: string, grades?: number) => {
    setCivilPosId(id);
    const pos = getSelectedPosition(id);
    setCivilCategory(pos.cat);
    if (typeof grades === 'number') {
      setCivilGradeYears(grades);
    } else {
      setCivilGradeYears((prev) => Math.min(prev, pos.gmax));
    }
    if (typeof window !== 'undefined') {
      const slug = getCivilPositionSlug(id);
      window.history.pushState({ posId: id, slug }, '', `/civil-services/${slug}`);
    }
  };

  // Comparison Calculator State (Image 3)
  const [compPosAId, setCompPosAId] = useState<string>('subba');
  const [compPosBId, setCompPosBId] = useState<string>('colonel');

  // Spoke-specific Calculator State for generic spokes
  const [spokeCalcRankIndex, setSpokeCalcRankIndex] = useState<number>(0);
  const [spokeCalcGrades, setSpokeCalcGrades] = useState<number>(0);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopyShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      showToast(isNp ? 'पृष्ठको लिङ्क कपी भयो!' : 'Page link copied to clipboard!');
    }
  };

  const handleSwitchSpoke = (spoke: SalarySubSpoke) => {
    setActiveSpoke(spoke);
    if (typeof window !== 'undefined') {
      let targetPath = spoke === 'overview' ? '/salary-in-nepal' : `/salary-in-nepal/${spoke}`;
      if (spoke === 'civil-service' && civilPosId) {
        const slug = getCivilPositionSlug(civilPosId);
        targetPath = `/civil-services/${slug}`;
      } else if (spoke === 'army') {
        targetPath = '/nepal-army';
      } else if (spoke === 'police') {
        targetPath = '/nepal-police';
      } else if (spoke === 'teacher') {
        targetPath = '/nepal-teacher';
      } else if (spoke === 'health') {
        targetPath = '/nepal-health';
      } else if (spoke === 'judiciary') {
        targetPath = '/nepal-judiciary';
      }
      window.history.pushState({ spoke }, '', targetPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Sync Popstate & Hash
  useEffect(() => {
    const handlePopState = () => {
      setActiveSpoke(getSpokeFromUrl());
      const urlPos = getCivilPositionFromUrl();
      if (urlPos) {
        setCivilPosId(urlPos);
        const pos = getSelectedPosition(urlPos);
        setCivilCategory(pos.cat);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Floating Mobile Net Pay Bar on Scroll
  const [showMobileFloatingBar, setShowMobileFloatingBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== 'undefined') {
        setShowMobileFloatingBar(window.scrollY > 120);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToCalculator = () => {
    const el = document.getElementById('civil-breakdown-card') || document.getElementById('civil-calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Filter VIP Salaries
  const filteredVips = useMemo(() => {
    return POPULAR_VIP_SALARIES.filter((item) => {
      if (selectedVipCategory !== 'all' && item.category !== selectedVipCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = item.titleNp.toLowerCase().includes(q) || item.titleEn.toLowerCase().includes(q);
        const matchCat = item.categoryLabelNp.toLowerCase().includes(q) || item.categoryLabelEn.toLowerCase().includes(q);
        if (!matchTitle && !matchCat) return false;
      }
      return true;
    });
  }, [selectedVipCategory, searchQuery]);

  // Global Calculator Available Positions based on Service Group
  const currentServicePositions = useMemo((): SalaryPositionItem[] => {
    switch (calcServiceGroup) {
      case 'civil':
        return CIVIL_SERVICE_SALARIES;
      case 'teacher':
        return TEACHER_SERVICE_SALARIES;
      case 'police':
        return NEPAL_POLICE_SALARIES;
      case 'army':
        return NEPAL_ARMY_SALARIES;
      case 'health':
        return HEALTH_SERVICE_SALARIES;
      case 'judiciary':
        return JUDICIARY_SERVICE_SALARIES;
      default:
        return CIVIL_SERVICE_SALARIES;
    }
  }, [calcServiceGroup]);

  // Reset position index if service group changes
  useEffect(() => {
    setCalcSelectedRankIndex(0);
    setCalcGradeYears(0);
  }, [calcServiceGroup]);

  const selectedGlobalPosition: SalaryPositionItem =
    currentServicePositions[calcSelectedRankIndex] || currentServicePositions[0];

  // Helper to extract clean district name without province suffix
  const getCleanDistrict = (d: string) => {
    return (d || '').replace(/\s*\([^)]*\)$/, '').trim();
  };

  // Global Calculator Math
  const globalCalcResult = useMemo(() => {
    const base = selectedGlobalPosition.basicSalaryNpr;
    const gradeRate = selectedGlobalPosition.gradeRateNpr;
    const validGrades = Math.min(Math.max(calcGradeYears, 0), selectedGlobalPosition.maxGrades);
    const gradeAmount = validGrades * gradeRate;
    const dearness = selectedGlobalPosition.monthlyDearnessAllowanceNpr || 2000;
    const loc = calcLocationAllowance;
    const basicPlusGrade = base + gradeAmount;
    const gross = basicPlusGrade + dearness + loc;

    const epf = Math.round(base * 0.10);
    const cit = Math.round(base * 0.05);
    const grossAnnual = (gross * 12) + basicPlusGrade; // includes festival bonus
    const annualDeductions = (epf * 12) + (cit * 12) + (400 * 12);
    const annualTaxable = Math.max(0, grossAnnual - annualDeductions);
    const annualTax = computeCivilProgressiveTax(annualTaxable, calcMaritalStatus);
    const monthlyTax = Math.round(annualTax / 12);
    const totalDeductions = epf + cit + monthlyTax;
    const netTakeHome = gross - totalDeductions;

    return {
      base,
      gradeRate,
      validGrades,
      gradeAmount,
      dearness,
      location: loc,
      gross,
      epf,
      cit,
      socialTax: monthlyTax,
      totalDeductions,
      netTakeHome,
    };
  }, [selectedGlobalPosition, calcGradeYears, calcLocationAllowance, calcMaritalStatus]);

  // Dedicated Civil Service Calculator Math (Pure Centralized Engine 2083)
  const selectedCivilPosition = useMemo(() => {
    return getSelectedPosition(civilPosId);
  }, [civilPosId]);

  const civilCalcResult = useMemo(() => {
    return computeCivilSalary({
      posId: civilPosId,
      grades: civilGradeYears,
      employmentType: civilEmploymentType,
      district: civilSelectedDistrict,
      hasInflation: civilHasMahangi,
      hasIncentive: civilHasIncentive,
      hasRemote: civilHasRemote,
      hasFestival: civilHasDashain,
      hasDress: civilHasDress,
      localAllowance: civilLocalAmountInput,
      transportAllowance: civilTransportAmountInput,
      telephoneAllowance: civilTelephoneAmountInput,
      housingAllowance: civilHousingAmountInput,
      positionAllowance: civilPositionAmountInput,
      period: civilPeriodView,
    });
  }, [
    civilPosId,
    civilGradeYears,
    civilEmploymentType,
    civilSelectedDistrict,
    civilHasMahangi,
    civilHasIncentive,
    civilHasRemote,
    civilHasDashain,
    civilHasDress,
    civilLocalAmountInput,
    civilTransportAmountInput,
    civilTelephoneAmountInput,
    civilHousingAmountInput,
    civilPositionAmountInput,
    civilPeriodView,
  ]);

  const handleCopyCivilSlip = () => {
    if (typeof window === 'undefined') return;
    const periodLabel =
      civilPeriodView === 'half-monthly'
        ? (isNp ? 'अर्धमासिक' : 'Half-Monthly')
        : civilPeriodView === 'yearly'
        ? (isNp ? 'वार्षिक' : 'Yearly')
        : (isNp ? 'मासिक' : 'Monthly');
    const slip = `
=== ${isNp ? 'नेपाल सरकार निजामती कर्मचारी तलब विवरण स्लिप (२०८३)' : 'Nepal Civil Servant Salary Slip (2083)'} ===
${civilCalcResult.position.label} [${civilCalcResult.position.cat}]
${isNp ? 'रोजगारी प्रकार' : 'Employment'}: ${civilEmploymentType === 'permanent' ? (isNp ? 'स्थायी' : 'Permanent') : (isNp ? 'करार' : 'Contract')}
${isNp ? 'कार्यरत जिल्ला' : 'District'}: ${civilSelectedDistrict} (${civilCalcResult.remoteInfo.labelNp})
${isNp ? 'हिसाब अवधि' : 'Period'}: ${periodLabel}
------------------------------------------------
${isNp ? 'सुरु आधारभूत तलब' : 'Base Salary'}: ${formatCurrency(civilCalcResult.baseSalary * civilCalcResult.multiplier)}
${civilCalcResult.grades > 0 ? `${isNp ? 'ग्रेड रकम' : 'Grade Allowance'} (${civilCalcResult.grades}): +${formatCurrency(civilCalcResult.gradeAllowance * civilCalcResult.multiplier)}\n` : ''}${civilCalcResult.inflationAllowance > 0 ? `${isNp ? 'महँगी भत्ता' : 'Dearness Allowance'}: +${formatCurrency(civilCalcResult.inflationAllowance * civilCalcResult.multiplier)}\n` : ''}${civilCalcResult.incentiveAllowance > 0 ? `${isNp ? 'प्रोत्साहन भत्ता (१०%)' : 'Incentive (10%)'}: +${formatCurrency(civilCalcResult.incentiveAllowance * civilCalcResult.multiplier)}\n` : ''}${civilCalcResult.remoteAllowance > 0 ? `${isNp ? 'दुर्गम क्षेत्र भत्ता' : 'Remote Allowance'}: +${formatCurrency(civilCalcResult.remoteAllowance * civilCalcResult.multiplier)}\n` : ''}${civilCalcResult.localAllowance > 0 ? `${isNp ? 'स्थानीय भत्ता' : 'Local Allowance'}: +${formatCurrency(civilCalcResult.localAllowance * civilCalcResult.multiplier)}\n` : ''}${civilCalcResult.transportAllowance > 0 ? `${isNp ? 'यातायात भत्ता' : 'Transport Allowance'}: +${formatCurrency(civilCalcResult.transportAllowance * civilCalcResult.multiplier)}\n` : ''}${civilCalcResult.telephoneAllowance > 0 ? `${isNp ? 'टेलिफोन भत्ता' : 'Telephone Allowance'}: +${formatCurrency(civilCalcResult.telephoneAllowance * civilCalcResult.multiplier)}\n` : ''}${civilCalcResult.housingAllowance > 0 ? `${isNp ? 'आवास भत्ता' : 'Housing Allowance'}: +${formatCurrency(civilCalcResult.housingAllowance * civilCalcResult.multiplier)}\n` : ''}${civilCalcResult.positionAllowance > 0 ? `${isNp ? 'पदीय भत्ता' : 'Position Allowance'}: +${formatCurrency(civilCalcResult.positionAllowance * civilCalcResult.multiplier)}\n` : ''}${civilCalcResult.festivalBonus > 0 ? `${isNp ? 'चाडपर्व भत्ता' : 'Festival Bonus'} (दशैं): +${formatCurrency(Math.round((civilCalcResult.festivalBonus * civilCalcResult.multiplier) / 12))}\n` : ''}${civilCalcResult.dressAllowance > 0 ? `${isNp ? 'पोशाक भत्ता' : 'Dress Allowance'}: +${formatCurrency(Math.round((civilCalcResult.dressAllowance * civilCalcResult.multiplier) / 12))}\n` : ''}------------------------------------------------
${isNp ? 'कुल सकल आम्दानी' : 'Gross Earnings'}: ${formatCurrency(civilCalcResult.periodGross)}
${isNp ? 'कर्मचारी सञ्चय कोष' : 'Provident Fund (EPF)'}: -${formatCurrency(civilCalcResult.periodPF)}
${isNp ? 'सावधिक जीवन बीमा' : 'Life Insurance'}: -${formatCurrency(civilCalcResult.periodInsurance)}
${isNp ? 'प्रगतिशील आयकर' : 'Income Tax'}: -${formatCurrency(civilCalcResult.periodTax)}
${isNp ? 'कुल कट्टी' : 'Total Deductions'}: -${formatCurrency(civilCalcResult.periodTotalDeductions)}
------------------------------------------------
${isNp ? 'हात्मा आउने खुद तलब' : 'Net Take-Home Pay'}: ${formatCurrency(civilCalcResult.netSalary)}
${isNp ? 'सरकारी कुल प्याकेज' : 'Total Govt Package'}: ${formatCurrency(civilCalcResult.governmentPackage)}
${civilEmploymentType === 'permanent' ? `(${isNp ? 'सरकार EPF' : 'Govt EPF'}: +${formatCurrency(civilCalcResult.govtPF)}, ${isNp ? 'सरकार बीमा' : 'Govt Ins'}: +${formatCurrency(civilCalcResult.govtInsurance)})` : ''}
    `.trim();
    navigator.clipboard.writeText(slip);
    showToast(isNp ? 'तलब स्लिप विवरण कपी भयो!' : 'Salary slip copied to clipboard!');
  };

  const handleShareCivil = (platform: 'whatsapp' | 'facebook' | 'messenger' | 'viber') => {
    if (typeof window === 'undefined') return;
    const periodLabel =
      civilPeriodView === 'half-monthly'
        ? (isNp ? 'अर्धमासिक' : 'Half-Monthly')
        : civilPeriodView === 'yearly'
        ? (isNp ? 'वार्षिक' : 'Yearly')
        : (isNp ? 'मासिक' : 'Monthly');
    const shareText = isNp
      ? `🇳🇵 नेपाल सरकार निजामती कर्मचारी तलब क्याल्कुलेटर २०८३ अनुसार ${civilCalcResult.position.label} को ${periodLabel} खुद तलब ${formatCurrency(civilCalcResult.netSalary)} र सकल आम्दानी ${formatCurrency(civilCalcResult.periodGross)} रहेको छ। पूरा तलब स्लिप र हिसाब हेर्नुहोस्: ${window.location.href}`
      : `Nepal Civil Servant Salary Calculator 2083: ${periodLabel} net pay for ${civilCalcResult.position.label} is ${formatCurrency(civilCalcResult.netSalary)}. View details: ${window.location.href}`;

    let shareUrl = '';
    if (platform === 'whatsapp') {
      shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    } else if (platform === 'facebook') {
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
    } else if (platform === 'messenger') {
      // Direct Facebook Messenger share URL (mobile deep-link fallback to web)
      shareUrl = `https://www.facebook.com/dialog/send?link=${encodeURIComponent(window.location.href)}&app_id=291494419107518&redirect_uri=${encodeURIComponent(window.location.href)}`;
    } else if (platform === 'viber') {
      shareUrl = `viber://forward?text=${encodeURIComponent(shareText)}`;
    }
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  // Filtered Civil Service table
  const filteredCivilTable = useMemo(() => {
    if (!civilTableSearch.trim()) return CIVIL_SERVICE_SALARIES;
    const q = civilTableSearch.toLowerCase();
    return CIVIL_SERVICE_SALARIES.filter(
      (p) =>
        p.titleNp.toLowerCase().includes(q) ||
        p.titleEn.toLowerCase().includes(q) ||
        p.levelRankNp.toLowerCase().includes(q) ||
        p.levelRankEn.toLowerCase().includes(q)
    );
  }, [civilTableSearch]);

  // Comparison Calculator Math (Image 3)
  const compOptionA = useMemo(
    () => COMPARISON_OPTIONS.find((c) => c.id === compPosAId) || COMPARISON_OPTIONS[0],
    [compPosAId]
  );
  const compOptionB = useMemo(
    () => COMPARISON_OPTIONS.find((c) => c.id === compPosBId) || COMPARISON_OPTIONS[1],
    [compPosBId]
  );
  const comparisonDifference = useMemo(() => {
    const diff = Math.abs(compOptionA.netSalary - compOptionB.netSalary);
    const isHigherA = compOptionA.netSalary >= compOptionB.netSalary;
    return {
      diff,
      isHigherA,
      formattedDiff: isNp
        ? diff.toLocaleString('ne-NP', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
        : diff.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    };
  }, [compOptionA, compOptionB, isNp]);

  const handleSwapComparison = () => {
    const temp = compPosAId;
    setCompPosAId(compPosBId);
    setCompPosBId(temp);
  };

  // Current Spoke Dataset for other spokes
  const spokeDataList = useMemo(() => {
    if (activeSpoke === 'civil-service') return CIVIL_SERVICE_SALARIES;
    if (activeSpoke === 'army') return NEPAL_ARMY_SALARIES;
    if (activeSpoke === 'police') return NEPAL_POLICE_SALARIES;
    if (activeSpoke === 'teacher') return TEACHER_SERVICE_SALARIES;
    if (activeSpoke === 'health') return HEALTH_SERVICE_SALARIES;
    if (activeSpoke === 'judiciary') return JUDICIARY_SERVICE_SALARIES;
    return [];
  }, [activeSpoke]);

  const filteredSpokePositions = useMemo(() => {
    if (!searchQuery.trim()) return spokeDataList;
    const q = searchQuery.toLowerCase();
    return spokeDataList.filter(
      (p) =>
        p.titleNp.toLowerCase().includes(q) ||
        p.titleEn.toLowerCase().includes(q) ||
        p.levelRankNp.toLowerCase().includes(q)
    );
  }, [spokeDataList, searchQuery]);

  const activeSpokePosition = spokeDataList[spokeCalcRankIndex] || spokeDataList[0];

  const spokeCalcResult = useMemo(() => {
    if (!activeSpokePosition) return null;
    const base = activeSpokePosition.basicSalaryNpr;
    const gradeRate = activeSpokePosition.gradeRateNpr;
    const validGrades = Math.min(Math.max(spokeCalcGrades, 0), activeSpokePosition.maxGrades);
    const gradeAmount = validGrades * gradeRate;
    const dearness = 2000;
    const gross = base + gradeAmount + dearness;
    const epf = Math.round(base * 0.10);
    const cit = Math.round(base * 0.05);
    const taxable = gross - epf - cit;
    const tax = Math.round(taxable * 0.01);
    const totalDeductions = epf + cit + tax;
    const net = gross - totalDeductions;
    return { base, gradeAmount, gross, totalDeductions, net };
  }, [activeSpokePosition, spokeCalcGrades]);

  // Civil Service Specific FAQs
  const CIVIL_SERVICE_FAQS = [
    {
      id: 'starting-scale',
      category: 'grades' as const,
      qNp: 'नयाँ तलबमान २०८३/२०८४ अनुसार निजामती कर्मचारीको सुरु तलब कति छ?',
      qEn: 'What is the starting basic salary of civil servants in Nepal (FY 2083/84)?',
      aNp: 'आधिकारिक तलबमान २०८३/२०८४ अनुसार मुख्य सचिवको सुरु तलब रु ८४,९३२, विशिष्ट श्रेणी (सचिव) को रु ७९,२९०, रा.प. प्रथम (सहसचिव) को रु ६२,४६६, रा.प. द्वितीय (उपसचिव) को रु ५३,६११, रा.प. तृतीय (अधिकृत) को रु ४८,०५८, प्रथम श्रेणी (नासु) को रु ३८,२०३, द्वितीय (खरिदार) को रु ३६,१९२, तृतीयको रु ३०,३६३, र चतुर्थको रु २८,६९० रहेको छ। श्रेणीविहीन कार्यालय सहयोगीको सुरु तलब रु २७,१७२ देखि ३६,१४२ सम्म रहेको छ।',
      aEn: 'As per the official 2083/84 scale, initial monthly basic scales are: Chief Secretary NPR 84,932; Special Class Secretary NPR 79,290; Gazetted First Class NPR 62,466; Gazetted Second Class NPR 53,611; Section Officer NPR 48,058; Non-Gazetted First Class NPR 38,203; Non-Gazetted Second Class NPR 36,192; and Office Assistants NPR 27,172 to NPR 36,142.',
      highlightNp: 'मुख्य सचिव: रु ८४,९३२ | अधिकृत: रु ४८,०५८ | नासु: रु ३८,२०३ | खरिदार: रु ३६,१९२',
      highlightEn: 'Chief Secretary: NPR 84,932 | Officer: NPR 48,058 | Subba: NPR 38,203 | Kharidar: NPR 36,192',
    },
    {
      id: 'grade-calculation',
      category: 'grades' as const,
      qNp: 'निजामती सेवामा ग्रेड भनेको के हो र यो कसरी हिसाब हुन्छ?',
      qEn: 'What is a seniority salary grade in Nepal civil service and how is it calculated?',
      aNp: 'निजामती सेवा नियमावली, २०५० अनुसार स्थायी कर्मचारीले १ वर्ष सन्तोषजनक सेवा पूरा गरेपछि वार्षिक १ दिनको तलब बराबरको रकम ग्रेड स्वरूप पाउँछन्। १ दिनको ग्रेड दर निकाल्ने सूत्र: सुरु आधारभूत तलब ÷ ३० हो। उदाहरणका लागि, शाखा अधिकृत (रा.प. तृतीय) को प्रति ग्रेड दर रु १,६०२ हुन्छ। पद अनुसार २ देखि १० वटासम्म ग्रेड पाउने व्यवस्था छ।',
      aEn: 'Under the Civil Service Regulations 2050, permanent staff who complete one year of satisfactory service receive an annual seniority grade equal to one day of basic salary (Basic Salary ÷ 30). For example, a Section Officer receives NPR 1,602 per grade rate. Positions qualify for between 2 and 10 annual grades.',
      highlightNp: 'वार्षिक ग्रेड दर = सुरु आधारभूत तलब ÷ ३० (सन्तोषजनक सेवा प्रति वर्ष १ ग्रेड)',
      highlightEn: 'Annual Grade = Entry Basic Salary ÷ 30 (1 Grade per completed year)',
    },
    {
      id: 'officer-take-home',
      category: 'grades' as const,
      qNp: 'शाखा अधिकृतको मासिक खुद तलब (Take-Home Salary) कति आउँछ?',
      qEn: 'What is the exact monthly net take-home salary of a Section Officer?',
      aNp: '३ ग्रेड पाएका शाखा अधिकृत (रा.प. तृतीय) को मासिक आधारभूत तलब रु ४८,०५८ + ग्रेड रकम रु ४,८०६ = ग्रेडपछिको तलब रु ५२,८६४ हुन्छ। यसमा महँगी भत्ता (रु ५,०००), १०% प्रोत्साहन, दुर्गम भत्ता जोडी कर्मचारी सञ्चय कोष (१०%), सावधिक जीवन बीमा (रु ४००) र सामाजिक सुरक्षा कर कट्टी गर्दा मासिक खुद तलब हिसाब हुन्छ।',
      aEn: 'For a Section Officer with 3 grades: Basic NPR 48,058 + 3 Grades (NPR 4,806) = Salary after grades NPR 52,864. Adding Dearness (NPR 5,000), Incentive, and Hardship allowances, minus EPF (10%), Insurance (NPR 400), and income tax yields the net take-home salary.',
      highlightNp: 'सुरु आधारभूत: रु ४८,०५८ | ३ ग्रेड सहित: रु ५२,८६४ + महँगी रु ५,०००',
      highlightEn: 'Basic Entry: NPR 48,058 | With 3 Grades: NPR 52,864 + Dearness NPR 5,000',
    },
    {
      id: 'subba-kharidar',
      category: 'grades' as const,
      qNp: 'नायब सुब्बा र खरिदारको मासिक तलब र सुविधाहरू के कति छन्?',
      qEn: 'What are the pay scales and perks for Nayab Subba and Kharidar?',
      aNp: 'आधिकारिक तलबमान २०८३/२०८४ अनुसार नायब सुब्बा (प्रथम) को सुरु तलब रु ३८,२०३ र खरिदार (द्वितीय) को सुरु तलब रु ३६,१९२ रहेको छ। दुवै पदले मासिक रु ५,००० महँगी भत्ता, १०% प्रोत्साहन, वर्षको एक पटक रु १०,००० पोशाक भत्ता, र १ महिनाको दशैं खर्च पाउँछन्। अधिकतम १० ग्रेड थपिँदा नासुको तलब रु ५०,९३३ र खरिदारको रु ४८,२५२ सम्म पुग्दछ।',
      aEn: 'Under the 2083/84 scale, Nayab Subba receives a starting basic pay of NPR 38,203 while Kharidar starts at NPR 36,192. Both receive a monthly NPR 5,000 dearness allowance, incentive, annual clothing allowance of NPR 10,000, and one month festival bonus. With 10 maximum grades, Subba scales reach NPR 50,933 and Kharidar reaches NPR 48,252.',
      highlightNp: 'नासु सुरु: रु ३८,२०३ (अधिकतम रु ५०,९३३) | खरिदार सुरु: रु ३६,१९२ (अधिकतम रु ४८,२५२)',
      highlightEn: 'Subba Entry: NPR 38,203 (Max NPR 50,933) | Kharidar Entry: NPR 36,192 (Max NPR 48,252)',
    },
    {
      id: 'dashain-bonus',
      category: 'allowance' as const,
      qNp: 'निजामती कर्मचारीले बडादशैँमा कति भत्ता पाउँछन्?',
      qEn: 'How much Dashain festival allowance do civil servants receive in Nepal?',
      aNp: 'निजामती सेवा नियमावली अनुसार स्थायी कर्मचारीले बडादशैँको अवसरमा १ महिनाको पूरा आधारभूत तलब (ग्रेड रकम सहित) बराबर चाडपर्व खर्च एकमुष्ट पाउँछन्। यसमा कुनै पनि महँगी वा दुर्गम भत्ता भने समावेश हुँदैन।',
      aEn: 'As legislated under the Civil Service Act, permanent employees receive a Dashain festival allowance equivalent to exactly one full month of basic salary (including accumulated grade pay) paid annually prior to Vijaya Dashami.',
      highlightNp: 'दशैं खर्च = १ महिनाको पूरा आधारभूत तलब (ग्रेड रकम सहित)',
      highlightEn: 'Dashain Bonus = Exactly 1 full month basic salary (including grade)',
    },
    {
      id: 'remote-allowance',
      category: 'allowance' as const,
      qNp: 'दुर्गम भत्ता कुन कुन जिल्लामा कति पाइन्छ?',
      qEn: 'How much remote hardship allowance is provided by district categories?',
      aNp: 'नेपाल सरकारले भौगोलिक विकटताका आधारमा ५ वर्गमा दुर्गम भत्ता तोकेको छ: क वर्ग (अति दुर्गम) मा मासिक रु १०,०००; ख वर्गमा रु ८,०८०; ग वर्गमा रु ६,०००; घ वर्गमा रु ४,०००; र ङ वर्गमा रु २,००० थप भत्ता उपलब्ध हुन्छ।',
      aEn: 'Remote allowances are classified into 5 hardship tiers: Category Ka receives NPR 10,000/mo; Category Kha receives NPR 8,080/mo; Category Ga receives NPR 6,000/mo; Category Gha receives NPR 4,000/mo; and Category Nga receives NPR 2,000/mo.',
      highlightNp: 'क वर्ग: रु १०,००० | ख वर्ग: रु ८,०८० | ग वर्ग: रु ६,००० | घ वर्ग: रु ४,००० | ङ वर्ग: रु २,०००',
      highlightEn: 'Tier Ka: NPR 10,000 | Tier Kha: NPR 8,080 | Tier Ga: NPR 6,000 | Tier Gha: NPR 4,000 | Tier Nga: NPR 2,000',
    },
    {
      id: 'epf-insurance',
      category: 'deduction' as const,
      qNp: 'सञ्चय कोष र जीवन बीमामा कर्मचारी र सरकारको योगदान कति हुन्छ?',
      qEn: 'What are the employee and government contributions for EPF and Insurance?',
      aNp: 'कर्मचारीको आधारभूत तलबबाट १०% कर्मचारी सञ्चय कोष (EPF) कट्टी हुन्छ र सोही बराबर (१०%) रकम नेपाल सरकारले थपिदिन्छ। त्यस्तै सावधिक जीवन बीमाका लागि कर्मचारीबाट मासिक रु ४०० कट्टी हुन्छ र सरकारले पनि रु ४०० थपेर मासिक रु ८०० बीमा कोषमा जम्मा गरिदिन्छ।',
      aEn: 'For Employee Provident Fund (EPF), 10% of basic pay is deducted from the employee and 100% matched (10%) by the government. For Term Life Insurance, NPR 400 is deducted from the employee and matched with NPR 400 from the government, totaling NPR 800 deposited monthly.',
      highlightNp: 'सञ्चय कोष: कर्मचारी १०% + सरकार १०% | सावधिक बीमा: कर्मचारी रु ४०० + सरकार रु ४००',
      highlightEn: 'EPF: Employee 10% + Gov 10% | Life Insurance: Employee NPR 400 + Gov NPR 400',
    },
    {
      id: 'pension-system',
      category: 'pension' as const,
      qNp: 'नयाँ र पुरानो पेन्सन प्रणालीमा के भिन्नता छ?',
      qEn: 'What is the difference between the Old and Contributory Pension Scheme?',
      aNp: '२०७५ साउन १ अघि स्थायी नियुक्ति भएका कर्मचारीहरूको पेन्सन सूत्र: (अन्तिम आधारभूत तलब × सेवा वर्ष) ÷ ५० हो। २०७५ साउन १ पछि नियुक्ति भएका नयाँ कर्मचारीहरू योगदानमा आधारित निवृत्तिभरण (Contributory Pension) ऐन अन्तर्गत समेटिएका छन्, जहाँ कर्मचारीको ६% कट्टी हुन्छ र सरकारले ६% थपेर कोष सञ्चालन गर्दछ।',
      aEn: 'Staff appointed prior to Shrawan 1, 2075 follow the defined-benefit pension formula: (Final Basic Salary × Total Service Years) ÷ 50. Staff appointed after Shrawan 1, 2075 fall under the Contributory Pension Scheme with a 6% matching retirement fund.',
      highlightNp: 'पुरानो: (तलब × वर्ष) ÷ ५० | नयाँ: ६% कर्मचारी कट्टी + ६% सरकारी थप',
      highlightEn: 'Old: (Salary × Years) ÷ 50 | New: 6% Employee + 6% Gov Match',
    },
  ];

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-800 dark:text-slate-100 transition-colors overflow-x-clip">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MAIN CONTENT WORKSPACE                                                    */}
      {/* ========================================================================= */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-0 space-y-16">

        {/* ======================================================================= */}
        {/* CASE 1: DEDICATED NIZAMATI CIVIL SERVICE SPOKE PAGE                     */}
        {/* ======================================================================= */}
        {activeSpoke === 'civil-service' && (
          <div className="space-y-16 animate-in fade-in duration-200 pb-20 lg:pb-0">
            {/* Top Navigation Banner & Hero (Full Width Design) */}
            <div className="relative left-1/2 -translate-x-1/2 w-screen -mt-10 bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white py-10 border-b border-slate-800 shadow-xl overflow-hidden">
              {/* Decorative radial glows */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
                {/* Breadcrumb Navigation Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                  <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                    <button
                      onClick={() => onNavigate('home')}
                      className="hover:underline text-slate-300 hover:text-white cursor-pointer"
                    >
                      {isNp ? 'गृहपृष्ठ' : 'Home'}
                    </button>
                    <span>/</span>
                    <button
                      onClick={() => handleSwitchSpoke('overview')}
                      className="hover:underline text-slate-300 hover:text-white cursor-pointer"
                    >
                      SalaryHub
                    </button>
                    <span>/</span>
                    <button
                      onClick={() => handleSwitchSpoke('civil-service')}
                      className="hover:underline text-slate-300 hover:text-white cursor-pointer"
                    >
                      {isNp ? 'निजामती' : 'Civil Service'}
                    </button>
                    {civilPosId && (
                      <>
                        <span>/</span>
                        <span className="text-emerald-400 font-bold">
                          {selectedCivilPosition.label}
                        </span>
                      </>
                    )}
                  </nav>

                  {/* Last Updated Date badge in place of the button */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/90 text-emerald-400 text-xs font-bold border border-slate-700/80 shadow-xs">
                    <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{isNp ? 'अद्यावधिक मिति: २०८३/०६/२०' : 'Last Updated: 2083/06/20'}</span>
                  </div>
                </div>

                {/* Hero Header Content (Dynamic H1 & Description per selected position) */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-3">
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                      {civilSeoMeta.h1}
                    </h1>

                    <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                      {civilSeoMeta.heroDesc}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      onClick={handleCopyShare}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs transition-all cursor-pointer shadow-sm"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{isNp ? 'शेयर' : 'Share'}</span>
                    </button>

                    <button
                      onClick={() => {
                        if (typeof window !== 'undefined') window.print();
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      <span>{isNp ? 'तलब स्लिप प्रिन्ट' : 'Print Slip'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* ------------------------------------------------------------------- */}
            {/* 1. FIRST: THE CALCULATOR (निजामती क्याल्कुलेटर)                      */}
            {/* ------------------------------------------------------------------- */}
            <section id="civil-calculator" className="space-y-6">
              {/* Calculator Box (Two-Column Layout matching Previous Pages) */}
              <div className="space-y-6">
                {/* PRESET QUICK SELECTION SHORTCUTS BAR */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-2xs">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 whitespace-nowrap uppercase tracking-wider flex items-center gap-1.5 shrink-0">
                      <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                      <span>{isNp ? 'छिटो छनोट (Presets):' : 'Quick Presets:'}</span>
                    </span>
                    <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none flex-nowrap w-full">
                      {CIVIL_2083_PRESETS.map((preset) => {
                        const isSelected =
                          civilPosId === preset.posId &&
                          civilGradeYears === preset.grades;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              setCivilActivePreset(preset.id);
                              handleCivilPositionChange(preset.posId, preset.grades);
                            }}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border shrink-0 ${
                              isSelected
                                ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/80'
                            }`}
                          >
                            {isNp ? preset.labelNp : preset.labelEn}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* TWO-COLUMN CALCULATOR GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  {/* LEFT FORM PANEL */}
                  <div className="lg:col-span-6 flex flex-col h-full">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 flex-1 flex flex-col justify-between h-full">
                      <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                        <span className="text-lg">⚙️</span>
                        <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                          {isNp ? 'निजामती कर्मचारी विवरण छान्नुहोस्' : 'Select Civil Servant Details'}
                        </h3>
                      </div>

                      {/* 2x2 Grid Form Controls */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* 1. श्रेणी / सेवा समूह */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                            {isNp ? 'श्रेणी / सेवा समूह (७ वर्ग)' : 'Category / Class (7 Classes)'}
                          </label>
                          <select
                            value={civilCategory}
                            onChange={(e) => {
                              const newCat = e.target.value as CivilCategory;
                              setCivilCategory(newCat);
                              const firstInCat = CIVIL_2083_POSITIONS.find((p) => p.cat === newCat);
                              if (firstInCat) {
                                handleCivilPositionChange(firstInCat.id);
                              }
                            }}
                            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold cursor-pointer"
                          >
                            {CIVIL_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* 2. पद / दर्जा */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                            {isNp ? 'पद / दर्जा (३७ पदहरू)' : 'Rank / Position (37 Posts)'}
                          </label>
                          <select
                            value={civilPosId}
                            onChange={(e) => {
                              handleCivilPositionChange(e.target.value);
                            }}
                            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold cursor-pointer"
                          >
                            {CIVIL_CATEGORIES.map((cat) => (
                              <optgroup key={cat} label={`--- ${cat} ---`}>
                                {CIVIL_2083_POSITIONS.filter((p) => p.cat === cat).map((p) => (
                                  <option key={p.id} value={p.id}>
                                    {p.label}
                                  </option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                        </div>

                        {/* 3. कार्यरत जिल्ला */}
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                              {isNp ? 'कार्यरत जिल्ला' : 'Working District'}
                            </label>
                            <span className="text-slate-400 cursor-help" title={isNp ? '७७ वटै जिल्लाहरू' : '77 Districts'}>
                              <HelpCircle className="w-3.5 h-3.5" />
                            </span>
                          </div>
                          <select
                            value={civilSelectedDistrict}
                            onChange={(e) => {
                              const dist = e.target.value;
                              setCivilSelectedDistrict(dist);
                              const info = getDistrictRemoteInfo(dist);
                              if (info.rate > 0) {
                                setCivilHasRemote(true);
                              }
                            }}
                            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold cursor-pointer"
                          >
                            {EDCU_OFFICES.map((office) => (
                              <option key={office.id} value={office.districtNp}>
                                {isNp ? office.districtNp : office.districtEn}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* 4. रोजगारी प्रकार (स्थायी / करार) */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                            {isNp ? 'रोजगारी प्रकार' : 'Employment Type'}
                          </label>
                          <select
                            value={civilEmploymentType}
                            onChange={(e) => setCivilEmploymentType(e.target.value as EmploymentType)}
                            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 font-bold cursor-pointer"
                          >
                            <option value="permanent">{isNp ? 'स्थायी (सञ्चय कोष र बीमा कट्टी हुने)' : 'Permanent (EPF + Insurance)'}</option>
                            <option value="contract">{isNp ? 'करार (कट्टीहरू शून्य हुने)' : 'Contract (Zero PF & Ins Deductions)'}</option>
                          </select>
                        </div>
                      </div>

                      {/* GRADE SLIDER & BUTTONS */}
                      <div className="pt-2">
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                            <span>
                              {isNp
                                ? `ग्रेड (०-${formatNumber(selectedCivilPosition.gmax)}):`
                                : `Grade (0-${selectedCivilPosition.gmax}):`}
                            </span>
                            <span className="text-blue-600 font-black">
                              {formatNumber(civilCalcResult.grades)}
                            </span>
                          </label>
                          <span className="text-[11px] font-bold text-slate-500">
                            {isNp ? 'दर:' : 'Rate:'} {formatCurrency(civilCalcResult.gradeRate)} (
                            {civilCalcResult.gradeAllowance > 0
                              ? `+${formatCurrency(civilCalcResult.gradeAllowance * civilCalcResult.multiplier)}`
                              : selectedCivilPosition.gmax === 0
                              ? isNp
                                ? 'पेन्सन प्रयोजन (० ग्रेड)'
                                : 'Pension Purpose'
                              : isNp
                              ? '० ग्रेड'
                              : '0 Grade'}
                            )
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setCivilGradeYears((prev) => Math.max(0, prev - 1))}
                            disabled={civilCalcResult.grades <= 0 || selectedCivilPosition.gmax === 0}
                            className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-black flex items-center justify-center shrink-0 disabled:opacity-30 cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>

                          <input
                            type="range"
                            min="0"
                            max={selectedCivilPosition.gmax || 1}
                            value={civilCalcResult.grades}
                            onChange={(e) => setCivilGradeYears(Number(e.target.value))}
                            disabled={selectedCivilPosition.gmax === 0}
                            className="w-full accent-blue-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-800 rounded-lg disabled:opacity-40"
                          />

                          <button
                            type="button"
                            onClick={() =>
                              setCivilGradeYears((prev) =>
                                Math.min(selectedCivilPosition.gmax, prev + 1)
                              )
                            }
                            disabled={
                              civilCalcResult.grades >= selectedCivilPosition.gmax ||
                              selectedCivilPosition.gmax === 0
                            }
                            className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-black flex items-center justify-center shrink-0 disabled:opacity-30 cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* ALLOWANCES CHECKLIST */}
                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-base">🎁</span>
                            <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                              {isNp ? 'भत्ता तथा सुविधाहरू' : 'Allowances & Benefits'}
                            </h4>
                          </div>
                          <span className="text-[10px] text-slate-400 font-medium">
                            {isNp ? 'आधिकारिक दर अनुसार' : 'Official Rates'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          {/* 1. महँगी भत्ता */}
                          <label className="flex items-center justify-between p-3 rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/40 dark:bg-blue-950/30 hover:bg-blue-100/50 dark:hover:bg-blue-900/40 cursor-pointer transition-colors">
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={civilHasMahangi}
                                onChange={(e) => setCivilHasMahangi(e.target.checked)}
                                className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                              />
                              <span className="font-extrabold text-blue-900 dark:text-blue-300 truncate">
                                {isNp ? 'महँगी भत्ता' : 'Dearness Allowance'}
                              </span>
                            </div>
                            <div className="relative group shrink-0">
                              <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                              <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                                {isNp
                                  ? 'नेपाल सरकारले प्रत्येक निजामती कर्मचारीलाई मासिक रु ५,००० महँगी भत्ता प्रदान गर्दछ।'
                                  : 'Fixed NPR 5,000/month dearness allowance provided to civil servants.'}
                              </div>
                            </div>
                          </label>

                          {/* 2. चाडपर्व भत्ता */}
                          <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={civilHasDashain}
                                onChange={(e) => setCivilHasDashain(e.target.checked)}
                                className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                              />
                              <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                                {isNp ? 'चाडपर्व भत्ता' : 'Festival Bonus (Dashain)'}
                              </span>
                            </div>
                            <div className="relative group shrink-0">
                              <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                              <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                                {isNp
                                  ? 'बडादशैँको अवसरमा १ महिनाको पूरा आधारभूत तलब (ग्रेड सहित) चाडपर्व खर्च पाइन्छ।'
                                  : 'Annual festival bonus equal to 1 month salary after grades.'}
                              </div>
                            </div>
                          </label>

                          {/* 3. पोशाक भत्ता */}
                          <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={civilHasDress}
                                onChange={(e) => setCivilHasDress(e.target.checked)}
                                className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                              />
                              <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                                {isNp ? 'पोशाक भत्ता' : 'Dress Allowance'}
                              </span>
                            </div>
                            <div className="relative group shrink-0">
                              <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                              <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                                {isNp
                                  ? '१० उच्च हिमाली जिल्लाहरूमा वार्षिक रु १५,००० र अन्य जिल्लामा वार्षिक रु १०,००० पोशाक भत्ता।'
                                  : 'Annual dress allowance: NPR 15,000 in 10 Himalayan districts, NPR 10,000 in others.'}
                              </div>
                            </div>
                          </label>

                          {/* 4. दुर्गम क्षेत्र भत्ता */}
                          <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={civilHasRemote}
                                onChange={(e) => setCivilHasRemote(e.target.checked)}
                                className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                              />
                              <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                                {isNp ? 'दुर्गम क्षेत्र भत्ता' : 'Remote Hardship Allowance'}
                              </span>
                            </div>
                            <div className="relative group shrink-0">
                              <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                              <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                                {isNp
                                  ? `भौगोलिक वर्गीकरण (${civilCalcResult.remoteInfo.labelNp}) अनुसार मासिक दुर्गम भत्ता र वार्षिक कर छुट।`
                                  : `Remote hardship allowance: ${civilCalcResult.remoteInfo.labelEn}.`}
                              </div>
                            </div>
                          </label>

                          {/* 5. प्रोत्साहन भत्ता */}
                          <label className="flex items-center justify-between p-3 rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/40 dark:bg-blue-950/30 hover:bg-blue-100/50 dark:hover:bg-blue-900/40 cursor-pointer transition-colors">
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={civilHasIncentive}
                                onChange={(e) => setCivilHasIncentive(e.target.checked)}
                                className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                              />
                              <span className="font-extrabold text-blue-900 dark:text-blue-300 truncate">
                                {isNp ? 'प्रोत्साहन भत्ता' : 'Incentive Allowance'}
                              </span>
                            </div>
                            <div className="relative group shrink-0">
                              <HelpCircle className="w-3.5 h-3.5 text-blue-500 hover:text-blue-600 cursor-pointer" />
                              <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-xl border border-slate-700 pointer-events-none transition-all">
                                {isNp
                                  ? 'प्रोत्साहन भत्ता सुरु आधारभूत तलबको १०% हुन्छ (ग्रेड बाहेक)।'
                                  : 'Incentive allowance is calculated on basic starting salary (10%).'}
                              </div>
                            </div>
                          </label>

                          {/* 6. स्थानीय भत्ता (CUSTOM INPUT) */}
                          <div className="p-3 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/30 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <input
                                type="checkbox"
                                checked={civilHasLocal}
                                onChange={(e) => setCivilHasLocal(e.target.checked)}
                                className="w-4 h-4 accent-emerald-600 rounded cursor-pointer shrink-0"
                              />
                              <span className="font-extrabold text-emerald-950 dark:text-emerald-200 truncate">
                                {isNp ? 'स्थानीय भत्ता' : 'Local Allowance'}
                              </span>
                            </div>

                            <input
                              type="number"
                              disabled={!civilHasLocal}
                              value={civilLocalAmountInput || ''}
                              onChange={(e) => setCivilLocalAmountInput(Math.max(0, Number(e.target.value) || 0))}
                              placeholder={isNp ? 'रु ०' : 'NPR 0'}
                              className="w-24 px-2 py-1 text-xs bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 rounded-lg text-right font-bold disabled:opacity-40 focus:ring-2 focus:ring-emerald-500"
                            />
                          </div>
                        </div>

                        {/* Collapsible: थप मासिक भत्ताहरू (यातायात, टेलिफोन, आवास, पदीय) */}
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => setCivilShowExtraAllowances(!civilShowExtraAllowances)}
                            className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold transition-all cursor-pointer"
                          >
                            <span className="flex items-center gap-2">
                              <span>➕</span>
                              <span>{isNp ? 'अन्य मासिक सुविधाहरू (यातायात, टेलिफोन, आवास, पदीय भत्ता)' : 'Additional Allowances (Transport, Telephone, Housing, Position)'}</span>
                            </span>
                            <ChevronDown className={`w-4 h-4 transition-transform ${civilShowExtraAllowances ? 'rotate-180' : ''}`} />
                          </button>

                          {civilShowExtraAllowances && (
                            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs p-3 rounded-xl bg-slate-50/60 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 animate-in fade-in duration-200">
                              <div>
                                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                                  {isNp ? 'यातायात भत्ता (मासिक)' : 'Transport Allowance'}
                                </label>
                                <input
                                  type="number"
                                  min="0"
                                  value={civilTransportAmountInput || ''}
                                  onChange={(e) => setCivilTransportAmountInput(Math.max(0, Number(e.target.value) || 0))}
                                  placeholder="रु ०"
                                  className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-bold"
                                />
                              </div>

                              <div>
                                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                                  {isNp ? 'टेलिफोन / सञ्चार भत्ता' : 'Telephone Allowance'}
                                </label>
                                <input
                                  type="number"
                                  min="0"
                                  value={civilTelephoneAmountInput || ''}
                                  onChange={(e) => setCivilTelephoneAmountInput(Math.max(0, Number(e.target.value) || 0))}
                                  placeholder="रु ०"
                                  className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-bold"
                                />
                              </div>

                              <div>
                                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                                  {isNp ? 'आवास भत्ता' : 'Housing Allowance'}
                                </label>
                                <input
                                  type="number"
                                  min="0"
                                  value={civilHousingAmountInput || ''}
                                  onChange={(e) => setCivilHousingAmountInput(Math.max(0, Number(e.target.value) || 0))}
                                  placeholder="रु ०"
                                  className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-bold"
                                />
                              </div>

                              <div>
                                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                                  {isNp ? 'पदीय भत्ता' : 'Position Allowance'}
                                </label>
                                <input
                                  type="number"
                                  min="0"
                                  value={civilPositionAmountInput || ''}
                                  onChange={(e) => setCivilPositionAmountInput(Math.max(0, Number(e.target.value) || 0))}
                                  placeholder="रु ०"
                                  className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-bold"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT PANEL: DYNAMIC SALARY DISPLAY & BREAKDOWN */}
                  <div className="lg:col-span-6 flex flex-col h-full">
                    <div
                      id="civil-breakdown-card"
                      className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-sm flex-1 flex flex-col justify-between space-y-6 h-full"
                    >
                      <div className="space-y-6">
                        {/* HEADER WITH TITLE & PERIOD TOGGLES */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                        <div>
                          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-snug">
                            {isNp
                              ? `${selectedCivilPosition.cat} - ${selectedCivilPosition.label} (ग्रेड ${civilGradeYears}): तलब तथा सेवा सुविधा`
                              : `${selectedCivilPosition.cat} - ${selectedCivilPosition.label} (Grade ${civilGradeYears}): Salary & Benefits`}
                          </h3>
                        </div>

                        {/* PERIOD TOGGLES (Half-Monthly, Monthly, Yearly) */}
                        <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 shrink-0">
                          <button
                            type="button"
                            onClick={() => setCivilPeriodView('half-monthly')}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                              civilPeriodView === 'half-monthly'
                                ? 'bg-blue-600 text-white shadow-xs'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            {isNp ? 'अर्धमासिक' : 'Half-Mo'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setCivilPeriodView('monthly')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                              civilPeriodView === 'monthly'
                                ? 'bg-blue-600 text-white shadow-xs'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            {isNp ? 'मासिक' : 'Monthly'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setCivilPeriodView('yearly')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                              civilPeriodView === 'yearly'
                                ? 'bg-blue-600 text-white shadow-xs'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            {isNp ? 'वार्षिक' : 'Yearly'}
                          </button>
                        </div>
                      </div>

                      {/* 3 HIGHLIGHT KPI CARDS */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5">
                        {/* 1. हात्मा आउने खुद तलब */}
                        <div className="px-3.5 py-2.5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 flex flex-col justify-center">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 leading-tight">
                            {isNp ? 'हात्मा आउने खुद' : 'Take-Home (Net)'}
                          </span>
                          <div className="mt-0.5 flex items-baseline flex-nowrap font-black text-emerald-600 dark:text-emerald-300 tracking-tight">
                            <span
                              className={`font-black tabular-nums tracking-tight whitespace-nowrap ${
                                civilPeriodView === 'yearly'
                                  ? 'text-base sm:text-base lg:text-lg xl:text-xl'
                                  : 'text-lg sm:text-xl md:text-2xl'
                              }`}
                            >
                              {formatCurrency(civilCalcResult.netSalary)}
                            </span>
                          </div>
                        </div>

                        {/* 2. कुल तलब */}
                        <div className="px-3.5 py-2.5 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-300 dark:border-blue-800 text-blue-900 dark:text-blue-200 flex flex-col justify-center">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 leading-tight">
                            {isNp ? 'कुल सकल आम्दानी' : 'Gross Earnings'}
                          </span>
                          <div className="mt-0.5 flex items-baseline flex-nowrap font-black text-blue-600 dark:text-blue-300 tracking-tight">
                            <span
                              className={`font-black tabular-nums tracking-tight whitespace-nowrap ${
                                civilPeriodView === 'yearly'
                                  ? 'text-base sm:text-base lg:text-lg xl:text-xl'
                                  : 'text-lg sm:text-xl md:text-2xl'
                              }`}
                            >
                              {formatCurrency(civilCalcResult.periodGross)}
                            </span>
                          </div>
                        </div>

                        {/* 3. सरकारी कुल प्याकेज */}
                        <div className="px-3.5 py-2.5 rounded-2xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-300 dark:border-purple-800 text-purple-900 dark:text-purple-200 flex flex-col justify-center">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400 leading-tight">
                            {isNp ? 'सरकारी कुल प्याकेज' : 'Total Govt Package'}
                          </span>
                          <div className="mt-0.5 flex items-baseline flex-nowrap font-black text-purple-600 dark:text-purple-300 tracking-tight">
                            <span
                              className={`font-black tabular-nums tracking-tight whitespace-nowrap ${
                                civilPeriodView === 'yearly'
                                  ? 'text-base sm:text-base lg:text-lg xl:text-xl'
                                  : 'text-lg sm:text-xl md:text-2xl'
                              }`}
                            >
                              {formatCurrency(civilCalcResult.governmentPackage)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* SALARY BREAKDOWN TABLE */}
                      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                        {/* 1. Earnings */}
                        <div className="p-4 bg-slate-50/60 dark:bg-slate-800/40 space-y-2">
                          <div className="font-extrabold text-slate-900 dark:text-white pb-1 border-b border-slate-200 dark:border-slate-700 flex justify-between">
                            <span>➕ {isNp ? 'आम्दानी तथा भत्ता' : 'Earnings & Allowances'}</span>
                            <span>{formatCurrency(civilCalcResult.periodGross)}</span>
                          </div>

                          <div className="space-y-1.5 pt-1">
                            <div className="flex justify-between text-slate-600 dark:text-slate-300">
                              <span>{isNp ? 'सुरु आधारभूत तलब:' : 'Base Starting Salary:'}</span>
                              <span className="font-bold">
                                {formatCurrency(civilCalcResult.baseSalary * civilCalcResult.multiplier)}
                              </span>
                            </div>

                            {civilCalcResult.gradeAllowance > 0 && (
                              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                                <span>
                                  {isNp
                                    ? `ग्रेड रकम (${formatNumber(civilCalcResult.grades)} वर्ष):`
                                    : `Grade Allowance (${civilCalcResult.grades} Yrs):`}
                                </span>
                                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                                  +{formatCurrency(civilCalcResult.gradeAllowance * civilCalcResult.multiplier)}
                                </span>
                              </div>
                            )}

                            {civilCalcResult.inflationAllowance > 0 && (
                              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                                <span>{isNp ? 'महँगी भत्ता (रु ५,०००):' : 'Dearness Allowance:'}</span>
                                <span className="font-bold">
                                  +{formatCurrency(civilCalcResult.inflationAllowance * civilCalcResult.multiplier)}
                                </span>
                              </div>
                            )}

                            {civilCalcResult.remoteAllowance > 0 && (
                              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                                <span>{isNp ? 'दुर्गम क्षेत्र भत्ता:' : 'Remote Hardship Allowance:'}</span>
                                <span className="font-bold">
                                  +{formatCurrency(civilCalcResult.remoteAllowance * civilCalcResult.multiplier)}
                                </span>
                              </div>
                            )}

                            {civilCalcResult.incentiveAllowance > 0 && (
                              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                                <span>{isNp ? 'प्रोत्साहन भत्ता (१०%):' : 'Incentive Allowance (10%):'}</span>
                                <span className="font-bold">
                                  +{formatCurrency(civilCalcResult.incentiveAllowance * civilCalcResult.multiplier)}
                                </span>
                              </div>
                            )}

                            {civilCalcResult.localAllowance > 0 && (
                              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                                <span>{isNp ? 'स्थानीय भत्ता:' : 'Local Municipality Allowance:'}</span>
                                <span className="font-bold">
                                  +{formatCurrency(civilCalcResult.localAllowance * civilCalcResult.multiplier)}
                                </span>
                              </div>
                            )}

                            {civilCalcResult.transportAllowance > 0 && (
                              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                                <span>{isNp ? 'यातायात भत्ता:' : 'Transport Allowance:'}</span>
                                <span className="font-bold">
                                  +{formatCurrency(civilCalcResult.transportAllowance * civilCalcResult.multiplier)}
                                </span>
                              </div>
                            )}

                            {civilCalcResult.telephoneAllowance > 0 && (
                              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                                <span>{isNp ? 'टेलिफोन भत्ता:' : 'Telephone Allowance:'}</span>
                                <span className="font-bold">
                                  +{formatCurrency(civilCalcResult.telephoneAllowance * civilCalcResult.multiplier)}
                                </span>
                              </div>
                            )}

                            {civilCalcResult.housingAllowance > 0 && (
                              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                                <span>{isNp ? 'आवास भत्ता:' : 'Housing Allowance:'}</span>
                                <span className="font-bold">
                                  +{formatCurrency(civilCalcResult.housingAllowance * civilCalcResult.multiplier)}
                                </span>
                              </div>
                            )}

                            {civilCalcResult.positionAllowance > 0 && (
                              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                                <span>{isNp ? 'पदीय भत्ता:' : 'Position Allowance:'}</span>
                                <span className="font-bold">
                                  +{formatCurrency(civilCalcResult.positionAllowance * civilCalcResult.multiplier)}
                                </span>
                              </div>
                            )}

                            {civilCalcResult.festivalBonus > 0 && (
                              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                                <span>
                                  {isNp ? 'चाडपर्व भत्ता (दशैं खर्च):' : 'Festival Bonus (Dashain):'}
                                </span>
                                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                                  +{formatCurrency(Math.round((civilCalcResult.festivalBonus * civilCalcResult.multiplier) / 12))}
                                </span>
                              </div>
                            )}

                            {civilCalcResult.dressAllowance > 0 && (
                              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                                <span>{isNp ? 'पोशाक भत्ता:' : 'Dress Allowance:'}</span>
                                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                                  +{formatCurrency(Math.round((civilCalcResult.dressAllowance * civilCalcResult.multiplier) / 12))}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* 2. Deductions */}
                        <div className="p-4 bg-slate-50/40 dark:bg-slate-800/30 space-y-2">
                          <div className="font-extrabold text-red-600 dark:text-red-400 pb-1 border-b border-slate-200 dark:border-slate-700 flex justify-between">
                            <span>➖ {isNp ? 'कर्मचारी कट्टीहरू' : 'Employee Deductions'}</span>
                            <span>-{formatCurrency(civilCalcResult.periodTotalDeductions)}</span>
                          </div>

                          <div className="space-y-1.5 pt-1">
                            <div className="flex justify-between text-slate-600 dark:text-slate-300">
                              <span>{isNp ? 'कर्मचारी सञ्चय कोष (१०%):' : 'Provident Fund (EPF 10%):'}</span>
                              <span className="font-bold text-red-500">
                                -{formatCurrency(civilCalcResult.periodPF)}
                              </span>
                            </div>

                            <div className="flex justify-between text-slate-600 dark:text-slate-300">
                              <span>{isNp ? 'सावधिक जीवन बीमा:' : 'Term Life Insurance:'}</span>
                              <span className="font-bold text-red-500">
                                -{formatCurrency(civilCalcResult.periodInsurance)}
                              </span>
                            </div>

                            <div className="flex justify-between text-slate-600 dark:text-slate-300">
                              <span>{isNp ? 'प्रगतिशील आयकर:' : 'Progressive Income Tax:'}</span>
                              <span className="font-bold text-red-500">
                                -{formatCurrency(civilCalcResult.periodTax)}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* 3. Govt Contributions */}
                        <div className="p-4 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-2">
                          <div className="font-extrabold text-emerald-700 dark:text-emerald-300 pb-1 border-b border-emerald-200 dark:border-emerald-800/60 flex justify-between">
                            <span>🏛️ {isNp ? 'नेपाल सरकारको थप योगदान' : 'Government Contributions'}</span>
                            <span>+{formatCurrency(civilCalcResult.totalGovtContribution)}</span>
                          </div>

                          <div className="space-y-1.5 pt-1">
                            <div className="flex justify-between text-slate-600 dark:text-slate-300">
                              <span>{isNp ? 'सञ्चय कोष सरकारी हिस्सा (१०%):' : 'Govt Matching EPF (10%):'}</span>
                              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                                +{formatCurrency(civilCalcResult.govtPF)}
                              </span>
                            </div>
                            <div className="flex justify-between text-slate-600 dark:text-slate-300">
                              <span>{isNp ? 'सावधिक जीवन बीमा सरकारी हिस्सा:' : 'Govt Life Insurance Match:'}</span>
                              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                                +{formatCurrency(civilCalcResult.govtInsurance)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* BOTTOM ACTION BUTTONS & SOCIAL SHARE */}
                      <div className="pt-2 space-y-3">
                        <div className="flex flex-col sm:flex-row items-center gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              if (typeof window !== 'undefined') window.print();
                            }}
                            className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                          >
                            <Printer className="w-4 h-4" />
                            <span>{isNp ? 'तलब स्लिप प्रिन्ट गर्नुहोस्' : 'Print Salary Slip'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleCopyCivilSlip}
                            className="w-full sm:flex-1 py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-800 dark:text-slate-200 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                          >
                            <Copy className="w-4 h-4" />
                            <span>{isNp ? 'विवरण कपी गर्नुहोस्' : 'Copy Salary Slip'}</span>
                          </button>
                        </div>

                        {/* Social Share Bar */}
                        <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-xs">
                          <span className="font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                            <Share2 className="w-3.5 h-3.5 text-blue-500" />
                            <span>{isNp ? 'सेयर गर्नुहोस्:' : 'Share:'}</span>
                          </span>
                          <div className="flex items-center gap-1.5 sm:gap-2">
                            {/* 1. WhatsApp */}
                            <button
                              type="button"
                              onClick={() => handleShareCivil('whatsapp')}
                              title="WhatsApp"
                              aria-label="Share on WhatsApp"
                              className="w-8 h-8 rounded-lg bg-[#25D366] text-white hover:opacity-90 flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer shadow-xs"
                            >
                              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.969.587 1.761.859 2.796.859 3.179 0 5.767-2.587 5.767-5.766.001-3.187-2.575-5.77-5.767-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.634.053-1.077-.089-.413-.133-.951-.318-1.637-.616-1.542-.669-2.544-2.228-2.621-2.33-.077-.103-.624-.83-.624-1.583 0-.754.394-1.126.534-1.282.141-.157.308-.196.411-.196.103 0 .205.001.296.006.096.005.225-.036.352.27.13.313.444 1.082.483 1.161.039.078.065.17.013.273-.052.103-.078.167-.156.257-.078.09-.164.2-.234.269-.078.077-.16.16-.069.317.091.156.404.667.868 1.08.597.532 1.101.697 1.258.775.156.078.248.068.34-.038.092-.105.394-.458.499-.615.105-.157.21-.131.352-.078.143.052.909.428 1.066.507.157.078.261.117.299.183.039.065.039.379-.105.784z"/>
                              </svg>
                            </button>

                            {/* 2. Facebook */}
                            <button
                              type="button"
                              onClick={() => handleShareCivil('facebook')}
                              title="Facebook"
                              aria-label="Share on Facebook"
                              className="w-8 h-8 rounded-lg bg-[#1877F2] text-white hover:opacity-90 flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer shadow-xs"
                            >
                              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                              </svg>
                            </button>

                            {/* 3. Messenger */}
                            <button
                              type="button"
                              onClick={() => handleShareCivil('messenger')}
                              title="Messenger"
                              aria-label="Share on Messenger"
                              className="w-8 h-8 rounded-lg bg-[#0084FF] text-white hover:opacity-90 flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer shadow-xs"
                            >
                              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.745 6.615 4.473 8.652v4.237l4.086-2.242c1.085.3 2.235.464 3.441.464 6.627 0 12-4.974 12-11.111S18.627 0 12 0zm1.192 14.963l-3.056-3.26-5.962 3.26 6.557-6.963 3.13 3.26 5.888-3.26-6.557 6.963z"/>
                              </svg>
                            </button>

                            {/* 4. Viber */}
                            <button
                              type="button"
                              onClick={() => handleShareCivil('viber')}
                              title="Viber"
                              aria-label="Share on Viber"
                              className="w-8 h-8 rounded-lg bg-[#7360F2] text-white hover:opacity-90 flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer shadow-xs"
                            >
                              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                <path d="M19.78 4.22A11.02 11.02 0 0 0 12 .98C5.93.98 1 5.91 1 11.98c0 2.12.6 4.14 1.74 5.88L1.1 22.9l5.24-1.61a10.96 10.96 0 0 0 5.66 1.57c6.07 0 11-4.93 11-11 0-2.94-1.14-5.71-3.22-7.64zm-2.07 11.18c-.28.78-1.4 1.45-2.29 1.63-.61.12-1.41.22-4.08-.88-3.42-1.41-5.63-4.88-5.8-5.11-.17-.23-1.39-1.85-1.39-3.53 0-1.68.88-2.51 1.19-2.85.31-.34.68-.43.91-.43.23 0 .46 0 .66.01.21.01.49-.08.77.58.28.68.96 2.34 1.05 2.51.09.17.15.37.03.6-.12.23-.18.37-.35.58-.17.2-.36.45-.51.61-.17.17-.35.36-.15.7.2.34.89 1.46 1.91 2.37 1.31 1.17 2.42 1.53 2.76 1.7.34.17.54.14.74-.09.2-.23.86-1 1.09-1.34.23-.34.46-.28.77-.17.31.11 1.98.93 2.32 1.1.34.17.57.26.66.4.09.14.09.82-.19 1.6z"/>
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ------------------------------------------------------------------- */}
            {/* 2. HOW TO USE THIS CALCULATOR & WITH THE VIDEO GUIDE                */}
            {/* ------------------------------------------------------------------- */}
            <section id="civil-video-guide" className="space-y-10 pt-4">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800 shadow-2xs">
                  <Video className="w-3.5 h-3.5" />
                  <span>{isNp ? 'भिडियो गाइड र प्रयोग विधि' : 'Video Tutorial & Walkthrough'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {isNp ? 'क्याल्कुलेटर कसरी प्रयोग गर्ने र भिडियो निर्देशिका' : 'How to Use this Calculator & Video Guide'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
                  {isNp
                    ? 'तलको भिडियो ट्युटोरियल हेरेर र ४ सरल चरणहरू पछ्याएर आफ्नो तलब स्लिप, सञ्चय कोष र कर कट्टीको हिसाब बुझ्नुहोस्।'
                    : 'Watch the official video tutorial and follow the 4 simple steps below to understand your salary slip, grades, and deductions.'}
                </p>
              </div>

              {/* 1. EMBEDDED OFFICIAL YOUTUBE VIDEO GUIDE */}
              <div className="max-w-4xl mx-auto rounded-3xl bg-slate-950 text-white overflow-hidden shadow-2xl border border-slate-800 transition-all hover:border-slate-700">
                <div className="relative aspect-video w-full bg-black overflow-hidden">
                  <iframe
                    src="https://www.youtube.com/embed/UnSrBpLHXqs"
                    title="Nepal Government Civil Servant Salary Calculator Tutorial"
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>

              {/* 2. HOW TO USE THE CALCULATOR - 4 STEPS BELOW (AS REQUESTED) */}
              <div className="space-y-4 pt-2">
                <div className="text-center space-y-2 pb-2 flex flex-col items-center justify-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800">
                    <Lightbulb className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>{isNp ? 'चरणबद्ध कार्यप्रणाली' : 'Step-by-Step Walkthrough'}</span>
                  </div>
                  <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    {isNp ? 'क्याल्कुलेटर प्रयोग गर्ने ४ सरल चरणहरू' : '4 Simple Steps to Use the Calculator'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
                    {isNp ? 'क्रमशः तलका चरणहरू पूरा गरी आधिकारिक तलब स्लिप तयार गर्नुहोस्:' : 'Follow these 4 simple steps sequentially to compute your take-home pay:'}
                  </p>
                </div>

                {/* 4 Steps Cards Grid Below */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      step: '१',
                      stepEn: '1',
                      icon: Building2,
                      accentColor: 'border-blue-500 bg-blue-500',
                      badgeBg: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
                      titleNp: 'पद वा श्रेणी छान्नुहोस्',
                      titleEn: '1. Select Your Rank',
                      descNp: 'मुख्य सचिवदेखि श्रेणीविहीन कार्यालय सहयोगीसम्म आफ्नो पद ड्रपडाउनबाट छनोट गर्नुहोस्। सुरु तलब र अधिकतम ग्रेड स्वतः लोड हुन्छ।',
                      descEn: 'Select your official civil service level from Chief Secretary to Office Assistant. Base pay loads automatically.',
                    },
                    {
                      step: '२',
                      stepEn: '2',
                      icon: TrendingUp,
                      accentColor: 'border-emerald-500 bg-emerald-500',
                      badgeBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
                      titleNp: 'सञ्चित ग्रेड संख्या राख्नुहोस्',
                      titleEn: '2. Enter Completed Grades',
                      descNp: 'स्थायी सेवा वर्ष अनुसार प्राप्त वार्षिक ग्रेड संख्या प्रविष्ट गर्नुहोस् (अधिकतम पद अनुसार सीमित हुन्छ र १ दिनको दरले हिसाब हुन्छ)।',
                      descEn: 'Input accumulated service grades (bounded automatically by official rank limits and calculated per 1-day rate).',
                    },
                    {
                      step: '३',
                      stepEn: '3',
                      icon: MapPin,
                      accentColor: 'border-amber-500 bg-amber-500',
                      badgeBg: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
                      titleNp: 'स्थान र वैवाहिक स्थिति छान्नुहोस्',
                      titleEn: '3. Location & Marital Status',
                      descNp: 'सुगम वा दुर्गम क, ख, ग, घ वर्ग तथा १% सामाजिक सुरक्षा कर छुटका लागि वैवाहिक स्थिति (अविवाहित वा विवाहित) चयन गर्नुहोस्।',
                      descEn: 'Select geographic hardship category (A to D) and marital status for statutory tax bracket exemptions.',
                    },
                    {
                      step: '४',
                      stepEn: '4',
                      icon: Receipt,
                      accentColor: 'border-purple-500 bg-purple-500',
                      badgeBg: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300',
                      titleNp: 'तलब स्लिप र कट्टी हेर्नुहोस्',
                      titleEn: '4. Instant Pay Slip & Print',
                      descNp: 'सञ्चय कोष, सावधिक जीवन बीमा, कर कट्टी र सरकारले थप्ने १०% रकम सहितको पूर्ण स्लिप तुरुन्त हेर्नुहोस् वा प्रिन्ट गर्नुहोस्।',
                      descEn: 'Get instant itemized take-home pay, government matching retirement contributions, and formatted printable slip.',
                    },
                  ].map((s, idx) => {
                    const IconComp = s.icon;
                    return (
                      <div
                        key={idx}
                        className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 hover:border-blue-400 dark:hover:border-blue-600 transition-all flex flex-col justify-between group"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className={`px-2.5 py-1 rounded-lg font-black text-xs inline-flex items-center gap-1.5 ${s.badgeBg}`}>
                              <span>{isNp ? `चरण ${s.step}` : `Step ${s.stepEn}`}</span>
                            </span>
                            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center group-hover:scale-110 transition-transform">
                              <IconComp className="w-4 h-4" />
                            </div>
                          </div>

                          <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                            {isNp ? s.titleNp : s.titleEn}
                          </h4>

                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            {isNp ? s.descNp : s.descEn}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                          <span className="font-semibold">{isNp ? 'स्वचालित गणना' : 'Auto-computed'}</span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* ------------------------------------------------------------------- */}
            {/* 3. AND THEN THE TABLE (आधिकारिक तलबमान तालिका)                      */}
            {/* ------------------------------------------------------------------- */}
            <section id="civil-salary-table" className="space-y-6 pt-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
                    <FileSpreadsheet className="w-6 h-6 text-blue-600" />
                    <span>
                      {isNp
                        ? 'नेपाल सरकारको आधिकारिक निजामती तलबमान तालिका २०८३/२०८४'
                        : 'Official Nepal Civil Service Pay Scale Table 2083/2084'}
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {isNp
                      ? 'मुख्य सचिवदेखि कार्यालय सहयोगीसम्मको सुरु स्केल, ग्रेड दर, अधिकतम तलब र सरकारी सुविधाहरू'
                      : 'Starting basic scales, annual grade rates, maximum pay scales, and benefits for all ranks'}
                  </p>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={civilTableSearch}
                    onChange={(e) => setCivilTableSearch(e.target.value)}
                    placeholder={isNp ? 'पद वा श्रेणी खोज्नुहोस्...' : 'Search rank or level...'}
                    className="w-full pl-9 pr-4 py-2 rounded-xl text-xs sm:text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Table Container */}
              <div className="overflow-x-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-white font-extrabold border-b border-slate-200 dark:border-slate-700">
                      <th className="p-4 sm:p-5">{isNp ? 'दर्जा / पद' : 'Position / Rank'}</th>
                      <th className="p-4 sm:p-5">{isNp ? 'श्रेणी / स्तर' : 'Level / Class'}</th>
                      <th className="p-4 sm:p-5">{isNp ? 'प्रारम्भिक तलब' : 'Basic Pay'}</th>
                      <th className="p-4 sm:p-5">{isNp ? 'ग्रेड दर' : 'Grade Rate'}</th>
                      <th className="p-4 sm:p-5">{isNp ? 'अधिकतम तलब' : 'Max Scale'}</th>
                      <th className="p-4 sm:p-5">{isNp ? 'सकल अनुमानित' : 'Est. Gross'}</th>
                      <th className="p-4 sm:p-5">{isNp ? 'सुविधा तथा सवारी कोटा' : 'Perks & Vehicle'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredCivilTable.map((p) => (
                      <tr
                        key={p.id}
                        onClick={() => {
                          const idx = CIVIL_SERVICE_SALARIES.findIndex((item) => item.id === p.id);
                          if (idx !== -1) {
                            setCivilRankIndex(idx);
                            window.scrollTo({ top: 380, behavior: 'smooth' });
                            showToast(isNp ? `${getPositionTitle(p)} क्याल्कुलेटरमा लोड भयो` : `Loaded ${getPositionTitle(p)} into calculator`);
                          }
                        }}
                        className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
                      >
                        <td className="p-4 sm:p-5">
                          <div className="font-extrabold text-slate-900 dark:text-white">{getPositionTitle(p)}</div>
                          <div className="text-[11px] text-slate-400 font-medium">{isNp ? '' : p.titleEn}</div>
                        </td>
                        <td className="p-4 sm:p-5 font-semibold text-slate-600 dark:text-slate-300">
                          {getPositionRank(p)}
                        </td>
                        <td className="p-4 sm:p-5 font-bold text-emerald-600 dark:text-emerald-400">
                          {formatCurrency(p.basicSalaryNpr)}
                        </td>
                        <td className="p-4 sm:p-5 text-slate-500 font-medium">
                          {formatCurrency(p.gradeRateNpr)} ({formatNumber(p.maxGrades)} {isNp ? 'ग्रेड' : 'Grades'})
                        </td>
                        <td className="p-4 sm:p-5 font-bold text-slate-900 dark:text-white">
                          {formatCurrency(p.maxSalaryWithGradesNpr)}
                        </td>
                        <td className="p-4 sm:p-5 font-bold text-blue-600 dark:text-blue-400">
                          {formatCurrency(p.estimatedGrossNpr)}
                        </td>
                        <td className="p-4 sm:p-5 text-xs text-slate-500">
                          <span className="font-medium">{isNp ? (p.benefitsSummaryNp || p.equivalentRankNp) : (p.levelRankEn || p.notesNp)}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ------------------------------------------------------------------- */}
            {/* 4. AND THEN THE WHO IS THIS FOR SECTION                             */}
            {/* ------------------------------------------------------------------- */}
            <section id="civil-who-is-this-for" className="space-y-6 pt-4">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-xs font-bold border border-purple-200 dark:border-purple-800">
                  <Users className="w-3.5 h-3.5" />
                  <span>{isNp ? 'लक्षित वर्ग' : 'Target Audience'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {isNp ? 'यो क्याल्कुलेटर तथा निर्देशिका कसका लागि हो?' : 'Who is this Calculator & Guide For?'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
                  {isNp
                    ? 'लोक सेवा आयोग परीक्षार्थीदेखि बहालवाला कर्मचारी र लेखा प्रशासनसम्म सबैका लागि प्रमाणित स्रोत'
                    : 'A verified utility for Public Service Commission candidates, serving officers, and payroll teams.'}
                </p>
              </div>

              {/* 4 Persona Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    icon: GraduationCap,
                    color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60',
                    titleNp: 'लोक सेवा आयोग (PSC) परीक्षार्थीहरू',
                    titleEn: 'Lok Sewa Aayog (PSC) Aspirants',
                    descNp: 'शाखा अधिकृत, नायब सुब्बा र खरिदारको परीक्षा तयारी गरिरहेका युवाहरूलाई पदको सुरुवाती पारिश्रमिक, आर्थिक सुविधा र भविष्य बुझ्न।',
                    descEn: 'Candidates preparing for Officer, Subba, and Kharidar exams wanting clear insight into entry wages and career growth.',
                  },
                  {
                    icon: Briefcase,
                    color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60',
                    titleNp: 'बहालवाला निजामती कर्मचारीहरू',
                    titleEn: 'Serving Civil Servants',
                    descNp: 'आफ्नो सेवा वर्षको ग्रेड थप, महँगी भत्ता, दुर्गम भत्ता, बीमा कट्टी र मासिक खुद तलब (Take-home) सही भए/नभएको रुजु गर्न।',
                    descEn: 'Current government officers validating their annual grade increments, EPF matches, and net take-home salary calculations.',
                  },
                  {
                    icon: ShieldCheck,
                    color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/60',
                    titleNp: 'लेखा अधिकृत तथा पेरोल प्रशासन',
                    titleEn: 'Account & Payroll Officers',
                    descNp: 'सरकारी कार्यालयहरूमा कर्मचारीको मासिक तलब भुक्तानी, सञ्चय कोष (१०%), नागरिक लगानी कोष, र सामाजिक कर कट्टीको छिटो हिसाब निकाल्न।',
                    descEn: 'Government accounting teams processing monthly payroll, provident fund transfers, and progressive tax withholdings.',
                  },
                  {
                    icon: BookOpen,
                    color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/60',
                    titleNp: 'अनुसन्धानकर्ता तथा आम नागरिक',
                    titleEn: 'Researchers & Citizens',
                    descNp: 'सार्वजनिक कोषबाट राज्यका निजामती कर्मचारीहरूलाई जाने तलब, भत्ता र सुविधाको आधिकारिक, पारदर्शी र तथ्यपरक जानकारी लिन।',
                    descEn: 'Journalists, policy researchers, and citizens seeking verified transparency regarding public civil servant compensation.',
                  },
                ].map((persona, idx) => {
                  const Icon = persona.icon;
                  return (
                    <div
                      key={idx}
                      className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${persona.color}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <h4 className="font-extrabold text-base text-slate-900 dark:text-white leading-snug">
                          {isNp ? persona.titleNp : persona.titleEn}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {isNp ? persona.descNp : persona.descEn}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* ------------------------------------------------------------------- */}
            {/* 4. DEDICATED LEAVE BENEFITS SECTION (निजामती कर्मचारी बिदा सुविधा) */}
            {/* ------------------------------------------------------------------- */}
            <section id="civil-leave-benefits" className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8">
              <div className="text-center flex flex-col items-center border-b border-slate-100 dark:border-slate-800 pb-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800 mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{isNp ? 'निजामती सेवा नियमावली, २०५० (परिच्छेद ९)' : 'Civil Service Rules 2050 (Chapter 9)'}</span>
                </div>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center justify-center gap-2.5 text-center">
                  <span>📅</span>
                  <span>
                    {isNp
                      ? 'निजामती कर्मचारीको बिदा सुविधा तथा सम्पूर्ण नियमहरू'
                      : 'Civil Service Leave Quotas, Accumulation & Encashment Rules'}
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5 max-w-3xl mx-auto text-center leading-relaxed">
                  {isNp
                    ? 'निजामती सेवा ऐन, २०४९ तथा नियमावली, २०५० बमोजिम स्थायी निजामती कर्मचारीहरूले उपभोग गर्न पाउने ८ प्रकारका बिदाहरू, सञ्चित हुने सीमा र अवकाश हुँदा पाइने एकमुष्ठ नगद भुक्तानीको आधिकारिक विवरण।'
                    : 'Statutory leave entitlements across 8 official categories, accumulation rules, full-pay conditions, and retirement cash encashment policies for civil servants in Nepal.'}
                </p>
              </div>

              {/* 8 Leave Categories Interactive Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CIVIL_LEAVES.map((item, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 hover:border-blue-400 dark:hover:border-blue-600 transition-all shadow-2xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl">{item.icon}</span>
                        <span className="px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-xs font-black">
                          {isNp ? item.daysNp : item.daysEn}
                        </span>
                      </div>
                      <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                        {isNp ? item.nameNp : item.nameEn}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                        {item.nameNp === 'भैपरी आउने बिदा' && (isNp ? 'वर्षमा ६ दिन पाइने। आधा दिन पनि लिन सकिने। संचित हुँदैन।' : '6 days/yr, half-days allowed. Does not accumulate.')}
                        {item.nameNp === 'पर्व बिदा' && (isNp ? 'आफ्नो धर्म-संस्कृति अनुसार वर्षमा ६ दिन पाइने। संचित हुँदैन।' : '6 days/yr for cultural celebrations. Does not accumulate.')}
                        {item.nameNp === 'घर बिदा' && (isNp ? '१२ दिन काम गरेबापत १ दिनका दरले वर्षमा ३० दिन। अधिकतम १८० दिन संचित हुन्छ र अवकाशमा पूरै रकम पाइन्छ।' : '30 days/yr (1 day per 12 days worked). Max 180 days encashable at retirement.')}
                        {item.nameNp === 'बिरामी बिदा' && (isNp ? 'वर्षमा १२ दिन पूरा तलबसहित। यो बिदा जतिसुकै संचित हुन सक्छ र अवकाशमा सबै दिनको रकम भुक्तानी हुन्छ।' : '12 days/yr with full pay. Unlimited accumulation; encashed at retirement.')}
                        {item.nameNp === 'प्रसूति बिदा' && (isNp ? 'महिला कर्मचारीलाई सुत्केरी हुनु अघि वा पछि गरी ९८ दिन पूरै तलबसहित।' : '98 days fully paid before or after delivery for female civil servants.')}
                        {item.nameNp === 'प्रसूति स्याहार' && (isNp ? 'पुरुष कर्मचारीलाई पत्नी सुत्केरी हुँदा १५ दिन पूरा तलबसहित।' : '15 days fully paid paternity leave for male employees upon child delivery.')}
                        {item.nameNp === 'किरिया बिदा' && (isNp ? 'कुल धर्म अनुसार किरिया बस्नु पर्दा १५ दिन पूरा तलबसहित।' : '15 days mourning leave with full salary according to religious rites.')}
                        {item.nameNp === 'अध्ययन बिदा' && (isNp ? 'सेवा अवधिभरमा ३ वर्षसम्म सरकारी स्वीकृतिमा लिन सकिने।' : 'Up to 3 years throughout total tenure with official government approval.')}
                      </p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-slate-200/60 dark:border-slate-700/60 text-[11px] flex items-center justify-between text-slate-500 dark:text-slate-400 font-semibold">
                      <span>{isNp ? 'तलब:' : 'Salary:'} {item.nameNp === 'अध्ययन बिदा' ? (isNp ? 'सर्त अनुसार' : 'Conditional') : (isNp ? 'पूरा तलब' : 'Full Pay')}</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                        {item.nameNp === 'घर बिदा' || item.nameNp === 'बिरामी बिदा'
                          ? (isNp ? '💰 नगद भुक्तानी' : '💰 Cash Encashable')
                          : (isNp ? 'स्थायी सुविधा' : 'Statutory')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Explanatory Callout Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs sm:text-sm space-y-2">
                  <h4 className="font-extrabold text-amber-900 dark:text-amber-200 flex items-center gap-2 text-sm">
                    <span>💵</span>
                    <span>{isNp ? 'सञ्चित बिदाको नगद भुक्तानी (Leave Encashment on Retirement)' : 'Retirement Leave Encashment Rules'}</span>
                  </h4>
                  <p className="text-amber-800 dark:text-amber-300 leading-relaxed text-xs">
                    {isNp
                      ? 'निजामती कर्मचारी सेवाबाट अवकाश हुँदा (उमेरहद, राजीनामा वा पेन्सन) सञ्चित रहेको घर बिदा अधिकतम १८० दिन र बिरामी बिदा जति दिन सञ्चित छ, सबै दिनको अन्तिम खाइपाइ आएको मासिक तलबका आधारमा एकमुष्ठ नगद भुक्तानी पाउँछन्।'
                      : 'Upon retirement, employees receive lump-sum cash compensation for up to 180 days of accumulated Home Leave and all accumulated Sick Leave calculated at their final drawn basic salary rate.'}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm space-y-2">
                  <h4 className="font-extrabold text-emerald-900 dark:text-emerald-200 flex items-center gap-2 text-sm">
                    <span>📋</span>
                    <span>{isNp ? 'असाधारण र विशेष बिदा (Extraordinary Leave)' : 'Extraordinary & Special Leave Rules'}</span>
                  </h4>
                  <p className="text-emerald-800 dark:text-emerald-300 leading-relaxed text-xs">
                    {isNp
                      ? '५ वर्ष स्थायी सेवा पूरा गरेका कर्मचारीले सेवा अवधिभरमा एकै पटक वा पटक-पटक गरी बढीमा ३ वर्षसम्म बेतलबी असाधारण बिदा लिन सक्दछन्। यो बिदा अवधि पेन्सन वा बढुवा प्रयोजनका लागि सेवा अवधिमा गणना हुँदैन।'
                      : 'Civil servants with at least 5 years of permanent service can obtain up to 3 years of unpaid extraordinary leave. This period is not counted towards pension seniority.'}
                  </p>
                </div>
              </div>
            </section>

            {/* ------------------------------------------------------------------- */}
            {/* 5. AND THEN THE CONTENT SECTIONS (REF: SIKSHAKHUB.COM ARTICLE)      */}
            {/* ------------------------------------------------------------------- */}
            <section id="civil-content-guide" className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800 mb-2">
                  <FileText className="w-3.5 h-3.5" />
                  <span>{isNp ? 'आधिकारिक विश्लेषण तथा कानुन' : 'Statutory Reference Guide'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {isNp
                    ? 'नेपालमा निजामती कर्मचारी तलबमान: सम्पूर्ण नियम, भत्ता तथा कट्टी निर्देशिका'
                    : 'Civil Service Salary in Nepal: Comprehensive Rules & Deduction Guide'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {isNp
                    ? 'सिक्षाखूब (sikshakhub.com/nijamati-salary-in-nepal) सन्दर्भ सामग्री: निजामती सेवा ऐन तथा नियमावली अनुसारका तलब संरचना, भत्ता, र पेन्सन विधि'
                    : 'Authority guide referencing sikshakhub.com/nijamati-salary-in-nepal on civil service acts, allowances, and pensions.'}
                </p>
              </div>

              {/* Content Subsections */}
              <div className="space-y-8 text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                {/* 1. पृष्ठभूमि */}
                <div className="space-y-2.5">
                  <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 flex items-center justify-center text-xs font-bold">१</span>
                    <span>{isNp ? 'नेपालमा निजामती कर्मचारीको तलबमान २०८३/२०८४ को पृष्ठभूमि' : '1. Overview of Nepal Civil Service Pay Scales 2083/2084'}</span>
                  </h3>
                  <p>
                    {isNp
                      ? 'नेपाल सरकारले निजामती सेवा ऐन, २०४९ र निजामती सेवा नियमावली, २०५० को व्यवस्था बमोजिम आर्थिक वर्ष २०८३/२०८४ का लागि सम्पूर्ण राष्ट्रसेवक कर्मचारीहरूको तलबमान कार्यान्वयन गरेको छ। यस तलबमानले मुख्य सचिवदेखि श्रेणीविहीन कार्यालय सहयोगीसम्मका पदहरूको आधारभूत तलब, वार्षिक १ दिनको तलब बराबरको ग्रेड वृद्धि दर, र अनिवार्य सुविधाहरू तोकेको छ।'
                      : 'The Government of Nepal enforces public sector pay scales pursuant to the Civil Service Act 2049 and Civil Service Regulations 2050 for FY 2083/2084. These statutory scales govern basic pay, annual daily grade increases, and mandatory state allowances from the Chief Secretary down to Office Attendants.'}
                  </p>
                </div>

                {/* 2. तलबका मुख्य अङ्गहरू र हिसाब विधि */}
                <div className="space-y-3">
                  <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 flex items-center justify-center text-xs font-bold">२</span>
                    <span>{isNp ? 'तलबका मुख्य अङ्गहरू र हिसाब गर्ने सूत्रहरू' : '2. Key Salary Components & Calculation Formulas'}</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1.5">
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs">{isNp ? 'क. आधारभूत तलब (Basic Salary)' : 'A. Basic Salary'}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {isNp
                          ? 'यो पद अनुसार तोकिएको सुरुवाती स्केल हो। कर्मचारीको सञ्चय कोष, नागरिक लगानी कोष, र पेन्सन हिसाब यही रकमका आधारमा हुन्छ।'
                          : 'The core base pay specified per grade. EPF matching, CIT, and pension annuities are strictly computed on this base figure.'}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1.5">
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs">{isNp ? 'ख. ग्रेड वृद्धि दर (Grade Calculation)' : 'B. Seniority Grade Formula'}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {isNp
                          ? '१ वर्ष स्थायी सेवा पूरा भएपछि १ दिनको तलब बराबर (सुरु आधारभूत तलब ÷ ३०) को दरले ग्रेड रकम थपिन्छ।'
                          : 'One completed year of permanent service yields a daily rate grade (Starting Basic ÷ 30) added continuously up to maximum limits.'}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1.5">
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs">{isNp ? 'ग. महँगी भत्ता (Dearness Allowance)' : 'C. Dearness Allowance'}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {isNp
                          ? 'सबै तहका राष्ट्रसेवक निजामती कर्मचारीलाई समान रूपमा प्रति महिना रु ५,००० महँगी भत्ता उपलब्ध गराइन्छ।'
                          : 'A flat stipend of NPR 5,000 per month is awarded uniformly to all civil servants across all levels.'}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1.5">
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs">{isNp ? 'घ. पोशाक तथा चाडपर्व भत्ता (Annual Allowances)' : 'D. Annual Perks & Bonuses'}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {isNp
                          ? 'वार्षिक एकमुष्ट रु १०,००० पोशाक भत्ता र बडादशैँमा १ महिनाको पूरा आधारभूत तलब बराबर चाडपर्व खर्च पाइन्छ।'
                          : 'Employees receive NPR 10,000 annual dress allowance plus one full month of basic pay as Dashain festival allowance.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3. दुर्गम तथा स्थानीय भत्ता */}
                <div className="space-y-2.5">
                  <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 flex items-center justify-center text-xs font-bold">३</span>
                    <span>{isNp ? 'दुर्गम तथा स्थानीय भत्ताका दरहरू' : '3. Remote & Geographic Hardship Allowances'}</span>
                  </h3>
                  <p>
                    {isNp
                      ? 'नेपाल सरकारले दुर्गम क्षेत्रमा खटिने कर्मचारीहरूलाई भौगोलिक विकटताका आधारमा ५ वर्गमा वर्गीकरण गरेको छ: क वर्ग (अति दुर्गम) मा मासिक रु १०,०००; ख वर्ग (दुर्गम) मा रु ८,०८०; ग वर्ग (मध्यम दुर्गम) मा रु ६,०००; घ वर्ग (सामान्य दुर्गम) मा रु ४,०००; र ङ वर्गमा रु २,००० थप भत्ता उपलब्ध हुन्छ।'
                      : 'To incentivize service in rural districts, geographic hardship allowances are tiered across 5 categories: Category Ka (NPR 10,000/mo); Category Kha (NPR 8,080/mo); Category Ga (NPR 6,000/mo); Category Gha (NPR 4,000/mo); and Category Nga (NPR 2,000/mo).'}
                  </p>
                </div>

                {/* 4. अनिवार्य कट्टीहरू र सामाजिक सुरक्षा कर */}
                <div className="space-y-2.5">
                  <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 flex items-center justify-center text-xs font-bold">४</span>
                    <span>{isNp ? 'अनिवार्य कट्टीहरू र सामाजिक सुरक्षा कर नियम' : '4. Statutory Deductions & Progressive Tax Slabs'}</span>
                  </h3>
                  <p>
                    {isNp
                      ? 'सकल आम्दानीबाट कर्मचारी सञ्चय कोष (१०%), सावधिक जीवन बीमा (रु ४००), नागरिक लगानी कोष (ऐच्छिक) र सामाजिक सुरक्षा कर (१%) कट्टी हुन्छ। अविवाहितका लागि वार्षिक रु ५ लाख र विवाहितका लागि रु ६ लाख सम्मको आम्दानीमा १% मात्र सामाजिक कर लाग्दछ। सोभन्दा माथिको आम्दानीमा क्रमशः १०%, २०%, ३०%, ३६%, र ३९% आयकर स्ल्याब लागु हुन्छ।'
                      : 'From gross pay, 10% EPF, NPR 400 term insurance, CIT (optional), and 1% social security tax are withheld. Single individuals enjoy NPR 500,000 and couples enjoy NPR 600,000 basic exemption taxed at only 1%, after which progressive tax brackets apply.'}
                  </p>
                </div>

                {/* 5. पेन्सन तथा उपदानको आधार */}
                <div className="space-y-2.5">
                  <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 flex items-center justify-center text-xs font-bold">५</span>
                    <span>{isNp ? 'पेन्सन तथा उपदानको हिसाब विधि' : '5. Pension & Gratuity Calculation Basis'}</span>
                  </h3>
                  <p>
                    {isNp
                      ? '२०७५ साउन १ अघि स्थायी नियुक्ति भएका कर्मचारीहरूको पेन्सन सूत्र: (अन्तिम आधारभूत तलब × सेवा वर्ष) ÷ ५० हो। २०७५ साउन १ पछि नियुक्ति भएका नयाँ कर्मचारीहरू योगदानमा आधारित निवृत्तिभरण (Contributory Pension) ऐन अन्तर्गत समेटिएका छन्, जहाँ कर्मचारीको ६% कट्टी हुन्छ र सरकारले ६% थपेर कोष सञ्चालन गर्दछ।'
                      : 'Staff appointed prior to Shrawan 1, 2075 follow the defined-benefit pension formula: (Final Basic Salary × Total Service Years) ÷ 50. Staff appointed after Shrawan 1, 2075 fall under the Contributory Pension Scheme with a 6% matching retirement fund.'}
                  </p>
                </div>
              </div>
            </section>

            {/* ------------------------------------------------------------------- */}
            {/* 6. AND THEN THE FAQ SECTIONS (FULL WIDTH DESIGN)                    */}
            {/* ------------------------------------------------------------------- */}
            <section
              id="civil-faq"
              className="relative left-1/2 -translate-x-1/2 w-screen pt-16 pb-12 bg-gradient-to-b from-slate-100 via-slate-50 to-slate-100/80 dark:from-slate-900/90 dark:via-slate-950 dark:to-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 mb-0"
            >
              <div className="max-w-4xl mx-auto space-y-8">
                {/* Section Header */}
                <div className="text-center space-y-3">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800 shadow-2xs">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{isNp ? 'आधिकारिक प्रश्नोत्तर र नियम' : 'Official Civil Service Q&A'}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {isNp
                      ? 'निजामती सेवा तलब सम्बन्धी बारम्बार सोधिने प्रश्नहरू (FAQs)'
                      : 'Frequently Asked Questions on Civil Service Salaries'}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
                    {isNp
                      ? 'निजामती तलबमान २०८३/२०८४, ग्रेड हिसाब, दुर्गम भत्ता, सञ्चय कोष, सावधिक जीवन बीमा र पेन्सन सम्बन्धी आधिकारिक जानकारी।'
                      : 'Comprehensive official guidance on civil service pay tiers 2083/2084, seniority grade rates, EPF matches, hardship allowances, and tax exemptions.'}
                  </p>
                </div>

                {/* FAQ Category Filter Tabs */}
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                  {[
                    { id: 'all', labelNp: 'सबै प्रश्नहरू', labelEn: 'All Questions' },
                    { id: 'grades', labelNp: 'सुरु तलब र ग्रेड', labelEn: 'Salary & Grades' },
                    { id: 'allowance', labelNp: 'भत्ता र दशैं खर्च', labelEn: 'Allowances & Dashain' },
                    { id: 'deduction', labelNp: 'सञ्चय कोष र कर', labelEn: 'EPF & Deductions' },
                    { id: 'pension', labelNp: 'पेन्सन प्रणाली', labelEn: 'Pension System' },
                  ].map((tab) => {
                    const isActive = civilFaqCategory === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setCivilFaqCategory(tab.id as any);
                          setCivilOpenFaqIndex(0);
                        }}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-emerald-600 text-white shadow-xs scale-105'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        {isNp ? tab.labelNp : tab.labelEn}
                      </button>
                    );
                  })}
                </div>

                {/* Accordion List */}
                <div className="space-y-3.5">
                  {CIVIL_SERVICE_FAQS.filter((f) => civilFaqCategory === 'all' || f.category === civilFaqCategory).map((item, idx) => {
                    const isOpen = civilOpenFaqIndex === idx;
                    const questionText = isNp ? item.qNp : item.qEn;
                    const answerText = isNp ? item.aNp : item.aEn;
                    const highlightText = isNp ? item.highlightNp : item.highlightEn;

                    return (
                      <div
                        key={item.id || idx}
                        className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                          isOpen
                            ? 'border-emerald-400 dark:border-emerald-600 bg-white dark:bg-slate-900 shadow-md ring-1 ring-emerald-500/20'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 hover:border-slate-300 dark:hover:border-slate-700 shadow-2xs'
                        }`}
                      >
                        <button
                          onClick={() => setCivilOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full p-4.5 sm:p-5 text-left flex items-start sm:items-center justify-between gap-3 hover:bg-slate-50/50 dark:hover:bg-slate-900/60 transition-colors cursor-pointer"
                        >
                          <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                            {questionText}
                          </span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1 sm:mt-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 mt-1 sm:mt-0" />
                          )}
                        </button>

                        {isOpen && (
                          <div className="px-5 pb-5 pt-1 space-y-3 border-t border-slate-100 dark:border-slate-800/80 animate-in fade-in duration-150">
                            {/* Key Takeaway Pill */}
                            {highlightText && (
                              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-200 text-xs font-bold">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                <span>{highlightText}</span>
                              </div>
                            )}

                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                              {answerText}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Helpful Action Card at the bottom of FAQ */}
                <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                  <div className="space-y-1">
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                      {isNp ? 'आफ्नो पदको वास्तविक तलब स्लिप निकाल्न चाहनुहुन्छ?' : 'Want to compute the exact take-home pay for your rank?'}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {isNp
                        ? 'माथि रहेको निजामती क्याल्कुलेटर प्रयोग गरी १ सेकेन्डमै सम्पूर्ण कट्टीको हिसाब हेर्नुहोस्।'
                        : 'Use our free civil service calculator above to itemize all EPF matches, tax slabs, and festival bonus.'}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      document.getElementById('civil-calculator')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs inline-flex items-center gap-2 cursor-pointer transition-all shadow-md hover:shadow-lg shrink-0"
                  >
                    <Calculator className="w-4 h-4" />
                    <span>{isNp ? 'माथि क्याल्कुलेटर खोल्नुहोस्' : 'Open Calculator Above'}</span>
                  </button>
                </div>
              </div>
            </section>

            {/* ------------------------------------------------------------------- */}
            {/* INTERLINKING: OTHER PUBLIC SECTORS SALARY (COMPACT MINIMAL HEIGHT)  */}
            {/* ------------------------------------------------------------------- */}
            <section className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-base">💼</span>
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                    {isNp ? 'अन्य सरकारी तथा सार्वजनिक क्षेत्रको तलबमान हेर्नुहोस्:' : 'Explore Salaries in Other Public Sectors:'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleSwitchSpoke('overview')}
                  className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{isNp ? 'सबै क्षेत्र तुलना हब' : 'All Sectors Hub'}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-2.5">
                {[
                  {
                    spoke: 'teacher' as SalarySubSpoke,
                    icon: GraduationCap,
                    color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400',
                    border: 'hover:border-emerald-500',
                    titleNp: 'शिक्षक सेवा',
                    titleEn: 'Teacher Salary',
                    subNp: 'प्रावि, निमावि, मावि',
                    subEn: 'Primary to Sec',
                  },
                  {
                    spoke: 'army' as SalarySubSpoke,
                    icon: Shield,
                    color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400',
                    border: 'hover:border-amber-500',
                    titleNp: 'नेपाली सेना',
                    titleEn: 'Nepal Army',
                    subNp: 'सिपाही देखि जर्नेल',
                    subEn: 'Soldier to General',
                  },
                  {
                    spoke: 'police' as SalarySubSpoke,
                    icon: ShieldCheck,
                    color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-400',
                    border: 'hover:border-blue-500',
                    titleNp: 'नेपाल प्रहरी',
                    titleEn: 'Nepal Police',
                    subNp: 'जवान देखि आईजीपी',
                    subEn: 'Constable to IGP',
                  },
                  {
                    spoke: 'health' as SalarySubSpoke,
                    icon: HeartPulse,
                    color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/60 dark:text-rose-400',
                    border: 'hover:border-rose-500',
                    titleNp: 'स्वास्थ्य सेवा',
                    titleEn: 'Health Service',
                    subNp: 'अहेव देखि डाक्टर',
                    subEn: 'Staff to Doctor',
                  },
                  {
                    spoke: 'judiciary' as SalarySubSpoke,
                    icon: Scale,
                    color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/60 dark:text-purple-400',
                    border: 'hover:border-purple-500',
                    titleNp: 'न्याय सेवा',
                    titleEn: 'Judiciary',
                    subNp: 'इजलास अधिकृत र न्यायाधीश',
                    subEn: 'Officers & Judges',
                  },
                  {
                    spoke: 'vip' as SalarySubSpoke,
                    icon: Crown,
                    color: 'text-amber-700 bg-amber-100/70 dark:bg-amber-950/70 dark:text-amber-300',
                    border: 'hover:border-amber-500',
                    titleNp: 'जनप्रतिनिधि',
                    titleEn: 'VIP / Elected',
                    subNp: 'मेयर, मन्त्री, प्रधानमन्त्री',
                    subEn: 'Mayor to PM',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.spoke}
                      type="button"
                      onClick={() => handleSwitchSpoke(item.spoke)}
                      className={`p-2 sm:p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 hover:bg-white dark:hover:bg-slate-800 ${item.border} transition-all text-left flex items-center gap-2 sm:gap-2.5 cursor-pointer group shadow-2xs`}
                    >
                      <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 ${item.color} group-hover:scale-105 transition-transform`}>
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] sm:text-xs font-extrabold text-slate-900 dark:text-white truncate group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          {isNp ? item.titleNp : item.titleEn}
                        </p>
                        <p className="text-[9px] sm:text-[10px] text-slate-500 dark:text-slate-400 truncate leading-tight">
                          {isNp ? item.subNp : item.subEn}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* FLOATING MOBILE NET PAY BAR (VISIBLE ON SCROLL) */}
            {showMobileFloatingBar && (
              <div
                className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 shadow-[0_-4px_25px_rgba(0,0,0,0.12)] px-4 py-3 sm:px-6 lg:hidden flex items-center justify-between transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
              >
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                    {isNp ? 'हातमा आउने (NET PAY)' : 'Take-Home (NET PAY)'}
                  </span>
                  <span className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight tabular-nums">
                    रु. {civilCalcResult.netSalary.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleScrollToCalculator}
                  className="px-4 py-2.5 sm:px-5 sm:py-3 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-black text-xs sm:text-sm rounded-xl shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>{isNp ? 'विवरण हेर्नुहोस्' : 'View Breakdown'}</span>
                  <span className="text-sm font-black">↓</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* ======================================================================= */}
        {/* CASE 2: HUB OVERVIEW PAGE                                               */}
        {/* ======================================================================= */}
        {activeSpoke === 'overview' && (
          <>
            {/* Global Salary Calculator (Image 1) */}
            <section className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {isNp ? 'नेपाल सरकार तलब क्याल्कुलेटर' : 'Nepal Government & Public Salary Calculator'}
                </h2>
                <p className="text-sm sm:text-base font-semibold text-blue-600 dark:text-blue-400 max-w-2xl mx-auto">
                  {isNp
                    ? 'तपाईंको मासिक शुद्ध पारिश्रमिक, ग्रेड वृद्धि, कर र मानक भत्ताहरू सहितको सही हिसाब।'
                    : 'Accurate estimation of monthly net take-home salary with grade increments, taxes, and standard allowances.'}
                </p>
              </div>

              {/* Calculator Box */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm max-w-4xl mx-auto space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                  {/* Field 1: सेवा समूह */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {isNp ? 'सेवा समूह' : 'Service Group'}
                    </label>
                    <select
                      value={calcServiceGroup}
                      onChange={(e) => setCalcServiceGroup(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value="civil">{isNp ? 'निजामती सेवा' : 'Civil Service'}</option>
                      <option value="teacher">{isNp ? 'शिक्षा सेवा (शिक्षक)' : 'Education Service (Teachers)'}</option>
                      <option value="police">{isNp ? 'नेपाल प्रहरी' : 'Nepal Police'}</option>
                      <option value="army">{isNp ? 'नेपाल सेना' : 'Nepal Army'}</option>
                      <option value="health">{isNp ? 'स्वास्थ्य सेवा' : 'Health Service'}</option>
                      <option value="judiciary">{isNp ? 'न्याय सेवा' : 'Judicial Service'}</option>
                    </select>
                  </div>

                  {/* Field 2: तह / श्रेणी */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {isNp ? 'तह / श्रेणी' : 'Level / Rank'}
                    </label>
                    <select
                      value={calcSelectedRankIndex}
                      onChange={(e) => setCalcSelectedRankIndex(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer truncate"
                    >
                      {currentServicePositions.map((p, idx) => (
                        <option key={p.id} value={idx}>
                          {getPositionTitle(p)}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Field 3: ग्रेड वर्ष */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {isNp
                        ? `ग्रेड वर्ष (अधिकतम: ${formatNumber(selectedGlobalPosition.maxGrades)})`
                        : `Grade Years (MAX: ${selectedGlobalPosition.maxGrades})`}
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={selectedGlobalPosition.maxGrades}
                      value={calcGradeYears}
                      onChange={(e) => setCalcGradeYears(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Field 4: वैवाहिक स्थिति */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {isNp ? 'वैवाहिक स्थिति' : 'Marital Status'}
                    </label>
                    <select
                      value={calcMaritalStatus}
                      onChange={(e) => setCalcMaritalStatus(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value="unmarried">{isNp ? 'अविवाहित' : 'Unmarried / Single'}</option>
                      <option value="married">{isNp ? 'विवाहित' : 'Married'}</option>
                    </select>
                  </div>

                  {/* Field 5: स्थान भत्ता */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {isNp ? 'स्थान भत्ता' : 'Location / Remote Allowance'}
                    </label>
                    <select
                      value={calcLocationAllowance}
                      onChange={(e) => setCalcLocationAllowance(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value={0}>{isNp ? 'साधारण (काठमाडौँ / सुगम क्षेत्र)' : 'Standard (Kathmandu / Urban)'}</option>
                      <option value={4000}>{isNp ? 'दुर्गम (क वर्ग) - रु ४,०००' : 'Remote (Category A) - NPR 4,000'}</option>
                      <option value={3000}>{isNp ? 'दुर्गम (ख वर्ग) - रु ३,०००' : 'Remote (Category B) - NPR 3,000'}</option>
                      <option value={2000}>{isNp ? 'मध्यम दुर्गम - रु २,०००' : 'Moderate Remote - NPR 2,000'}</option>
                    </select>
                  </div>

                  {/* Field 6: गणना गर्नुहोस् Button */}
                  <div className="space-y-1.5 flex flex-col justify-end">
                    <button
                      onClick={() => setHasCalculated(true)}
                      className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer text-xs sm:text-sm active:scale-98"
                    >
                      <Calculator className="w-4 h-4" />
                      <span>{isNp ? 'हिसाब गर्नुहोस्' : 'Calculate Salary'}</span>
                    </button>
                  </div>
                </div>

                {/* Calculation Result Summary Table */}
                {hasCalculated && (
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-blue-50/70 dark:bg-blue-950/40 p-4 sm:p-5 rounded-2xl border border-blue-200/80 dark:border-blue-900/60">
                      <div>
                        <span className="text-[11px] font-bold text-blue-700 dark:text-blue-300 uppercase tracking-wider block">
                          {getPositionTitle(selectedGlobalPosition)} ({getPositionRank(selectedGlobalPosition)})
                        </span>
                        <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-0.5">
                          {isNp ? 'मासिक शुद्ध तलब:' : 'Monthly Net Take-Home:'}{' '}
                          <span className="text-blue-600 dark:text-blue-400">
                            {formatCurrency(globalCalcResult.netTakeHome)}
                          </span>
                        </div>
                      </div>

                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-3 py-1.5 rounded-xl border border-emerald-300 dark:border-emerald-800 self-start sm:self-auto">
                        {isNp ? 'सकल तलब:' : 'Gross Salary:'} {formatCurrency(globalCalcResult.gross)}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                        <span className="text-slate-400 block text-[11px]">{isNp ? 'सुरुवाती स्केल' : 'Starting Base'}</span>
                        <span className="font-extrabold text-slate-800 dark:text-slate-100 text-sm">
                          {formatCurrency(globalCalcResult.base)}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                        <span className="text-slate-400 block text-[11px]">
                          {isNp ? `ग्रेड रकम (${formatNumber(globalCalcResult.validGrades)} वर्ष)` : `Grade (${globalCalcResult.validGrades} Yrs)`}
                        </span>
                        <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">
                          +{formatCurrency(globalCalcResult.gradeAmount)}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                        <span className="text-slate-400 block text-[11px]">{isNp ? 'महँगी + स्थान भत्ता' : 'Dearness + Location'}</span>
                        <span className="font-extrabold text-slate-800 dark:text-slate-100 text-sm">
                          +{formatCurrency(globalCalcResult.dearness + globalCalcResult.location)}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                        <span className="text-slate-400 block text-[11px]">{isNp ? 'सञ्चय कोष (१०%) कट्टी' : 'EPF 10% Deduction'}</span>
                        <span className="font-extrabold text-red-500 text-sm">
                          -{formatCurrency(globalCalcResult.epf)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Categories Section */}
            <section className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {isNp ? 'सेवा समूह अनुसार हेर्नुहोस्' : 'Browse by Service Categories'}
                </h2>
                <button
                  onClick={() => handleSwitchSpoke('civil-service')}
                  className="text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                >
                  <span>{isNp ? 'सबै हेर्नुहोस्' : 'Explore All'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* 6 Category Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { id: 'civil-service' as SalarySubSpoke, titleNp: 'निजामती सेवा', titleEn: 'Civil Service', icon: Building2 },
                  { id: 'teacher' as SalarySubSpoke, titleNp: 'शिक्षा सेवा', titleEn: 'Education Service', icon: GraduationCap },
                  { id: 'police' as SalarySubSpoke, titleNp: 'नेपाल प्रहरी', titleEn: 'Nepal Police', icon: Shield },
                  { id: 'army' as SalarySubSpoke, titleNp: 'नेपाल सेना', titleEn: 'Nepal Army', icon: Award },
                  { id: 'health' as SalarySubSpoke, titleNp: 'स्वास्थ्य सेवा', titleEn: 'Health Service', icon: HeartPulse },
                  { id: 'judiciary' as SalarySubSpoke, titleNp: 'न्याय सेवा', titleEn: 'Judicial Service', icon: Scale },
                ].map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <div
                      key={cat.id}
                      onClick={() => handleSwitchSpoke(cat.id)}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center hover:shadow-md hover:border-blue-400 dark:hover:border-blue-500 transition-all cursor-pointer flex flex-col items-center justify-center gap-3 group"
                    >
                      <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform shadow-xs">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-extrabold text-sm text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {isNp ? cat.titleNp : cat.titleEn}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Popular Salary Scales */}
            <section className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {isNp ? 'लोकप्रिय तलब स्केलहरू' : 'Popular Official Pay Scales'}
                </h2>
                <button
                  onClick={() => handleSwitchSpoke('civil-service')}
                  className="text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                >
                  <span>{isNp ? 'सबै हेर्नुहोस्' : 'Explore All'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* 4 Popular Scale Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    titleNp: 'शाखा अधिकृत',
                    titleEn: 'Section Officer',
                    subtitleNp: 'निजामती सेवा • राजपत्राङ्कित तृतीय श्रेणी',
                    subtitleEn: 'Civil Service • Gazetted 3rd Class',
                    baseNpr: 43688,
                    service: 'civil' as const,
                  },
                  {
                    titleNp: 'प्रहरी निरीक्षक',
                    titleEn: 'Police Inspector',
                    subtitleNp: 'नेपाल प्रहरी • अधिकृत स्तर',
                    subtitleEn: 'Nepal Police • Officer Rank',
                    baseNpr: 43688,
                    service: 'police' as const,
                  },
                  {
                    titleNp: 'नायव सुब्बा',
                    titleEn: 'Nayab Subba',
                    subtitleNp: 'निजामती सेवा • राजपत्र अनङ्कित प्रथम',
                    subtitleEn: 'Civil Service • Non-Gazetted 1st Class',
                    baseNpr: 34730,
                    service: 'civil' as const,
                  },
                  {
                    titleNp: 'माध्यमिक तह शिक्षक',
                    titleEn: 'Secondary Level Teacher',
                    subtitleNp: 'शिक्षा सेवा • तृतीय श्रेणी',
                    subtitleEn: 'Education Service • 3rd Class',
                    baseNpr: 43688,
                    service: 'teacher' as const,
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setCalcServiceGroup(item.service);
                      window.scrollTo({ top: 380, behavior: 'smooth' });
                    }}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 hover:shadow-md hover:border-blue-400 dark:hover:border-blue-500 transition-all flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center shrink-0 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/60 group-hover:text-blue-600 transition-colors">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-base text-slate-900 dark:text-white leading-snug">
                          {isNp ? item.titleNp : item.titleEn}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {isNp ? item.subtitleNp : item.subtitleEn}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-base sm:text-lg font-black text-blue-600 dark:text-blue-400 block">
                        {formatCurrency(item.baseNpr)}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">
                        {isNp ? 'सुरुवात स्केल' : 'Starting Scale'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Comparison Calculator */}
            <section className="space-y-6 pt-4">
              <div className="text-center space-y-1">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {isNp ? 'तलब तुलना क्याल्कुलेटर' : 'Salary Comparison Calculator'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {isNp ? 'समान वा फरक पदहरू छनोट गरी खुद पारिश्रमिकको अन्तर हेर्नुहोस्' : 'Select any two positions to compare starting base pay and net earnings'}
                </p>
              </div>

              {/* Comparison Capsule Container */}
              <div className="max-w-4xl mx-auto space-y-4">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full sm:rounded-3xl p-4 sm:p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
                  {/* Left Selector (Position A) */}
                  <div className="flex-1 w-full flex items-center gap-3 px-3">
                    <User className="w-5 h-5 text-blue-600 shrink-0" />
                    <div className="flex-1">
                      <select
                        value={compPosAId}
                        onChange={(e) => setCompPosAId(e.target.value)}
                        className="w-full bg-transparent font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none cursor-pointer"
                      >
                        {COMPARISON_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id} className="dark:bg-slate-900 text-slate-900 dark:text-white">
                            {isNp ? opt.nameNp : opt.nameEn}
                          </option>
                        ))}
                      </select>
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400 block mt-0.5">
                        {formatCurrency(compOptionA.netSalary)}{' '}
                        <span className="text-slate-400 font-normal">{isNp ? 'शुद्ध तलब' : 'Net Salary'}</span>
                      </span>
                    </div>
                  </div>

                  {/* Circular Swap Button */}
                  <button
                    onClick={handleSwapComparison}
                    title={isNp ? 'तुलना साट्नुहोस्' : 'Swap Comparison'}
                    className="w-11 h-11 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-md transition-all cursor-pointer shrink-0 active:scale-95 hover:scale-105"
                  >
                    <ArrowUpDown className="w-5 h-5" />
                  </button>

                  {/* Right Selector (Position B) */}
                  <div className="flex-1 w-full flex items-center gap-3 px-3">
                    <User className="w-5 h-5 text-blue-600 shrink-0" />
                    <div className="flex-1">
                      <select
                        value={compPosBId}
                        onChange={(e) => setCompPosBId(e.target.value)}
                        className="w-full bg-transparent font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none cursor-pointer"
                      >
                        {COMPARISON_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id} className="dark:bg-slate-900 text-slate-900 dark:text-white">
                            {isNp ? opt.nameNp : opt.nameEn}
                          </option>
                        ))}
                      </select>
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400 block mt-0.5">
                        {formatCurrency(compOptionB.netSalary)}{' '}
                        <span className="text-slate-400 font-normal">{isNp ? 'शुद्ध तलब' : 'Net Salary'}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Difference Pill Badge */}
                <div className="text-center space-y-2">
                  <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm font-bold border border-emerald-200 dark:border-emerald-800 shadow-xs">
                    <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>
                      {isNp
                        ? `फरक: ${formatCurrency(comparisonDifference.diff)} बढी`
                        : `Difference: ${formatCurrency(comparisonDifference.diff)} more`}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 italic text-center">
                    {isNp
                      ? 'यो तुलना सुरुवाती तलबमा आधारित छ। ग्रेड र भत्ताले यो परिवर्तन हुन सक्छ।'
                      : 'This comparison is based on initial starting pay. Seniority grades and allowances will vary actual net salary.'}
                  </p>
                </div>
              </div>
            </section>

            {/* Popular VIP Salaries */}
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
                    <Crown className="w-6 h-6 text-amber-500" />
                    <span>
                      {isNp
                        ? 'नेपालका विशिष्ट पद तथा पदाधिकारीहरूको तलब'
                        : 'Official Remuneration of Key VIPs & Elected Dignitaries'}
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {isNp
                      ? 'राष्ट्रपति, प्रधानमन्त्री, मन्त्री, सांसद, मेयर र वडा अध्यक्षको मासिक सुविधा र पारिश्रमिक'
                      : 'Monthly salary, vehicle facilities, and legal allowances for high constitutional & elected roles'}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
                  {[
                    { id: 'all', labelNp: 'सबै', labelEn: 'All' },
                    { id: 'national_executive', labelNp: 'सरकार / मन्त्रिपरिषद्', labelEn: 'Executive / Cabinet' },
                    { id: 'local_government', labelNp: 'मेयर / वडा अध्यक्ष', labelEn: 'Mayors & Ward Chiefs' },
                    { id: 'parliament', labelNp: 'सांसद', labelEn: 'Parliament (MPs)' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setSelectedVipCategory(f.id as any)}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
                        selectedVipCategory === f.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      {isNp ? f.labelNp : f.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* VIP Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredVips.map((item) => (
                  <div
                    key={item.id}
                    className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                          {isNp ? item.categoryLabelNp : item.categoryLabelEn}
                        </span>
                        <span className="text-[11px] text-slate-400 font-medium">
                          {isNp ? 'मासिक पारिश्रमिक' : 'Monthly Salary'}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-2 leading-snug">
                        {isNp ? item.titleNp : item.titleEn}
                      </h3>

                      <div className="mt-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 flex items-baseline justify-between">
                        <span className="text-xs text-slate-500 font-bold">
                          {isNp ? 'आधारभूत तलब / सुविधा:' : 'Base Pay / Facility:'}
                        </span>
                        <div className="text-right">
                          <span className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400">
                            {formatCurrency(item.monthlySalaryNpr)}
                          </span>
                          <span className="text-[10px] text-slate-400 block font-medium">
                            {isNp ? 'प्रति महिना' : 'Per Month'}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                        <div className="font-bold text-slate-800 dark:text-slate-200">
                          {isNp ? 'थप सुविधा तथा भत्ता:' : 'Key Perks & Facilities:'}
                        </div>
                        <ul className="space-y-1 pl-1">
                          {(isNp ? item.keyPerksNp : item.keyPerksEn).map((p, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                              <span className="leading-relaxed">{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                      <span className="truncate">{isNp ? item.legalBasisNp : item.legalBasisEn}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Basic Salary Provisions */}
            <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-emerald-600" />
                  <span>
                    {isNp
                      ? 'नेपालमा न्यूनतम आधारभूत तलब तथा कानुनी व्यवस्था'
                      : 'Statutory Basic Salary & Minimum Wage in Nepal'}
                  </span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {isNp
                    ? 'श्रम मन्त्रालयको राष्ट्रिय न्यूनतम पारिश्रमिक, सरकारी सुरुवाती स्केल र अनिवार्य सुविधा'
                    : 'Ministry of Labour national minimum wage, entry public service scales, and mandatory benefits'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 space-y-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-extrabold text-xs flex items-center justify-center">
                    {formatNumber(1)}
                  </div>
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {isNp ? 'राष्ट्रिय न्यूनतम तलब (श्रम मन्त्रालय)' : 'National Minimum Wage (Labour Act)'}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isNp ? (
                      <>
                        श्रम, रोजगार तथा सामाजिक सुरक्षा मन्त्रालयद्वारा राजपत्रमा प्रकाशित सूचना अनुसार चिया बगान बाहेक सम्पूर्ण श्रमिकको न्यूनतम मासिक पारिश्रमिक <strong>रु १७,३००</strong> (आधारभूत तलब रु १०,८२० + महँगी भत्ता रु ६,४८०) तोकिएको छ।
                      </>
                    ) : (
                      <>
                        As gazetted by the Ministry of Labour, the statutory national minimum wage outside tea estates is <strong>NPR 17,300/mo</strong> (Basic pay NPR 10,820 + Dearness NPR 6,480). Hourly wage is NPR 89.
                      </>
                    )}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-800/60 space-y-2">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-extrabold text-xs flex items-center justify-center">
                    {formatNumber(2)}
                  </div>
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {isNp ? 'सरकारी न्यूनतम सुरुवाती तलब' : 'Government Entry Minimum Basic Scale'}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isNp ? (
                      <>
                        नेपाल सरकार मातहत निजामती, सेना, र प्रहरी सेवामा श्रेणीविहीन (कार्यालय सहयोगी/सिपाही) को सुरुवाती आधारभूत तलब <strong>रु २४,७०२</strong> रहेको छ। यसमा मासिक रु २,००० महँगी भत्ता र पोसाक भत्ता थप हुन्छ।
                      </>
                    ) : (
                      <>
                        For unclassified entry personnel (office attendants, army soldiers, constables), the starting basic scale is <strong>NPR 24,702/mo</strong>, accompanied by an NPR 2,000 monthly dearness grant.
                      </>
                    )}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200/80 dark:border-purple-800/60 space-y-2">
                  <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-extrabold text-xs flex items-center justify-center">
                    {formatNumber(3)}
                  </div>
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {isNp ? 'सञ्चय कोष (१०%) र चाडपर्व सुविधा' : 'Provident Fund (10%) & Dashain Bonus'}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isNp ? (
                      <>
                        सबै सरकारी तथा संगठित संस्थाका कर्मचारीलाई मासिक आधारभूत तलबबाट १०% सञ्चय कोष कट्टी गरी सोही बराबर नियोक्ताले थपिदिन्छन्। साथै बडादशैँमा १ महिनाको पूरा आधारभूत तलब बराबर चाडपर्व खर्च उपलब्ध हुन्छ।
                      </>
                    ) : (
                      <>
                        Formal public and private workers contribute 10% to the Provident Fund (matched equally by employer). In addition, one month of full basic pay is granted annually as Dashain festival bonus.
                      </>
                    )}
                  </p>
                </div>
              </div>
            </section>

            {/* Cross-Sector Matrix */}
            <section className="space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                  <span>
                    {isNp
                      ? 'क्षेत्रगत तुलनात्मक तलब तालिका'
                      : 'Cross-Sector Comparative Pay Scale Matrix'}
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {isNp
                    ? 'समान मर्यादा र तहका पदहरू (निजामती, सेना, प्रहरी, शिक्षक) बीचको बेसिक स्केल तुलना'
                    : 'Direct pay scale comparison across equivalent ranks in Civil Service, Army, Police, and Teachers'}
                </p>
              </div>

              <div className="overflow-x-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-white font-extrabold border-b border-slate-200 dark:border-slate-700">
                      <th className="p-4 sm:p-5">{isNp ? 'मर्यादा / तह' : 'Equivalent Rank / Level'}</th>
                      <th className="p-4 sm:p-5">{isNp ? 'निजामती सेवा' : 'Civil Service'}</th>
                      <th className="p-4 sm:p-5">{isNp ? 'नेपाली सेना' : 'Nepal Army'}</th>
                      <th className="p-4 sm:p-5">{isNp ? 'नेपाल प्रहरी' : 'Nepal Police'}</th>
                      <th className="p-4 sm:p-5">{isNp ? 'शिक्षक सेवा' : 'Education (Teachers)'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {CROSS_SECTOR_COMPARISON.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="p-4 sm:p-5 font-bold text-slate-900 dark:text-white">
                          {isNp ? (row.equivalentLevelNp || row.equivalentLevel) : (row.equivalentLevelEn || row.equivalentLevel)}
                        </td>
                        <td className="p-4 sm:p-5">
                          <div className="font-semibold text-slate-800 dark:text-slate-200">
                            {isNp ? row.civilService.titleNp : (row.civilService.titleEn || row.civilService.titleNp)}
                          </div>
                          <div className="text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                            {formatCurrency(row.civilService.basicSalary)}
                          </div>
                        </td>
                        <td className="p-4 sm:p-5">
                          <div className="font-semibold text-slate-800 dark:text-slate-200">
                            {isNp ? row.nepalArmy.titleNp : (row.nepalArmy.titleEn || row.nepalArmy.titleNp)}
                          </div>
                          <div className="text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                            {formatCurrency(row.nepalArmy.basicSalary)}
                          </div>
                        </td>
                        <td className="p-4 sm:p-5">
                          <div className="font-semibold text-slate-800 dark:text-slate-200">
                            {isNp ? row.nepalPolice.titleNp : (row.nepalPolice.titleEn || row.nepalPolice.titleNp)}
                          </div>
                          <div className="text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                            {formatCurrency(row.nepalPolice.basicSalary)}
                          </div>
                        </td>
                        <td className="p-4 sm:p-5">
                          <div className="font-semibold text-slate-800 dark:text-slate-200">
                            {isNp ? row.teachers.titleNp : (row.teachers.titleEn || row.teachers.titleNp)}
                          </div>
                          <div className="text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                            {formatCurrency(row.teachers.basicSalary)}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {/* ======================================================================= */}
        {/* CASE 1B: DEDICATED NEPAL ARMY SPOKE PAGE                                */}
        {/* ======================================================================= */}
        {activeSpoke === 'army' && (
          <ArmySalarySection
            language={language}
            onNavigate={onNavigate}
            onSwitchSpoke={handleSwitchSpoke}
            onCopy={(text) => {
              if (typeof window !== 'undefined') {
                navigator.clipboard.writeText(text);
                showToast(isNp ? 'विवरण कपी भयो!' : 'Details copied to clipboard!');
              }
            }}
            showMobileFloatingBar={showMobileFloatingBar}
          />
        )}

        {/* ======================================================================= */}
        {/* CASE 1C: DEDICATED NEPAL POLICE SPOKE PAGE                              */}
        {/* ======================================================================= */}
        {activeSpoke === 'police' && (
          <PoliceSalarySection
            language={language}
            onNavigate={onNavigate}
            onSwitchSpoke={handleSwitchSpoke}
            onCopy={(text) => {
              if (typeof window !== 'undefined') {
                navigator.clipboard.writeText(text);
                showToast(isNp ? 'विवरण कपी भयो!' : 'Details copied to clipboard!');
              }
            }}
            showMobileFloatingBar={showMobileFloatingBar}
          />
        )}

        {/* ======================================================================= */}
        {/* CASE 1D: DEDICATED NEPAL TEACHER SPOKE PAGE                             */}
        {/* ======================================================================= */}
        {activeSpoke === 'teacher' && (
          <TeacherSalarySection
            language={language}
            onNavigate={onNavigate}
            onSwitchSpoke={handleSwitchSpoke}
            onCopy={(text) => {
              if (typeof window !== 'undefined') {
                navigator.clipboard.writeText(text);
                showToast(isNp ? 'विवरण कपी भयो!' : 'Details copied to clipboard!');
              }
            }}
            showMobileFloatingBar={showMobileFloatingBar}
          />
        )}

        {/* ======================================================================= */}
        {/* CASE 1E: DEDICATED HEALTH SERVICE SPOKE PAGE                            */}
        {/* ======================================================================= */}
        {activeSpoke === 'health' && (
          <HealthSalarySection
            language={language}
            onNavigate={onNavigate}
            onSwitchSpoke={handleSwitchSpoke}
            onCopy={(text) => {
              if (typeof window !== 'undefined') {
                navigator.clipboard.writeText(text);
                showToast(isNp ? 'विवरण कपी भयो!' : 'Details copied to clipboard!');
              }
            }}
            showMobileFloatingBar={showMobileFloatingBar}
          />
        )}

        {/* ======================================================================= */}
        {/* CASE 1F: DEDICATED JUDICIAL SERVICE SPOKE PAGE                          */}
        {/* ======================================================================= */}
        {activeSpoke === 'judiciary' && (
          <JudiciarySalarySection
            language={language}
            onNavigate={onNavigate}
            onSwitchSpoke={handleSwitchSpoke}
            onCopy={(text) => {
              if (typeof window !== 'undefined') {
                navigator.clipboard.writeText(text);
                showToast(isNp ? 'विवरण कपी भयो!' : 'Details copied to clipboard!');
              }
            }}
            showMobileFloatingBar={showMobileFloatingBar}
          />
        )}

        {/* ======================================================================= */}
        {/* CASE 3: VIP SPOKE VIEW                                                  */}
        {/* ======================================================================= */}
        {activeSpoke === 'vip' && (
          <section className="space-y-8 animate-in fade-in duration-150">
            {/* Top Spoke Banner & Back Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-extrabold border border-blue-200 dark:border-blue-800">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isNp ? 'समर्पित श्रेणी पृष्ठ' : 'Dedicated Category Page'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                  {isNp ? 'नेपालका उच्च पदाधिकारी तथा जनप्रतिनिधिको पारिश्रमिक' : 'Official Salaries of Top VIPs & Elected Dignitaries'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {isNp
                    ? 'नेपाल सरकारको आधिकारिक राजपत्र बमोजिमका तहगत स्केल, ग्रेड वृद्धि दर, महँगी भत्ता र खुद तलब।'
                    : 'Official gazetted grade levels, increment rates, dearness allowances, and estimated net salaries.'}
                </p>
              </div>

              <button
                onClick={() => handleSwitchSpoke('overview')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-50 dark:bg-slate-800 hover:bg-blue-100 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-extrabold transition-all cursor-pointer shrink-0 border border-blue-200 dark:border-slate-700 shadow-xs"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{isNp ? 'समग्र Salary in Nepal हबमा फर्कनुहोस्' : 'Return to Salary in Nepal Hub'}</span>
              </button>
            </div>

            {/* Spoke Quick Interactive Calculator */}
            {activeSpokePosition && spokeCalcResult && (
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-xl space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold text-blue-300 uppercase tracking-wider block">
                      {isNp ? 'द्रुत क्याल्कुलेटर' : 'Quick Calculator'}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black mt-1">
                      {isNp
                        ? `${getPositionTitle(activeSpokePosition)} को खुद तलब हिसाब`
                        : `Net Salary Calculator for ${getPositionTitle(activeSpokePosition)}`}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <select
                      value={spokeCalcRankIndex}
                      onChange={(e) => setSpokeCalcRankIndex(Number(e.target.value))}
                      className="px-4 py-2.5 rounded-xl bg-white/10 text-white font-bold text-xs sm:text-sm border border-white/20 focus:outline-none cursor-pointer"
                    >
                      {spokeDataList.map((p, idx) => (
                        <option key={p.id} value={idx} className="bg-slate-900 text-white">
                          {getPositionTitle(p)}
                        </option>
                      ))}
                    </select>

                    <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-xl border border-white/20 text-xs">
                      <span>{isNp ? 'ग्रेड वर्ष:' : 'Grades:'}</span>
                      <input
                        type="number"
                        min={0}
                        max={activeSpokePosition.maxGrades}
                        value={spokeCalcGrades}
                        onChange={(e) => setSpokeCalcGrades(Math.max(0, Number(e.target.value)))}
                        className="w-12 px-2 py-1 rounded bg-white text-slate-900 font-black text-center"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10 text-xs">
                  <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md">
                    <span className="text-blue-200 block text-[11px]">
                      {isNp ? 'सुरुवाती आधारभूत तलब' : 'Starting Base Pay'}
                    </span>
                    <span className="text-lg sm:text-xl font-black">
                      {formatCurrency(spokeCalcResult.base)}
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md">
                    <span className="text-blue-200 block text-[11px]">
                      {isNp ? `ग्रेड थप (${formatNumber(spokeCalcGrades)} वर्ष)` : `Grade Add (${spokeCalcGrades} Yrs)`}
                    </span>
                    <span className="text-lg sm:text-xl font-black text-emerald-300">
                      +{formatCurrency(spokeCalcResult.gradeAmount)}
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md">
                    <span className="text-blue-200 block text-[11px]">
                      {isNp ? 'सकल तलब (भत्ता सहित)' : 'Gross Pay (with Dearness)'}
                    </span>
                    <span className="text-lg sm:text-xl font-black">
                      {formatCurrency(spokeCalcResult.gross)}
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 backdrop-blur-md">
                    <span className="text-emerald-200 block text-[11px]">
                      {isNp ? 'मासिक शुद्ध तलब' : 'Monthly Net Take-Home'}
                    </span>
                    <span className="text-lg sm:text-xl font-black text-emerald-300">
                      {formatCurrency(spokeCalcResult.net)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Official Complete Table for the Spoke */}
            <div className="overflow-x-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-white font-extrabold border-b border-slate-200 dark:border-slate-700">
                    <th className="p-4 sm:p-5">{isNp ? 'दर्जा / पद' : 'Position / Rank'}</th>
                    <th className="p-4 sm:p-5">{isNp ? 'श्रेणी / स्तर' : 'Level / Class'}</th>
                    <th className="p-4 sm:p-5">{isNp ? 'प्रारम्भिक तलब' : 'Basic Pay'}</th>
                    <th className="p-4 sm:p-5">{isNp ? 'ग्रेड दर' : 'Grade Rate'}</th>
                    <th className="p-4 sm:p-5">{isNp ? 'अधिकतम तलब' : 'Max Scale'}</th>
                    <th className="p-4 sm:p-5">{isNp ? 'सकल अनुमानित' : 'Est. Gross'}</th>
                    <th className="p-4 sm:p-5">{isNp ? 'सुविधा तथा समानता' : 'Equivalent / Benefits'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredSpokePositions.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="p-4 sm:p-5">
                        <div className="font-extrabold text-slate-900 dark:text-white">{getPositionTitle(p)}</div>
                        <div className="text-[11px] text-slate-400 font-medium">{isNp ? '' : p.levelRankEn}</div>
                      </td>
                      <td className="p-4 sm:p-5 font-semibold text-slate-600 dark:text-slate-300">
                        {getPositionRank(p)}
                      </td>
                      <td className="p-4 sm:p-5 font-bold text-emerald-600 dark:text-emerald-400">
                        {formatCurrency(p.basicSalaryNpr)}
                      </td>
                      <td className="p-4 sm:p-5 text-slate-500 font-medium">
                        {formatCurrency(p.gradeRateNpr)} ({formatNumber(p.maxGrades)} {isNp ? 'ग्रेड' : 'Grades'})
                      </td>
                      <td className="p-4 sm:p-5 font-bold text-slate-900 dark:text-white">
                        {formatCurrency(p.maxSalaryWithGradesNpr)}
                      </td>
                      <td className="p-4 sm:p-5 font-bold text-blue-600 dark:text-blue-400">
                        {formatCurrency(p.estimatedGrossNpr)}
                      </td>
                      <td className="p-4 sm:p-5 text-xs text-slate-500">
                        <span className="font-medium">
                          {isNp
                            ? (p.equivalentRankNp || p.benefitsSummaryNp)
                            : (p.levelRankEn || p.benefitsSummaryNp)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      {/* ========================================================================= */}
      {/* HUB OVERVIEW GLOBAL FAQS (FULL WIDTH DESIGN)                              */}
      {/* ========================================================================= */}
      {activeSpoke === 'overview' && (
        <section className="w-full py-16 bg-slate-100/70 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4 text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center justify-center sm:justify-start gap-2.5">
                <HelpCircle className="w-6 h-6 text-emerald-600" />
                <span>
                  {isNp
                    ? 'प्रायः सोधिने प्रश्नहरू'
                    : 'Frequently Asked Questions (Salary in Nepal FAQs)'}
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                {isNp
                  ? 'नेपालको तलबमान, भत्ता, सञ्चय कोष र करसम्बन्धी महत्त्वपूर्ण प्रश्नोत्तरहरू'
                  : 'Key questions & verified answers regarding Nepal pay scales, allowances, EPF, and salary tax'}
              </p>
            </div>

            <div className="space-y-3">
              {SALARY_IN_NEPAL_FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                const questionText = isNp ? item.qNp : item.qEn;
                const answerText = isNp ? item.aNp : item.aEn;

                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden shadow-2xs transition-colors"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full p-4.5 sm:p-5 text-left flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {questionText}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="p-4.5 sm:p-5 bg-slate-50/50 dark:bg-slate-900/60 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 animate-in fade-in duration-150">
                        {answerText}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 7. GLOBAL FOOTER CTA SECTION (FULL WIDTH DESIGN)                          */}
      {/* ========================================================================= */}
      <section className="w-full py-16 bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {activeSpoke === 'civil-service' ? (
            <>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {isNp
                  ? 'निजामती कर्मचारी तलब क्याल्कुलेटर तथा सेवा सुविधा'
                  : 'Nepal Civil Service Salary & Allowances Calculator'}
              </h2>
              <p className="text-emerald-100 text-base max-w-2xl mx-auto leading-relaxed">
                {isNp
                  ? 'मुख्य सचिवदेखि कार्यालय सहयोगीसम्म सबै ३७ पदको आधारभूत तलब, ग्रेड, महँगी र दुर्गम भत्ता, सञ्चय कोष, सावधिक जीवन बीमा र कर कट्टी सहितको आधिकारिक खुद तलब तुरुन्त निकाल्नुहोस्।'
                  : 'Calculate official base salary, seniority grade increments, hardship and dearness allowances, EPF matches, insurance, and net take-home pay for all 37 civil service positions in Nepal.'}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <button
                  onClick={() => {
                    const el = document.getElementById('civil-calculator');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-emerald-900 font-extrabold hover:bg-emerald-50 transition-all shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer text-sm inline-flex items-center justify-center gap-2"
                >
                  <Calculator className="w-4 h-4 text-emerald-700" />
                  <span>{isNp ? 'निजामती क्याल्कुलेटरमा हिसाब गर्नुहोस्' : 'Calculate Civil Service Salary'}</span>
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById('civil-salary-table');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-700/60 hover:bg-emerald-700 text-white font-bold transition-all border border-emerald-500/40 cursor-pointer text-sm inline-flex items-center justify-center gap-2"
                >
                  <Building2 className="w-4 h-4 text-emerald-300" />
                  <span>{isNp ? 'सबै ३७ पदको तलबमान तालिका हेर्नुहोस्' : 'View Official 37 Positions Table'}</span>
                </button>
              </div>
            </>
          ) : activeSpoke === 'army' ? (
            <>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {isNp
                  ? 'नेपाली सेना तलब क्याल्कुलेटर तथा रासन सुविधा'
                  : 'Nepal Army Salary & Ration Calculator'}
              </h2>
              <p className="text-amber-100 text-base max-w-2xl mx-auto leading-relaxed">
                {isNp
                  ? 'सिपाहीदेखि प्रधानसेनापतिसम्म सबै १८ दर्जाको आधारभूत तलब, ग्रेड, रासन भत्ता, ब्यारेक जोखिम भत्ता, सैनिक कल्याणकारी कोष र पेन्सन अधिकारको आधिकारिक हिसाब तुरुन्त निकाल्नुहोस्।'
                  : 'Compute base pay, seniority grades, rations, risk allowance, army welfare deductions, and net take-home salary across all 18 military ranks.'}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <button
                  onClick={() => {
                    const el = document.getElementById('army-calculator');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold hover:bg-amber-400 transition-all shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer text-sm inline-flex items-center justify-center gap-2"
                >
                  <Calculator className="w-4 h-4 text-slate-950" />
                  <span>{isNp ? 'सेना क्याल्कुलेटरमा हिसाब गर्नुहोस्' : 'Open Army Calculator'}</span>
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById('army-salary-table');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-white font-bold transition-all border border-slate-700 cursor-pointer text-sm inline-flex items-center justify-center gap-2"
                >
                  <Shield className="w-4 h-4 text-amber-400" />
                  <span>{isNp ? 'सबै १८ दर्जाको तलब तालिका हेर्नुहोस्' : 'View All 18 Ranks Table'}</span>
                </button>
              </div>
            </>
          ) : activeSpoke === 'police' ? (
            <>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {isNp
                  ? 'नेपाल प्रहरी तलब क्याल्कुलेटर तथा सेवा सुविधा'
                  : 'Nepal Police Salary & Benefits Calculator'}
              </h2>
              <p className="text-blue-100 text-base max-w-2xl mx-auto leading-relaxed">
                {isNp
                  ? 'प्रहरी जवानदेखि आईजिपीसम्म सबै १५ दर्जाको आधारभूत तलब, ग्रेड, रासन भत्ता, पोसाक तथा जोखिम भत्ता, प्रहरी कल्याणकारी कोष र खुद तलब तुरुन्त निकाल्नुहोस्।'
                  : 'Compute base pay, seniority grades, rations, risk allowance, police welfare deductions, and take-home pay across all 15 police ranks.'}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <button
                  onClick={() => {
                    const el = document.getElementById('police-calculator');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-600 text-white font-extrabold hover:bg-blue-500 transition-all shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer text-sm inline-flex items-center justify-center gap-2"
                >
                  <Calculator className="w-4 h-4 text-white" />
                  <span>{isNp ? 'प्रहरी क्याल्कुलेटरमा हिसाब गर्नुहोस्' : 'Open Police Calculator'}</span>
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById('police-salary-table');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-white font-bold transition-all border border-slate-700 cursor-pointer text-sm inline-flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                  <span>{isNp ? 'सबै १५ दर्जाको तलब तालिका हेर्नुहोस्' : 'View All 15 Ranks Table'}</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {isNp
                  ? 'नेपाल सरकार तलब क्याल्कुलेटर तथा निःशुल्क औजारहरू'
                  : 'Nepal Government Salary Calculator & Public Tools'}
              </h2>
              <p className="text-emerald-100 text-base max-w-2xl mx-auto leading-relaxed">
                {isNp
                  ? 'निजामती, शिक्षक, सुरक्षा निकाय र सार्वजनिक सेवाका सबै पदहरूको आधिकारिक तलबमान, ग्रेड र कर कट्टी हिसाब गर्न निःशुल्क क्याल्कुलेटरहरू प्रयोग गर्नुहोस्।'
                  : 'Use verified public tools to compute base pay, seniority grades, EPF matches, and progressive tax deductions across Nepal public sectors.'}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <button
                  onClick={() => handleSwitchSpoke('civil-service')}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-emerald-900 font-extrabold hover:bg-emerald-50 transition-all shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer text-sm inline-flex items-center justify-center gap-2"
                >
                  <Calculator className="w-4 h-4 text-emerald-700" />
                  <span>{isNp ? 'निजामती तलब क्याल्कुलेटर खोल्नुहोस्' : 'Open Civil Service Calculator'}</span>
                </button>
                <button
                  onClick={() => onNavigate('tools')}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-700/60 hover:bg-emerald-700 text-white font-bold transition-all border border-emerald-500/40 cursor-pointer text-sm inline-flex items-center justify-center gap-2"
                >
                  <Building2 className="w-4 h-4 text-emerald-300" />
                  <span>{isNp ? 'अन्य सबै निःशुल्क औजारहरू हेर्नुहोस्' : 'Explore All Free Tools'}</span>
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
