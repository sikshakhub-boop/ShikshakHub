import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Building2,
  Phone,
  Mail,
  MapPin,
  Search,
  CheckCircle2,
  Info,
  FileText,
  Award,
  Calendar,
  Users,
  Download,
  Printer,
  ChevronDown,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { ToolsInternalNav } from '../ToolsInternalNav';

interface TpdTrainingDirectoryPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

interface TrainingCenter {
  id: string;
  nameNp: string;
  nameEn: string;
  provinceNp: string;
  provinceEn: string;
  provinceNo: number;
  locationNp: string;
  locationEn: string;
  phone: string;
  email: string;
  chiefNp: string;
  chiefEn: string;
  programs: string[];
}

const EDUCATION_TRAINING_CENTERS: TrainingCenter[] = [
  {
    id: 'etc-koshi',
    nameNp: 'प्रदेश शिक्षा तालिम केन्द्र, कोशी प्रदेश',
    nameEn: 'Province Education Training Center, Koshi',
    provinceNp: 'कोशी प्रदेश',
    provinceEn: 'Koshi Province',
    provinceNo: 1,
    locationNp: 'सुनसरी (धरान/सुनसरी)',
    locationEn: 'Dharan, Sunsari',
    phone: '025-520144 / 025-520150',
    email: 'etc.koshi@moest.gov.np',
    chiefNp: 'प्रमोद साह (तालिम प्रमुख)',
    chiefEn: 'Pramod Sah (Chief)',
    programs: ['मावि TPD तालिम', 'निमावि गणित/विज्ञान तालिम', 'ICT प्रविधि तालिम', 'प्रअ नेतृत्व तालिम'],
  },
  {
    id: 'etc-madhesh',
    nameNp: 'प्रदेश शिक्षा तालिम केन्द्र, मधेस प्रदेश',
    nameEn: 'Province Education Training Center, Madhesh',
    provinceNp: 'मधेस प्रदेश',
    provinceEn: 'Madhesh Province',
    provinceNo: 2,
    locationNp: 'बारा (कलैया/जनकपुर)',
    locationEn: 'Kalaiya, Bara / Janakpur',
    phone: '053-550120',
    email: 'etc.madhesh@moest.gov.np',
    chiefNp: 'रामेश्वर यादव (तालिम प्रमुख)',
    chiefEn: 'Rameshwar Yadav (Chief)',
    programs: ['प्रावि TPD तालिम मोड्युल', 'भाषा शिक्षण तालिम', 'प्रारम्भिक बालविकास तालिम'],
  },
  {
    id: 'etc-bagmati',
    nameNp: 'प्रदेश शिक्षा तालिम केन्द्र, बागमती प्रदेश',
    nameEn: 'Province Education Training Center, Bagmati',
    provinceNp: 'बागमती प्रदेश',
    provinceEn: 'Bagmati Province',
    provinceNo: 3,
    locationNp: 'काभ्रेपलाञ्चोक (धुलिखेल)',
    locationEn: 'Dhulikhel, Kavrepalanchok',
    phone: '011-490211 / 011-490212',
    email: 'etc.bagmati@moest.gov.np',
    chiefNp: 'डा. केशव अधिकारी (तालिम प्रमुख)',
    chiefEn: 'Dr. Keshav Adhikari (Chief)',
    programs: ['मावि/निमावि TPD विषयगत', 'डिजिटल लर्निङ & ICT', 'विशेष शिक्षा समावेशी तालिम'],
  },
  {
    id: 'etc-gandaki',
    nameNp: 'प्रदेश शिक्षा तालिम केन्द्र, गण्डकी प्रदेश',
    nameEn: 'Province Education Training Center, Gandaki',
    provinceNp: 'गण्डकी प्रदेश',
    provinceEn: 'Gandaki Province',
    provinceNo: 4,
    locationNp: 'कास्की (पोखरा)',
    locationEn: 'Pokhara, Kaski',
    phone: '061-520311',
    email: 'etc.gandaki@moest.gov.np',
    chiefNp: 'विष्णुप्रसाद शर्मा (तालिम प्रमुख)',
    chiefEn: 'Bishnu Prasad Sharma (Chief)',
    programs: ['STEM & विज्ञान प्रयोग तालिम', '३० दिने TPD मोड्युल', 'प्रअ नेतृत्व र व्यवस्थापन'],
  },
  {
    id: 'etc-lumbini',
    nameNp: 'प्रदेश शिक्षा तालिम केन्द्र, लुम्बिनी प्रदेश',
    nameEn: 'Province Education Training Center, Lumbini',
    provinceNp: 'लुम्बिनी प्रदेश',
    provinceEn: 'Lumbini Province',
    provinceNo: 5,
    locationNp: 'रुपन्देही (बु his/बुटवल)',
    locationEn: 'Butwal, Rupandehi',
    phone: '071-540133',
    email: 'etc.lumbini@moest.gov.np',
    chiefNp: 'लोकराज ज्ञवाली (तालिम प्रमुख)',
    chiefEn: 'Lok Raj Gyawali (Chief)',
    programs: ['अंग्रेजी & गणित TPD तालिम', 'प्रारम्भिक साक्षरता (EGR)', 'कक्षाकोठा व्यवस्थापन'],
  },
  {
    id: 'etc-karnali',
    nameNp: 'प्रदेश शिक्षा तालिम केन्द्र, कर्णाली प्रदेश',
    nameEn: 'Province Education Training Center, Karnali',
    provinceNp: 'कर्णाली प्रदेश',
    provinceEn: 'Karnali Province',
    provinceNo: 6,
    locationNp: 'सुर्खेत (वीरेन्द्रनगर)',
    locationEn: 'Birendranagar, Surkhet',
    phone: '083-520188',
    email: 'etc.karnali@moest.gov.np',
    chiefNp: 'जीतबहादुर शाह (तालिम प्रमुख)',
    chiefEn: 'Jeet Bahadur Shah (Chief)',
    programs: ['दुर्गम क्षेत्र TPD तालिम', 'स्थानीय पाठ्यक्रम निर्माण', 'बहुकक्षा बहुस्तर (MGML)'],
  },
  {
    id: 'etc-sudurpashchim',
    nameNp: 'प्रदेश शिक्षा तालिम केन्द्र, सुदूरपश्चिम प्रदेश',
    nameEn: 'Province Education Training Center, Sudurpashchim',
    provinceNp: 'सुदूरपश्चिम प्रदेश',
    provinceEn: 'Sudurpashchim Province',
    provinceNo: 7,
    locationNp: 'डोटी (दिपायल) / कैलाली',
    locationEn: 'Dipayal, Doti / Kailali',
    phone: '094-440122',
    email: 'etc.sudurpashchim@moest.gov.np',
    chiefNp: 'खग्रेन्द्रराज जोशी (तालिम प्रमुख)',
    chiefEn: 'Khagendra Raj Joshi (Chief)',
    programs: ['TPD ३० दिने पूर्ण मोड्युल', 'CAS निरन्तर मूल्याङ्कन', 'शैक्षिक सामग्री निर्माण'],
  },
];

