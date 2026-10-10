import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  Building2,
  Phone,
  Mail,
  MapPin,
  Search,
  Check,
  Copy,
  ExternalLink,
  ShieldCheck,
  Share2,
  RotateCw,
  Globe,
  Facebook,
  Navigation,
  UserCheck,
  Sparkles,
  ArrowLeft,
  X,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';
import { Language } from '../../data/translations';
import { ToolsInternalNav } from '../ToolsInternalNav';
import {
  EdcuLiveRecord,
  getSeedEdcuRecords,
  readCachedRows,
  fetchLiveEdcuRows,
  mapSheetRow,
  isContactAvailable,
  getDialablePhone,
  getValidWebUrl,
  getDistrictSlug,
  PROVINCE_EN_MAP,
  cleanText
} from '../../data/edcuLiveService';

interface EdcuDirectoryPageProps {
  language: Language;
  onNavigate: (view: any) => void;
}

export const EdcuDirectoryPage: React.FC<EdcuDirectoryPageProps> = ({
  language,
  onNavigate,
}) => {
  // Initial seed data ensures immediate instant rendering without delay
  const [records, setRecords] = useState<EdcuLiveRecord[]>(() => {
    const cached = readCachedRows();
    if (cached) {
      try {
        return cached.slice(1).map(mapSheetRow).filter(item => Boolean(item.district));
      } catch {
        return getSeedEdcuRecords();
      }
    }
    return getSeedEdcuRecords();
  });

  const [isLoading, setIsLoading] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>('२०८३ साउन १७');
  const [syncStatus, setSyncStatus] = useState<'synced' | 'updating' | 'error'>('synced');

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Toast and Copied feedback states
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(prev => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  // Fetch fresh live data from Google Sheet Apps Script on mount
  const refreshData = useCallback(async () => {
    setIsLoading(true);
    setSyncStatus('updating');
    try {
      const freshRows = await fetchLiveEdcuRows(2);
      if (freshRows && freshRows.length > 0) {
        setRecords(freshRows);
        setSyncStatus('synced');
        const now = new Date();
        const timeStr = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
        setLastSyncTime(language === 'np' ? `अहिले (${timeStr})` : `Just now (${timeStr})`);
        showToast(language === 'np' ? 'गुगल सिटबाट नयाँ विवरण अद्यावधिक भयो!' : 'Updated from Google Sheet!');
      }
    } catch {
      setSyncStatus('error');
      // Graceful fallback to existing seed/cached data
    } finally {
      setIsLoading(false);
    }
  }, [language, showToast]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  // Handle URL deep linking for district (e.g., ?district=kathmandu or #edcu?district=kathmandu)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const searchParams = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams(window.location.hash.includes('?') ? window.location.hash.split('?')[1] : '');
    const districtQuery = searchParams.get('district') || hashParams.get('district');

    if (districtQuery && records.length > 0) {
      const target = records.find(r => r.slug === districtQuery || r.district === districtQuery || r.districtEn.toLowerCase() === districtQuery.toLowerCase());
      if (target) {
        setSelectedProvince(target.province);
        setSelectedDistrict(target.district);
      }
    }
  }, [records]);

  // Province options
  const provinceOptions = useMemo(() => {
    const unique = Array.from(new Set(records.map(r => r.province).filter(Boolean)));
    return unique;
  }, [records]);

  // District options filtered by selected province
  const districtOptions = useMemo(() => {
    const list = records
      .filter(r => !selectedProvince || r.province === selectedProvince)
      .map(r => r.district);
    return Array.from(new Set(list)).sort((a, b) => a.localeCompare(b, 'ne'));
  }, [records, selectedProvince]);

  // Filtered and sorted records
  const filteredRecords = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return records
      .filter((r) => {
        const matchesProv = !selectedProvince || r.province === selectedProvince;
        const matchesDist = !selectedDistrict || r.district === selectedDistrict;

        const matchesQuery =
          !q ||
          r.district.toLowerCase().includes(q) ||
          r.districtEn.toLowerCase().includes(q) ||
          r.location.toLowerCase().includes(q) ||
          r.headName.toLowerCase().includes(q) ||
          r.officePhone.includes(q) ||
          r.headPhone.includes(q) ||
          r.officeEmail.toLowerCase().includes(q) ||
          r.headEmail.toLowerCase().includes(q);

        return matchesProv && matchesDist && matchesQuery;
      })
      .sort((a, b) => {
        if (sortOrder === 'asc') {
          return a.district.localeCompare(b.district, 'ne');
        } else {
          return b.district.localeCompare(a.district, 'ne');
        }
      });
  }, [records, searchQuery, selectedProvince, selectedDistrict, sortOrder]);

  // Clear all filters
  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedProvince('');
    setSelectedDistrict('');
    setSortOrder('asc');
    showToast(language === 'np' ? 'सबै फिल्टरहरू हटाइयो' : 'Filters cleared');
  };

  // Copy full district card details
  const handleCopyDistrictDetails = (r: EdcuLiveRecord, e: React.MouseEvent) => {
    e.stopPropagation();
    const val = (v: string) => isContactAvailable(v) ? v : (language === 'np' ? 'उपलब्ध छैन' : 'Not available');
    const textLines = [
      language === 'np' ? `नेपाल सरकार, शिक्षा विकास तथा समन्वय इकाइ (EDCU)` : `Government of Nepal, EDCU Directory`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `${language === 'np' ? 'जिल्ला' : 'District'}: ${r.district} (${r.province})`,
      `${language === 'np' ? 'ठेगाना' : 'Location'}: ${val(r.location)}`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `${language === 'np' ? 'इकाइ प्रमुख' : 'Unit Chief'}: ${val(r.headName)}`,
      `${language === 'np' ? 'प्रमुखको फोन' : 'Chief Phone'}: ${val(r.headPhone)}`,
      `${language === 'np' ? 'प्रमुखको इमेल' : 'Chief Email'}: ${val(r.headEmail)}`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `${language === 'np' ? 'कार्यालय फोन' : 'Office Phone'}: ${val(r.officePhone)}`,
      `${language === 'np' ? 'कार्यालय इमेल' : 'Office Email'}: ${val(r.officeEmail)}`,
      r.website ? `${language === 'np' ? 'वेबसाइट' : 'Website'}: ${r.website}` : '',
      `━━━━━━━━━━━━━━━━━━━━`,
      `${language === 'np' ? 'स्रोत' : 'Source'}: SikshakHub Education Portal`
    ].filter(Boolean).join('\n');

    navigator.clipboard.writeText(textLines).then(() => {
      setCopiedKey(`card-${r.id}`);
      showToast(language === 'np' ? `${r.district} को सम्पूर्ण सम्पर्क विवरण कपी भयो` : `Copied details for ${r.district}`);
      setTimeout(() => setCopiedKey(null), 2500);
    });
  };

  // Copy single contact item (phone/email)
  const handleCopyContactItem = (text: string, label: string, keyId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isContactAvailable(text)) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedKey(keyId);
      showToast(language === 'np' ? `${label} कपी गरियो: ${text}` : `Copied ${label}: ${text}`);
      setTimeout(() => setCopiedKey(null), 2500);
    });
  };

  // Share district link
  const handleShareDistrict = async (r: EdcuLiveRecord, e: React.MouseEvent) => {
    e.stopPropagation();
    const shareUrl = `${window.location.origin}/free-tools/?tool=edcu&district=${r.slug}`;
    const shareTitle = `${r.district} EDCU सम्पर्क विवरण`;
    const shareText = `${r.district} शिक्षा विकास तथा समन्वय इकाइको प्रमुख तथा कार्यालय सम्पर्क विवरण`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // Share cancelled or unavailable
      }
    } else {
      navigator.clipboard.writeText(shareUrl).then(() => {
        showToast(language === 'np' ? `${r.district} को लिङ्क कपी भयो` : `District link copied`);
      });
    }
  };

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-800 dark:text-slate-100 transition-colors font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900/95 dark:bg-white/95 text-white dark:text-slate-900 text-xs sm:text-sm font-semibold shadow-xl border border-slate-700/50 dark:border-slate-200/50 flex items-center gap-2 animate-fadeIn pointer-events-none">
          <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Banner / Breadcrumb */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-emerald-600 transition-colors cursor-pointer"
            >
              {language === 'np' ? 'गृहपृष्ठ' : 'Home'}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <button
              onClick={() => onNavigate('tools')}
              className="hover:text-emerald-600 transition-colors cursor-pointer"
            >
              {language === 'np' ? 'निःशुल्क औजारहरू' : 'Free Tools'}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 dark:text-white font-semibold">
              {language === 'np' ? 'EDCU ७७ जिल्ला निर्देशिका' : 'EDCU 77 Directory'}
            </span>
          </div>

          <button
            onClick={() => onNavigate('tools')}
            className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{language === 'np' ? 'सबै औजारहरूमा फर्कनुहोस्' : 'Back to Tools'}</span>
          </button>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="bg-gradient-to-br from-emerald-900 via-slate-900 to-slate-950 text-white py-10 sm:py-14 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5" />
              <span>{language === 'np' ? 'शिक्षा विकास तथा समन्वय इकाइ' : 'Education Development and Coordination Unit'}</span>
            </span>

            {/* Live Sync Badge */}
            <div className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 backdrop-blur-md text-emerald-200 border border-white/15 flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${syncStatus === 'updating' ? 'bg-amber-400 animate-ping' : 'bg-emerald-400'}`} />
              <span>
                {language === 'np'
                  ? `गुगल सिट प्रत्यक्ष अद्यावधिक: ${lastSyncTime}`
                  : `Google Sheet Synced: ${lastSyncTime}`}
              </span>
              <button
                onClick={refreshData}
                disabled={isLoading}
                title={language === 'np' ? 'नयाँ विवरण जाँच्नुहोस्' : 'Refresh from Google Sheet'}
                className="ml-1 p-0.5 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
              >
                <RotateCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight max-w-4xl">
            {language === 'np'
              ? 'नेपालका ७७ जिल्लाका EDCU कार्यालय तथा प्रमुख सम्पर्क निर्देशिका'
              : 'Nepal 77 District EDCU Office & Chief Contact Directory'}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {language === 'np'
              ? '७७ जिल्लाका शिक्षा विकास तथा समन्वय इकाइका कार्यालय प्रमुख, सिधा फोन नम्बर, इमेल, आधिकारिक वेबसाइट, फेसबुक र गुगल म्याप सम्पर्क विवरण।'
              : 'Official phone numbers, email addresses, unit chief contacts, website portals, and Google Maps coordinates for all 77 district EDCU units in Nepal.'}
          </p>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* INTERACTIVE CONTROLS: SEARCH, PROVINCE, DISTRICT, SORT */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'np' ? 'जिल्ला, प्रमुखको नाम वा फोन खोज्नुहोस्...' : 'Search district, chief, or phone...'}
                className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Province Select */}
            <div className="md:col-span-3">
              <select
                value={selectedProvince}
                onChange={(e) => {
                  setSelectedProvince(e.target.value);
                  setSelectedDistrict(''); // Reset district when province changes
                }}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold cursor-pointer"
              >
                <option value="">{language === 'np' ? 'सबै प्रदेश' : 'All Provinces'}</option>
                {provinceOptions.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>

            {/* District Select */}
            <div className="md:col-span-2">
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold cursor-pointer"
              >
                <option value="">{language === 'np' ? 'सबै जिल्ला' : 'All Districts'}</option>
                {districtOptions.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Order */}
            <div className="md:col-span-2">
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold cursor-pointer"
              >
                <option value="asc">{language === 'np' ? 'जिल्ला: अ–ज्ञ' : 'District: A-Z'}</option>
                <option value="desc">{language === 'np' ? 'जिल्ला: ज्ञ–अ' : 'District: Z-A'}</option>
              </select>
            </div>
          </div>

          {/* Result meta count and active filter pills */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-medium">
              <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-600" />
              <span>
                {language === 'np'
                  ? `जम्मा ${filteredRecords.length} जिल्लाको विवरण भेटियो`
                  : `Showing ${filteredRecords.length} of ${records.length} districts`}
              </span>
            </div>

            {(searchQuery || selectedProvince || selectedDistrict) && (
              <button
                onClick={handleClearFilters}
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>{language === 'np' ? 'सबै फिल्टर हटाउनुहोस्' : 'Reset All Filters'}</span>
              </button>
            )}
          </div>
        </div>

        {/* 77 DISTRICTS GRID */}
        {filteredRecords.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-3">
            <Building2 className="w-12 h-12 text-slate-400 mx-auto opacity-40" />
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
              {language === 'np' ? 'कुनै जिल्ला भेटिएन' : 'No District Found'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {language === 'np'
                ? 'खोजी शब्द वा प्रदेशको छनोट परिवर्तन गरी फेरि प्रयास गर्नुहोस्।'
                : 'Try adjusting your search query or province selection.'}
            </p>
            <button
              onClick={handleClearFilters}
              className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <span>{language === 'np' ? 'फिल्टर हटाउनुहोस्' : 'Clear Filters'}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredRecords.map((item) => {
              const dialOffice = getDialablePhone(item.officePhone);
              const dialHead = getDialablePhone(item.headPhone);
              const mapUrl = getValidWebUrl(item.map) || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`शिक्षा विकास तथा समन्वय इकाइ ${item.district}`)}`;
              const webUrl = getValidWebUrl(item.website);
              const fbUrl = getValidWebUrl(item.facebook);

              return (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-emerald-500/50 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
                >
                  {/* Card Header */}
                  <div className="p-5 sm:p-6 pb-4 bg-gradient-to-br from-slate-50/80 to-white dark:from-slate-900 dark:to-slate-850 border-b border-slate-100 dark:border-slate-800/80 flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/70 px-2.5 py-0.5 rounded-md border border-emerald-200/60 dark:border-emerald-800/60">
                          {item.province}
                        </span>
                        {item.capital && (
                          <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-900/40 px-2 py-0.5 rounded-md">
                            {language === 'np' ? 'राजधानी' : 'Capital'}
                          </span>
                        )}
                        <span className="text-[11px] font-mono text-slate-400">
                          {item.districtEn}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                        {item.district}
                      </h3>

                      <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">
                          {item.location ? `${item.location}, ${item.district}` : `${item.district}`}
                        </span>
                      </p>
                    </div>

                    {/* Copy entire details button */}
                    <button
                      type="button"
                      onClick={(e) => handleCopyDistrictDetails(item, e)}
                      title={language === 'np' ? 'सम्पूर्ण विवरण कपी गर्नुहोस्' : 'Copy complete details'}
                      className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-emerald-600 hover:border-emerald-400 transition-colors shadow-2xs cursor-pointer shrink-0"
                    >
                      {copiedKey === `card-${item.id}` ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Card Contact Grid (Two Compartments: Unit Head & Official Office) */}
                  <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                    {/* Compartment 1: Unit Chief */}
                    <div className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-2.5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white mb-1.5">
                          <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{language === 'np' ? 'इकाइ प्रमुख' : 'Unit Chief'}</span>
                        </div>
                        <p className={`text-xs sm:text-sm font-bold ${isContactAvailable(item.headName) ? 'text-slate-900 dark:text-white' : 'text-slate-400 italic'}`}>
                          {item.headName || (language === 'np' ? 'प्रमुखको नाम उपलब्ध छैन' : 'Chief name not specified')}
                        </p>
                      </div>

                      <div className="space-y-1.5 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 text-xs">
                        {/* Chief Phone */}
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1 text-[11px]">
                            <Phone className="w-3 h-3 text-emerald-600" />
                            <span>{language === 'np' ? 'फोन:' : 'Phone:'}</span>
                          </span>
                          {isContactAvailable(item.headPhone) ? (
                            <div className="flex items-center gap-1">
                              <a
                                href={`tel:${dialHead}`}
                                className="font-bold text-slate-900 dark:text-slate-100 hover:text-emerald-600 transition-colors"
                              >
                                {item.headPhone}
                              </a>
                              <button
                                onClick={(e) => handleCopyContactItem(item.headPhone, 'प्रमुखको फोन', `hp-${item.id}`, e)}
                                title={language === 'np' ? 'नम्बर कपी गर्नुहोस्' : 'Copy phone'}
                                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 cursor-pointer"
                              >
                                {copiedKey === `hp-${item.id}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                              </button>
                            </div>
                          ) : (
                            <span className="text-slate-400 text-[11px] italic">
                              {language === 'np' ? 'उपलब्ध छैन' : 'N/A'}
                            </span>
                          )}
                        </div>

                        {/* Chief Email */}
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1 text-[11px]">
                            <Mail className="w-3 h-3 text-emerald-600" />
                            <span>{language === 'np' ? 'इमेल:' : 'Email:'}</span>
                          </span>
                          {isContactAvailable(item.headEmail) ? (
                            <a
                              href={`mailto:${item.headEmail}`}
                              className="font-medium text-emerald-600 dark:text-emerald-400 hover:underline truncate max-w-[140px]"
                              title={item.headEmail}
                            >
                              {item.headEmail}
                            </a>
                          ) : (
                            <span className="text-slate-400 text-[11px] italic">
                              {language === 'np' ? 'उपलब्ध छैन' : 'N/A'}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Compartment 2: Official Office */}
                    <div className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-2.5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white mb-1.5">
                          <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{language === 'np' ? 'आधिकारिक कार्यालय' : 'Official Office'}</span>
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                          {language === 'np' ? `इकाइ कार्यालय, ${item.district}` : `EDCU Office, ${item.districtEn}`}
                        </p>
                      </div>

                      <div className="space-y-1.5 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 text-xs">
                        {/* Office Phone */}
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1 text-[11px]">
                            <Phone className="w-3 h-3 text-emerald-600" />
                            <span>{language === 'np' ? 'फोन:' : 'Phone:'}</span>
                          </span>
                          {isContactAvailable(item.officePhone) ? (
                            <div className="flex items-center gap-1">
                              <a
                                href={`tel:${dialOffice}`}
                                className="font-bold text-slate-900 dark:text-slate-100 hover:text-emerald-600 transition-colors"
                              >
                                {item.officePhone}
                              </a>
                              <button
                                onClick={(e) => handleCopyContactItem(item.officePhone, 'कार्यालय फोन', `op-${item.id}`, e)}
                                title={language === 'np' ? 'नम्बर कपी गर्नुहोस्' : 'Copy phone'}
                                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 cursor-pointer"
                              >
                                {copiedKey === `op-${item.id}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                              </button>
                            </div>
                          ) : (
                            <span className="text-slate-400 text-[11px] italic">
                              {language === 'np' ? 'उपलब्ध छैन' : 'N/A'}
                            </span>
                          )}
                        </div>

                        {/* Office Email */}
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1 text-[11px]">
                            <Mail className="w-3 h-3 text-emerald-600" />
                            <span>{language === 'np' ? 'इमेल:' : 'Email:'}</span>
                          </span>
                          {isContactAvailable(item.officeEmail) ? (
                            <a
                              href={`mailto:${item.officeEmail}`}
                              className="font-medium text-emerald-600 dark:text-emerald-400 hover:underline truncate max-w-[140px]"
                              title={item.officeEmail}
                            >
                              {item.officeEmail}
                            </a>
                          ) : (
                            <span className="text-slate-400 text-[11px] italic">
                              {language === 'np' ? 'उपलब्ध छैन' : 'N/A'}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions Footer: Website, Facebook, Map, Share */}
                  <div className="p-3.5 sm:p-4 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-100 dark:border-slate-800 grid grid-cols-4 gap-2 text-xs">
                    {/* Website */}
                    {webUrl ? (
                      <a
                        href={webUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-emerald-600 hover:border-emerald-400 font-semibold flex items-center justify-center gap-1 transition-colors text-center"
                      >
                        <Globe className="w-3.5 h-3.5 shrink-0" />
                        <span className="hidden sm:inline">{language === 'np' ? 'वेबसाइट' : 'Web'}</span>
                      </a>
                    ) : (
                      <span className="py-2 px-2.5 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 text-slate-400 flex items-center justify-center gap-1 cursor-not-allowed opacity-60">
                        <Globe className="w-3.5 h-3.5 shrink-0" />
                        <span className="hidden sm:inline">{language === 'np' ? 'वेबसाइट' : 'Web'}</span>
                      </span>
                    )}

                    {/* Facebook */}
                    {fbUrl ? (
                      <a
                        href={fbUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-[#1877F2] hover:border-[#1877F2]/40 font-semibold flex items-center justify-center gap-1 transition-colors text-center"
                      >
                        <Facebook className="w-3.5 h-3.5 text-[#1877F2] shrink-0" />
                        <span className="hidden sm:inline">Facebook</span>
                      </a>
                    ) : (
                      <span className="py-2 px-2.5 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 text-slate-400 flex items-center justify-center gap-1 cursor-not-allowed opacity-60">
                        <Facebook className="w-3.5 h-3.5 shrink-0" />
                        <span className="hidden sm:inline">Facebook</span>
                      </span>
                    )}

                    {/* Google Map */}
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-emerald-600 hover:border-emerald-400 font-semibold flex items-center justify-center gap-1 transition-colors text-center"
                    >
                      <Navigation className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="hidden sm:inline">{language === 'np' ? 'नक्सा' : 'Map'}</span>
                    </a>

                    {/* Share */}
                    <button
                      type="button"
                      onClick={(e) => handleShareDistrict(item, e)}
                      className="py-2 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-emerald-600 hover:border-emerald-400 font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer text-center"
                    >
                      <Share2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span className="hidden sm:inline">{language === 'np' ? 'सेयर' : 'Share'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Informative Guidance Box */}
        <div className="p-6 rounded-3xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/50 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              {language === 'np'
                ? 'शिक्षा विकास तथा समन्वय इकाइ (EDCU) सम्बन्धी जानकारी'
                : 'Official Notice on EDCU District Operations'}
            </h4>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {language === 'np'
              ? 'सामुदायिक विद्यालयका शिक्षकहरूको कार्यसम्पादन मूल्याङ्कन (कासमू) दर्ता, शिक्षक सेवा आयोगको परीक्षा केन्द्र समन्वय, अध्यापन अनुमतिपत्र वितरण, र पेन्सन सिफारिस लगायतका कामहरू सम्बन्धित जिल्लाको शिक्षा विकास तथा समन्वय इकाइबाट गरिन्छ। विवरणहरू गुगल सिट मार्फत सिधै अद्यावधिक हुन्छन्।'
              : 'Teacher performance appraisals (KASAMU), TSC examination center coordination, teacher licensing certificates, and pension verification are officially handled by the respective District EDCU. All entries are synced live from Google Sheets.'}
          </p>
        </div>

        {/* CROSS-LINKING TO OTHER TOOLS IN DESIGN SYSTEM */}
        <ToolsInternalNav currentToolId="edcu" language={language} />
      </div>
    </div>
  );
};
