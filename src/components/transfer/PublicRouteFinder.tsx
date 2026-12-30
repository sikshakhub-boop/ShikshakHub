import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Lock,
  MapPin,
  Plus,
  Search,
  Sparkles,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { EDCU_OFFICES } from '../../data/edcuDirectoryData';
import { getLocalGovernmentsByDistrict } from '../../data/nepalLocalGovernments';
import { TeachingLevelOption } from '../../services/mutualTransferService';
import {
  PublicTransferSummary,
  TransferSearchIntent,
  fetchActivePublicTransferSummaries,
  saveTransferSearchIntent,
  searchPublicTransferSummaries,
} from '../../services/publicTransferSummaryService';
import { useFirebaseAuth } from '../../context/AuthContext';

const LEVEL_OPTIONS: TeachingLevelOption[] = [
  'प्राथमिक तह',
  'निम्न माध्यमिक तह',
  'माध्यमिक तह',
];

const SUBJECT_OPTIONS = [
  'सामान्य (सबै विषय)',
  'नेपाली',
  'अंग्रेजी',
  'गणित',
  'विज्ञान',
  'सामाजिक अध्ययन',
  'लेखा / अर्थशास्त्र',
  'कम्प्युटर / सूचना प्रविधि',
  'अन्य',
];

interface PublicRouteFinderProps {
  language: Language;
  onProceedToPortal: () => void;
}