export const TpdTrainingDirectoryPage: React.FC<TpdTrainingDirectoryPageProps> = ({
  language,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvince, setSelectedProvince] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const filteredCenters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EDUCATION_TRAINING_CENTERS.filter((center) => {
      const matchProvince = selectedProvince === 0 || center.provinceNo === selectedProvince;
      const matchSearch =
        !q ||
        center.nameNp.toLowerCase().includes(q) ||
        center.nameEn.toLowerCase().includes(q) ||
        center.locationNp.toLowerCase().includes(q) ||
        center.locationEn.toLowerCase().includes(q);
      return matchProvince && matchSearch;
    });
  }, [searchQuery, selectedProvince]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full bg-[#f4f6fa] dark:bg-slate-950 min-h-screen pb-20 text-slate-900 dark:text-slate-100 font-sans">
      {/* Hero Banner Header */}
      <section className="bg-gradient-to-b from-blue-950 via-slate-900 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-300">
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
              <span className="text-blue-400 font-bold">
                {language === 'np' ? 'TPD तालिम निर्देशिका' : 'TPD Training Directory'}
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold mb-3">
                <BookOpen className="w-4 h-4" />
                <span>{language === 'np' ? 'शिक्षक पेशागत विकास (TPD) तालिम मापदण्ड' : 'Teacher Professional Development (TPD) Official Framework'}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {language === 'np'
                  ? 'शिक्षक पेशागत विकास (TPD) तालिम निर्देशिका तथा प्रदेश तालिम केन्द्रहरू'
                  : 'Teacher Professional Development (TPD) Directory & Modules'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
                {language === 'np'
                  ? '३० दिने TPD तालिम मोड्युल संरचना (१० दिन साक्षात + १० दिन स्वाध्याय + १० दिन आयोजना कार्य), अङ्क भार (शिक्षक बढुवामा ३ अङ्क), प्रदेश शिक्षा तालिम केन्द्रहरूको सम्पर्क र प्रतिवेदन ढाँचा।'
                  : 'Official 30-day TPD training module structure, promotion points, Education Training Center (ETC) directory, and report templates for Nepal teachers.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-sm shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{language === 'np' ? 'निर्देशिका प्रिन्ट / PDF' : 'Print TPD Guide'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* TPD 30-DAY STRUCTURE CARDS */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                १. ३० दिने TPD तालिमको तीन चरण ढाँचा तथा अङ्क भार (30-Day TPD Structure & Marks)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                प्रत्येक १० दिनको १ मोड्युल गरी ३० दिनमा ३ वटा मोड्युल पूरा गर्दा शिक्षक कार्यसम्पादन मूल्याङ्कन बढुवामा कुल ३ अङ्क प्राप्त हुन्छ।
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Phase 1 */}
            <div className="p-5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-[11px] font-black uppercase">
                    प्रथम चरण (१० दिन)
                  </span>
                  <span className="text-xs font-bold text-blue-700 dark:text-blue-300">३० अङ्क</span>
                </div>
                <h3 className="text-base font-extrabold text-blue-950 dark:text-blue-100 mt-3">
                  साक्षात / प्रत्यक्ष कार्यशाला (Face-to-Face Workshop)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  प्रदेश शिक्षा तालिम केन्द्र वा केन्द्रले तोकेको अगुवा विद्यालयमा १० दिनसम्म प्रत्यक्ष उपस्थिति भई क्रियाकलापमा आधारित तालिम लिने।
                </p>
              </div>
              <ul className="text-xs font-semibold text-slate-700 dark:text-slate-300 space-y-1.5 pt-3 border-t border-blue-200 dark:border-blue-800">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-blue-600" /> उपस्थिति: ५ अङ्क</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-blue-600" /> सक्रिय सहभागिता: १५ अङ्क</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-blue-600" /> प्रारम्भिक ढाँचा: १० अङ्क</li>
              </ul>
            </div>

            {/* Phase 2 */}
            <div className="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-black uppercase">
                    द्वितीय चरण (१० दिन)
                  </span>
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">३० अङ्क</span>
                </div>
                <h3 className="text-base font-extrabold text-emerald-950 dark:text-emerald-100 mt-3">
                  स्वाध्याय तथा विद्यालय अभ्यास (School Practice & Self Study)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  आफ्नो विद्यालयमा फर्की तालिममा सिकेका सीप प्रयोग गरी १० दिन बराबरको पाठ योजना, सिकाइ सामग्री र कक्षा शिक्षण अभ्यास गर्ने।
                </p>
              </div>
              <ul className="text-xs font-semibold text-slate-700 dark:text-slate-300 space-y-1.5 pt-3 border-t border-emerald-200 dark:border-emerald-800">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> कक्षा अवलोकन: १० अङ्क</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> स्व-अध्ययन सामग्री: १० अङ्क</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> प्रअ प्रमाणीकरण: १० अङ्क</li>
              </ul>
            </div>

            {/* Phase 3 */}
            <div className="p-5 rounded-2xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-purple-600 text-white text-[11px] font-black uppercase">
                    तृतीय चरण (१० दिन)
                  </span>
                  <span className="text-xs font-bold text-purple-700 dark:text-purple-300">४० अङ्क</span>
                </div>
                <h3 className="text-base font-extrabold text-purple-950 dark:text-purple-100 mt-3">
                  आयोजना कार्य तथा मूल्याङ्कन (Project Work & Evaluation)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  शिक्षण समस्या समाधानका लागि आयोजना कार्य प्रतिवेदन तयार गरी तालिम केन्द्रमा बुझाउने र प्रस्तुतीकरण गर्ने।
                </p>
              </div>
              <ul className="text-xs font-semibold text-slate-700 dark:text-slate-300 space-y-1.5 pt-3 border-t border-purple-200 dark:border-purple-800">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-purple-600" /> प्रतिवेदन लेखन: २० अङ्क</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-purple-600" /> प्रस्तुतीकरण: १० अङ्क</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-purple-600" /> मौखिक परीक्षा: १० अङ्क</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ETC DIRECTORY SECTION (प्रदेश शिक्षा तालिम केन्द्रहरू) */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  २. प्रदेश शिक्षा तालिम केन्द्रहरू (Education Training Centers - ETC)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  ७ वटै प्रदेशका तालिम केन्द्रहरूको स्थान, फोन, इमेल र सञ्चालित TPD कार्यक्रमहरू
                </p>
              </div>
            </div>
          </div>

          {/* Search Controls & Province Filter */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'np' ? 'तालिम केन्द्र वा स्थान खोज्नुहोस्… जस्तै: काभ्रे, पोखरा, सुनसरी, सुर्खेत' : 'Search training center or location...'}
                className="w-full pl-12 pr-4 py-3 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-blue-500 font-semibold"
              />
            </div>

            {/* Province Buttons */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
              <button
                type="button"
                onClick={() => setSelectedProvince(0)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  selectedProvince === 0
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                सबै प्रदेश (७)
              </button>
              {[
                { no: 1, name: 'कोशी' },
                { no: 2, name: 'मधेस' },
                { no: 3, name: 'बागमती' },
                { no: 4, name: 'गण्डकी' },
                { no: 5, name: 'लुम्बिनी' },
                { no: 6, name: 'कर्णाली' },
                { no: 7, name: 'सुदूरपश्चिम' },
              ].map((p) => (
                <button
                  key={p.no}
                  type="button"
                  onClick={() => setSelectedProvince(p.no)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    selectedProvince === p.no
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {p.name} प्रदेश
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {filteredCenters.map((center) => (
              <div
                key={center.id}
                className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-2xs hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 mb-1.5">
                        {language === 'np' ? center.provinceNp : center.provinceEn}
                      </span>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                        {language === 'np' ? center.nameNp : center.nameEn}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300 font-medium">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>{language === 'np' ? center.locationNp : center.locationEn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                      <a href={`tel:${center.phone.split('/')[0].trim()}`} className="hover:underline font-bold text-slate-800 dark:text-slate-100">
                        {center.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                      <a href={`mailto:${center.email}`} className="hover:underline text-blue-600 dark:text-blue-400 font-bold">
                        {center.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 pt-1 border-t border-slate-200 dark:border-slate-700">
                      <Users className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>प्रमुख: <strong>{language === 'np' ? center.chiefNp : center.chiefEn}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-700">
                  <p className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-2">
                    मुख्य TPD तालिम कार्यक्रमहरू:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {center.programs.map((prog, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-300"
                      >
                        ✓ {prog}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TPD PROMOTION MARKS & RULES */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                ३. शिक्षक बढुवामा TPD तालिमको अङ्क गणना नियम (Promotion Marks Breakdown)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                शिक्षक सेवा आयोग नियमावली अनुसार कार्यसम्पादन मूल्याङ्कन बढुवामा ३ अङ्कको विभाजन
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>प्रथम श्रेणी / विशिष्ट श्रेणी (१ अङ्क):</span>
              </h3>
              <p>
                TPD तालिममा कुल ८०% भन्दा बढी अङ्क प्राप्त गरी प्रथम श्रेणीमा उत्तीर्ण हुने शिक्षकले १ मोड्युल (१० दिन) बापत १ अङ्क (३० दिन पूरा गर्दा ३ अङ्क) प्राप्त गर्दछन्।
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>द्वितीय श्रेणी / तृतीय श्रेणी (अङ्क अनुपात):</span>
              </h3>
              <p>
                द्वितीय श्रेणी (६५% देखि ७९%) मा उत्तीर्ण हुँदा प्रति मोड्युल ०.७५ अङ्क र तृतीय श्रेणी (५०% देखि ६४%) मा उत्तीर्ण हुँदा ०.५ अङ्क प्राप्त हुन्छ।
              </p>
            </div>
          </div>
        </section>

        {/* INTERNAL CROSS-LINKING TO OTHER FREE TOOLS */}
        <ToolsInternalNav currentToolId="tpd" language={language} />
      </div>
    </div>
  );
};
