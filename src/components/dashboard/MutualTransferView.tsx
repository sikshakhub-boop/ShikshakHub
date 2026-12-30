import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  Bell,
  Building2,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Copy,
  Edit3,
  ExternalLink,
  Info,
  Loader2,
  LogIn,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
  School,
  Search,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { User } from '../../types';
import { Language } from '../../data/translations';
import { EDCU_OFFICES } from '../../data/edcuDirectoryData';
import { PROVINCE_SUMMARIES } from '../../data/teacherTransferData';
import {
  getLocalGovernmentWards,
  getLocalGovernmentsByDistrict,
} from '../../data/nepalLocalGovernments';
import { useFirebaseAuth } from '../../context/AuthContext';
import { isQuotaExceededError } from '../../firebase';
import {
  CreateMutualTransferInput,
  MutualTransferRequest,
  RankOption,
  TeachingLevelOption,
  createMutualTransferRequest,
  deleteMutualTransferRequest,
  subscribeActiveTransferRequests,
  subscribeMyTransferRequests,
  toggleMutualTransferStatus,
  updateMutualTransferRequest,
} from '../../services/mutualTransferService';
import {
  TRANSFER_PROCESS_STEPS,
  TransferConnection,
  TransferStepId,
  buildConnectionId,
  cancelTransferConnection,
  respondToTransferConnection,
  sendTransferConnectionRequest,
  subscribeMyTransferConnections,
  updateTransferConnectionSteps,
} from '../../services/transferConnectionService';
import {
  computeMatchSummary,
  getDesiredList,
  isSampleId,
} from '../../utils/mutualTransferMatch';
import { consumeTransferSearchIntent } from '../../services/publicTransferSummaryService';
import { apiFetch } from '../../services/apiClient';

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

const MAX_DESIRED_PALIKAS = 5;

const GENERIC_INSTITUTIONS = new Set([
  'सामुदायिक / संस्थागत विद्यालय',
  'सामुदायिक / संस्थागत विद्यालय (नेपाल)',
  'विद्यालय / कलेज (नेपाल)',
  'नेपाल शिक्षा मञ्च (Nepal Education)',
]);

function resolveDistrictFromProfile(rawDistrict?: string): { provinceNo: number; districtNp: string } {
  if (!rawDistrict) return { provinceNo: 3, districtNp: 'काठमाडौँ' };
  const cleaned = rawDistrict.split('(')[0].trim().toLowerCase();
  const matched = EDCU_OFFICES.find(
    (o) =>
      o.districtNp === rawDistrict.trim() ||
      o.districtEn.toLowerCase() === cleaned ||
      o.districtEn.toLowerCase() === rawDistrict.trim().toLowerCase()
  );
  if (matched) return { provinceNo: matched.provinceNo, districtNp: matched.districtNp };
  return { provinceNo: 3, districtNp: 'काठमाडौँ' };
}

function resolveLevelFromProfile(raw?: string): TeachingLevelOption {
  if (!raw) return 'निम्न माध्यमिक तह';
  if (raw.includes('प्राथमिक')) return 'प्राथमिक तह';
  if (raw.includes('निम्न') || raw.includes('आधारभूत')) return 'निम्न माध्यमिक तह';
  if (raw.includes('माध्यमिक')) return 'माध्यमिक तह';
  return 'निम्न माध्यमिक तह';
}

function resolveSubjectFromProfile(subjects?: string[]): string {
  const first = subjects?.[0]?.trim() || '';
  if (!first) return 'नेपाली';
  const exact = SUBJECT_OPTIONS.find((s) => s === first);
  if (exact) return exact;
  if (first.includes('गणित')) return 'गणित';
  if (first.includes('विज्ञान')) return 'विज्ञान';
  if (first.includes('अंग्रेजी') || first.toLowerCase().includes('eng')) return 'अंग्रेजी';
  if (first.includes('नेपाली')) return 'नेपाली';
  if (first.includes('सामाजिक')) return 'सामाजिक अध्ययन';
  if (first.includes('लेखा') || first.includes('अर्थ')) return 'लेखा / अर्थशास्त्र';
  if (first.includes('कम्प्युटर') || first.toLowerCase().includes('ict')) return 'कम्प्युटर / सूचना प्रविधि';
  return 'नेपाली';
}

function findEdcuByLocation(locationSummary: string) {
  const district = locationSummary.split('—')[0].trim();
  return EDCU_OFFICES.find((o) => o.districtNp === district) || null;
}

type TransferSubTab = 'browse' | 'matches' | 'process' | 'my' | 'create';

interface MutualTransferSharedData {
  activeRequests: MutualTransferRequest[];
  myRequests: MutualTransferRequest[];
  connections: TransferConnection[];
  loadingList: boolean;
  syncError: string | null;
}

interface MutualTransferSampleMode {
  enabled: boolean;
  hasActiveRequest: boolean;
  onEnable: () => void;
  onExit: () => void;
  onSimulateIncoming: () => void;
  setSampleConnections: React.Dispatch<React.SetStateAction<TransferConnection[]>>;
}

interface MutualTransferBackendHooks {
  isSupabase: boolean;
  onRefreshData: () => Promise<void>;
}

interface MutualTransferViewProps {
  currentUser: User;
  language: Language;
  onOpenTransferGuide: () => void;
  onOpenLogin?: () => void;
  onToast?: (msg: string) => void;
  onAlertCountChange?: (count: number) => void;
  subTabIntent?: { tab: TransferSubTab; nonce: number } | null;
  sharedData?: MutualTransferSharedData;
  sampleMode?: MutualTransferSampleMode;
  backend?: MutualTransferBackendHooks;
}