export const PublicRouteFinder: React.FC<PublicRouteFinderProps> = ({
  language,
  onProceedToPortal,
}) => {
  const { firebaseUser } = useFirebaseAuth();
  const isSignedIn = Boolean(firebaseUser);

  const [summaries, setSummaries] = useState<PublicTransferSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadUnavailable, setLoadUnavailable] = useState(false);

  const [currentDistrict, setCurrentDistrict] = useState('');
  const [currentLocalBody, setCurrentLocalBody] = useState('');
  const [desiredDistrict, setDesiredDistrict] = useState('');
  const [desiredLocalBody, setDesiredLocalBody] = useState('');
  const [level, setLevel] = useState<'' | TeachingLevelOption>('');
  const [subject, setSubject] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadUnavailable(false);
    fetchActivePublicTransferSummaries()
      .then((items) => {
        if (!active) return;
        setSummaries(items);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setSummaries([]);
        setLoadUnavailable(true);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const sortedDistricts = useMemo(
    () => [...EDCU_OFFICES].sort((a, b) => a.districtNp.localeCompare(b.districtNp, 'ne')),
    []
  );

  const currentPalikas = useMemo(
    () => (currentDistrict ? getLocalGovernmentsByDistrict(currentDistrict) : []),
    [currentDistrict]
  );

  const desiredPalikas = useMemo(
    () => (desiredDistrict ? getLocalGovernmentsByDistrict(desiredDistrict) : []),
    [desiredDistrict]
  );

  const hasSearchCriteria = Boolean(
    currentDistrict || desiredDistrict || level || subject
  );

  const results = useMemo(
    () =>
      searchPublicTransferSummaries(summaries, {
        currentDistrict,
        currentLocalBody,
        desiredDistrict,
        desiredLocalBody,
        level,
        subject,
      }),
    [summaries, currentDistrict, currentLocalBody, desiredDistrict, desiredLocalBody, level, subject]
  );

  const handleAction = (action: 'view' | 'create') => {
    const intent: TransferSearchIntent = {
      currentDistrict,
      currentLocalBody,
      desiredDistrict,
      desiredLocalBody,
      level,
      subject,
      action,
    };
    saveTransferSearchIntent(intent);
    onProceedToPortal();
  };

  const resetSearch = () => {
    setCurrentDistrict('');
    setCurrentLocalBody('');
    setDesiredDistrict('');
    setDesiredLocalBody('');
    setLevel('');
    setSubject('');
  };

  const matchTotal = results.exact.length + results.district.length;
  const previewItems = hasSearchCriteria
    ? [...results.exact, ...results.district, ...results.related].slice(0, 3)
    : summaries.slice(0, 3).map((summary) => ({ summary, matchKind: 'related' as const }));

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5 shadow-xs">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-0.5">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Search className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>
              {language === 'np'
                ? 'प्रत्यक्ष पारस्परिक रुट खोजी'
                : 'Live Route Match Finder'}
            </span>
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>
              {language === 'np'
                ? 'नाम, फोन र विद्यालय गोप्य रहन्छन् — साइन इनपछि मात्र खुल्नेछ।'
                : 'Names, phones & schools stay hidden until you sign in.'}
            </span>
          </p>
        </div>

        <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-100/80 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 tabular-nums">
          {loading
            ? language === 'np' ? 'लोड हुँदै...' : 'Loading...'
            : language === 'np'
            ? `${summaries.length} सक्रिय रुट`
            : `${summaries.length} live route${summaries.length === 1 ? '' : 's'}`}
        </span>
      </div>

      {/* Compact Privacy-Safe Search Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="space-y-1">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {language === 'np' ? 'हाल कार्यरत जिल्ला' : 'Current District'}
          </span>
          <select
            value={currentDistrict}
            onChange={(e) => {
              setCurrentDistrict(e.target.value);
              setCurrentLocalBody('');
            }}
            className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">{language === 'np' ? 'सबै जिल्ला' : 'Any District'}</option>
            {sortedDistricts.map((o) => (
              <option key={`pub-cur-${o.districtNp}`} value={o.districtNp}>
                {o.districtNp}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {language === 'np' ? 'जान चाहेको जिल्ला' : 'Desired District'}
          </span>
          <select
            value={desiredDistrict}
            onChange={(e) => {
              setDesiredDistrict(e.target.value);
              setDesiredLocalBody('');
            }}
            className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">{language === 'np' ? 'सबै जिल्ला' : 'Any District'}</option>
            {sortedDistricts.map((o) => (
              <option key={`pub-des-${o.districtNp}`} value={o.districtNp}>
                {o.districtNp}
              </option>
            ))}
          </select>
        </label>

        {currentDistrict && (
          <label className="space-y-1">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {language === 'np' ? 'हालको स्थानीय तह (ऐच्छिक)' : 'Current Palika (Optional)'}
            </span>
            <select
              value={currentLocalBody}
              onChange={(e) => setCurrentLocalBody(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">{language === 'np' ? 'कुनै पनि स्थानीय तह' : 'Any Palika'}</option>
              {currentPalikas.map((p) => (
                <option key={`pub-cp-${p.nameNp}`} value={p.nameNp}>
                  {p.nameNp}
                </option>
              ))}
            </select>
          </label>
        )}

        {desiredDistrict && (
          <label className="space-y-1">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {language === 'np' ? 'जान चाहेको स्थानीय तह (ऐच्छिक)' : 'Desired Palika (Optional)'}
            </span>
            <select
              value={desiredLocalBody}
              onChange={(e) => setDesiredLocalBody(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">{language === 'np' ? 'कुनै पनि स्थानीय तह' : 'Any Palika'}</option>
              {desiredPalikas.map((p) => (
                <option key={`pub-dp-${p.nameNp}`} value={p.nameNp}>
                  {p.nameNp}
                </option>
              ))}
            </select>
          </label>
        )}

        <label className="space-y-1">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {language === 'np' ? 'शिक्षण तह' : 'Teaching Level'}
          </span>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as '' | TeachingLevelOption)}
            className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">{language === 'np' ? 'सबै तह' : 'Any Level'}</option>
            {LEVEL_OPTIONS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {language === 'np' ? 'विषय' : 'Subject'}
          </span>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">{language === 'np' ? 'सबै विषय' : 'Any Subject'}</option>
            {SUBJECT_OPTIONS.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Live Results Preview Area */}
      <div className="space-y-3 pt-1">
        {loading ? (
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex items-center justify-center gap-2 text-xs font-semibold text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin text-emerald-600" aria-hidden="true" />
            <span>{language === 'np' ? 'सक्रिय रुटहरू खोजिँदैछ...' : 'Checking live routes...'}</span>
          </div>
        ) : loadUnavailable ? (
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 text-center space-y-3">
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {language === 'np'
                ? 'अहिले प्रत्यक्ष सूची उपलब्ध हुन सकेन। सिधै पोर्टलमा खोलेर हेर्न वा आफ्नो रुट दर्ता गर्न सक्नुहुन्छ।'
                : 'Live route preview is temporarily unavailable. Open the portal directly to browse or post your route.'}
            </p>
            <button
              type="button"
              onClick={() => handleAction('create')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
            >
              <span>{isSignedIn ? (language === 'np' ? 'पोर्टल खोल्नुहोस्' : 'Open Portal') : (language === 'np' ? 'साइन इन गरेर सुरु गर्नुहोस्' : 'Sign in to Continue')}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : hasSearchCriteria && matchTotal > 0 ? (
          <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-300 dark:border-emerald-800 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs sm:text-sm font-extrabold text-emerald-900 dark:text-emerald-200 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'np'
                    ? `${matchTotal} वटा मिल्दो रुट भेटियो!`
                    : `${matchTotal} compatible route${matchTotal === 1 ? '' : 's'} found!`}
                </span>
              </p>
              <span className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 tabular-nums">
                {language === 'np'
                  ? `सटीक: ${results.exact.length} · जिल्ला: ${results.district.length}`
                  : `Exact: ${results.exact.length} · District: ${results.district.length}`}
              </span>
            </div>

            <div className="space-y-2">
              {previewItems.map(({ summary, matchKind }) => (
                <div
                  key={summary.id}
                  className="bg-white dark:bg-slate-900 rounded-xl border border-emerald-200/80 dark:border-emerald-900/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div className="space-y-0.5 min-w-0">
                    <p className="font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                      <span>
                        {summary.currentDistrict}
                        {summary.currentLocalBody ? ` (${summary.currentLocalBody})` : ''}
                      </span>
                      <ArrowLeftRight className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                      <span className="text-teal-700 dark:text-teal-400">
                        {summary.desiredDistrict}
                        {summary.desiredLocalBody ? ` (${summary.desiredLocalBody})` : ''}
                      </span>
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {summary.level} · {summary.rank} · {summary.subject}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${
                      matchKind === 'exact'
                        ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200'
                        : 'bg-teal-100 dark:bg-teal-900/60 text-teal-800 dark:text-teal-200'
                    }`}
                  >
                    {matchKind === 'exact'
                      ? language === 'np' ? 'सटीक मिलान' : 'Exact Match'
                      : language === 'np' ? 'जिल्ला मिलान' : 'District Match'}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => handleAction('view')}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <span>
                  {isSignedIn
                    ? language === 'np' ? 'पोर्टलमा विवरण र सम्पर्क हेर्नुहोस्' : 'View Full Match in Portal'
                    : language === 'np' ? 'सम्पर्क हेर्न साइन इन गर्नुहोस्' : 'Sign In to View Contact & Connect'}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={resetSearch}
                className="px-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                {language === 'np' ? 'खाली' : 'Clear'}
              </button>
            </div>
          </div>
        ) : previewItems.length > 0 ? (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                {hasSearchCriteria
                  ? language === 'np'
                    ? `सम्बन्धित सक्रिय रुटहरू (${results.related.length})`
                    : `Related active routes (${results.related.length})`
                  : language === 'np'
                  ? 'हाल सक्रिय रुटहरू (अनाम पूर्वावलोकन)'
                  : 'Recent active routes (anonymized preview)'}
              </span>
              {hasSearchCriteria && (
                <button
                  type="button"
                  onClick={resetSearch}
                  className="text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  {language === 'np' ? 'फिल्टर खाली गर्नुहोस्' : 'Clear'}
                </button>
              )}
            </div>

            <div className="space-y-2">
              {previewItems.map(({ summary }) => (
                <div
                  key={summary.id}
                  className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs space-y-0.5"
                >
                  <p className="font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>
                      {summary.currentDistrict}
                      {summary.currentLocalBody ? ` (${summary.currentLocalBody})` : ''}
                    </span>
                    <ArrowLeftRight className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                    <span className="text-teal-700 dark:text-teal-400">
                      {summary.desiredDistrict}
                      {summary.desiredLocalBody ? ` (${summary.desiredLocalBody})` : ''}
                    </span>
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {summary.level} · {summary.rank} · {summary.subject}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => handleAction(hasSearchCriteria ? 'create' : 'view')}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                {hasSearchCriteria ? (
                  <>
                    <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {isSignedIn
                        ? language === 'np' ? 'यो रुट दर्ता गर्नुहोस्' : 'Post This Route'
                        : language === 'np' ? 'यो रुट दर्ता गर्न साइन इन' : 'Post This Route (Sign In)'}
                    </span>
                  </>
                ) : (
                  <>
                    <span>
                      {isSignedIn
                        ? language === 'np' ? 'पूर्ण पोर्टल खोल्नुहोस्' : 'Open Full Portal'
                        : language === 'np' ? 'विवरण हेर्न र जोडिन साइन इन' : 'Sign In to Browse & Connect'}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 p-5 text-center space-y-3">
            <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
              {hasSearchCriteria
                ? language === 'np'
                  ? 'यो रुटमा अहिले मिल्दो सक्रिय अनुरोध छैन।'
                  : 'No active matches for this route yet.'
                : language === 'np'
                ? 'पहिलो पारस्परिक सरुवा रुट दर्ता गर्नुहोस्!'
                : 'Be the first to post a mutual transfer route!'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {language === 'np'
                ? 'आफ्नो रुट सुरक्षित राख्नुहोस् — मिल्दो शिक्षक जोडिनासाथ घण्टी र अलर्ट सूचना स्वतः पाउनुहुनेछ।'
                : 'Save your route now and get notified automatically the moment a matching teacher joins.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => handleAction('create')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isSignedIn
                    ? language === 'np' ? 'यो रुट दर्ता गर्नुहोस्' : 'Post This Route'
                    : language === 'np' ? 'यो रुट दर्ता गर्न साइन इन' : 'Sign In & Save This Route'}
                </span>
              </button>
              {hasSearchCriteria && (
                <button
                  type="button"
                  onClick={resetSearch}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  {language === 'np' ? 'खाली गर्नुहोस्' : 'Clear'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
