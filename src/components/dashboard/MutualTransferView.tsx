import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  Info,
  Loader2,
  LogIn,
  Mail,
  MapPin,
  Phone,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { User } from '../../types';
import { Language } from '../../data/translations';
import { EDCU_OFFICES } from '../../data/edcuDirectoryData';
import { PROVINCE_SUMMARIES } from '../../data/teacherTransferData';
import { useFirebaseAuth } from '../../context/AuthContext';
import { isQuotaExceededError } from '../../firebase';
import {
  MutualTransferRequest,
  RankOption,
  TeachingLevelOption,
  createMutualTransferRequest,
  deleteMutualTransferRequest,
  subscribeActiveTransferRequests,
  subscribeMyTransferRequests,
  toggleMutualTransferStatus,
} from '../../services/mutualTransferService';

export type { MutualTransferRequest, TeachingLevelOption, RankOption };

const LEVEL_OPTIONS: TeachingLevelOption[] = [
  'प्राथमिक तह',
  'निम्न माध्यमिक तह',
  'माध्यमिक तह',
];

const RANK_OPTIONS: RankOption[] = [
  'प्रथम श्रेणी',
  'द्वितीय श्रेणी',
  'तृतीय श्रेणी',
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

interface MutualTransferViewProps {
  currentUser: User;
  language: Language;
  onOpenTransferGuide: () => void;
  onOpenLogin?: () => void;
  onToast?: (msg: string) => void;
}

export const MutualTransferView: React.FC<MutualTransferViewProps> = ({
  currentUser,
  language,
  onOpenTransferGuide,
  onOpenLogin,
  onToast,
}) => {
  const { firebaseUser, authReady } = useFirebaseAuth();
  const uid = firebaseUser?.uid || null;

  const [activeRequests, setActiveRequests] = useState<MutualTransferRequest[]>([]);
  const [myRequests, setMyRequests] = useState<MutualTransferRequest[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<'browse' | 'my' | 'create'>('browse');

  // Browse filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCurrentDistrict, setFilterCurrentDistrict] = useState('');
  const [filterDesiredDistrict, setFilterDesiredDistrict] = useState('');
  const [filterLevel, setFilterLevel] = useState<string>('');

  // Form state
  const [teacherName, setTeacherName] = useState(currentUser.name || '');
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [level, setLevel] = useState<TeachingLevelOption>('निम्न माध्यमिक तह');
  const [rank, setRank] = useState<RankOption>('तृतीय श्रेणी');
  const [subject, setSubject] = useState('नेपाली');
  const [currentProvinceNo, setCurrentProvinceNo] = useState<number>(3);
  const [currentDistrict, setCurrentDistrict] = useState('काठमाडौँ');
  const [currentLocalBody, setCurrentLocalBody] = useState('');
  const [desiredProvinceNo, setDesiredProvinceNo] = useState<number>(3);
  const [desiredDistrict, setDesiredDistrict] = useState('चितवन');
  const [desiredLocalBody, setDesiredLocalBody] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser.name && !teacherName) {
      setTeacherName(currentUser.name);
    }
  }, [currentUser.name, teacherName]);

  useEffect(() => {
    if (!authReady || !uid) {
      setActiveRequests([]);
      setMyRequests([]);
      setLoadingList(false);
      setSyncError(null);
      return;
    }

    setLoadingList(true);
    setSyncError(null);

    let activeLoaded = false;
    let mineLoaded = false;
    const markReady = () => {
      if (activeLoaded && mineLoaded) setLoadingList(false);
    };

    const handleSubError = (err: unknown) => {
      setLoadingList(false);
      if (isQuotaExceededError(err)) {
        setSyncError(
          language === 'np'
            ? 'आजको Firestore डेटाबेस कोटा सकिएको छ। कृपया भोलि पुनः प्रयास गर्नुहोस्।'
            : 'Daily Firestore quota exceeded. Please try again tomorrow.'
        );
      } else {
        setSyncError(
          language === 'np'
            ? 'डेटाबेसबाट पारस्परिक सरुवा अनुरोध लोड गर्न सकिएन।'
            : 'Could not load mutual transfer requests from Firestore.'
        );
      }
    };

    const unsubActive = subscribeActiveTransferRequests(
      (items) => {
        setActiveRequests(items);
        activeLoaded = true;
        markReady();
      },
      handleSubError
    );

    const unsubMine = subscribeMyTransferRequests(
      uid,
      (items) => {
        setMyRequests(items);
        mineLoaded = true;
        markReady();
      },
      handleSubError
    );

    return () => {
      unsubActive();
      unsubMine();
    };
  }, [authReady, uid, language]);

  const currentProvinceDistricts = useMemo(
    () => EDCU_OFFICES.filter((o) => o.provinceNo === currentProvinceNo),
    [currentProvinceNo]
  );

  const desiredProvinceDistricts = useMemo(
    () => EDCU_OFFICES.filter((o) => o.provinceNo === desiredProvinceNo),
    [desiredProvinceNo]
  );

  const selectedDesiredEdcu = useMemo(
    () => EDCU_OFFICES.find((o) => o.districtNp === desiredDistrict) || null,
    [desiredDistrict]
  );

  // Reciprocal pair check strictly on real Firestore active requests (zero fabricated data)
  const reciprocalMatchIds = useMemo(() => {
    const matched = new Set<string>();
    for (let i = 0; i < activeRequests.length; i += 1) {
      for (let j = i + 1; j < activeRequests.length; j += 1) {
        const a = activeRequests[i];
        const b = activeRequests[j];
        if (
          a.currentDistrict === b.desiredDistrict &&
          a.desiredDistrict === b.currentDistrict &&
          a.level === b.level &&
          a.subject === b.subject
        ) {
          matched.add(a.id);
          matched.add(b.id);
        }
      }
    }
    return matched;
  }, [activeRequests]);

  const filteredRequests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeRequests.filter((req) => {
      if (filterCurrentDistrict && req.currentDistrict !== filterCurrentDistrict) return false;
      if (filterDesiredDistrict && req.desiredDistrict !== filterDesiredDistrict) return false;
      if (filterLevel && req.level !== filterLevel) return false;
      if (q) {
        const hay = `${req.teacherName} ${req.currentDistrict} ${req.desiredDistrict} ${req.subject} ${req.level} ${req.currentLocalBody} ${req.desiredLocalBody}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeRequests, searchQuery, filterCurrentDistrict, filterDesiredDistrict, filterLevel]);

  const activeCount = activeRequests.length;

  const handleCurrentProvinceChange = (provNo: number) => {
    setCurrentProvinceNo(provNo);
    const first = EDCU_OFFICES.find((o) => o.provinceNo === provNo);
    if (first) setCurrentDistrict(first.districtNp);
  };

  const handleDesiredProvinceChange = (provNo: number) => {
    setDesiredProvinceNo(provNo);
    const first = EDCU_OFFICES.find((o) => o.provinceNo === provNo);
    if (first) setDesiredDistrict(first.districtNp);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!uid) {
      setFormError(
        language === 'np'
          ? 'अनुरोध सुरक्षित गर्न कृपया Google वा Facebook बाट लगइन गर्नुहोस्।'
          : 'Please sign in with Google or Facebook to save your request to Firestore.'
      );
      return;
    }

    if (!teacherName.trim()) {
      setFormError(language === 'np' ? 'कृपया शिक्षकको नाम प्रविष्ट गर्नुहोस्।' : 'Please enter your name.');
      return;
    }
    if (currentDistrict === desiredDistrict && currentLocalBody.trim() === desiredLocalBody.trim()) {
      setFormError(
        language === 'np'
          ? 'हाल कार्यरत र जान चाहेको स्थान फरक हुनुपर्छ।'
          : 'Current and desired locations must be different.'
      );
      return;
    }
    if (phone.trim() && !/^[0-9+\-\s]{7,20}$/.test(phone.trim())) {
      setFormError(
        language === 'np'
          ? 'कृपया मान्य सम्पर्क नम्बर प्रविष्ट गर्नुहोस्।'
          : 'Please enter a valid phone number.'
      );
      return;
    }

    setIsSaving(true);
    try {
      await createMutualTransferRequest(uid, {
        teacherName: teacherName.trim(),
        phone: phone.trim(),
        level,
        rank,
        subject,
        currentProvinceNo,
        currentDistrict,
        currentLocalBody: currentLocalBody.trim(),
        desiredProvinceNo,
        desiredDistrict,
        desiredLocalBody: desiredLocalBody.trim(),
        notes: notes.trim(),
      });
      setNotes('');
      setCurrentLocalBody('');
      setDesiredLocalBody('');
      setActiveSubTab('my');
      onToast?.(
        language === 'np'
          ? 'तपाईंको पारस्परिक सरुवा अनुरोध सुरक्षित रूपमा डेटाबेसमा दर्ता गरियो।'
          : 'Your mutual transfer request has been saved to Firestore.'
      );
    } catch (error) {
      setFormError(
        isQuotaExceededError(error)
          ? language === 'np'
            ? 'आजको Firestore डेटाबेस कोटा सकिएको छ। कृपया भोलि पुनः प्रयास गर्नुहोस्।'
            : 'Daily Firestore quota exceeded. Please try again tomorrow.'
          : language === 'np'
          ? 'अनुरोध सुरक्षित गर्न सकिएन। कृपया पुनः प्रयास गर्नुहोस्।'
          : 'Could not save your request. Please try again.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleStatus = async (req: MutualTransferRequest) => {
    setBusyId(req.id);
    try {
      await toggleMutualTransferStatus(req.id, req.status === 'active' ? 'paused' : 'active');
      onToast?.(
        language === 'np'
          ? req.status === 'active' ? 'अनुरोध रोकियो।' : 'अनुरोध पुनः सक्रिय गरियो।'
          : req.status === 'active' ? 'Request paused.' : 'Request activated.'
      );
    } catch {
      onToast?.(language === 'np' ? 'अवस्था अद्यावधिक गर्न सकिएन।' : 'Could not update status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    try {
      await deleteMutualTransferRequest(id);
      onToast?.(language === 'np' ? 'अनुरोध हटाइयो।' : 'Request removed.');
    } catch {
      onToast?.(language === 'np' ? 'अनुरोध हटाउन सकिएन।' : 'Could not delete request.');
    } finally {
      setBusyId(null);
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setFilterCurrentDistrict('');
    setFilterDesiredDistrict('');
    setFilterLevel('');
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
            <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{language === 'np' ? 'पारस्परिक सरुवा पोर्टल' : 'Mutual Transfer Workspace'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {language === 'np' ? 'पारस्परिक सरुवा (Mutual Transfer)' : 'Mutual Teacher Transfer'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            {language === 'np'
              ? 'आफ्नो हाल कार्यरत स्थान, जान चाहेको स्थान, तह र विषयअनुसार पारस्परिक सरुवा अनुरोध दर्ता गर्नुहोस् वा मिल्ने जोडी जाँच गर्नुहोस्।'
              : 'Submit your transfer preferences by district, level, and subject, and check reciprocal matches.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenTransferGuide}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            <span>{language === 'np' ? 'सरुवा नियम र गाइड' : 'Transfer Guide'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab('create')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm shadow-emerald-600/20 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{language === 'np' ? 'नयाँ अनुरोध दर्ता' : 'Post Request'}</span>
          </button>
        </div>
      </div>

      {/* Auth Requirement Banner for Mock/Demo Sessions */}
      {authReady && !uid && (
        <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-xs sm:text-sm text-amber-950 dark:text-amber-100">
              <p className="font-bold">
                {language === 'np'
                  ? 'वास्तविक साझा डेटाबेसका लागि Google वा Facebook बाट लगइन गर्नुहोस्'
                  : 'Sign in with Google or Facebook to access live Mutual Transfer sync'}
              </p>
              <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
                {language === 'np'
                  ? 'तपाईं हाल डेमो वा इमेल/फोन परीक्षण खातामा हुनुहुन्छ। अन्य शिक्षकहरूको वास्तविक अनुरोध हेर्न र आफ्नो अनुरोध सबै डिभाइसमा सुरक्षित गर्न वास्तविक Google वा Facebook लगइन आवश्यक हुन्छ।'
                  : 'You are currently in a local demo/test session. Real Google or Facebook authentication is required to view shared teacher listings and save requests to Firestore.'}
              </p>
            </div>
          </div>
          {onOpenLogin && (
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shrink-0 cursor-pointer"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>{language === 'np' ? 'Google / Facebook लगइन' : 'Sign In Now'}</span>
            </button>
          )}
        </div>
      )}

      {/* Sync Info Banner for Authenticated Firestore Users */}
      {uid && (
        <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 px-4 py-3 flex items-start gap-2.5 text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed">
          <Info className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            {language === 'np'
              ? 'तपाईंका पारस्परिक सरुवा अनुरोधहरू सुरक्षित डेटाबेसमा सबै लगइन गरेका शिक्षकहरूसँग रियल-टाइममा सिङ्क हुन्छन्। पारस्परिक मिलान मात्रले सरुवा स्वतः स्वीकृत हुँदैन; आधिकारिक प्रक्रिया स्थानीय तह / EDCU मार्फत पूरा गर्नुपर्छ।'
              : 'Your mutual transfer requests sync securely in real time across authenticated teachers. A reciprocal match does not guarantee official approval—formal approval goes through your local government and EDCU.'}
          </p>
        </div>
      )}

      {syncError && (
        <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 px-4 py-3 flex items-center gap-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{syncError}</span>
        </div>
      )}

      {/* Honest Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {language === 'np' ? 'मेरा अनुरोधहरू' : 'My Requests'}
          </p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums">
            {myRequests.length}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {language === 'np' ? 'सक्रिय सार्वजनिक अनुरोध' : 'Active Requests'}
          </p>
          <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1 tabular-nums">
            {activeCount}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {language === 'np' ? 'मिल्दो पारस्परिक अनुरोध' : 'Reciprocal Matches'}
          </p>
          <p className="text-2xl font-extrabold text-teal-600 dark:text-teal-400 mt-1 tabular-nums">
            {reciprocalMatchIds.size}
          </p>
        </div>
      </div>

      {/* Section Sub-Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { id: 'browse', label: language === 'np' ? 'खोजी तथा सूची' : 'Browse & Search' },
          {
            id: 'my',
            label: `${language === 'np' ? 'मेरा अनुरोधहरू' : 'My Requests'} (${myRequests.length})`,
          },
          { id: 'create', label: language === 'np' ? 'नयाँ अनुरोध दर्ता' : 'Post Request' },
        ].map((tab) => {
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSubTab(tab.id as 'browse' | 'my' | 'create')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-emerald-400'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: BROWSE & FILTER */}
      {activeSubTab === 'browse' && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'np' ? 'नाम, विषय वा जिल्ला...' : 'Search name, subject...'}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <select
              value={filterCurrentDistrict}
              onChange={(e) => setFilterCurrentDistrict(e.target.value)}
              aria-label={language === 'np' ? 'हाल कार्यरत जिल्ला' : 'Current district'}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">{language === 'np' ? 'हालको जिल्ला (सबै)' : 'Current District (All)'}</option>
              {EDCU_OFFICES.map((o) => (
                <option key={o.id} value={o.districtNp}>
                  {o.districtNp} ({o.districtEn})
                </option>
              ))}
            </select>

            <select
              value={filterDesiredDistrict}
              onChange={(e) => setFilterDesiredDistrict(e.target.value)}
              aria-label={language === 'np' ? 'जान चाहेको जिल्ला' : 'Desired district'}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">{language === 'np' ? 'जान चाहेको जिल्ला (सबै)' : 'Desired District (All)'}</option>
              {EDCU_OFFICES.map((o) => (
                <option key={o.id} value={o.districtNp}>
                  {o.districtNp} ({o.districtEn})
                </option>
              ))}
            </select>

            <select
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              aria-label={language === 'np' ? 'शिक्षण तह' : 'Teaching level'}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">{language === 'np' ? 'सबै तह' : 'All Levels'}</option>
              {LEVEL_OPTIONS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          {loadingList ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-10 flex flex-col items-center justify-center gap-3 text-slate-500">
              <Loader2 className="w-6 h-6 animate-spin text-emerald-600" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold">
                {language === 'np' ? 'डेटाबेसबाट अनुरोधहरू लोड हुँदैछन्...' : 'Loading requests from Firestore...'}
              </span>
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 sm:p-10 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <ArrowLeftRight className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {activeRequests.length === 0
                  ? language === 'np'
                    ? 'अहिलेसम्म कुनै पारस्परिक सरुवा अनुरोध दर्ता गरिएको छैन।'
                    : 'No mutual transfer requests posted yet.'
                  : language === 'np'
                  ? 'तपाईंको फिल्टरसँग मिल्ने अनुरोध भेटिएन।'
                  : 'No requests match your filters.'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
                {activeRequests.length === 0
                  ? language === 'np'
                    ? 'हाल कार्यरत र जान चाहेको जिल्लासहित आफ्नो अनुरोध दर्ता गर्नुहोस्। वास्तविक शिक्षक डेटा मात्र देखाइने भएकाले कुनै नक्कली प्रोफाइल राखिएको छैन।'
                    : 'Post your transfer preference with your current and desired district. No mock profiles are displayed.'
                  : language === 'np'
                  ? 'फिल्टर खाली गरेर पुनः खोज्नुहोस्।'
                  : 'Clear filters to view all saved requests.'}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
                {activeRequests.length > 0 && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                  >
                    {language === 'np' ? 'फिल्टर खाली गर्नुहोस्' : 'Reset Filters'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveSubTab('create')}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>{language === 'np' ? 'आफ्नो अनुरोध दर्ता गर्नुहोस्' : 'Create Your Request'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRequests.map((req) => {
                const isMatched = reciprocalMatchIds.has(req.id);
                return (
                  <article
                    key={req.id}
                    className={`bg-white dark:bg-slate-900 rounded-2xl border p-5 space-y-4 ${
                      isMatched
                        ? 'border-emerald-500 ring-1 ring-emerald-500/20'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          {req.teacherName}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {req.level} · {req.rank} · {req.subject}
                        </p>
                      </div>
                      {isMatched && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{language === 'np' ? 'स्थान मिलान' : 'Matched'}</span>
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-xs sm:text-sm">
                      <div>
                        <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                          {language === 'np' ? 'हालको स्थान' : 'From'}
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">
                          {req.currentDistrict}
                        </span>
                        {req.currentLocalBody && (
                          <span className="block text-[11px] text-slate-500 truncate">
                            {req.currentLocalBody}
                          </span>
                        )}
                      </div>
                      <ArrowLeftRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                      <div>
                        <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                          {language === 'np' ? 'जान चाहेको' : 'To'}
                        </span>
                        <span className="font-bold text-emerald-700 dark:text-emerald-400">
                          {req.desiredDistrict}
                        </span>
                        {req.desiredLocalBody && (
                          <span className="block text-[11px] text-slate-500 truncate">
                            {req.desiredLocalBody}
                          </span>
                        )}
                      </div>
                    </div>

                    {req.notes && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {req.notes}
                      </p>
                    )}

                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{req.createdAt}</span>
                      {req.phone && (
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                          <Phone className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                          <span>{req.phone}</span>
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: MY REQUESTS */}
      {activeSubTab === 'my' && (
        <div className="space-y-4">
          {myRequests.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {language === 'np'
                  ? 'तपाईंले अहिलेसम्म कुनै अनुरोध दर्ता गर्नुभएको छैन।'
                  : 'You have not posted any requests yet.'}
              </p>
              <button
                type="button"
                onClick={() => setActiveSubTab('create')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>{language === 'np' ? 'पहिलो अनुरोध दर्ता गर्नुहोस्' : 'Create First Request'}</span>
              </button>
            </div>
          ) : (
            myRequests.map((req) => {
              const isMatched = reciprocalMatchIds.has(req.id);
              const isBusy = busyId === req.id;
              return (
                <div
                  key={req.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {req.currentDistrict} → {req.desiredDistrict}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          req.status === 'active'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        · {req.status === 'active' ? (language === 'np' ? 'सक्रिय' : 'Active') : (language === 'np' ? 'रोकिएको' : 'Paused')}
                      </span>
                      {isMatched && (
                        <span className="text-xs font-bold text-teal-700 dark:text-teal-400">
                          · {language === 'np' ? 'पारस्परिक मिलान भेटियो' : 'Reciprocal match found'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {req.teacherName} · {req.level} · {req.rank} · {req.subject}
                    </p>
                    {(req.currentLocalBody || req.desiredLocalBody) && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {req.currentLocalBody || '-'} → {req.desiredLocalBody || '-'}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleToggleStatus(req)}
                      className="px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 disabled:opacity-60 cursor-pointer"
                    >
                      {req.status === 'active'
                        ? language === 'np' ? 'रोक्नुहोस्' : 'Pause'
                        : language === 'np' ? 'सक्रिय गर्नुहोस्' : 'Activate'}
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleDelete(req.id)}
                      aria-label={language === 'np' ? 'अनुरोध हटाउनुहोस्' : 'Delete request'}
                      className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-950/70 disabled:opacity-60 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* SUB-TAB 3: CREATE REQUEST FORM */}
      {activeSubTab === 'create' && (
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-5 shadow-2xs"
        >
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? 'पारस्परिक सरुवा अनुरोध फाराम' : 'Post Mutual Transfer Preference'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'np'
                ? 'सटीक तह, श्रेणी, विषय र जिल्ला चयन गरी अनुरोध सुरक्षित गर्नुहोस्।'
                : 'Enter accurate teaching level, rank, subject, and preferred districts.'}
            </p>
          </div>

          {formError && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {language === 'np' ? 'शिक्षकको पूरा नाम *' : 'Full Name *'}
              </span>
              <input
                type="text"
                value={teacherName}
                onChange={(e) => setTeacherName(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {language === 'np'
                  ? 'सम्पर्क फोन नम्बर (ऐच्छिक — लगइन गरेका शिक्षकलाई देखिने)'
                  : 'Phone Number (Optional — visible to signed-in teachers)'}
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength={20}
                placeholder="98XXXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {language === 'np' ? 'शिक्षण तह *' : 'Teaching Level *'}
              </span>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as TeachingLevelOption)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {LEVEL_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {language === 'np' ? 'श्रेणी *' : 'Rank *'}
                </span>
                <select
                  value={rank}
                  onChange={(e) => setRank(e.target.value as RankOption)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {RANK_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {language === 'np' ? 'विषय *' : 'Subject *'}
                </span>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {SUBJECT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-slate-100 dark:border-slate-800">
            {/* Current Location */}
            <div className="space-y-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <p className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                {language === 'np' ? 'हाल कार्यरत स्थान' : 'Current Posting Location'}
              </p>
              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {language === 'np' ? 'प्रदेश' : 'Province'}
                </span>
                <select
                  value={currentProvinceNo}
                  onChange={(e) => handleCurrentProvinceChange(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {PROVINCE_SUMMARIES.map((p) => (
                    <option key={p.provinceNo} value={p.provinceNo}>
                      {p.provinceNp}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {language === 'np' ? 'जिल्ला' : 'District'}
                </span>
                <select
                  value={currentDistrict}
                  onChange={(e) => setCurrentDistrict(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {currentProvinceDistricts.map((o) => (
                    <option key={o.id} value={o.districtNp}>
                      {o.districtNp} ({o.districtEn})
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {language === 'np' ? 'स्थानीय तह / विद्यालय (ऐच्छिक)' : 'Municipality / School (Optional)'}
                </span>
                <input
                  type="text"
                  value={currentLocalBody}
                  onChange={(e) => setCurrentLocalBody(e.target.value)}
                  placeholder={language === 'np' ? 'जस्तै: काठमाडौँ महानगरपालिका' : 'e.g. Kathmandu Metro'}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </label>
            </div>

            {/* Desired Location */}
            <div className="space-y-3 p-4 rounded-xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60">
              <p className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                {language === 'np' ? 'जान चाहेको स्थान' : 'Desired Transfer Location'}
              </p>
              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  {language === 'np' ? 'प्रदेश' : 'Province'}
                </span>
                <select
                  value={desiredProvinceNo}
                  onChange={(e) => handleDesiredProvinceChange(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {PROVINCE_SUMMARIES.map((p) => (
                    <option key={p.provinceNo} value={p.provinceNo}>
                      {p.provinceNp}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  {language === 'np' ? 'जिल्ला' : 'District'}
                </span>
                <select
                  value={desiredDistrict}
                  onChange={(e) => setDesiredDistrict(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {desiredProvinceDistricts.map((o) => (
                    <option key={o.id} value={o.districtNp}>
                      {o.districtNp} ({o.districtEn})
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  {language === 'np' ? 'स्थानीय तह / क्षेत्र (ऐच्छिक)' : 'Municipality / Area (Optional)'}
                </span>
                <input
                  type="text"
                  value={desiredLocalBody}
                  onChange={(e) => setDesiredLocalBody(e.target.value)}
                  placeholder={language === 'np' ? 'जस्तै: भरतपुर महानगरपालिका' : 'e.g. Bharatpur Metro'}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </label>
            </div>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {language === 'np' ? 'थप विवरण / टिप्पणी (ऐच्छिक)' : 'Additional Notes (Optional)'}
            </span>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                language === 'np'
                  ? 'जस्तै: दरबन्दी प्रकार, सहज हुने विद्यालय क्षेत्र वा समन्वय समय...'
                  : 'e.g. Preferred school area, post type, or contact availability...'
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </label>

          {/* Verified EDCU contact reference for desired district */}
          {selectedDesiredEdcu && (
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
              <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'np'
                    ? `${selectedDesiredEdcu.districtNp} EDCU कार्यालय सम्पर्क विवरण`
                    : `${selectedDesiredEdcu.districtEn} EDCU Office Contact`}
                </span>
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span>{selectedDesiredEdcu.locationNp}</span>
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Phone className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span>{selectedDesiredEdcu.phone}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span>{selectedDesiredEdcu.email}</span>
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setActiveSubTab('browse')}
              className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm font-bold cursor-pointer"
            >
              {language === 'np' ? 'रद्द गर्नुहोस्' : 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={isSaving || !uid}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm shadow-emerald-600/20 disabled:opacity-60 cursor-pointer"
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {isSaving
                  ? language === 'np' ? 'सुरक्षित हुँदैछ...' : 'Saving...'
                  : language === 'np' ? 'अनुरोध सुरक्षित गर्नुहोस्' : 'Save Request'}
              </span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