export const MutualTransferView: React.FC<MutualTransferViewProps> = ({
  currentUser,
  language,
  onOpenTransferGuide,
  onOpenLogin,
  onToast,
  onAlertCountChange,
  subTabIntent,
  sharedData,
  sampleMode,
  backend,
}) => {
  const { firebaseUser, authReady } = useFirebaseAuth();
  const uid = firebaseUser?.uid || null;

  const profileDefaults = useMemo(() => {
    const loc = resolveDistrictFromProfile(currentUser.district);
    const school =
      currentUser.institution && !GENERIC_INSTITUTIONS.has(currentUser.institution.trim())
        ? currentUser.institution.trim()
        : '';
    return {
      teacherName: currentUser.name || '',
      phone: currentUser.phone || '',
      level: resolveLevelFromProfile(currentUser.teachingLevel),
      subject: resolveSubjectFromProfile(currentUser.subjects),
      currentProvinceNo: loc.provinceNo,
      currentDistrict: loc.districtNp,
      currentSchoolName: school,
      hasProfileData: Boolean(currentUser.name || currentUser.phone || school || currentUser.district),
    };
  }, [currentUser]);

  const [localActiveRequests, setLocalActiveRequests] = useState<MutualTransferRequest[]>([]);
  const [localMyRequests, setLocalMyRequests] = useState<MutualTransferRequest[]>([]);
  const [localConnections, setLocalConnections] = useState<TransferConnection[]>([]);
  const [localLoadingList, setLocalLoadingList] = useState(false);
  const [localSyncError, setLocalSyncError] = useState<string | null>(null);

  const activeRequests = sharedData ? sharedData.activeRequests : localActiveRequests;
  const myRequests = sharedData ? sharedData.myRequests : localMyRequests;
  const connections = sharedData ? sharedData.connections : localConnections;
  const loadingList = sharedData ? sharedData.loadingList : localLoadingList;
  const syncError = sharedData ? sharedData.syncError : localSyncError;

  const [isSaving, setIsSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [busyConnId, setBusyConnId] = useState<string | null>(null);
  const [copiedPhoneId, setCopiedPhoneId] = useState<string | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<TransferSubTab>(
    subTabIntent?.tab || 'browse'
  );
  const [editingRequest, setEditingRequest] = useState<MutualTransferRequest | null>(null);

  // Honor explicit deep-link jumps from Dashboard Bell Notifications
  useEffect(() => {
    if (subTabIntent?.tab) {
      setActiveSubTab(subTabIntent.tab);
    }
  }, [subTabIntent?.nonce, subTabIntent?.tab]);

  // Apply non-PII route intent carried over from the public landing page finder
  useEffect(() => {
    const intent = consumeTransferSearchIntent();
    if (!intent) return;
    const hasFields = Boolean(
      intent.currentDistrict ||
        intent.currentLocalBody ||
        intent.desiredDistrict ||
        intent.desiredLocalBody ||
        intent.level ||
        intent.subject
    );
    if (!hasFields) return;

    if (intent.action === 'create') {
      if (intent.level) setLevel(intent.level);
      if (intent.subject) setSubject(intent.subject);
      if (intent.currentDistrict) {
        const office = EDCU_OFFICES.find((o) => o.districtNp === intent.currentDistrict);
        if (office) setCurrentProvinceNo(office.provinceNo);
        setCurrentDistrict(intent.currentDistrict);
        setCurrentLocalBody(intent.currentLocalBody || '');
      }
      if (intent.desiredDistrict) {
        const office = EDCU_OFFICES.find((o) => o.districtNp === intent.desiredDistrict);
        if (office) setDesiredProvinceNo(office.provinceNo);
        setDesiredDistrict(intent.desiredDistrict);
        setDesiredLocalBodies(intent.desiredLocalBody ? [intent.desiredLocalBody] : []);
      }
      setEditingRequest(null);
      setActiveSubTab('create');
      onToast?.(
        language === 'np'
          ? 'तपाईंले खोज्नुभएको रुट फाराममा स्वतः भरियो — बाँकी विवरण पूरा गरी दर्ता गर्नुहोस्।'
          : 'Your searched route was pre-filled — review and post your request.'
      );
    } else {
      if (intent.currentDistrict) setFilterCurrentDistrict(intent.currentDistrict);
      if (intent.currentLocalBody) setFilterCurrentPalika(intent.currentLocalBody);
      if (intent.desiredDistrict) setFilterDesiredDistrict(intent.desiredDistrict);
      if (intent.desiredLocalBody) setFilterDesiredPalika(intent.desiredLocalBody);
      if (intent.level) setFilterLevel(intent.level);
      if (intent.subject) setFilterSubject(intent.subject);
      setActiveSubTab('browse');
    }
  }, []);

  // Connection composer & confirmation states
  const [composingConnKey, setComposingConnKey] = useState<string | null>(null);
  const [connMessageDraft, setConnMessageDraft] = useState('');
  const [confirmCompleteId, setConfirmCompleteId] = useState<string | null>(null);
  const [dismissedAlertKey, setDismissedAlertKey] = useState<string | null>(null);
  const prevIncomingIdsRef = useRef<Set<string> | null>(null);

  // Browse filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCurrentDistrict, setFilterCurrentDistrict] = useState('');
  const [filterCurrentPalika, setFilterCurrentPalika] = useState('');
  const [filterDesiredDistrict, setFilterDesiredDistrict] = useState('');
  const [filterDesiredPalika, setFilterDesiredPalika] = useState('');
  const [filterLevel, setFilterLevel] = useState('');
  const [filterRank, setFilterRank] = useState('');
  const [filterSubject, setFilterSubject] = useState('');

  // Form state (auto-filled from user profile, editable manually)
  const [teacherName, setTeacherName] = useState(profileDefaults.teacherName);
  const [phone, setPhone] = useState(profileDefaults.phone);
  const [showPhonePublicly, setShowPhonePublicly] = useState(true);
  const [level, setLevel] = useState<TeachingLevelOption>(profileDefaults.level);
  const [rank, setRank] = useState<RankOption>('तृतीय श्रेणी');
  const [subject, setSubject] = useState(profileDefaults.subject);
  const [currentProvinceNo, setCurrentProvinceNo] = useState<number>(profileDefaults.currentProvinceNo);
  const [currentDistrict, setCurrentDistrict] = useState(profileDefaults.currentDistrict);
  const [currentLocalBody, setCurrentLocalBody] = useState('');
  const [currentWardNo, setCurrentWardNo] = useState('');
  const [currentSchoolName, setCurrentSchoolName] = useState(profileDefaults.currentSchoolName);
  const [desiredProvinceNo, setDesiredProvinceNo] = useState<number>(3);
  const [desiredDistrict, setDesiredDistrict] = useState(
    profileDefaults.currentDistrict === 'चितवन' ? 'काठमाडौँ' : 'चितवन'
  );
  const [desiredLocalBodies, setDesiredLocalBodies] = useState<string[]>([]);
  const [desiredWardNo, setDesiredWardNo] = useState('');
  const [desiredSchoolName, setDesiredSchoolName] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [palikaResetNote, setPalikaResetNote] = useState<string | null>(null);

  // Fallback standalone Firestore subscriptions (skipped when Dashboard provides sharedData)
  useEffect(() => {
    if (sharedData) return;

    if (!authReady || !uid) {
      setLocalActiveRequests([]);
      setLocalMyRequests([]);
      setLocalConnections([]);
      setLocalLoadingList(false);
      setLocalSyncError(null);
      prevIncomingIdsRef.current = null;
      return;
    }

    setLocalLoadingList(true);
    setLocalSyncError(null);

    let activeLoaded = false;
    let mineLoaded = false;
    const markReady = () => {
      if (activeLoaded && mineLoaded) setLocalLoadingList(false);
    };

    const handleSubError = (err: unknown) => {
      setLocalLoadingList(false);
      if (isQuotaExceededError(err)) {
        setLocalSyncError(
          language === 'np'
            ? 'आजको Firestore डेटाबेस कोटा सकिएको छ। कृपया भोलि पुनः प्रयास गर्नुहोस्।'
            : 'Daily Firestore quota exceeded. Please try again tomorrow.'
        );
      } else {
        setLocalSyncError(
          language === 'np'
            ? 'डेटाबेसबाट पारस्परिक सरुवा अनुरोध लोड गर्न सकिएन।'
            : 'Could not load mutual transfer requests from Firestore.'
        );
      }
    };

    const unsubActive = subscribeActiveTransferRequests(
      (items) => {
        setLocalActiveRequests(items);
        activeLoaded = true;
        markReady();
      },
      handleSubError
    );

    const unsubMine = subscribeMyTransferRequests(
      uid,
      (items) => {
        setLocalMyRequests(items);
        mineLoaded = true;
        markReady();
      },
      handleSubError
    );

    const unsubConnections = subscribeMyTransferConnections(
      uid,
      (items) => {
        setLocalConnections(items);
        const incomingIds = new Set(
          items.filter((c) => c.status === 'pending' && c.receiverId === uid).map((c) => c.id)
        );
        if (prevIncomingIdsRef.current !== null) {
          let hasNew = false;
          incomingIds.forEach((id) => {
            if (!prevIncomingIdsRef.current?.has(id)) hasNew = true;
          });
          if (hasNew) {
            onToast?.(
              language === 'np'
                ? 'नयाँ पारस्परिक सरुवा सम्पर्क प्रस्ताव प्राप्त भयो!'
                : 'New mutual transfer connection request received!'
            );
          }
        }
        prevIncomingIdsRef.current = incomingIds;
      },
      (err) => {
        if (isQuotaExceededError(err)) {
          handleSubError(err);
        }
      }
    );

    return () => {
      unsubActive();
      unsubMine();
      unsubConnections();
    };
  }, [sharedData, authReady, uid, language, onToast]);

  // District & local government options
  const currentProvinceDistricts = useMemo(
    () => EDCU_OFFICES.filter((o) => o.provinceNo === currentProvinceNo),
    [currentProvinceNo]
  );

  const desiredProvinceDistricts = useMemo(
    () => EDCU_OFFICES.filter((o) => o.provinceNo === desiredProvinceNo),
    [desiredProvinceNo]
  );

  const currentPalikaOptions = useMemo(
    () => getLocalGovernmentsByDistrict(currentDistrict),
    [currentDistrict]
  );

  const desiredPalikaOptions = useMemo(
    () => getLocalGovernmentsByDistrict(desiredDistrict),
    [desiredDistrict]
  );

  const availableDesiredPalikas = useMemo(
    () => desiredPalikaOptions.filter((p) => !desiredLocalBodies.includes(p.nameNp)),
    [desiredPalikaOptions, desiredLocalBodies]
  );

  const currentWardMax = useMemo(() => {
    if (!currentLocalBody) return 0;
    return getLocalGovernmentWards(currentDistrict, currentLocalBody);
  }, [currentDistrict, currentLocalBody]);

  const desiredWardMax = useMemo(() => {
    if (desiredLocalBodies.length === 0) return 0;
    return desiredLocalBodies.reduce((max, name) => {
      const count = getLocalGovernmentWards(desiredDistrict, name);
      return count > max ? count : max;
    }, 0);
  }, [desiredDistrict, desiredLocalBodies]);

  const filterCurrentPalikaOptions = useMemo(
    () => (filterCurrentDistrict ? getLocalGovernmentsByDistrict(filterCurrentDistrict) : []),
    [filterCurrentDistrict]
  );

  const filterDesiredPalikaOptions = useMemo(
    () => (filterDesiredDistrict ? getLocalGovernmentsByDistrict(filterDesiredDistrict) : []),
    [filterDesiredDistrict]
  );

  const selectedDesiredEdcu = useMemo(
    () => EDCU_OFFICES.find((o) => o.districtNp === desiredDistrict) || null,
    [desiredDistrict]
  );

  // Unified cross-account reciprocal match summary
  const matchSummary = useMemo(
    () => computeMatchSummary(uid, activeRequests, myRequests),
    [uid, activeRequests, myRequests]
  );

  const matchBadgeById = matchSummary.matchBadgeById;
  const myMatches = {
    exact: matchSummary.exactMatches,
    district: matchSummary.districtMatches,
  };
  const totalExactGlobal = matchSummary.totalExactGlobal;
  const totalDistrictGlobal = matchSummary.totalDistrictGlobal;
  const selfTestMatchCount = matchSummary.selfTestMatchCount;
  const nearMatches = matchSummary.nearMatches;
  const myActiveCount = matchSummary.myActiveCount;
  const otherActiveCount = matchSummary.otherActiveCount;

  const myMatchByCandidateId = useMemo(() => {
    const map = new Map<string, { kind: 'exact' | 'district'; myReq: MutualTransferRequest }>();
    for (const pair of matchSummary.exactMatches) {
      map.set(pair.candidate.id, { kind: 'exact', myReq: pair.myReq });
    }
    for (const pair of matchSummary.districtMatches) {
      if (!map.has(pair.candidate.id)) {
        map.set(pair.candidate.id, { kind: 'district', myReq: pair.myReq });
      }
    }
    return map;
  }, [matchSummary.exactMatches, matchSummary.districtMatches]);

  const connectionById = useMemo(() => {
    const map = new Map<string, TransferConnection>();
    for (const c of connections) map.set(c.id, c);
    return map;
  }, [connections]);

  const incomingPending = useMemo(
    () => (uid ? connections.filter((c) => c.status === 'pending' && c.receiverId === uid) : []),
    [connections, uid]
  );

  const sentPending = useMemo(
    () => (uid ? connections.filter((c) => c.status === 'pending' && c.senderId === uid) : []),
    [connections, uid]
  );

  const acceptedConnections = useMemo(
    () => connections.filter((c) => c.status === 'accepted'),
    [connections]
  );

  const historyConnections = useMemo(
    () => connections.filter((c) => c.status === 'completed' || c.status === 'declined'),
    [connections]
  );

  const myMatchTotal = myMatches.exact.length + myMatches.district.length;
  const activeProcessCount = incomingPending.length + acceptedConnections.length;
  const totalAlertCount = incomingPending.length + myMatchTotal;

  useEffect(() => {
    onAlertCountChange?.(uid ? totalAlertCount : 0);
  }, [uid, totalAlertCount, onAlertCountChange]);

  const filteredRequests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeRequests.filter((req) => {
      if (filterCurrentDistrict && req.currentDistrict !== filterCurrentDistrict) return false;
      if (filterCurrentPalika && req.currentLocalBody !== filterCurrentPalika) return false;
      if (filterDesiredDistrict && req.desiredDistrict !== filterDesiredDistrict) return false;
      if (filterDesiredPalika && !getDesiredList(req).includes(filterDesiredPalika)) return false;
      if (filterLevel && req.level !== filterLevel) return false;
      if (filterRank && req.rank !== filterRank) return false;
      if (filterSubject && req.subject !== filterSubject) return false;
      if (q) {
        const palikas = getDesiredList(req).join(' ');
        const hay = `${req.teacherName} ${req.currentDistrict} ${req.desiredDistrict} ${req.subject} ${req.level} ${req.rank} ${req.currentLocalBody} ${req.currentSchoolName} ${palikas} ${req.desiredSchoolName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    activeRequests,
    searchQuery,
    filterCurrentDistrict,
    filterCurrentPalika,
    filterDesiredDistrict,
    filterDesiredPalika,
    filterLevel,
    filterRank,
    filterSubject,
  ]);

  const handleCurrentProvinceChange = (provNo: number) => {
    setCurrentProvinceNo(provNo);
    const first = EDCU_OFFICES.find((o) => o.provinceNo === provNo);
    if (first) {
      setCurrentDistrict(first.districtNp);
      setCurrentLocalBody('');
      setCurrentWardNo('');
    }
  };

  const handleCurrentDistrictChange = (distNp: string) => {
    setCurrentDistrict(distNp);
    setCurrentLocalBody('');
    setCurrentWardNo('');
  };

  const handleDesiredProvinceChange = (provNo: number) => {
    setDesiredProvinceNo(provNo);
    const first = EDCU_OFFICES.find((o) => o.provinceNo === provNo);
    if (first) {
      if (desiredLocalBodies.length > 0) {
        setPalikaResetNote(
          language === 'np'
            ? 'जिल्ला परिवर्तन भएकोले अघिल्लो छानिएको स्थानीय तह सूची खाली गरिएको छ।'
            : 'Selected local governments were cleared because the desired district changed.'
        );
      }
      setDesiredDistrict(first.districtNp);
      setDesiredLocalBodies([]);
      setDesiredWardNo('');
    }
  };

  const handleDesiredDistrictChange = (distNp: string) => {
    if (desiredLocalBodies.length > 0 && distNp !== desiredDistrict) {
      setPalikaResetNote(
        language === 'np'
          ? 'सबै ५ स्थानीय तह एउटै जिल्लाभित्र हुनुपर्ने भएकोले सूची खाली गरिएको छ।'
          : 'All 5 desired local governments must be within one district, so the list was cleared.'
      );
    }
    setDesiredDistrict(distNp);
    setDesiredLocalBodies([]);
    setDesiredWardNo('');
  };

  const handleAddDesiredPalika = (palikaName: string) => {
    if (!palikaName) return;
    setPalikaResetNote(null);
    if (desiredLocalBodies.includes(palikaName)) return;
    if (desiredLocalBodies.length >= MAX_DESIRED_PALIKAS) {
      setFormError(
        language === 'np'
          ? `अधिकतम ${MAX_DESIRED_PALIKAS} वटा मात्र स्थानीय तह छान्न सकिन्छ।`
          : `You can select up to ${MAX_DESIRED_PALIKAS} local governments.`
      );
      return;
    }
    setDesiredLocalBodies((prev) => [...prev, palikaName]);
    setFormError(null);
  };

  const handleRemoveDesiredPalika = (palikaName: string) => {
    setDesiredLocalBodies((prev) => prev.filter((item) => item !== palikaName));
  };

  const resetFormToProfile = () => {
    setEditingRequest(null);
    setTeacherName(profileDefaults.teacherName);
    setPhone(profileDefaults.phone);
    setShowPhonePublicly(true);
    setLevel(profileDefaults.level);
    setRank('तृतीय श्रेणी');
    setSubject(profileDefaults.subject);
    setCurrentProvinceNo(profileDefaults.currentProvinceNo);
    setCurrentDistrict(profileDefaults.currentDistrict);
    setCurrentLocalBody('');
    setCurrentWardNo('');
    setCurrentSchoolName(profileDefaults.currentSchoolName);
    setDesiredProvinceNo(3);
    setDesiredDistrict(profileDefaults.currentDistrict === 'चितवन' ? 'काठमाडौँ' : 'चितवन');
    setDesiredLocalBodies([]);
    setDesiredWardNo('');
    setDesiredSchoolName('');
    setNotes('');
    setFormError(null);
    setPalikaResetNote(null);
  };

  const handleStartCreate = () => {
    resetFormToProfile();
    setActiveSubTab('create');
  };

  const handleStartEdit = (req: MutualTransferRequest) => {
    setEditingRequest(req);
    setTeacherName(req.teacherName);
    setPhone(req.phone);
    setShowPhonePublicly(req.showPhonePublicly !== false);
    setLevel(req.level);
    setRank(req.rank);
    setSubject(req.subject);
    setCurrentProvinceNo(req.currentProvinceNo);
    setCurrentDistrict(req.currentDistrict);
    setCurrentLocalBody(req.currentLocalBody);
    setCurrentWardNo(req.currentWardNo || '');
    setCurrentSchoolName(req.currentSchoolName || '');
    setDesiredProvinceNo(req.desiredProvinceNo);
    setDesiredDistrict(req.desiredDistrict);
    setDesiredLocalBodies(getDesiredList(req));
    setDesiredWardNo(req.desiredWardNo || '');
    setDesiredSchoolName(req.desiredSchoolName || '');
    setNotes(req.notes || '');
    setFormError(null);
    setPalikaResetNote(null);
    setActiveSubTab('create');
  };

  const handleApplyMyPreferencesFilter = () => {
    const firstActive = myRequests.find((r) => r.status === 'active') || myRequests[0];
    if (!firstActive) return;
    setFilterCurrentDistrict(firstActive.desiredDistrict);
    setFilterCurrentPalika('');
    setFilterDesiredDistrict(firstActive.currentDistrict);
    setFilterDesiredPalika(firstActive.currentLocalBody || '');
    setFilterLevel(firstActive.level);
    setFilterSubject(firstActive.subject);
    setFilterRank('');
    setActiveSubTab('browse');
    onToast?.(
      language === 'np'
        ? 'तपाईंको अनुरोधअनुसार फिल्टर लागू गरियो।'
        : 'Filters applied from your transfer preference.'
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!uid) {
      setFormError(
        language === 'np'
          ? 'अनुरोध सुरक्षित गर्न कृपया Google वा Facebook बाट लगइन गर्नुहोस्।'
          : 'Please sign in with Google or Facebook to save your request.'
      );
      return;
    }

    if (!teacherName.trim()) {
      setFormError(language === 'np' ? 'कृपया शिक्षकको नाम प्रविष्ट गर्नुहोस्।' : 'Please enter your name.');
      return;
    }
    if (!currentLocalBody.trim()) {
      setFormError(
        language === 'np'
          ? 'कृपया हाल कार्यरत स्थानीय तह छनोट गर्नुहोस्।'
          : 'Please select your current local government.'
      );
      return;
    }
    if (desiredLocalBodies.length === 0) {
      setFormError(
        language === 'np'
          ? 'कृपया जान चाहेको कम्तीमा १ स्थानीय तह छनोट गर्नुहोस् (अधिकतम ५)।'
          : 'Please select at least 1 desired local government (max 5).'
      );
      return;
    }
    if (
      currentDistrict === desiredDistrict &&
      desiredLocalBodies.length === 1 &&
      desiredLocalBodies[0] === currentLocalBody
    ) {
      setFormError(
        language === 'np'
          ? 'हाल कार्यरत र जान चाहेको स्थानीय तह फरक हुनुपर्छ।'
          : 'Current and desired local governments must be different.'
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

    const input: CreateMutualTransferInput = {
      teacherName: teacherName.trim(),
      phone: phone.trim(),
      level,
      rank,
      subject,
      currentProvinceNo,
      currentDistrict,
      currentLocalBody: currentLocalBody.trim(),
      currentWardNo: currentWardNo.trim(),
      currentSchoolName: currentSchoolName.trim(),
      desiredProvinceNo,
      desiredDistrict,
      desiredLocalBodies,
      desiredWardNo: desiredWardNo.trim(),
      desiredSchoolName: desiredSchoolName.trim(),
      notes: notes.trim(),
      showPhonePublicly,
    };

    setIsSaving(true);
    try {
      if (backend?.isSupabase) {
        if (editingRequest) {
          await apiFetch(`/api/transfer/requests/${editingRequest.id}`, {
            method: 'PATCH',
            body: JSON.stringify({ ...input, status: editingRequest.status }),
          });
          onToast?.(
            language === 'np'
              ? 'तपाईंको पारस्परिक सरुवा अनुरोध सफलतापूर्वक अद्यावधिक गरियो।'
              : 'Your mutual transfer request has been updated.'
          );
        } else {
          await apiFetch('/api/transfer/requests', {
            method: 'POST',
            body: JSON.stringify(input),
          });
          onToast?.(
            language === 'np'
              ? 'तपाईंको पारस्परिक सरुवा अनुरोध सुरक्षित रूपमा दर्ता गरियो।'
              : 'Your mutual transfer request has been saved.'
          );
        }
        await backend.onRefreshData();
      } else if (editingRequest) {
        await updateMutualTransferRequest(editingRequest.id, editingRequest.status, input);
        onToast?.(
          language === 'np'
            ? 'तपाईंको पारस्परिक सरुवा अनुरोध सफलतापूर्वक अद्यावधिक गरियो।'
            : 'Your mutual transfer request has been updated.'
        );
      } else {
        await createMutualTransferRequest(uid, input);
        onToast?.(
          language === 'np'
            ? 'तपाईंको पारस्परिक सरुवा अनुरोध सुरक्षित रूपमा डेटाबेसमा दर्ता गरियो।'
            : 'Your mutual transfer request has been saved.'
        );
      }
      resetFormToProfile();
      setActiveSubTab('my');
    } catch (error) {
      setFormError(
        isQuotaExceededError(error)
          ? language === 'np'
            ? 'आजको डेटाबेस कोटा सकिएको छ। कृपया भोलि पुनः प्रयास गर्नुहोस्।'
            : 'Daily database quota exceeded. Please try again tomorrow.'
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
      const nextStatus = req.status === 'active' ? 'paused' : 'active';
      if (backend?.isSupabase) {
        await apiFetch(`/api/transfer/requests/${req.id}/status`, {
          method: 'PATCH',
          body: JSON.stringify({ status: nextStatus }),
        });
        await backend.onRefreshData();
      } else {
        await toggleMutualTransferStatus(req.id, nextStatus);
      }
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
      if (backend?.isSupabase) {
        await apiFetch(`/api/transfer/requests/${id}`, { method: 'DELETE' });
        await backend.onRefreshData();
      } else {
        await deleteMutualTransferRequest(id);
      }
      if (editingRequest?.id === id) resetFormToProfile();
      onToast?.(language === 'np' ? 'अनुरोध हटाइयो।' : 'Request removed.');
    } catch {
      onToast?.(language === 'np' ? 'अनुरोध हटाउन सकिएन।' : 'Could not delete request.');
    } finally {
      setBusyId(null);
    }
  };

  const handleCopyPhone = async (id: string, phoneVal: string) => {
    try {
      await navigator.clipboard.writeText(phoneVal);
      setCopiedPhoneId(id);
      onToast?.(language === 'np' ? 'फोन नम्बर कपी गरियो।' : 'Phone number copied.');
      window.setTimeout(() => setCopiedPhoneId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      onToast?.(phoneVal);
    }
  };

  const handleSendConnection = async (
    myReq: MutualTransferRequest,
    partnerReq: MutualTransferRequest,
    matchType: 'exact' | 'district'
  ) => {
    const key = buildConnectionId(myReq.id, partnerReq.id);
    if (isSampleId(partnerReq.id) && sampleMode) {
      const nowMs = Date.now();
      const sampleConn: TransferConnection = {
        id: key,
        senderId: uid || myReq.ownerId,
        senderName: myReq.teacherName,
        senderPhone: myReq.phone,
        senderRequestId: myReq.id,
        senderLocation: `${myReq.currentDistrict}${myReq.currentLocalBody ? ` — ${myReq.currentLocalBody}` : ''}`,
        receiverId: partnerReq.ownerId,
        receiverName: partnerReq.teacherName,
        receiverPhone: partnerReq.phone,
        receiverRequestId: partnerReq.id,
        receiverLocation: `${partnerReq.currentDistrict}${
          partnerReq.currentLocalBody ? ` — ${partnerReq.currentLocalBody}` : ''
        }`,
        matchType,
        level: myReq.level,
        subject: myReq.subject,
        message: connMessageDraft.trim(),
        status: 'pending',
        completedSteps: [],
        createdAtMs: nowMs,
        updatedAtMs: nowMs,
      };
      sampleMode.setSampleConnections((prev) => [
        sampleConn,
        ...prev.filter((c) => c.id !== key),
      ]);
      setComposingConnKey(null);
      setConnMessageDraft('');
      setActiveSubTab('process');
      onToast?.(
        language === 'np'
          ? 'नमूना सम्पर्क प्रस्ताव पठाइयो! "स्वीकार अनुकरण" थिचेर ६-चरण ट्र्याकर परीक्षण गर्नुहोस्।'
          : 'Sample request sent! Click "Simulate Accept" to unlock the 6-step tracker.'
      );
      return;
    }

    setBusyConnId(key);
    try {
      if (backend?.isSupabase) {
        await apiFetch('/api/transfer/connections', {
          method: 'POST',
          body: JSON.stringify({
            myRequestId: myReq.id,
            partnerRequestId: partnerReq.id,
            matchType,
            message: connMessageDraft,
          }),
        });
        await backend.onRefreshData();
      } else {
        await sendTransferConnectionRequest({
          myRequest: myReq,
          partnerRequest: partnerReq,
          matchType,
          message: connMessageDraft,
        });
      }
      setComposingConnKey(null);
      setConnMessageDraft('');
      onToast?.(
        language === 'np'
          ? 'सम्पर्क प्रस्ताव पठाइयो। स्वीकार हुनासाथ ६-चरण प्रक्रिया ट्र्याकर खुल्नेछ।'
          : 'Connection request sent! Once accepted, the shared 6-step tracker unlocks.'
      );
    } catch (error) {
      onToast?.(
        isQuotaExceededError(error)
          ? language === 'np' ? 'आजको डेटाबेस कोटा सकिएको छ।' : 'Daily database quota exceeded.'
          : language === 'np' ? 'प्रस्ताव पठाउन सकिएन। कृपया पुनः प्रयास गर्नुहोस्।' : 'Could not send connection request.'
      );
    } finally {
      setBusyConnId(null);
    }
  };

  const handleSimulatePartnerAccept = (connId: string) => {
    if (!sampleMode) return;
    sampleMode.setSampleConnections((prev) =>
      prev.map((c) =>
        c.id === connId ? { ...c, status: 'accepted', updatedAtMs: Date.now() } : c
      )
    );
    setActiveSubTab('process');
    onToast?.(
      language === 'np'
        ? 'नमूना स्वीकार भयो! अब ६-चरणको साझा प्रक्रिया ट्र्याकर परीक्षण गर्नुहोस्।'
        : 'Sample accepted! Test the shared 6-step process tracker below.'
    );
  };

  const handleRespondConnection = async (connId: string, decision: 'accepted' | 'declined') => {
    if (isSampleId(connId) && sampleMode) {
      sampleMode.setSampleConnections((prev) =>
        prev.map((c) =>
          c.id === connId ? { ...c, status: decision, updatedAtMs: Date.now() } : c
        )
      );
      onToast?.(
        decision === 'accepted'
          ? language === 'np'
            ? 'नमूना प्रस्ताव स्वीकार भयो! ६-चरण प्रक्रिया ट्र्याकर खुल्यो।'
            : 'Sample request accepted! 6-step tracker is now unlocked.'
          : language === 'np' ? 'नमूना प्रस्ताव अस्वीकार गरियो।' : 'Sample request declined.'
      );
      if (decision === 'accepted') setActiveSubTab('process');
      return;
    }

    setBusyConnId(connId);
    try {
      if (backend?.isSupabase) {
        await apiFetch(`/api/transfer/connections/${connId}/respond`, {
          method: 'PATCH',
          body: JSON.stringify({ decision }),
        });
        await backend.onRefreshData();
      } else {
        await respondToTransferConnection(connId, decision);
      }
      onToast?.(
        decision === 'accepted'
          ? language === 'np'
            ? 'प्रस्ताव स्वीकार भयो! अब ६-चरण प्रक्रिया ट्र्याकरबाट अघि बढ्नुहोस्।'
            : 'Request accepted! Continue in the shared 6-step process tracker.'
          : language === 'np' ? 'प्रस्ताव अस्वीकार गरियो।' : 'Request declined.'
      );
      if (decision === 'accepted') setActiveSubTab('process');
    } catch (error) {
      onToast?.(
        isQuotaExceededError(error)
          ? language === 'np' ? 'आजको डेटाबेस कोटा सकिएको छ।' : 'Daily database quota exceeded.'
          : language === 'np' ? 'प्रस्ताव अद्यावधिक गर्न सकिएन।' : 'Could not update request.'
      );
    } finally {
      setBusyConnId(null);
    }
  };

  const handleCancelConnection = async (connId: string) => {
    if (isSampleId(connId) && sampleMode) {
      sampleMode.setSampleConnections((prev) => prev.filter((c) => c.id !== connId));
      onToast?.(language === 'np' ? 'नमूना प्रस्ताव हटाइयो।' : 'Sample request removed.');
      return;
    }

    setBusyConnId(connId);
    try {
      if (backend?.isSupabase) {
        await apiFetch(`/api/transfer/connections/${connId}`, { method: 'DELETE' });
        await backend.onRefreshData();
      } else {
        await cancelTransferConnection(connId);
      }
      onToast?.(language === 'np' ? 'प्रस्ताव हटाइयो।' : 'Connection request removed.');
    } catch {
      onToast?.(language === 'np' ? 'प्रस्ताव हटाउन सकिएन।' : 'Could not remove request.');
    } finally {
      setBusyConnId(null);
    }
  };

  const handleToggleProcessStep = async (conn: TransferConnection, stepId: TransferStepId) => {
    const exists = conn.completedSteps.includes(stepId);
    const nextSteps = exists
      ? conn.completedSteps.filter((s) => s !== stepId)
      : [...conn.completedSteps, stepId];

    if (isSampleId(conn.id) && sampleMode) {
      sampleMode.setSampleConnections((prev) =>
        prev.map((c) =>
          c.id === conn.id
            ? { ...c, completedSteps: nextSteps, updatedAtMs: Date.now() }
            : c
        )
      );
      return;
    }

    setBusyConnId(conn.id);
    try {
      if (backend?.isSupabase) {
        await apiFetch(`/api/transfer/connections/${conn.id}/steps`, {
          method: 'PATCH',
          body: JSON.stringify({ completedSteps: nextSteps, markCompleted: false }),
        });
        await backend.onRefreshData();
      } else {
        await updateTransferConnectionSteps(conn.id, nextSteps, false);
      }
    } catch (error) {
      onToast?.(
        isQuotaExceededError(error)
          ? language === 'np' ? 'आजको डेटाबेस कोटा सकिएको छ।' : 'Daily database quota exceeded.'
          : language === 'np' ? 'चरण अद्यावधिक गर्न सकिएन।' : 'Could not update step.'
      );
    } finally {
      setBusyConnId(null);
    }
  };

  const handleMarkCompleted = async (conn: TransferConnection) => {
    const allSteps = TRANSFER_PROCESS_STEPS.map((s) => s.id);
    if (isSampleId(conn.id) && sampleMode) {
      sampleMode.setSampleConnections((prev) =>
        prev.map((c) =>
          c.id === conn.id
            ? {
                ...c,
                completedSteps: allSteps,
                status: 'completed',
                updatedAtMs: Date.now(),
              }
            : c
        )
      );
      setConfirmCompleteId(null);
      onToast?.(
        language === 'np'
          ? 'नमूना सरुवा सम्पन्न चिन्ह लगाइयो! तपाईंको वास्तविक अनुरोध सुरक्षित र सक्रिय नै छ।'
          : 'Sample transfer marked completed! Your real request remains active.'
      );
      return;
    }

    setBusyConnId(conn.id);
    try {
      if (backend?.isSupabase) {
        await apiFetch(`/api/transfer/connections/${conn.id}/steps`, {
          method: 'PATCH',
          body: JSON.stringify({ completedSteps: allSteps, markCompleted: true }),
        });
        setConfirmCompleteId(null);
        await backend.onRefreshData();
      } else {
        await updateTransferConnectionSteps(conn.id, allSteps, true);
        setConfirmCompleteId(null);

        const myReqId = conn.senderId === uid ? conn.senderRequestId : conn.receiverRequestId;
        const myReqObj = myRequests.find((r) => r.id === myReqId && r.status === 'active');
        if (myReqObj) {
          try {
            await toggleMutualTransferStatus(myReqObj.id, 'paused');
          } catch {
            // Non-fatal: connection is already completed
          }
        }
      }

      onToast?.(
        language === 'np'
          ? 'बधाई छ! सरुवा सम्पन्न चिन्ह लगाइयो र तपाईंको सक्रिय अनुरोध रोकियो।'
          : 'Transfer marked completed and your active listing has been paused.'
      );
    } catch (error) {
      onToast?.(
        isQuotaExceededError(error)
          ? language === 'np' ? 'आजको डेटाबेस कोटा सकिएको छ।' : 'Daily database quota exceeded.'
          : language === 'np' ? 'सरुवा सम्पन्न चिन्ह लगाउन सकिएन।' : 'Could not mark transfer completed.'
      );
    } finally {
      setBusyConnId(null);
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setFilterCurrentDistrict('');
    setFilterCurrentPalika('');
    setFilterDesiredDistrict('');
    setFilterDesiredPalika('');
    setFilterLevel('');
    setFilterRank('');
    setFilterSubject('');
  };

  const renderRequestCard = (
    req: MutualTransferRequest,
    overrideKind?: 'exact' | 'district' | null,
    matchMyReq?: MutualTransferRequest
  ) => {
    const matchKind = overrideKind !== undefined ? overrideKind : matchBadgeById.get(req.id) || null;
    const isMine = uid !== null && req.ownerId === uid;
    const desiredList = getDesiredList(req);
    const edcu = EDCU_OFFICES.find((o) => o.districtNp === req.desiredDistrict);
    const connKey = matchMyReq ? buildConnectionId(matchMyReq.id, req.id) : null;
    const conn = connKey ? connectionById.get(connKey) || null : null;
    const isConnBusy = connKey ? busyConnId === connKey : false;
    const isComposing = connKey !== null && composingConnKey === connKey;

    return (
      <article
        key={matchMyReq ? `${matchMyReq.id}__${req.id}` : req.id}
        className={`bg-white dark:bg-slate-900 rounded-2xl border p-5 space-y-4 transition-colors ${
          matchKind === 'exact'
            ? 'border-emerald-500 ring-1 ring-emerald-500/20'
            : matchKind === 'district'
            ? 'border-teal-400/80'
            : 'border-slate-200 dark:border-slate-800'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white truncate">
                {req.teacherName}
              </h3>
              {isMine && (
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  ({language === 'np' ? 'मेरो अनुरोध' : 'You'})
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {req.level} · {req.rank} · {req.subject}
            </p>
          </div>
          {matchKind && (
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 border ${
                matchKind === 'exact'
                  ? 'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                  : 'bg-teal-50 dark:bg-teal-950/70 border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {matchKind === 'exact'
                  ? language === 'np' ? 'सटीक पालिका मिलान' : 'Exact Match'
                  : language === 'np' ? 'जिल्ला मिलान' : 'District Match'}
              </span>
            </span>
          )}
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-xs sm:text-sm">
          <div className="space-y-0.5 min-w-0">
            <span className="block text-[11px] text-slate-500 dark:text-slate-400">
              {language === 'np' ? 'हालको स्थान' : 'From'}
            </span>
            <span className="block font-bold text-slate-900 dark:text-white">
              {req.currentDistrict}
            </span>
            {req.currentLocalBody && (
              <span className="block text-[11px] font-medium text-slate-700 dark:text-slate-300 leading-snug">
                {req.currentLocalBody}
                {req.currentWardNo ? ` — वडा ${req.currentWardNo}` : ''}
              </span>
            )}
            {req.currentSchoolName && (
              <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 pt-0.5">
                <School className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span className="truncate">{req.currentSchoolName}</span>
              </span>
            )}
          </div>

          <ArrowLeftRight
            className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-4"
            aria-hidden="true"
          />

          <div className="space-y-1 min-w-0">
            <span className="block text-[11px] text-slate-500 dark:text-slate-400">
              {language === 'np' ? 'जान चाहेको' : 'To'}
            </span>
            <span className="block font-bold text-emerald-700 dark:text-emerald-400">
              {req.desiredDistrict}
            </span>
            {desiredList.length > 0 && (
              <ul className="space-y-0.5">
                {desiredList.map((name, idx) => (
                  <li
                    key={name}
                    className="text-[11px] font-medium text-slate-700 dark:text-slate-300 leading-snug"
                  >
                    {idx + 1}. {name}
                    {idx === 0 && req.desiredWardNo ? ` — वडा ${req.desiredWardNo}` : ''}
                  </li>
                ))}
              </ul>
            )}
            {req.desiredSchoolName && (
              <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 pt-0.5">
                <School className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span className="truncate">{req.desiredSchoolName}</span>
              </span>
            )}
          </div>
        </div>

        {req.notes && (
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {req.notes}
          </p>
        )}

        <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{req.createdAt}</span>
            {edcu && matchKind && (
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 dark:text-emerald-400">
                <Building2 className="w-3 h-3" aria-hidden="true" />
                <span>EDCU {edcu.districtNp}: {edcu.phone}</span>
              </span>
            )}
          </div>

          {req.phone ? (
            <div className="flex items-center gap-1.5">
              <a
                href={`tel:${req.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 tabular-nums"
              >
                <Phone className="w-3 h-3" aria-hidden="true" />
                <span>{req.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopyPhone(req.id, req.phone)}
                aria-label={language === 'np' ? 'नम्बर कपी गर्नुहोस्' : 'Copy phone number'}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                {copiedPhoneId === req.id ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          ) : req.phoneHidden ? (
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {language === 'np'
                ? 'सम्पर्क नम्बर आपसी सहमतिपछि देखिनेछ'
                : 'Phone reveals after mutual accept'}
            </span>
          ) : null}
        </div>

        {/* Two-Party Connection Handshake Strip (only inside My Matches tab) */}
        {matchMyReq && connKey && (matchKind === 'exact' || matchKind === 'district') && (
          <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
            {!conn && !isComposing && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {language === 'np'
                    ? 'आधिकारिक प्रक्रिया सँगै ट्र्याक गर्न प्रस्ताव पठाउनुहोस्'
                    : 'Send a request to coordinate the official 6-step process together'}
                </span>
                <button
                  type="button"
                  disabled={isConnBusy}
                  onClick={() => {
                    setComposingConnKey(connKey);
                    setConnMessageDraft('');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{language === 'np' ? 'सम्पर्क प्रस्ताव पठाउनुहोस्' : 'Connect'}</span>
                </button>
              </div>
            )}

            {!conn && isComposing && (
              <div className="space-y-2 p-3 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/60">
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-emerald-900 dark:text-emerald-200">
                    {language === 'np' ? 'छोटो सन्देश (ऐच्छिक)' : 'Short note (optional)'}
                  </span>
                  <textarea
                    rows={2}
                    maxLength={400}
                    value={connMessageDraft}
                    onChange={(e) => setConnMessageDraft(e.target.value)}
                    placeholder={
                      language === 'np'
                        ? 'जस्तै: म पारस्परिक सरुवाका लागि इच्छुक छु, कृपया कुरा गरौं।'
                        : 'e.g. I am interested in a mutual transfer. Let us coordinate.'
                    }
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-800 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </label>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setComposingConnKey(null);
                      setConnMessageDraft('');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    {language === 'np' ? 'रद्द' : 'Cancel'}
                  </button>
                  <button
                    type="button"
                    disabled={isConnBusy}
                    onClick={() => handleSendConnection(matchMyReq, req, matchKind)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-60 cursor-pointer"
                  >
                    {isConnBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" /> : <Send className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{language === 'np' ? 'पठाउनुहोस्' : 'Send'}</span>
                  </button>
                </div>
              </div>
            )}

            {conn && conn.status === 'pending' && conn.senderId === uid && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{language === 'np' ? 'प्रस्ताव पठाइयो (प्रतीक्षामा)' : 'Request Sent (Pending)'}</span>
                </span>
                <button
                  type="button"
                  disabled={isConnBusy}
                  onClick={() => handleCancelConnection(conn.id)}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 disabled:opacity-60 cursor-pointer"
                >
                  {language === 'np' ? 'प्रस्ताव रद्द गर्नुहोस्' : 'Cancel Request'}
                </button>
              </div>
            )}

            {conn && conn.status === 'pending' && conn.receiverId === uid && (
              <div className="space-y-2 p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                <p className="text-xs font-bold text-amber-900 dark:text-amber-200">
                  {language === 'np'
                    ? 'उहाँले तपाईंलाई पारस्परिक सरुवा प्रस्ताव पठाउनुभएको छ:'
                    : 'This teacher sent you a connection request:'}
                </p>
                {conn.message && (
                  <p className="text-xs text-amber-800 dark:text-amber-300 italic">“{conn.message}”</p>
                )}
                <div className="flex items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    disabled={isConnBusy}
                    onClick={() => handleRespondConnection(conn.id, 'accepted')}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-60 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{language === 'np' ? 'स्वीकार गर्नुहोस्' : 'Accept'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={isConnBusy}
                    onClick={() => handleRespondConnection(conn.id, 'declined')}
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 disabled:opacity-60 cursor-pointer"
                  >
                    {language === 'np' ? 'अस्वीकार' : 'Decline'}
                  </button>
                </div>
              </div>
            )}

            {conn && (conn.status === 'accepted' || conn.status === 'completed') && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {conn.status === 'completed'
                      ? language === 'np' ? 'सरुवा सम्पन्न भयो' : 'Transfer Completed'
                      : language === 'np'
                      ? `जोडी स्वीकार भयो (${conn.completedSteps.length}/6 चरण)`
                      : `Connected (${conn.completedSteps.length}/6 steps)`}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setActiveSubTab('process')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 cursor-pointer"
                >
                  <span>{language === 'np' ? 'प्रक्रिया ट्र्याकर खोल्नुहोस् →' : 'Open Tracker →'}</span>
                </button>
              </div>
            )}

            {conn && conn.status === 'declined' && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {language === 'np' ? 'प्रस्ताव अस्वीकृत भएको' : 'Connection Declined'}
                </span>
                {conn.senderId === uid && (
                  <button
                    type="button"
                    disabled={isConnBusy}
                    onClick={() => handleCancelConnection(conn.id)}
                    className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline disabled:opacity-60 cursor-pointer"
                  >
                    {language === 'np' ? 'हटाउनुहोस्' : 'Remove'}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </article>
    );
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
              ? 'नेपालका सबै ७७ जिल्ला र ७५३ स्थानीय तहबाट आफूलाई पायक पर्ने अधिकतम ५ स्थानीय तह छनोट गरी पारस्परिक सरुवा अनुरोध दर्ता र मिलान गर्नुहोस्।'
              : 'Select from all 77 districts and 753 local governments (up to 5 same-district choices) to find verified reciprocal matches.'}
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
            onClick={handleStartCreate}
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

      {/* Sync Info Banner */}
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

      {/* Sample Match Preview Mode Bar (In-Memory Only, Never Saved to Firestore) */}
      {sampleMode?.enabled && (
        <div
          role="status"
          className="rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-800 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5 text-xs text-indigo-950 dark:text-indigo-100">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold">
                {language === 'np'
                  ? 'नमूना परीक्षण मोड सक्रिय — वास्तविक डेटा होइन'
                  : 'Sample Preview Mode Active — Not Saved to Database'}
              </p>
              <p className="text-[11px] text-indigo-800 dark:text-indigo-200/90 mt-0.5">
                {language === 'np'
                  ? 'डेटाबेसमा कुनै नक्कली डेटा सुरक्षित छैन। मिलान अलर्ट, घण्टी सूचना, प्रस्ताव र ६-चरण प्रक्रिया ट्र्याकर परीक्षण गर्नुहोस्।'
                  : 'No fake profiles are stored in Firestore. Test match alerts, Bell notifications, handshakes, and the 6-step tracker safely.'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={sampleMode.onSimulateIncoming}
              className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer"
            >
              {language === 'np' ? 'आएको प्रस्ताव अनुकरण' : 'Simulate Incoming Request'}
            </button>
            <button
              type="button"
              onClick={sampleMode.onExit}
              className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-indigo-300 dark:border-indigo-700 text-indigo-800 dark:text-indigo-200 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-xs font-bold cursor-pointer"
            >
              {language === 'np' ? 'नमूना हटाउनुहोस्' : 'Exit Sample Mode'}
            </button>
          </div>
        </div>
      )}

      {/* Real-Time In-App Match & Connection Alert Banner */}
      {uid &&
        (incomingPending.length > 0 || myMatchTotal > 0) &&
        dismissedAlertKey !== `${incomingPending.length}-${myMatchTotal}` && (
          <div
            role="status"
            className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              incomingPending.length > 0
                ? 'bg-amber-50 dark:bg-amber-950/35 border-amber-300 dark:border-amber-800'
                : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`p-2 rounded-xl shrink-0 ${
                  incomingPending.length > 0
                    ? 'bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300'
                    : 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                <Bell className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="space-y-0.5 text-xs sm:text-sm">
                <p
                  className={`font-bold ${
                    incomingPending.length > 0
                      ? 'text-amber-950 dark:text-amber-100'
                      : 'text-emerald-950 dark:text-emerald-100'
                  }`}
                >
                  {incomingPending.length > 0
                    ? language === 'np'
                      ? `तपाईंलाई ${incomingPending.length} वटा नयाँ सम्पर्क प्रस्ताव आएको छ`
                      : `You have ${incomingPending.length} incoming transfer request${incomingPending.length > 1 ? 's' : ''}`
                    : language === 'np'
                    ? `बधाई छ! तपाईंको अनुरोधसँग मिल्ने ${myMatchTotal} जोडी भेटियो`
                    : `Match found! ${myMatchTotal} compatible transfer match${myMatchTotal > 1 ? 'es' : ''} available`}
                </p>
                <p
                  className={`text-xs ${
                    incomingPending.length > 0
                      ? 'text-amber-800 dark:text-amber-200'
                      : 'text-emerald-800 dark:text-emerald-200'
                  }`}
                >
                  {incomingPending.length > 0
                    ? language === 'np'
                      ? 'स्वीकार गरेपछि दुवै शिक्षकका लागि ६-चरणको साझा सरुवा प्रक्रिया ट्र्याकर खुल्नेछ।'
                      : 'Accepting unlocks the shared 6-step official transfer process tracker.'
                    : language === 'np'
                    ? `${myMatches.exact.length} सटीक पालिका मिलान र ${myMatches.district.length} जिल्ला-स्तरीय मिलान उपलब्ध छन्।`
                    : `${myMatches.exact.length} exact palika and ${myMatches.district.length} district-level match(es) ready to contact.`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveSubTab(incomingPending.length > 0 ? 'process' : 'matches')
                }
                className={`px-3.5 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${
                  incomingPending.length > 0
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                {incomingPending.length > 0
                  ? language === 'np' ? 'प्रस्ताव हेर्नुहोस्' : 'View Requests'
                  : language === 'np' ? 'मिल्दो जोडी हेर्नुहोस्' : 'View Matches'}
              </button>
              <button
                type="button"
                onClick={() =>
                  setDismissedAlertKey(`${incomingPending.length}-${myMatchTotal}`)
                }
                aria-label={language === 'np' ? 'सूचना बन्द गर्नुहोस्' : 'Dismiss alert'}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

      {/* 4 Honest Real-Time Personal KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => setActiveSubTab('my')}
          className="text-left bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 rounded-xl border border-slate-200 dark:border-slate-800 p-4 transition-colors cursor-pointer"
        >
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {language === 'np' ? 'मेरा अनुरोधहरू' : 'My Requests'}
          </p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums">
            {myRequests.length}
          </p>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
            {language === 'np'
              ? `सक्रिय: ${myRequests.filter((r) => r.status === 'active').length}`
              : `Active: ${myRequests.filter((r) => r.status === 'active').length}`}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('browse')}
          className="text-left bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 rounded-xl border border-slate-200 dark:border-slate-800 p-4 transition-colors cursor-pointer"
        >
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {language === 'np' ? 'सक्रिय अनुरोधहरू' : 'Active Listings'}
          </p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums">
            {activeRequests.length}
          </p>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
            {language === 'np' ? 'खोजीका लागि सूची हेर्नुहोस्' : 'Browse all active listings'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('matches')}
          className={`text-left rounded-xl border p-4 transition-colors cursor-pointer ${
            myMatches.exact.length > 0
              ? 'bg-emerald-50/70 dark:bg-emerald-950/35 border-emerald-500 ring-1 ring-emerald-500/30'
              : 'bg-white dark:bg-slate-900 hover:border-emerald-400 dark:hover:border-emerald-700 border-emerald-200 dark:border-emerald-900/60'
          }`}
        >
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {language === 'np' ? 'सटीक पालिका मिलान' : 'Exact Palika Matches'}
          </p>
          <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1 tabular-nums">
            {myMatches.exact.length}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
            {myMatches.exact.length > 0
              ? language === 'np' ? 'जोडी हेर्न क्लिक गर्नुहोस् →' : 'Click to view matches →'
              : nearMatches.length > 0
              ? language === 'np'
                ? `नजिकको मिलान जाँच: ${nearMatches.length}`
                : `Check near matches: ${nearMatches.length}`
              : language === 'np'
              ? `पोर्टल कुल: ${totalExactGlobal}`
              : `Portal total: ${totalExactGlobal}`}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('matches')}
          className={`text-left rounded-xl border p-4 transition-colors cursor-pointer ${
            myMatches.district.length > 0
              ? 'bg-teal-50/70 dark:bg-teal-950/35 border-teal-500 ring-1 ring-teal-500/30'
              : 'bg-white dark:bg-slate-900 hover:border-teal-400 dark:hover:border-teal-700 border-teal-200 dark:border-teal-900/60'
          }`}
        >
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
            {language === 'np' ? 'जिल्ला-स्तरीय मिलान' : 'District Matches'}
          </p>
          <p className="text-2xl font-extrabold text-teal-600 dark:text-teal-400 mt-1 tabular-nums">
            {myMatches.district.length}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
            {myMatches.district.length > 0
              ? language === 'np' ? 'जोडी हेर्न क्लिक गर्नुहोस् →' : 'Click to view matches →'
              : selfTestMatchCount > 0
              ? language === 'np'
                ? 'एउटै खातामा २ मिल्दो अनुरोध'
                : 'Same-account pair detected'
              : language === 'np'
              ? `पोर्टल कुल: ${totalDistrictGlobal}`
              : `Portal total: ${totalDistrictGlobal}`}
          </p>
        </button>
      </div>

      {/* Section Sub-Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { id: 'browse', label: language === 'np' ? 'खोजी तथा सूची' : 'Browse & Search', badge: 0, urgent: false },
          {
            id: 'matches',
            label: `${language === 'np' ? 'मिल्दो जोडी' : 'My Matches'} (${myMatchTotal})`,
            badge: 0,
            urgent: false,
          },
          {
            id: 'process',
            label: `${language === 'np' ? 'प्रक्रिया र समन्वय' : 'Process Tracker'} (${activeProcessCount})`,
            badge: incomingPending.length,
            urgent: incomingPending.length > 0,
          },
          {
            id: 'my',
            label: `${language === 'np' ? 'मेरा अनुरोधहरू' : 'My Requests'} (${myRequests.length})`,
            badge: 0,
            urgent: false,
          },
          {
            id: 'create',
            label: editingRequest
              ? language === 'np' ? 'अनुरोध सम्पादन' : 'Edit Request'
              : language === 'np' ? 'नयाँ अनुरोध दर्ता' : 'Post Request',
            badge: 0,
            urgent: false,
          },
        ].map((tab) => {
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveSubTab(tab.id as 'browse' | 'matches' | 'process' | 'my' | 'create');
              }}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-emerald-400'
              }`}
            >
              <span>{tab.label}</span>
              {tab.badge > 0 && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${
                    isActive
                      ? 'bg-white/25 text-white'
                      : 'bg-amber-500 text-white'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: BROWSE & ENHANCED FILTERS */}
      {activeSubTab === 'browse' && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="relative flex-1 min-w-[220px]">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={language === 'np' ? 'नाम, विद्यालय, पालिका, विषय वा जिल्ला खोज्नुहोस्...' : 'Search teacher, school, palika, subject...'}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {myRequests.length > 0 && (
                <button
                  type="button"
                  onClick={handleApplyMyPreferencesFilter}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100 dark:hover:bg-emerald-900/60 cursor-pointer shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{language === 'np' ? 'मेरो रोजाइसँग मिलाउनुहोस्' : 'Match My Preferences'}</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <select
                value={filterCurrentDistrict}
                onChange={(e) => {
                  setFilterCurrentDistrict(e.target.value);
                  setFilterCurrentPalika('');
                }}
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
                value={filterCurrentPalika}
                onChange={(e) => setFilterCurrentPalika(e.target.value)}
                disabled={!filterCurrentDistrict}
                aria-label={language === 'np' ? 'हालको स्थानीय तह' : 'Current local government'}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
              >
                <option value="">{language === 'np' ? 'हालको स्थानीय तह (सबै)' : 'Current Local Gov (All)'}</option>
                {filterCurrentPalikaOptions.map((p) => (
                  <option key={p.nameNp} value={p.nameNp}>
                    {p.nameNp}
                  </option>
                ))}
              </select>

              <select
                value={filterDesiredDistrict}
                onChange={(e) => {
                  setFilterDesiredDistrict(e.target.value);
                  setFilterDesiredPalika('');
                }}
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
                value={filterDesiredPalika}
                onChange={(e) => setFilterDesiredPalika(e.target.value)}
                disabled={!filterDesiredDistrict}
                aria-label={language === 'np' ? 'जान चाहेको स्थानीय तह' : 'Desired local government'}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
              >
                <option value="">{language === 'np' ? 'जान चाहेको पालिका (सबै)' : 'Desired Local Gov (All)'}</option>
                {filterDesiredPalikaOptions.map((p) => (
                  <option key={p.nameNp} value={p.nameNp}>
                    {p.nameNp}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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

              <select
                value={filterRank}
                onChange={(e) => setFilterRank(e.target.value)}
                aria-label={language === 'np' ? 'श्रेणी' : 'Rank'}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">{language === 'np' ? 'सबै श्रेणी' : 'All Ranks'}</option>
                {RANK_OPTIONS.map((rk) => (
                  <option key={rk} value={rk}>
                    {rk}
                  </option>
                ))}
              </select>

              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                aria-label={language === 'np' ? 'विषय' : 'Subject'}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">{language === 'np' ? 'सबै विषय' : 'All Subjects'}</option>
                {SUBJECT_OPTIONS.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>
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
                  onClick={handleStartCreate}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>{language === 'np' ? 'आफ्नो अनुरोध दर्ता गर्नुहोस्' : 'Create Your Request'}</span>
                </button>
                {sampleMode && !sampleMode.enabled && (
                  <button
                    type="button"
                    onClick={sampleMode.onEnable}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>{language === 'np' ? 'नमूना जोडी परीक्षण' : 'Try Sample Match'}</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[...filteredRequests]
                .sort((a, b) => {
                  const ma = myMatchByCandidateId.get(a.id);
                  const mb = myMatchByCandidateId.get(b.id);
                  const sa = ma ? (ma.kind === 'exact' ? 2 : 1) : 0;
                  const sb = mb ? (mb.kind === 'exact' ? 2 : 1) : 0;
                  if (sb !== sa) return sb - sa;
                  return b.createdAtMs - a.createdAtMs;
                })
                .map((req) => {
                  const mineMatch = myMatchByCandidateId.get(req.id);
                  return renderRequestCard(
                    req,
                    mineMatch ? mineMatch.kind : undefined,
                    mineMatch?.myReq
                  );
                })}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: DEDICATED MY MATCHES TAB */}
      {activeSubTab === 'matches' && (
        <div className="space-y-6">
          {myRequests.filter((r) => r.status === 'active').length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {language === 'np'
                  ? 'मिल्दो जोडी हेर्न पहिले कम्तीमा एउटा सक्रिय अनुरोध दर्ता गर्नुहोस्।'
                  : 'Post an active request first to see your reciprocal matches.'}
              </p>
              <button
                type="button"
                onClick={handleStartCreate}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>{language === 'np' ? 'नयाँ अनुरोध दर्ता गर्नुहोस्' : 'Post Request'}</span>
              </button>
            </div>
          ) : myMatchTotal === 0 ? (
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-7 text-center space-y-2.5">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {language === 'np'
                    ? 'अहिलेसम्म तपाईंको तह, विषय र स्थानीय तहसँग पूर्ण मिल्ने जोडी भेटिएको छैन।'
                    : 'No exact or district-level reciprocal matches found yet.'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-lg mx-auto tabular-nums">
                  {language === 'np'
                    ? `लाइभ स्थिति: मेरा सक्रिय अनुरोध ${myActiveCount} · अन्य शिक्षकका सक्रिय अनुरोध ${otherActiveCount}`
                    : `Live status: ${myActiveCount} active request(s) by you · ${otherActiveCount} active request(s) by other teachers`}
                </p>
                {selfTestMatchCount > 0 && (
                  <div className="mt-2 max-w-lg mx-auto rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 px-4 py-3 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                    {language === 'np'
                      ? 'नोट: तपाईंकै खाताबाट दर्ता भएका २ अनुरोधहरू आपसमा मिल्दो देखिन्छन्, तर वास्तविक पारस्परिक सरुवाका लागि दोस्रो शिक्षकको फरक Google/Facebook खाताबाट अनुरोध दर्ता हुनुपर्छ।'
                      : 'Note: Two of your own requests match each other, but real mutual transfers require two separate teacher accounts.'}
                  </div>
                )}
                {sampleMode && !sampleMode.enabled && (
                  <div className="pt-2 flex flex-col items-center gap-2">
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 max-w-md">
                      {language === 'np'
                        ? 'डेटाबेस ठीकसँग जोडिएको छ; हाल अर्को शिक्षक खाताबाट मिल्दो अनुरोध नभएको हो। सबै सुविधा परीक्षण गर्न तलको नमूना बटन थिच्नुहोस्:'
                        : 'Firestore is connected — there is simply no matching second teacher account yet. Preview the full flow safely:'}
                    </p>
                    <button
                      type="button"
                      onClick={sampleMode.onEnable}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-sm cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {language === 'np'
                          ? 'नमूना जोडी परीक्षण (Try Sample Match)'
                          : 'Try Sample Match'}
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {/* Live Match Diagnostic — exact reasons why candidate pairs did not match */}
              {nearMatches.length > 0 && (
                <section className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-amber-700 dark:text-amber-400">
                      {language === 'np'
                        ? `मिलान जाँच — नजिकका अनुरोधहरू (${nearMatches.length})`
                        : `Match Diagnostic — Near Matches (${nearMatches.length})`}
                    </h3>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {language === 'np'
                        ? 'यी अनुरोधमा कुन विवरण फरक छ तल देखाइएको छ'
                        : 'Exact differences blocking a mutual match are listed below'}
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {nearMatches.map(({ candidate, myReq, reasons }) => {
                      const reasonLabels = reasons.map((r) => {
                        if (r === 'same_owner') {
                          return language === 'np'
                            ? 'एउटै खाताबाट दर्ता (फरक खाता आवश्यक)'
                            : 'Same account (needs separate teacher account)';
                        }
                        if (r === 'level_mismatch') {
                          return language === 'np'
                            ? `तह फरक: ${myReq.level} ≠ ${candidate.level}`
                            : `Level mismatch: ${myReq.level} ≠ ${candidate.level}`;
                        }
                        if (r === 'subject_mismatch') {
                          return language === 'np'
                            ? `विषय फरक: ${myReq.subject} ≠ ${candidate.subject}`
                            : `Subject mismatch: ${myReq.subject} ≠ ${candidate.subject}`;
                        }
                        if (r === 'paused') {
                          return language === 'np'
                            ? 'तपाईंको अनुरोध रोकिएको (Paused) छ'
                            : 'Your request is paused';
                        }
                        return language === 'np'
                          ? 'एकातर्फी जिल्ला मात्र मिल्यो (दोहोरो आवश्यक)'
                          : 'One-way district only (must be reciprocal)';
                      });

                      return (
                        <div
                          key={`${myReq.id}__${candidate.id}`}
                          className="bg-white dark:bg-slate-900 rounded-xl border border-amber-200 dark:border-amber-900/70 p-4 space-y-2 text-xs"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="font-bold text-slate-900 dark:text-white">
                                {candidate.teacherName}
                              </span>
                              <span className="text-slate-500 dark:text-slate-400">
                                {' '}
                                · {candidate.currentDistrict} → {candidate.desiredDistrict}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleStartEdit(myReq)}
                              className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                            >
                              {language === 'np' ? 'मेरो अनुरोध सम्पादन' : 'Edit My Request'}
                            </button>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {candidate.level} · {candidate.subject}
                            {candidate.currentLocalBody ? ` · ${candidate.currentLocalBody}` : ''}
                          </p>
                          <div className="flex flex-wrap gap-1.5 pt-0.5">
                            {reasonLabels.map((lbl) => (
                              <span
                                key={lbl}
                                className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-[11px] font-semibold text-amber-800 dark:text-amber-300"
                              >
                                {lbl}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>
          ) : (
            <>
              {myMatches.exact.length > 0 && (
                <section className="space-y-3">
                  <h3 className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {language === 'np'
                        ? `सटीक स्थानीय तह मिलान (${myMatches.exact.length})`
                        : `Exact Local-Government Matches (${myMatches.exact.length})`}
                    </span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {myMatches.exact.map(({ candidate, myReq }) =>
                      renderRequestCard(candidate, 'exact', myReq)
                    )}
                  </div>
                </section>
              )}

              {myMatches.district.length > 0 && (
                <section className="space-y-3">
                  <h3 className="text-sm font-extrabold text-teal-700 dark:text-teal-400 flex items-center gap-1.5">
                    <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {language === 'np'
                        ? `जिल्ला-स्तरीय मिलान (${myMatches.district.length})`
                        : `District-Level Matches (${myMatches.district.length})`}
                    </span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {myMatches.district.map(({ candidate, myReq }) =>
                      renderRequestCard(candidate, 'district', myReq)
                    )}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      )}

      {/* SUB-TAB 2B: PROCESS TRACKER & CONNECTION HANDSHAKE */}
      {activeSubTab === 'process' && (
        <div className="space-y-6">
          {connections.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <ClipboardCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {language === 'np'
                  ? 'अहिलेसम्म कुनै सम्पर्क प्रस्ताव वा सक्रिय प्रक्रिया छैन।'
                  : 'No active connections or transfer processes yet.'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                {language === 'np'
                  ? '"मिल्दो जोडी" ट्याबबाट मिल्ने शिक्षकलाई सम्पर्क प्रस्ताव पठाउनुहोस्। दुवैले स्वीकार गरेपछि यहाँ ६-चरणको साझा सरुवा प्रक्रिया ट्र्याकर खुल्नेछ।'
                  : 'Send a connection request from the "My Matches" tab. Once accepted by both teachers, the shared 6-step official process tracker will appear here.'}
              </p>
              <button
                type="button"
                onClick={() => setActiveSubTab('matches')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <span>{language === 'np' ? 'मिल्दो जोडी हेर्नुहोस्' : 'Go to My Matches'}</span>
              </button>
            </div>
          ) : (
            <>
              {/* Incoming Pending Connection Requests */}
              {incomingPending.length > 0 && (
                <section className="space-y-3">
                  <h3 className="text-sm font-extrabold text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                    <Bell className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {language === 'np'
                        ? `तपाईंलाई आएका प्रस्तावहरू (${incomingPending.length})`
                        : `Incoming Connection Requests (${incomingPending.length})`}
                    </span>
                  </h3>
                  <div className="space-y-3">
                    {incomingPending.map((conn) => {
                      const isBusy = busyConnId === conn.id;
                      return (
                        <div
                          key={conn.id}
                          className="bg-white dark:bg-slate-900 rounded-2xl border border-amber-300 dark:border-amber-800 p-5 space-y-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-base font-bold text-slate-900 dark:text-white">
                                  {conn.senderName}
                                </span>
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300">
                                  {conn.matchType === 'exact'
                                    ? language === 'np' ? 'सटीक पालिका मिलान' : 'Exact Match'
                                    : language === 'np' ? 'जिल्ला मिलान' : 'District Match'}
                                </span>
                              </div>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                {conn.level} · {conn.subject}
                              </p>
                              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                                {conn.senderLocation} <ArrowLeftRight className="w-3 h-3 inline mx-1 text-emerald-600" aria-hidden="true" /> {conn.receiverLocation}
                              </p>
                            </div>

                            {conn.senderPhone && (
                              <div className="flex items-center gap-1.5 shrink-0">
                                <a
                                  href={`tel:${conn.senderPhone.replace(/\s+/g, '')}`}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300 tabular-nums"
                                >
                                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>{conn.senderPhone}</span>
                                </a>
                                <button
                                  type="button"
                                  onClick={() => handleCopyPhone(conn.id, conn.senderPhone)}
                                  aria-label={language === 'np' ? 'नम्बर कपी गर्नुहोस्' : 'Copy phone number'}
                                  className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                                >
                                  {copiedPhoneId === conn.id ? (
                                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                  )}
                                </button>
                              </div>
                            )}
                          </div>

                          {conn.message && (
                            <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-200">
                              <MessageSquare className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{conn.message}</span>
                            </div>
                          )}

                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleRespondConnection(conn.id, 'accepted')}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-60 cursor-pointer"
                            >
                              {isBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" /> : <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                              <span>{language === 'np' ? 'स्वीकार गरी प्रक्रिया सुरु गर्नुहोस्' : 'Accept & Start Tracker'}</span>
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleRespondConnection(conn.id, 'declined')}
                              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 disabled:opacity-60 cursor-pointer"
                            >
                              {language === 'np' ? 'अस्वीकार' : 'Decline'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Active Accepted Shared 6-Step Process Trackers */}
              {acceptedConnections.length > 0 && (
                <section className="space-y-4">
                  <h3 className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                    <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {language === 'np'
                        ? `सक्रिय ६-चरण सरुवा प्रक्रिया ट्र्याकर (${acceptedConnections.length})`
                        : `Active 6-Step Transfer Process Trackers (${acceptedConnections.length})`}
                    </span>
                  </h3>

                  {acceptedConnections.map((conn) => {
                    const isSender = conn.senderId === uid;
                    const partnerName = isSender ? conn.receiverName : conn.senderName;
                    const partnerPhone = isSender ? conn.receiverPhone : conn.senderPhone;
                    const senderEdcu = findEdcuByLocation(conn.senderLocation);
                    const receiverEdcu = findEdcuByLocation(conn.receiverLocation);
                    const doneCount = conn.completedSteps.length;
                    const pct = Math.round((doneCount / TRANSFER_PROCESS_STEPS.length) * 100);
                    const isBusy = busyConnId === conn.id;
                    const isConfirming = confirmCompleteId === conn.id;

                    return (
                      <div
                        key={conn.id}
                        className="bg-white dark:bg-slate-900 rounded-2xl border border-emerald-400/80 dark:border-emerald-800 p-5 sm:p-6 space-y-5 shadow-2xs"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                                {partnerName}
                              </h4>
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300">
                                {language === 'np' ? 'स्वीकृत जोडी' : 'Connected'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {conn.level} · {conn.subject}
                            </p>
                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              {conn.senderLocation}{' '}
                              <ArrowLeftRight className="w-3.5 h-3.5 inline mx-1 text-emerald-600" aria-hidden="true" />{' '}
                              {conn.receiverLocation}
                            </p>
                          </div>

                          {partnerPhone && (
                            <div className="flex items-center gap-1.5 shrink-0">
                              <a
                                href={`tel:${partnerPhone.replace(/\s+/g, '')}`}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-800 dark:text-emerald-300 tabular-nums"
                              >
                                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{partnerPhone}</span>
                              </a>
                              <button
                                type="button"
                                onClick={() => handleCopyPhone(`${conn.id}-p`, partnerPhone)}
                                aria-label={language === 'np' ? 'नम्बर कपी गर्नुहोस्' : 'Copy phone number'}
                                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                              >
                                {copiedPhoneId === `${conn.id}-p` ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                )}
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Progress Bar */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span className="text-slate-700 dark:text-slate-300">
                              {language === 'np' ? 'सरुवा प्रक्रिया प्रगति' : 'Official Transfer Progress'}
                            </span>
                            <span className="text-emerald-700 dark:text-emerald-400 tabular-nums">
                              {doneCount} / {TRANSFER_PROCESS_STEPS.length} ({pct}%)
                            </span>
                          </div>
                          <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div
                              className={`h-full rounded-full bg-emerald-600 transition-all duration-300 ${
                                ['w-0', 'w-1/6', 'w-2/6', 'w-3/6', 'w-4/6', 'w-5/6', 'w-full'][
                                  Math.min(doneCount, 6)
                                ]
                              }`}
                            />
                          </div>
                        </div>

                        {/* Interactive Shared 6-Step Checklist */}
                        <div className="space-y-2">
                          {TRANSFER_PROCESS_STEPS.map((step) => {
                            const checked = conn.completedSteps.includes(step.id);
                            return (
                              <button
                                key={step.id}
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleToggleProcessStep(conn, step.id)}
                                className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border transition-colors cursor-pointer disabled:opacity-60 ${
                                  checked
                                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-emerald-400'
                                }`}
                              >
                                <span
                                  className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                                    checked
                                      ? 'bg-emerald-600 border-emerald-600 text-white'
                                      : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600'
                                  }`}
                                >
                                  {checked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                                </span>
                                <div className="space-y-0.5 min-w-0">
                                  <p
                                    className={`text-xs sm:text-sm font-bold ${
                                      checked
                                        ? 'text-emerald-900 dark:text-emerald-200 line-through decoration-emerald-500/60'
                                        : 'text-slate-900 dark:text-white'
                                    }`}
                                  >
                                    {step.order}. {language === 'np' ? step.titleNp : step.titleEn}
                                  </p>
                                  <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {language === 'np' ? step.descNp : step.descEn}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {/* Both District EDCU Contact Cards */}
                        {(senderEdcu || receiverEdcu) && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            {[senderEdcu, receiverEdcu]
                              .filter((o, i, arr): o is NonNullable<typeof o> => Boolean(o) && arr.findIndex((x) => x?.id === o?.id) === i)
                              .map((edcu) => (
                                <div
                                  key={edcu.id}
                                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1 text-xs"
                                >
                                  <p className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                                    <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                    <span>EDCU {language === 'np' ? edcu.districtNp : edcu.districtEn}</span>
                                  </p>
                                  <p className="text-slate-600 dark:text-slate-400 flex items-center gap-1">
                                    <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                                    <span>{edcu.locationNp}</span>
                                  </p>
                                  <p className="text-slate-600 dark:text-slate-300 flex items-center gap-1 tabular-nums">
                                    <Phone className="w-3 h-3 shrink-0" aria-hidden="true" />
                                    <span>{edcu.phone}</span>
                                  </p>
                                  <p className="text-slate-500 dark:text-slate-400 flex items-center gap-1 truncate">
                                    <Mail className="w-3 h-3 shrink-0" aria-hidden="true" />
                                    <span className="truncate">{edcu.email}</span>
                                  </p>
                                </div>
                              ))}
                          </div>
                        )}

                        {/* Footer Actions */}
                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={onOpenTransferGuide}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {language === 'np'
                                ? 'सरुवा नियम र आवश्यक कागजात गाइड'
                                : 'Transfer Rules & Documents Guide'}
                            </span>
                          </button>

                          {!isConfirming ? (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setConfirmCompleteId(conn.id)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs disabled:opacity-60 cursor-pointer"
                            >
                              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                              <span>
                                {language === 'np'
                                  ? 'सरुवा सम्पन्न चिन्ह लगाउनुहोस्'
                                  : 'Mark Transfer Completed'}
                              </span>
                            </button>
                          ) : (
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                                {language === 'np'
                                  ? 'तपाईंको सक्रिय अनुरोध पनि रोकिनेछ। पक्का हो?'
                                  : 'This will also pause your active listing. Confirm?'}
                              </span>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleMarkCompleted(conn)}
                                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-60 cursor-pointer"
                              >
                                {language === 'np' ? 'हो, सम्पन्न भयो' : 'Confirm'}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmCompleteId(null)}
                                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                              >
                                {language === 'np' ? 'रद्द' : 'Cancel'}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </section>
              )}

              {/* Sent Pending Requests */}
              {sentPending.length > 0 && (
                <section className="space-y-3">
                  <h3 className="text-sm font-extrabold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {language === 'np'
                        ? `पठाइएका प्रस्तावहरू (${sentPending.length})`
                        : `Sent Pending Requests (${sentPending.length})`}
                    </span>
                  </h3>
                  <div className="space-y-2.5">
                    {sentPending.map((conn) => (
                      <div
                        key={conn.id}
                        className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-0.5 text-xs">
                          <p className="text-sm font-bold text-slate-900 dark:text-white">
                            {conn.receiverName}{' '}
                            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                              · {language === 'np' ? 'प्रतीक्षामा' : 'Pending'}
                            </span>
                          </p>
                          <p className="text-slate-600 dark:text-slate-400">
                            {conn.senderLocation} ↔ {conn.receiverLocation} · {conn.level} · {conn.subject}
                          </p>
                          {conn.message && (
                            <p className="text-slate-500 dark:text-slate-400 italic">“{conn.message}”</p>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {isSampleId(conn.id) && sampleMode && (
                            <button
                              type="button"
                              onClick={() => handleSimulatePartnerAccept(conn.id)}
                              className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-bold text-white cursor-pointer"
                            >
                              {language === 'np' ? 'स्वीकार अनुकरण' : 'Simulate Accept'}
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={busyConnId === conn.id}
                            onClick={() => handleCancelConnection(conn.id)}
                            className="px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 disabled:opacity-60 cursor-pointer"
                          >
                            {language === 'np' ? 'रद्द गर्नुहोस्' : 'Cancel'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Completed / Declined History */}
              {historyConnections.length > 0 && (
                <section className="space-y-3">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {language === 'np'
                      ? `सम्पन्न / अस्वीकृत इतिहास (${historyConnections.length})`
                      : `History (${historyConnections.length})`}
                  </h3>
                  <div className="space-y-2">
                    {historyConnections.map((conn) => {
                      const partnerName = conn.senderId === uid ? conn.receiverName : conn.senderName;
                      return (
                        <div
                          key={conn.id}
                          className="bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                        >
                          <div>
                            <span className="font-bold text-slate-900 dark:text-white">{partnerName}</span>
                            <span className="mx-1.5 text-slate-400">·</span>
                            <span
                              className={`font-semibold ${
                                conn.status === 'completed'
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              {conn.status === 'completed'
                                ? language === 'np' ? 'सरुवा सम्पन्न' : 'Completed'
                                : language === 'np' ? 'अस्वीकृत' : 'Declined'}
                            </span>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                              {conn.senderLocation} ↔ {conn.receiverLocation}
                            </p>
                          </div>
                          {conn.status === 'declined' && conn.senderId === uid && (
                            <button
                              type="button"
                              disabled={busyConnId === conn.id}
                              onClick={() => handleCancelConnection(conn.id)}
                              className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                            >
                              {language === 'np' ? 'हटाउनुहोस्' : 'Remove'}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      )}

      {/* SUB-TAB 3: MY REQUESTS (WITH EDIT, PAUSE/ACTIVATE, DELETE) */}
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
                onClick={handleStartCreate}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>{language === 'np' ? 'पहिलो अनुरोध दर्ता गर्नुहोस्' : 'Create First Request'}</span>
              </button>
            </div>
          ) : (
            myRequests.map((req) => {
              const matchKind = matchBadgeById.get(req.id) || null;
              const isBusy = busyId === req.id;
              const desiredList = getDesiredList(req);
              return (
                <div
                  key={req.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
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
                      {matchKind && (
                        <span className="text-xs font-bold text-teal-700 dark:text-teal-400">
                          · {matchKind === 'exact'
                            ? language === 'np' ? 'सटीक पालिका मिलान भेटियो' : 'Exact match found'
                            : language === 'np' ? 'जिल्ला मिलान भेटियो' : 'District match found'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {req.teacherName} · {req.level} · {req.rank} · {req.subject}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      <span className="font-semibold">{req.currentLocalBody}</span>
                      {req.currentWardNo ? ` (वडा ${req.currentWardNo})` : ''}
                      {req.currentSchoolName ? ` · ${req.currentSchoolName}` : ''}
                      {' → '}
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {desiredList.join(', ')}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleStartEdit(req)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-xs font-bold text-emerald-800 dark:text-emerald-300 disabled:opacity-60 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{language === 'np' ? 'सम्पादन' : 'Edit'}</span>
                    </button>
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

      {/* SUB-TAB 4: CREATE / EDIT REQUEST FORM */}
      {activeSubTab === 'create' && (
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-5 shadow-2xs"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {editingRequest
                  ? language === 'np' ? 'पारस्परिक सरुवा अनुरोध सम्पादन' : 'Edit Mutual Transfer Request'
                  : language === 'np' ? 'पारस्परिक सरुवा अनुरोध फाराम' : 'Post Mutual Transfer Preference'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'np'
                  ? 'सटीक तह, श्रेणी, विषय, हालको स्थानीय तह र जान चाहेको अधिकतम ५ स्थानीय तह छनोट गर्नुहोस्।'
                  : 'Select your level, rank, subject, current local government, and up to 5 preferred local governments in one district.'}
              </p>
            </div>
            {profileDefaults.hasProfileData && !editingRequest && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900/60 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'np'
                    ? 'प्रोफाइलबाट उपलब्ध विवरण स्वतः भरिएको'
                    : 'Pre-filled from your profile'}
                </span>
              </span>
            )}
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
                maxLength={120}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </label>

            <div className="space-y-1.5">
              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {language === 'np'
                    ? 'सम्पर्क फोन नम्बर (ऐच्छिक)'
                    : 'Phone Number (Optional)'}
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
              <label className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showPhonePublicly}
                  onChange={(e) => setShowPhonePublicly(e.target.checked)}
                  className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span>
                  {language === 'np'
                    ? 'कार्डमै फोन नम्बर देखाउने (हटाएमा आपसी सहमतिपछि मात्र देखिनेछ)'
                    : 'Show phone number on card (uncheck to reveal only after mutual accept)'}
                </span>
              </label>
            </div>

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
            {/* CURRENT LOCATION */}
            <div className="space-y-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <p className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                {language === 'np' ? 'हाल कार्यरत स्थान' : 'Current Posting Location'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {language === 'np' ? 'प्रदेश *' : 'Province *'}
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
                    {language === 'np' ? 'जिल्ला *' : 'District *'}
                  </span>
                  <select
                    value={currentDistrict}
                    onChange={(e) => handleCurrentDistrictChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {currentProvinceDistricts.map((o) => (
                      <option key={o.id} value={o.districtNp}>
                        {o.districtNp} ({o.districtEn})
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_110px] gap-3">
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {language === 'np' ? 'स्थानीय तह (पालिका) *' : 'Local Government *'}
                  </span>
                  <select
                    value={currentLocalBody}
                    onChange={(e) => {
                      setCurrentLocalBody(e.target.value);
                      setCurrentWardNo('');
                    }}
                    required
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="">
                      {language === 'np' ? '— स्थानीय तह छान्नुहोस् —' : '— Select local government —'}
                    </option>
                    {currentPalikaOptions.map((p) => (
                      <option key={p.nameNp} value={p.nameNp}>
                        {p.nameNp} ({p.wards} वडा)
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {language === 'np' ? 'वडा नं. (ऐच्छिक)' : 'Ward (Opt.)'}
                  </span>
                  <select
                    value={currentWardNo}
                    onChange={(e) => setCurrentWardNo(e.target.value)}
                    disabled={!currentLocalBody}
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
                  >
                    <option value="">{language === 'np' ? 'सबै / छान्नुहोस्' : 'Any'}</option>
                    {Array.from({ length: currentWardMax }, (_, i) => i + 1).map((w) => (
                      <option key={w} value={String(w)}>
                        {language === 'np' ? `वडा ${w}` : `Ward ${w}`}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {language === 'np' ? 'विद्यालयको नाम (ऐच्छिक)' : 'School Name (Optional)'}
                </span>
                <input
                  type="text"
                  value={currentSchoolName}
                  onChange={(e) => setCurrentSchoolName(e.target.value)}
                  maxLength={160}
                  placeholder={language === 'np' ? 'जस्तै: श्री ज्ञानोदय माध्यमिक विद्यालय' : 'e.g. Gyanodaya Secondary School'}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </label>
            </div>

            {/* DESIRED LOCATION (UP TO 5 LOCAL GOVERNMENTS IN SAME DISTRICT) */}
            <div className="space-y-3 p-4 rounded-xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                  {language === 'np' ? 'जान चाहेको स्थान (एउटै जिल्लाभित्र)' : 'Desired Transfer Location (Same District)'}
                </p>
                <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {desiredLocalBodies.length} / {MAX_DESIRED_PALIKAS}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    {language === 'np' ? 'प्रदेश *' : 'Province *'}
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
                    {language === 'np' ? 'जिल्ला *' : 'District *'}
                  </span>
                  <select
                    value={desiredDistrict}
                    onChange={(e) => handleDesiredDistrictChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {desiredProvinceDistricts.map((o) => (
                      <option key={o.id} value={o.districtNp}>
                        {o.districtNp} ({o.districtEn})
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {palikaResetNote && (
                <p className="text-[11px] font-medium text-amber-700 dark:text-amber-300">
                  {palikaResetNote}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_110px] gap-3">
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    {language === 'np'
                      ? `स्थानीय तह थप्नुहोस् * (अधिकतम ${MAX_DESIRED_PALIKAS})`
                      : `Add Local Government * (max ${MAX_DESIRED_PALIKAS})`}
                  </span>
                  <select
                    value=""
                    onChange={(e) => handleAddDesiredPalika(e.target.value)}
                    disabled={desiredLocalBodies.length >= MAX_DESIRED_PALIKAS}
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
                  >
                    <option value="">
                      {desiredLocalBodies.length >= MAX_DESIRED_PALIKAS
                        ? language === 'np' ? 'अधिकतम ५ पूरा भयो' : 'Max 5 selected'
                        : language === 'np' ? '+ स्थानीय तह छान्नुहोस्' : '+ Select to add'}
                    </option>
                    {availableDesiredPalikas.map((p) => (
                      <option key={p.nameNp} value={p.nameNp}>
                        {p.nameNp} ({p.wards} वडा)
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    {language === 'np' ? 'वडा नं. (ऐच्छिक)' : 'Ward (Opt.)'}
                  </span>
                  <select
                    value={desiredWardNo}
                    onChange={(e) => setDesiredWardNo(e.target.value)}
                    disabled={desiredLocalBodies.length === 0}
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
                  >
                    <option value="">{language === 'np' ? 'कुनै पनि' : 'Any'}</option>
                    {Array.from({ length: desiredWardMax }, (_, i) => i + 1).map((w) => (
                      <option key={w} value={String(w)}>
                        {language === 'np' ? `वडा ${w}` : `Ward ${w}`}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Selected Desired Palika Chips */}
              {desiredLocalBodies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {desiredLocalBodies.map((name, idx) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 text-xs font-semibold text-emerald-900 dark:text-emerald-200"
                    >
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold tabular-nums">
                        {idx + 1}.
                      </span>
                      <span>{name}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveDesiredPalika(name)}
                        aria-label={`${name} हटाउनुहोस्`}
                        className="text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  {language === 'np' ? 'इच्छित विद्यालयको नाम / क्षेत्र (ऐच्छिक)' : 'Preferred School / Area (Optional)'}
                </span>
                <input
                  type="text"
                  value={desiredSchoolName}
                  onChange={(e) => setDesiredSchoolName(e.target.value)}
                  maxLength={160}
                  placeholder={language === 'np' ? 'जस्तै: बजार क्षेत्र वा नजिकको माध्यमिक विद्यालय' : 'e.g. Specific school or area preference'}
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
              maxLength={600}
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
              onClick={() => {
                resetFormToProfile();
                setActiveSubTab(editingRequest ? 'my' : 'browse');
              }}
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
                  : editingRequest
                  ? language === 'np' ? 'परिवर्तन सुरक्षित गर्नुहोस्' : 'Update Request'
                  : language === 'np' ? 'अनुरोध सुरक्षित गर्नुहोस्' : 'Save Request'}
              </span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
