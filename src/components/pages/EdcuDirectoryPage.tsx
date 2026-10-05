import React, { useState, useMemo } from 'react';
import {
  Building2,
  Phone,
  Mail,
  MapPin,
  Search,
  Check,
  Copy,
  Printer,
  ExternalLink,
  Info,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { EDCU_OFFICES, EdcuOffice } from '../../data/edcuDirectoryData';
import { ToolsInternalNav } from '../ToolsInternalNav';

interface EdcuDirectoryPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

export const EdcuDirectoryPage: React.FC<EdcuDirectoryPageProps> = ({
  language,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvince, setSelectedProvince] = useState<string>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredOffices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EDCU_OFFICES.filter((office) => {
      const matchProv = selectedProvince === 'all' || office.provinceEn.toLowerCase().includes(selectedProvince);
      const matchSearch =
        !q ||
        office.districtNp.toLowerCase().includes(q) ||
        office.districtEn.toLowerCase().includes(q) ||
        office.chiefNp.toLowerCase().includes(q) ||
        office.locationNp.toLowerCase().includes(q);
      return matchProv && matchSearch;
    });
  }, [searchQuery, selectedProvince]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-900 dark:text-slate-100 font-sans">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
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
                {language === 'np' ? 'EDCU ७७ जिल्ला निर्देशिका' : 'EDCU Directory'}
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
                <Building2 className="w-4 h-4" />
                <span>शिक्षा विकास तथा समन्वय इकाइ (EDCU Nepal)</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {language === 'np'
                  ? 'नेपालका ७७ जिल्ला EDCU कार्यालय सम्पर्क निर्देशिका'
                  : 'Nepal 77 District EDCU Contact Directory'}
              </h1>
              <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
                {language === 'np'
                  ? 'शिक्षा विकास तथा समन्वय इकाइ (EDCU) कार्यालय प्रमुख, फोन नम्बर, इमेल ठेगाना र जिल्ला कार्यालयको स्थान।'
                  : 'Find official Education Development and Coordination Unit (EDCU) chief contacts, office phone numbers, email addresses, and locations across all 77 districts.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Directory Area */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Search & Province Filter Bar */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="जिल्ला वा कार्यालय प्रमुखको नाम खोज्नुहोस्..."
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 font-semibold"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
              {[
                { id: 'all', label: 'सबै प्रदेश' },
                { id: 'koshi', label: 'कोशी' },
                { id: 'madhesh', label: 'मधेस' },
                { id: 'bagmati', label: 'बागमती' },
                { id: 'gandaki', label: 'गण्डकी' },
                { id: 'lumbini', label: 'लुम्बिनी' },
                { id: 'karnali', label: 'कर्णाली' },
                { id: 'sudurpashchim', label: 'सुदूरपश्चिम' },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedProvince(p.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    selectedProvince === p.id
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOffices.map((office) => (
            <div
              key={office.id}
              className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 hover:border-emerald-500 transition-colors"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-black uppercase text-emerald-600 dark:text-emerald-400">
                  {office.provinceNp}
                </span>
                <span className="text-xs font-mono font-bold text-slate-500">{office.districtEn}</span>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  इकाइ कार्यालय, {office.districtNp}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  इकाइ प्रमुख: <strong className="text-slate-800 dark:text-slate-200">{office.chiefNp}</strong>
                </p>
              </div>

              <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <span className="flex items-center gap-1.5 text-slate-500">
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>फोन:</span>
                  </span>
                  <button
                    onClick={() => copyToClipboard(office.phone, `phone-${office.id}`)}
                    className="font-bold text-slate-900 dark:text-white hover:text-emerald-600 flex items-center gap-1 cursor-pointer"
                  >
                    <span>{office.phone}</span>
                    {copiedKey === `phone-${office.id}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-slate-400" />}
                  </button>
                </div>

                <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <span className="flex items-center gap-1.5 text-slate-500">
                    <Mail className="w-3.5 h-3.5 text-emerald-600" />
                    <span>इमेल:</span>
                  </span>
                  <button
                    onClick={() => copyToClipboard(office.email, `email-${office.id}`)}
                    className="font-bold text-slate-900 dark:text-white hover:text-emerald-600 flex items-center gap-1 cursor-pointer truncate max-w-[170px]"
                  >
                    <span className="truncate">{office.email}</span>
                    {copiedKey === `email-${office.id}` ? <Check className="w-3 h-3 text-emerald-600 shrink-0" /> : <Copy className="w-3 h-3 text-slate-400 shrink-0" />}
                  </button>
                </div>

                <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <span className="flex items-center gap-1.5 text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    <span>ठेगाना:</span>
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">{office.locationNp}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Internal Cross-Linking to Other Tools */}
        <ToolsInternalNav currentToolId="edcu" language={language} />
      </div>
    </div>
  );
};
