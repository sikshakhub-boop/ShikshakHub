import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  Users,
  FileText,
  Settings,
  Bell,
  Search,
  Plus,
  Video,
  Download,
  GraduationCap,
  LogOut,
  ExternalLink,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  Share2,
  Sparkles,
  Menu,
  X,
  Upload,
  UserCheck,
  Check,
  Gift,
  Copy,
  Calculator,
  CheckSquare,
  Wallet,
  Award,
  Share,
  FileCheck2,
  FileCheck,
  FolderOpen,
  HelpCircle,
  Layers,
  ArrowRight,
  Sun,
  Moon,
  Home,
  User as UserIcon,
  DollarSign,
  ArrowLeftRight
} from 'lucide-react';
import {
  User,
  Course,
  ScheduleEvent,
  ResourceItem,
  StudentRecord,
  AssignmentItem,
  Announcement,
  HubCourse
} from '../types';
import {
  INITIAL_COURSES,
  INITIAL_SCHEDULE,
  INITIAL_RESOURCES,
  INITIAL_STUDENTS,
  INITIAL_ASSIGNMENTS,
  INITIAL_ANNOUNCEMENTS
} from '../data/mockData';
import { INITIAL_HUB_COURSES } from '../data/coursesData';
import { CoursesView } from './courses/CoursesView';
import { LiveRoomModal } from './LiveRoomModal';
import { NewClassModal } from './NewClassModal';
import { UploadResourceModal } from './UploadResourceModal';
import { Language } from '../data/translations';
import { Globe } from 'lucide-react';
import { CDCCurriculumItem } from '../data/cdcCurriculumData';
import { SyllabusView, getCleanSubjectName } from './resources/SyllabusView';
import { OldQuestionsView } from './resources/OldQuestionsView';
import { DocumentsView } from './resources/DocumentsView';
import { FreeToolsView } from './resources/FreeToolsView';
import { TeachingPhasesView } from './resources/TeachingPhasesView';
import { TeacherLeadsView } from './dashboard/TeacherLeadsView';
import { MutualTransferView } from './dashboard/MutualTransferView';
import { leadService } from '../services/leadService';
import { useFirebaseAuth } from '../context/AuthContext';
import { isQuotaExceededError } from '../firebase';
import {
  MutualTransferRequest,
  ensurePublicSummariesSynced,
  subscribeActiveTransferRequests,
  subscribeMyTransferRequests,
} from '../services/mutualTransferService';
import {
  TransferConnection,
  subscribeMyTransferConnections,
} from '../services/transferConnectionService';
import { getLocalGovernmentsByDistrict } from '../data/nepalLocalGovernments';
import {
  buildSampleMatchesForRequest,
  computeMatchSummary,
} from '../utils/mutualTransferMatch';
import {
  DataSourceMode,
  apiFetch,
  getDataSourceMode,
  subscribeLiveEvents,
} from '../services/apiClient';

export type DashboardTab =
  | 'overview'
  | 'classes'
  | 'courses'
  | 'mutual-transfer'
  | 'resources'
  | 'teaching-phases'
  | 'syllabus'
  | 'old-questions'
  | 'documents'
  | 'free-tools'
  | 'students'
  | 'schedule'
  | 'tools'
  | 'exams'
  | 'referral'
  | 'leads'
  | 'settings';

interface DashboardProps {
  currentUser: User;
  onLogout: () => void;
  onNavigateHome: () => void;
  onNavigateTransferPortal?: () => void;
  onNavigateLogin?: () => void;
  initialTab?: DashboardTab;
  language?: Language;
  setLanguage?: (lang: Language) => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  currentUser,
  onLogout,
  onNavigateHome,
  onNavigateTransferPortal,
  onNavigateLogin,
  initialTab = 'overview',
  language = 'np',
  setLanguage,
  theme: propsTheme = 'light',
  onToggleTheme,
}) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>(() => {
    if (typeof window !== 'undefined' && window.location.hash.includes('mutual-transfer')) {
      return 'mutual-transfer';
    }
    return initialTab;
  });

  useEffect(() => {
    if (initialTab && initialTab !== activeTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);
  const [resourcesSubmenuOpen, setResourcesSubmenuOpen] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const { firebaseUser, authReady } = useFirebaseAuth();
  const [transferAlertCount, setTransferAlertCount] = useState<number>(0);
  const [transferSubTabIntent, setTransferSubTabIntent] = useState<{
    tab: 'browse' | 'matches' | 'process' | 'my' | 'create';
    nonce: number;
  } | null>(null);

  const [activeTransferRequests, setActiveTransferRequests] = useState<MutualTransferRequest[]>([]);
  const [myTransferRequests, setMyTransferRequests] = useState<MutualTransferRequest[]>([]);
  const [transferConnections, setTransferConnections] = useState<TransferConnection[]>([]);
  const [transferLoading, setTransferLoading] = useState<boolean>(false);
  const [transferSyncError, setTransferSyncError] = useState<string | null>(null);
  const [sampleMatchMode, setSampleMatchMode] = useState<boolean>(false);
  const [sampleConnections, setSampleConnections] = useState<TransferConnection[]>([]);
  const [dataSourceMode, setDataSourceMode] = useState<DataSourceMode>('firestore');
  const prevIncomingIdsRef = useRef<Set<string> | null>(null);
  const prevMatchIdsRef = useRef<Set<string> | null>(null);
  const didInitialMatchNotifyRef = useRef<boolean>(false);
  const didSyncPublicSummariesRef = useRef<boolean>(false);

  const openMutualTransferSubTab = (tab: 'browse' | 'matches' | 'process' | 'my' | 'create') => {
    setActiveTab('mutual-transfer');
    setTransferSubTabIntent({ tab, nonce: Date.now() });
    setNotificationsOpen(false);
    setSidebarOpen(false);
    try {
      window.history.replaceState({}, '', '/dashboard#mutual-transfer');
    } catch {
      // ignore
    }
  };

  const refreshSupabaseTransfers = async () => {
    try {
      const [reqRes, connRes] = await Promise.all([
        apiFetch<{
          activeRequests: MutualTransferRequest[];
          myRequests: MutualTransferRequest[];
        }>('/api/transfer/requests'),
        apiFetch<{ connections: TransferConnection[] }>('/api/transfer/connections'),
      ]);
      setActiveTransferRequests(Array.isArray(reqRes.activeRequests) ? reqRes.activeRequests : []);
      setMyTransferRequests(Array.isArray(reqRes.myRequests) ? reqRes.myRequests : []);
      setTransferConnections(Array.isArray(connRes.connections) ? connRes.connections : []);
      setTransferSyncError(null);
    } catch {
      setTransferSyncError(
        language === 'np'
          ? 'डेटाबेसबाट पारस्परिक सरुवा विवरण लोड गर्न सकिएन।'
          : 'Could not load mutual transfer data.'
      );
    } finally {
      setTransferLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    getDataSourceMode().then((mode) => {
      if (active) setDataSourceMode(mode);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const uid = firebaseUser?.uid;
    if (!authReady || !uid) {
      setActiveTransferRequests([]);
      setMyTransferRequests([]);
      setTransferConnections([]);
      setTransferLoading(false);
      setTransferSyncError(null);
      setTransferAlertCount(0);
      setSampleMatchMode(false);
      setSampleConnections([]);
      prevIncomingIdsRef.current = null;
      prevMatchIdsRef.current = null;
      didInitialMatchNotifyRef.current = false;
      didSyncPublicSummariesRef.current = false;
      return;
    }

    if (dataSourceMode === 'supabase') {
      setTransferLoading(true);
      setTransferSyncError(null);
      void apiFetch('/api/users/sync', { method: 'POST' }).catch(() => {});
      void refreshSupabaseTransfers();

      const unsubLive = subscribeLiveEvents((evt) => {
        if (evt.type === 'notification') {
          const title = typeof evt.data.title === 'string' ? evt.data.title : '';
          if (title) triggerToast(title);
          void refreshSupabaseTransfers();
        } else if (evt.type === 'transfers_updated' || evt.type === 'connections_updated') {
          void refreshSupabaseTransfers();
        }
      });

      return () => {
        unsubLive();
      };
    }

    setTransferLoading(true);
    setTransferSyncError(null);
    let activeLoaded = false;
    let mineLoaded = false;
    const markReady = () => {
      if (activeLoaded && mineLoaded) setTransferLoading(false);
    };

    const handleSubError = (err: unknown) => {
      setTransferLoading(false);
      if (isQuotaExceededError(err)) {
        setTransferSyncError(
          language === 'np'
            ? 'आजको Firestore डेटाबेस कोटा सकिएको छ। कृपया भोलि पुनः प्रयास गर्नुहोस्।'
            : 'Daily Firestore quota exceeded. Please try again tomorrow.'
        );
      } else {
        setTransferSyncError(
          language === 'np'
            ? 'डेटाबेसबाट पारस्परिक सरुवा अनुरोध लोड गर्न सकिएन।'
            : 'Could not load mutual transfer requests from Firestore.'
        );
      }
    };

    const unsubActive = subscribeActiveTransferRequests(
      (items) => {
        setActiveTransferRequests(items);
        activeLoaded = true;
        markReady();
      },
      handleSubError
    );

    const unsubMine = subscribeMyTransferRequests(
      uid,
      (items) => {
        setMyTransferRequests(items);
        mineLoaded = true;
        markReady();
      },
      handleSubError
    );

    const unsubConnections = subscribeMyTransferConnections(
      uid,
      (items) => {
        setTransferConnections(items);
        const incomingIds = new Set(
          items.filter((c) => c.status === 'pending' && c.receiverId === uid).map((c) => c.id)
        );
        if (prevIncomingIdsRef.current !== null) {
          let hasNew = false;
          incomingIds.forEach((id) => {
            if (!prevIncomingIdsRef.current?.has(id)) hasNew = true;
          });
          if (hasNew) {
            triggerToast(
              language === 'np'
                ? 'नयाँ पारस्परिक सरुवा सम्पर्क प्रस्ताव प्राप्त भयो!'
                : 'New mutual transfer connection request received!'
            );
          }
        }
        prevIncomingIdsRef.current = incomingIds;
      },
      (err) => {
        if (isQuotaExceededError(err)) handleSubError(err);
      }
    );

    return () => {
      unsubActive();
      unsubMine();
      unsubConnections();
    };
  }, [authReady, firebaseUser?.uid, language, dataSourceMode]);

  const firstActiveMyRequest = useMemo(
    () => myTransferRequests.find((r) => r.status === 'active') || null,
    [myTransferRequests]
  );

  // One-shot session sync so legacy active listings appear in the public route finder (Firestore mode)
  useEffect(() => {
    if (dataSourceMode !== 'firestore' || !firebaseUser?.uid || transferLoading || didSyncPublicSummariesRef.current) return;
    if (myTransferRequests.some((r) => r.status === 'active')) {
      didSyncPublicSummariesRef.current = true;
      void ensurePublicSummariesSynced(myTransferRequests);
    }
  }, [dataSourceMode, firebaseUser?.uid, transferLoading, myTransferRequests]);

  const effectiveActiveRequests = useMemo(() => {
    if (!sampleMatchMode || !firstActiveMyRequest) return activeTransferRequests;
    const samples = buildSampleMatchesForRequest(
      firstActiveMyRequest,
      getLocalGovernmentsByDistrict
    );
    return [...samples, ...activeTransferRequests];
  }, [sampleMatchMode, firstActiveMyRequest, activeTransferRequests]);

  const effectiveConnections = useMemo(
    () => (sampleMatchMode ? [...sampleConnections, ...transferConnections] : transferConnections),
    [sampleMatchMode, sampleConnections, transferConnections]
  );

  const transferMatchSummary = useMemo(
    () => computeMatchSummary(firebaseUser?.uid || null, effectiveActiveRequests, myTransferRequests),
    [firebaseUser?.uid, effectiveActiveRequests, myTransferRequests]
  );

  const incomingTransferConnections = useMemo(() => {
    const uid = firebaseUser?.uid;
    return uid
      ? effectiveConnections.filter((c) => c.status === 'pending' && c.receiverId === uid)
      : [];
  }, [effectiveConnections, firebaseUser?.uid]);

  const acceptedTransferConnections = useMemo(
    () => effectiveConnections.filter((c) => c.status === 'accepted'),
    [effectiveConnections]
  );

  const handleEnableSampleMode = () => {
    if (!firstActiveMyRequest) {
      openMutualTransferSubTab('create');
      triggerToast(
        language === 'np'
          ? 'नमूना जोडी परीक्षण गर्न पहिले कम्तीमा एउटा सक्रिय अनुरोध दर्ता गर्नुहोस्।'
          : 'Please post at least one active request before trying Sample Match Mode.'
      );
      return;
    }
    setSampleConnections([]);
    setSampleMatchMode(true);
    openMutualTransferSubTab('matches');
    triggerToast(
      language === 'np'
        ? 'नमूना परीक्षण मोड सक्रिय भयो: १ सटीक पालिका मिलान र १ जिल्ला-स्तरीय मिलान थपियो (डेटाबेसमा सुरक्षित छैन)।'
        : 'Sample preview enabled: 1 exact palika match & 1 district match added (not saved to Firestore).'
    );
  };

  const handleExitSampleMode = () => {
    setSampleMatchMode(false);
    setSampleConnections([]);
    triggerToast(
      language === 'np'
        ? 'नमूना डेटा हटाइयो — अब वास्तविक डेटाबेस स्थिति देखाइएको छ।'
        : 'Sample preview exited — showing live Firestore data only.'
    );
  };

  const handleSimulateIncomingSample = () => {
    const uid = firebaseUser?.uid;
    if (!uid || !firstActiveMyRequest) return;
    const samples = buildSampleMatchesForRequest(
      firstActiveMyRequest,
      getLocalGovernmentsByDistrict
    );
    const exactSample = samples[0];
    const sorted = [firstActiveMyRequest.id, exactSample.id].sort();
    const connId = `conn-${sorted[0]}__${sorted[1]}`.slice(0, 128);

    setSampleMatchMode(true);
    setSampleConnections((prev) => {
      if (prev.some((c) => c.id === connId)) {
        return prev;
      }
      const nowMs = Date.now();
      const incomingConn: TransferConnection = {
        id: connId,
        senderId: exactSample.ownerId,
        senderName: exactSample.teacherName,
        senderPhone: exactSample.phone,
        senderRequestId: exactSample.id,
        senderLocation: `${exactSample.currentDistrict} — ${exactSample.currentLocalBody}`,
        receiverId: uid,
        receiverName: firstActiveMyRequest.teacherName,
        receiverPhone: firstActiveMyRequest.phone,
        receiverRequestId: firstActiveMyRequest.id,
        receiverLocation: `${firstActiveMyRequest.currentDistrict}${
          firstActiveMyRequest.currentLocalBody ? ` — ${firstActiveMyRequest.currentLocalBody}` : ''
        }`,
        matchType: 'exact',
        level: firstActiveMyRequest.level,
        subject: firstActiveMyRequest.subject,
        message:
          language === 'np'
            ? 'नमस्ते! मेरो विवरण तपाईंसँग पूर्ण मिल्छ। कृपया सहमति भएमा ६-चरण प्रक्रिया सुरु गरौँ (नमूना सन्देश)।'
            : 'Hello! Our transfer preferences match exactly. Let us start the 6-step process (sample message).',
        status: 'pending',
        completedSteps: [],
        createdAtMs: nowMs,
        updatedAtMs: nowMs,
      };
      return [incomingConn, ...prev];
    });
    openMutualTransferSubTab('process');
    triggerToast(
      language === 'np'
        ? 'नमूना सम्पर्क प्रस्ताव प्राप्त भयो! स्वीकार/अस्वीकार परीक्षण गर्न सक्नुहुन्छ।'
        : 'Sample incoming connection request received! Try Accept or Decline.'
    );
  };

  // Toast once on load when existing matches/requests exist, and again when new matches arrive
  useEffect(() => {
    if (!firebaseUser?.uid || transferLoading) return;
    const currentMatchIds = new Set([
      ...transferMatchSummary.exactMatches.map((m) => m.candidate.id),
      ...transferMatchSummary.districtMatches.map((m) => m.candidate.id),
    ]);
    const incomingCount = incomingTransferConnections.length;

    if (!didInitialMatchNotifyRef.current && (currentMatchIds.size > 0 || incomingCount > 0)) {
      didInitialMatchNotifyRef.current = true;
      triggerToast(
        incomingCount > 0
          ? language === 'np'
            ? `तपाईंलाई ${incomingCount} नयाँ सम्पर्क प्रस्ताव र ${currentMatchIds.size} मिल्दो जोडी उपलब्ध छन्!`
            : `${incomingCount} incoming request(s) and ${currentMatchIds.size} transfer match(es) waiting!`
          : language === 'np'
          ? `बधाई छ! तपाईंको अनुरोधसँग मिल्ने ${currentMatchIds.size} जोडी भेटियो।`
          : `Match found! ${currentMatchIds.size} compatible transfer match(es) available.`
      );
    } else if (prevMatchIdsRef.current !== null) {
      let hasNewMatch = false;
      currentMatchIds.forEach((id) => {
        if (!prevMatchIdsRef.current?.has(id)) hasNewMatch = true;
      });
      if (hasNewMatch) {
        triggerToast(
          language === 'np'
            ? 'तपाईंको पारस्परिक सरुवा अनुरोधसँग मिल्ने नयाँ जोडी भेटियो!'
            : 'A new mutual transfer match was found for your request!'
        );
      }
    }
    prevMatchIdsRef.current = currentMatchIds;
  }, [
    firebaseUser?.uid,
    transferLoading,
    transferMatchSummary.exactMatches,
    transferMatchSummary.districtMatches,
    incomingTransferConnections.length,
    language,
  ]);

  const liveNotificationItems = useMemo(() => {
    const items: {
      id: string;
      title: string;
      subtitle: string;
      kind: 'incoming' | 'exact' | 'district' | 'accepted';
      targetTab: 'matches' | 'process';
    }[] = [];

    for (const conn of incomingTransferConnections) {
      items.push({
        id: `in-${conn.id}`,
        title:
          language === 'np'
            ? `नयाँ सम्पर्क प्रस्ताव: ${conn.senderName}`
            : `New request from ${conn.senderName}`,
        subtitle: `${conn.senderLocation} ↔ ${conn.receiverLocation}`,
        kind: 'incoming',
        targetTab: 'process',
      });
    }

    for (const { candidate } of transferMatchSummary.exactMatches) {
      items.push({
        id: `ex-${candidate.id}`,
        title:
          language === 'np'
            ? `सटीक पालिका मिलान: ${candidate.teacherName}`
            : `Exact Palika Match: ${candidate.teacherName}`,
        subtitle: `${candidate.currentDistrict} → ${candidate.desiredDistrict} · ${candidate.subject}`,
        kind: 'exact',
        targetTab: 'matches',
      });
    }

    for (const { candidate } of transferMatchSummary.districtMatches) {
      items.push({
        id: `ds-${candidate.id}`,
        title:
          language === 'np'
            ? `जिल्ला-स्तरीय मिलान: ${candidate.teacherName}`
            : `District Match: ${candidate.teacherName}`,
        subtitle: `${candidate.currentDistrict} → ${candidate.desiredDistrict} · ${candidate.subject}`,
        kind: 'district',
        targetTab: 'matches',
      });
    }

    for (const conn of acceptedTransferConnections) {
      const partner =
        conn.senderId === firebaseUser?.uid ? conn.receiverName : conn.senderName;
      items.push({
        id: `ac-${conn.id}`,
        title:
          language === 'np'
            ? `प्रक्रिया ट्र्याकर: ${partner}`
            : `Active Tracker: ${partner}`,
        subtitle:
          language === 'np'
            ? `${conn.completedSteps.length}/6 चरण सम्पन्न`
            : `${conn.completedSteps.length}/6 steps completed`,
        kind: 'accepted',
        targetTab: 'process',
      });
    }

    return items;
  }, [
    incomingTransferConnections,
    acceptedTransferConnections,
    transferMatchSummary.exactMatches,
    transferMatchSummary.districtMatches,
    firebaseUser?.uid,
    language,
  ]);

  const computedTransferBadge =
    incomingTransferConnections.length +
    transferMatchSummary.exactMatches.length +
    transferMatchSummary.districtMatches.length;

  const sidebarTransferBadge =
    activeTab === 'mutual-transfer'
      ? Math.max(computedTransferBadge, transferAlertCount)
      : computedTransferBadge;

  // Theme state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      if (propsTheme) return propsTheme === 'dark';
      const saved = localStorage.getItem('sikshakhub_theme');
      if (saved) return saved === 'dark';
      return (
        document.documentElement.classList.contains('dark') ||
        (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (propsTheme) {
      setIsDarkMode(propsTheme === 'dark');
    }
  }, [propsTheme]);

  const toggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    if (onToggleTheme) {
      onToggleTheme();
    } else {
      try {
        if (next) {
          document.documentElement.classList.add('dark');
          localStorage.setItem('sikshakhub_theme', 'dark');
        } else {
          document.documentElement.classList.remove('dark');
          localStorage.setItem('sikshakhub_theme', 'light');
        }
      } catch {
        // ignore
      }
    }
    triggerToast(
      next
        ? (language === 'np' ? 'डार्क मोड सक्रिय गरियो 🌙' : 'Dark Mode Enabled 🌙')
        : (language === 'np' ? 'लाइट मोड सक्रिय गरियो ☀️' : 'Light Mode Enabled ☀️')
    );
  };

  // Referral states
  const referralCode = 'SIKSHAK-NEP985';
  const [copiedRef, setCopiedRef] = useState(false);
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [walletMethod, setWalletMethod] = useState<'esewa' | 'khalti'>('esewa');
  const [walletNumber, setWalletNumber] = useState('9851024820');
  const [walletBalance, setWalletBalance] = useState(1750);

  // State for dynamic items
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [hubCourses, setHubCourses] = useState<HubCourse[]>(INITIAL_HUB_COURSES);
  const [schedule, setSchedule] = useState<ScheduleEvent[]>(INITIAL_SCHEDULE);
  const [resources, setResources] = useState<ResourceItem[]>(INITIAL_RESOURCES);
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [assignments, setAssignments] = useState<AssignmentItem[]>(INITIAL_ASSIGNMENTS);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);

  // Modals state
  const [activeLiveEvent, setActiveLiveEvent] = useState<ScheduleEvent | null>(null);
  const [newClassModalOpen, setNewClassModalOpen] = useState(false);
  const [uploadResourceModalOpen, setUploadResourceModalOpen] = useState(false);

  // Quick announcement input
  const [newAnnouncementText, setNewAnnouncementText] = useState('');

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddCourse = (newCourse: Course) => {
    setCourses([newCourse, ...courses]);
    triggerToast(`Created class "${newCourse.title}" successfully!`);
  };

  const handleUpdateHubCourse = (updated: HubCourse) => {
    setHubCourses((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };

  const handleAddHubCourse = (newCrs: HubCourse) => {
    setHubCourses((prev) => [newCrs, ...prev]);
    triggerToast(`Published course "${newCrs.title}" successfully! 🎉`);
  };

  const handleAddResource = (newResource: ResourceItem) => {
    setResources([newResource, ...resources]);
    triggerToast(`Published "${newResource.title}" to resources hub!`);
  };

  const handleToggleAttendance = (studentId: string) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id === studentId) {
          const newRate = s.attendanceRate >= 98 ? 90 : Math.min(100, s.attendanceRate + 2);
          return { ...s, attendanceRate: newRate, lastActive: 'Marked present just now' };
        }
        return s;
      })
    );
    triggerToast('Attendance record updated.');
  };

  const handleGradeAssignment = (assignmentId: string) => {
    setAssignments((prev) =>
      prev.map((a) => (a.id === assignmentId ? { ...a, status: 'completed' as const } : a))
    );
    triggerToast('Assignment marked as graded and feedback sent to students!');
  };

  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnouncementText.trim()) return;
    const newAnn: Announcement = {
      id: `ann-${Date.now()}`,
      title: 'Class Update from ' + currentUser.name,
      message: newAnnouncementText.trim(),
      date: 'Just now',
      targetCourse: 'All Batches',
      priority: 'normal',
    };
    setAnnouncements([newAnn, ...announcements]);
    setNewAnnouncementText('');
    triggerToast('Announcement published to student feed.');
  };

  const handleCopyReferral = () => {
    navigator.clipboard.writeText(`https://sikshakhub.com/join?ref=${referralCode}`);
    setCopiedRef(true);
    triggerToast(
      language === 'np'
        ? 'सिफारिस लिङ्क कपी गरियो! साथी शिक्षकलाई सेयर गर्नुहोस्।'
        : 'Referral link copied! Share with fellow teachers.'
    );
    setTimeout(() => setCopiedRef(false), 2500);
  };

  const handleWithdrawRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (walletBalance <= 0) {
      triggerToast(language === 'np' ? 'निकासी गर्न मौज्दात छैन।' : 'No balance available to withdraw.');
      return;
    }
    const amt = walletBalance;
    setWalletBalance(0);
    setWithdrawModalOpen(false);
    triggerToast(
      language === 'np'
        ? `रु ${amt} को निकासी अनुरोध ${walletMethod.toUpperCase()} (${walletNumber}) मा पठाइयो!`
        : `Payout of Rs. ${amt} sent to ${walletMethod.toUpperCase()} (${walletNumber})!`
    );
  };

  const [activeSyllabusItem, setActiveSyllabusItem] = useState<CDCCurriculumItem | null>(null);

  const toDevanagariNum = (num: number | string): string => {
    const nepaliDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
    return String(num).replace(/\d/g, (d) => nepaliDigits[parseInt(d, 10)] || d);
  };

  const getBreadcrumbs = (): { label: string; tab?: DashboardTab; isCurrent: boolean; onAction?: () => void }[] => {
    switch (activeTab) {
      case 'overview':
        return [{ label: language === 'np' ? 'सारांश (Overview)' : 'Overview', isCurrent: true }];
      case 'classes':
        return [{ label: language === 'np' ? 'मेरा कक्षाहरू (My Classes)' : 'My Classes', isCurrent: true }];
      case 'courses':
        return [{ label: language === 'np' ? 'कोर्सहरू (Courses)' : 'Courses', isCurrent: true }];
      case 'mutual-transfer':
        return [{ label: language === 'np' ? 'पारस्परिक सरुवा (Mutual Transfer)' : 'Mutual Transfer', isCurrent: true }];
      case 'resources':
        return [{ label: language === 'np' ? 'स्रोत सामग्री (Resources)' : 'Resources', isCurrent: true }];
      case 'syllabus':
        if (activeSyllabusItem) {
          const cleanSub = getCleanSubjectName(activeSyllabusItem.subject);
          return [
            { label: language === 'np' ? 'स्रोत सामग्री' : 'Resources', tab: 'resources', isCurrent: false },
            {
              label: language === 'np' ? 'पाठ्यक्रम' : 'Syllabus',
              tab: 'syllabus',
              isCurrent: false,
              onAction: () => setActiveSyllabusItem(null),
            },
            {
              label: language === 'np' ? `कक्षा ${toDevanagariNum(activeSyllabusItem.grade)}` : `Grade ${activeSyllabusItem.grade}`,
              isCurrent: false,
            },
            {
              label: language === 'np' ? `${cleanSub} पाठ्यक्रम` : `${cleanSub} Curriculum`,
              isCurrent: true,
            },
          ];
        }
        return [
          { label: language === 'np' ? 'स्रोत सामग्री' : 'Resources', tab: 'resources', isCurrent: false },
          { label: language === 'np' ? 'पाठ्यक्रम (Syllabus)' : 'Syllabus', isCurrent: true },
        ];
      case 'old-questions':
        return [
          { label: language === 'np' ? 'स्रोत सामग्री' : 'Resources', tab: 'resources', isCurrent: false },
          { label: language === 'np' ? 'पुराना प्रश्नपत्र (Old Qs)' : 'Old Questions', isCurrent: true },
        ];
      case 'documents':
        return [
          { label: language === 'np' ? 'स्रोत सामग्री' : 'Resources', tab: 'resources', isCurrent: false },
          { label: language === 'np' ? 'कागजात (Documents)' : 'Documents', isCurrent: true },
        ];
      case 'free-tools':
        return [
          { label: language === 'np' ? 'स्रोत सामग्री' : 'Resources', tab: 'resources', isCurrent: false },
          { label: language === 'np' ? 'निःशुल्क टुल्स (Free Tools)' : 'Free Tools', isCurrent: true },
        ];
      case 'students':
        return [{ label: language === 'np' ? 'विद्यार्थी र हाजिरी' : 'Students & Attendance', isCurrent: true }];
      case 'schedule':
        return [{ label: language === 'np' ? 'समयतालिका र लाइभ' : 'Timetable & Live Sessions', isCurrent: true }];
      case 'referral':
        return [
          { label: language === 'np' ? 'आम्दानी र सिफारिस' : 'Growth & Rewards', isCurrent: false },
          { label: language === 'np' ? 'रेफर र आम्दानी पोर्टल' : 'Refer & Earn Portal', isCurrent: true },
        ];
      case 'settings':
        return [{ label: language === 'np' ? 'सेटिङहरू र प्रोफाइल' : 'Account & Profile Settings', isCurrent: true }];
      default:
        return [{ label: String(activeTab), isCurrent: true }];
    }
  };

  return (
    <div className="h-screen w-full flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 overflow-hidden transition-colors duration-150">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 dark:bg-slate-800 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-slate-700 dark:border-slate-600 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* DASHBOARD TOP HEADER - Sticky & Fixed */}
      <header className="h-16 shrink-0 z-30 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors duration-150 select-none">
        <div className="px-3 sm:px-5 lg:px-6 h-16 flex items-center justify-between gap-3">
          {/* Left: Mobile sidebar trigger & Brand */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
              aria-label="Toggle navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div
              onClick={() => setActiveTab('overview')}
              className="flex items-center gap-2 cursor-pointer group select-none shrink-0"
              title={language === 'np' ? 'शिक्षक ड्यासबोर्ड (SikshakHub)' : 'Educator Dashboard (SikshakHub)'}
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="leading-none hidden sm:block">
                <span className="font-extrabold text-base text-slate-900 dark:text-white">
                  Sikshak<span className="text-emerald-600 dark:text-emerald-400">Hub</span>
                </span>
                <span className="text-[10px] text-slate-400 dark:text-slate-400 block font-medium">
                  {language === 'np' ? 'शिक्षक कार्यक्षेत्र' : 'Educator Workspace'}
                </span>
              </div>
            </div>
          </div>

          {/* Middle: Global Search (Centered) */}
          <div className="hidden md:flex flex-1 items-center justify-center max-w-xs lg:max-w-sm xl:max-w-md mx-auto">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'np'
                    ? 'कक्षा, स्रोत वा सामग्री खोज्नुहोस्...'
                    : 'Search classes, resources, or student names...'
                }
                className="w-full pl-9 pr-4 py-2 text-xs bg-slate-100/80 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg focus:outline-hidden focus:bg-white dark:focus:bg-slate-850 focus:border-emerald-500 transition-all shadow-2xs"
              />
            </div>
          </div>

          {/* Right: Actions, Notification & Profile */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

            <button
              onClick={() => setNewClassModalOpen(true)}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-xs transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{language === 'np' ? 'नयाँ कक्षा' : 'New Class'}</span>
            </button>

            {/* Notification Bell with red dot indicator */}
            <div className="relative">
              <button
                id="dash-notification-btn"
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setProfileMenuOpen(false);
                }}
                className="p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg relative transition-colors border border-slate-200 dark:border-slate-700 shadow-2xs flex items-center justify-center"
                title="Notifications"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {sidebarTransferBadge > 0 && (
                  <span className="min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center absolute -top-1 -right-1 ring-2 ring-white dark:ring-slate-900 tabular-nums">
                    {sidebarTransferBadge > 99 ? '99+' : sidebarTransferBadge}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setNotificationsOpen(false)}
                  ></div>
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 py-3 z-50 animate-in fade-in zoom-in-95">
                    <div className="px-4 pb-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {language === 'np' ? 'सूचनाहरू (Notifications)' : 'Notifications'}
                      </span>
                      {liveNotificationItems.length > 0 && (
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold tabular-nums">
                          {liveNotificationItems.length}{' '}
                          {language === 'np' ? 'सक्रिय' : 'Active'}
                        </span>
                      )}
                    </div>
                    {liveNotificationItems.length === 0 ? (
                      <div className="px-4 py-6 text-center text-xs text-slate-500 dark:text-slate-400 space-y-2">
                        <p>
                          {language === 'np'
                            ? 'अहिले कुनै नयाँ पारस्परिक सरुवा मिलान वा प्रस्ताव छैन।'
                            : 'No new transfer matches or connection requests yet.'}
                        </p>
                        <button
                          type="button"
                          onClick={() => openMutualTransferSubTab('matches')}
                          className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                        >
                          {language === 'np' ? 'पारस्परिक सरुवा खोल्नुहोस् →' : 'Open Mutual Transfer →'}
                        </button>
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto text-xs">
                        {liveNotificationItems.map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => openMutualTransferSubTab(n.targetTab)}
                            className="w-full text-left p-3 hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer transition-colors"
                          >
                            <p
                              className={`font-semibold ${
                                n.kind === 'incoming'
                                  ? 'text-amber-700 dark:text-amber-400'
                                  : n.kind === 'exact'
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : n.kind === 'district'
                                  ? 'text-teal-700 dark:text-teal-400'
                                  : 'text-slate-800 dark:text-slate-200'
                              }`}
                            >
                              {n.title}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                              {n.subtitle}
                            </p>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* User Profile - Profile Icon with Green Online Dot & Dropdown Menu (Logout hidden inside) */}
            <div className="relative pl-1">
              <button
                id="dash-profile-menu-btn"
                type="button"
                onClick={() => {
                  setProfileMenuOpen(!profileMenuOpen);
                  setNotificationsOpen(false);
                }}
                className="relative rounded-full focus:outline-hidden focus:ring-2 focus:ring-emerald-500/50 p-0.5 cursor-pointer block"
                title={`${currentUser.name} (${currentUser.role})`}
                aria-label="User profile menu"
                aria-expanded={profileMenuOpen}
              >
                <img
                  src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-700 shadow-2xs hover:scale-105 transition-transform"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-slate-900"></span>
              </button>

              {/* DROPDOWN MENU MATCHING USER'S REFERENCE IMAGE */}
              {profileMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setProfileMenuOpen(false)}
                  ></div>
                  <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 py-2 z-50 animate-in fade-in zoom-in-95">
                    {/* User info banner: Avatar with green dot + Name + Email */}
                    <div className="px-4 py-3 flex items-center gap-3 border-b border-slate-100 dark:border-slate-800">
                      <div className="relative shrink-0">
                        <img
                          src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                          alt={currentUser.name}
                          className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                        />
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-slate-900"></span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          {currentUser.name}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {currentUser.email || 'sikshakhub@gmail.com'}
                        </p>
                      </div>
                    </div>

                    {/* Menu items */}
                    <div className="p-1.5 space-y-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('settings');
                          setProfileMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80 rounded-lg transition-colors text-left"
                      >
                        <UserIcon className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                        <span>{language === 'np' ? 'मेरो खाता' : 'My Account'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('settings');
                          setProfileMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80 rounded-lg transition-colors text-left"
                      >
                        <Settings className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                        <span>{language === 'np' ? 'सेटिङहरू' : 'Settings'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          triggerToast(
                            language === 'np'
                              ? 'मूल्य निर्धारण र प्रिमियम योजनाहरू (Pricing)'
                              : 'SikshakHub Pro & Educator Pricing Plans'
                          );
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80 rounded-lg transition-colors text-left"
                      >
                        <DollarSign className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                        <span>{language === 'np' ? 'मूल्य निर्धारण' : 'Pricing'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          triggerToast(
                            language === 'np'
                              ? 'प्रायः सोधिने प्रश्न र सहायता (FAQ)'
                              : 'Help Center & Frequently Asked Questions (FAQ)'
                          );
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80 rounded-lg transition-colors text-left"
                      >
                        <HelpCircle className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                        <span>{language === 'np' ? 'प्रायः सोधिने प्रश्न' : 'FAQ'}</span>
                      </button>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-slate-100 dark:border-slate-800 my-1"></div>

                    {/* Sign out item (Hidden under profile menu as requested) */}
                    <div className="p-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          onLogout();
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors text-left"
                      >
                        <LogOut className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                        <span>{language === 'np' ? 'लगआउट गर्नुहोस् (Sign out)' : 'Sign out'}</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* BODY WITH SIDEBAR & MAIN CONTENT */}
      <div className="flex-1 flex overflow-hidden min-h-0 min-w-0">
        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 lg:hidden"
          />
        )}

        {/* SIDEBAR NAVIGATION */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-64 md:w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-200 ease-in-out lg:static lg:z-auto lg:h-full lg:translate-x-0 select-none shrink-0 ${
            sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
          }`}
        >
          {/* Mobile Drawer Header with Sticky Logo & Close Button (Mobile Only) */}
          <div className="h-16 shrink-0 px-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between lg:hidden bg-white dark:bg-slate-900 sticky top-0 z-10">
            <div
              onClick={() => {
                setActiveTab('overview');
                setSidebarOpen(false);
              }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="leading-none">
                <span className="font-extrabold text-base text-slate-900 dark:text-white">
                  Sikshak<span className="text-emerald-600 dark:text-emerald-400">Hub</span>
                </span>
                <span className="text-[10px] text-slate-400 dark:text-slate-400 block font-medium">
                  {language === 'np' ? 'शिक्षक कार्यक्षेत्र' : 'Educator Workspace'}
                </span>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Navigation Sections */}
          <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-4">
            {/* SECTION 1: CORE WORKSPACE */}
            <div className="space-y-1">
              <div className="px-3 py-1.5 text-[11px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center justify-between">
                <span>{language === 'np' ? 'मुख्य कार्यक्षेत्र' : 'Core Workspace'}</span>
              </div>

              <button
                id="sidebar-overview-tab"
                onClick={() => {
                  setActiveTab('overview');
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'overview'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/90 dark:border-emerald-800/80 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <LayoutDashboard className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{language === 'np' ? 'ड्यासबोर्ड सारांश' : 'Overview & Activity'}</span>
                </div>
              </button>

              <button
                id="sidebar-classes-tab"
                onClick={() => {
                  setActiveTab('classes');
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'classes'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/90 dark:border-emerald-800/80 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <span>{language === 'np' ? 'मेरा कक्षाहरू' : 'My Classes'}</span>
                </div>
                <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300">
                  {courses.length}
                </span>
              </button>

              {/* COURSES TAB (कोर्सहरू) */}
              <button
                id="sidebar-courses-tab"
                onClick={() => {
                  setActiveTab('courses');
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'courses'
                    ? 'bg-purple-50 dark:bg-purple-950/60 text-purple-900 dark:text-purple-300 border border-purple-200/90 dark:border-purple-800/80 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
                  <span>{language === 'np' ? 'कोर्सहरू (Courses)' : 'Courses'}</span>
                </div>
                <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-purple-100 dark:bg-purple-950/70 text-purple-800 dark:text-purple-300">
                  {hubCourses.length}
                </span>
              </button>

              <button
                id="sidebar-students-tab"
                onClick={() => {
                  setActiveTab('students');
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'students'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/90 dark:border-emerald-800/80 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>{language === 'np' ? 'विद्यार्थी र हाजिरी' : 'Students & Attendance'}</span>
                </div>
                <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-indigo-100 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300">
                  {students.length}
                </span>
              </button>

              <button
                id="sidebar-schedule-tab"
                onClick={() => {
                  setActiveTab('schedule');
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'schedule'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/90 dark:border-emerald-800/80 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span>{language === 'np' ? 'समयतालिका र लाइभ' : 'Timetable & Live'}</span>
                </div>
                <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300">
                  2 Live
                </span>
              </button>

              <button
                id="sidebar-mutual-transfer-tab"
                onClick={() => {
                  setActiveTab('mutual-transfer');
                  setSidebarOpen(false);
                  try {
                    window.history.replaceState({}, '', '/dashboard#mutual-transfer');
                  } catch {
                    // ignore
                  }
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'mutual-transfer'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/90 dark:border-emerald-800/80 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <ArrowLeftRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="truncate">{language === 'np' ? 'पारस्परिक सरुवा' : 'Mutual Transfer'}</span>
                </div>
                {sidebarTransferBadge > 0 && (
                  <span
                    className="px-1.5 py-0.5 min-w-[20px] text-center rounded-md text-[10px] font-bold bg-emerald-600 text-white tabular-nums shrink-0"
                    aria-label={language === 'np' ? `${sidebarTransferBadge} नयाँ सूचना` : `${sidebarTransferBadge} alerts`}
                  >
                    {sidebarTransferBadge > 99 ? '99+' : sidebarTransferBadge}
                  </span>
                )}
              </button>
            </div>

            {/* SECTION 2: RESOURCES MENU WITH SUBMENU */}
            <div className="space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="px-3 py-1.5 text-[11px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center justify-between">
                <span>{language === 'np' ? 'स्रोत सामग्री (Resources)' : 'Resources'}</span>
              </div>

              {/* Main Parent Resources Menu */}
              <button
                id="sidebar-resources-menu"
                onClick={() => {
                  setResourcesSubmenuOpen(!resourcesSubmenuOpen);
                  if (!['resources', 'teaching-phases', 'syllabus', 'old-questions', 'documents', 'free-tools'].includes(activeTab)) {
                    setActiveTab('resources');
                  }
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                  ['resources', 'teaching-phases', 'syllabus', 'old-questions', 'documents', 'free-tools'].includes(activeTab)
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 border border-emerald-200/90 dark:border-emerald-800/80'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <FolderOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{language === 'np' ? 'स्रोत सामग्री हब' : 'Resources Hub'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded-md text-[9px] font-extrabold bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300">
                    5 {language === 'np' ? 'उप-खण्ड' : 'Items'}
                  </span>
                  {resourcesSubmenuOpen ? (
                    <ChevronUp className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                  )}
                </div>
              </button>

              {/* Submenus: Teaching Phases, Syllabus, Old questions, Documents, Free tools */}
              {resourcesSubmenuOpen && (
                <div className="pl-3 pr-1 py-1 space-y-1 border-l-2 border-emerald-200/80 dark:border-emerald-800/70 ml-4.5 my-1">
                  {/* 1. Teaching Phases */}
                  <button
                    id="sidebar-submenu-teaching-phases"
                    onClick={() => {
                      setActiveTab('teaching-phases');
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-bold transition-all ${
                      activeTab === 'teaching-phases'
                        ? 'bg-teal-800 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 shrink-0" />
                      <span>{language === 'np' ? 'शिक्षणका चरणहरू' : 'Teaching Phases'}</span>
                    </div>
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                        activeTab === 'teaching-phases' ? 'bg-white/20 text-white' : 'bg-teal-50 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300'
                      }`}
                    >
                      २४ स्रोत
                    </span>
                  </button>

                  {/* 2. Syllabus */}
                  <button
                    id="sidebar-submenu-syllabus"
                    onClick={() => {
                      setActiveTab('syllabus');
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-bold transition-all ${
                      activeTab === 'syllabus'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-3.5 h-3.5 shrink-0" />
                      <span>{language === 'np' ? 'पाठ्यक्रम (Syllabus)' : 'Syllabus'}</span>
                    </div>
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                        activeTab === 'syllabus' ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      CDC १-१२
                    </span>
                  </button>

                  {/* 2. Old questions */}
                  <button
                    id="sidebar-submenu-old-questions"
                    onClick={() => {
                      setActiveTab('old-questions');
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-bold transition-all ${
                      activeTab === 'old-questions'
                        ? 'bg-rose-700 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <FileCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>{language === 'np' ? 'पुराना प्रश्नपत्र (Old Qs)' : 'Old questions'}</span>
                    </div>
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                        activeTab === 'old-questions' ? 'bg-white/20 text-white' : 'bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      Past Sets
                    </span>
                  </button>

                  {/* 3. Documents */}
                  <button
                    id="sidebar-submenu-documents"
                    onClick={() => {
                      setActiveTab('documents');
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-bold transition-all ${
                      activeTab === 'documents'
                        ? 'bg-amber-800 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <FileText className="w-3.5 h-3.5 shrink-0" />
                      <span>{language === 'np' ? 'कागजात (Documents)' : 'Documents'}</span>
                    </div>
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                        activeTab === 'documents' ? 'bg-white/20 text-white' : 'bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300'
                      }`}
                    >
                      Word/PDF
                    </span>
                  </button>

                  {/* 4. Free tools */}
                  <button
                    id="sidebar-submenu-free-tools"
                    onClick={() => {
                      setActiveTab('free-tools');
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-bold transition-all ${
                      activeTab === 'free-tools'
                        ? 'bg-teal-700 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Calculator className="w-3.5 h-3.5 shrink-0" />
                      <span>{language === 'np' ? 'निःशुल्क टुल्स (Tools)' : 'Free tools'}</span>
                    </div>
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                        activeTab === 'free-tools' ? 'bg-white/20 text-white' : 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300'
                      }`}
                    >
                      5 Calcs
                    </span>
                  </button>
                </div>
              )}
            </div>

            {/* SECTION 3: REWARDS & REFERRAL */}
            <div className="space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="px-3 py-1.5 text-[11px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                <span>{language === 'np' ? 'आम्दानी र सिफारिस' : 'Growth & Rewards'}</span>
              </div>

              <button
                id="sidebar-referral-tab"
                onClick={() => {
                  setActiveTab('referral');
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'referral'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/90 dark:border-emerald-800/80 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Gift className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{language === 'np' ? 'रेफर र आम्दानी पोर्टल' : 'Refer & Earn Portal'}</span>
                </div>
                <span className="px-1.5 py-0.5 rounded-md text-[9px] font-extrabold bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300">
                  {language === 'np' ? 'रु २५०' : 'Rs. 250'}
                </span>
              </button>

              <button
                id="sidebar-leads-tab"
                onClick={() => {
                  setActiveTab('leads');
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'leads'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/90 dark:border-emerald-800/80 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{language === 'np' ? 'शिक्षक लिडहरू (Leads)' : 'Teacher Leads'}</span>
                </div>
                <span className="px-1.5 py-0.5 rounded-md text-[9px] font-extrabold bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 font-mono">
                  {leadService.getAllLeads().length}
                </span>
              </button>
            </div>

            {/* SECTION 4: SYSTEM & PROFILE */}
            <div className="space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="px-3 py-1.5 text-[11px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                <span>{language === 'np' ? 'व्यवस्थापन' : 'Settings'}</span>
              </div>

              <button
                id="sidebar-settings-tab"
                onClick={() => {
                  setActiveTab('settings');
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'settings'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/90 dark:border-emerald-800/80 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Settings className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                  <span>{language === 'np' ? 'प्रोफाइल र सेटिङहरू' : 'Account & Profile'}</span>
                </div>
              </button>
            </div>

            {/* Institutional Verified Badge */}
            <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200/90 dark:border-slate-800 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200 mb-0.5">
                <UserCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="truncate">{currentUser.institution}</span>
              </div>
              <p className="text-[10px] text-slate-400 dark:text-slate-500">
                {currentUser.title || (language === 'np' ? 'प्रमाणित शिक्षक' : 'Verified Educator')}
              </p>
            </div>
          </div>
        </aside>

        {/* MAIN DASHBOARD CONTENT VIEWPORT */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-4">
            {/* DYNAMIC BREADCRUMB NAVIGATION (Aligned with body content) */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 py-1"
            >
              <button
                type="button"
                id="breadcrumb-home-link"
                onClick={() => setActiveTab('overview')}
                className={`inline-flex items-center gap-1.5 transition-colors font-medium ${
                  activeTab === 'overview'
                    ? 'text-emerald-700 dark:text-emerald-400 font-bold pointer-events-none'
                    : 'text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400'
                }`}
                title="Go to Dashboard Home"
              >
                <Home className="w-3.5 h-3.5" />
                <span>{language === 'np' ? 'ड्यासबोर्ड' : 'Dashboard'}</span>
              </button>

              {getBreadcrumbs().map((crumb, idx) => (
                <React.Fragment key={idx}>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0" />
                  {(crumb.tab || crumb.onAction) && !crumb.isCurrent ? (
                    <button
                      type="button"
                      onClick={() => {
                        if (crumb.onAction) crumb.onAction();
                        if (crumb.tab) setActiveTab(crumb.tab as DashboardTab);
                      }}
                      className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium cursor-pointer"
                    >
                      {crumb.label}
                    </button>
                  ) : (
                    <span className={crumb.isCurrent ? "font-bold text-slate-900 dark:text-slate-100" : "text-slate-600 dark:text-slate-400 font-medium"}>
                      {crumb.label}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </nav>

            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <>
                {/* Greeting Banner */}
                <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 rounded-xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
                  <div className="relative z-10 max-w-2xl space-y-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-700/60 border border-emerald-500/40 text-[11px] font-semibold text-emerald-200">
                      <Sparkles className="w-3 h-3 text-emerald-300" />
                      Academic Term Active
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                      Namaste, {currentUser.name}! 📚
                    </h2>
                    <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                      You have 2 scheduled live lectures today. Your students have submitted 41 assignment papers for review in Advanced Calculus.
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setActiveLiveEvent(schedule[0])}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white text-emerald-900 font-bold text-xs rounded-lg shadow-xs hover:bg-slate-100 transition-colors"
                      >
                        <Video className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Launch MATH-XII Live Room</span>
                      </button>
                      <button
                        onClick={() => setUploadResourceModalOpen(true)}
                        className="inline-flex items-center gap-2 px-3.5 py-2 bg-emerald-900/80 hover:bg-emerald-900 text-white font-semibold text-xs rounded-lg border border-emerald-600 transition-colors"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload New Material</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* 4 Metrics Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">Active Students</span>
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <Users className="w-4 h-4" />
                      </div>
                    </div>
                    <p className="text-2xl font-extrabold text-slate-900 mt-2">178</p>
                    <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      <span>96% average attendance</span>
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">Class Batches</span>
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                        <BookOpen className="w-4 h-4" />
                      </div>
                    </div>
                    <p className="text-2xl font-extrabold text-slate-900 mt-2">{courses.length}</p>
                    <p className="text-[11px] text-slate-500 font-medium mt-1">
                      Grade 10, 11 & 12
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">Study Downloads</span>
                      <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                        <Download className="w-4 h-4" />
                      </div>
                    </div>
                    <p className="text-2xl font-extrabold text-slate-900 mt-2">6,470</p>
                    <p className="text-[11px] text-amber-600 font-semibold mt-1">
                      +320 this past week
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">Pending Reviews</span>
                      <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                        <FileText className="w-4 h-4" />
                      </div>
                    </div>
                    <p className="text-2xl font-extrabold text-slate-900 mt-2">8</p>
                    <p className="text-[11px] text-rose-600 font-semibold mt-1">
                      Differential Eq. submissions
                    </p>
                  </div>
                </div>

                {/* Two Col Layout: Today's Schedule + Announcements / Quick Post */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left (2 cols): Today's Schedule */}
                  <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-slate-900 text-base">
                          Today's Live Classes & Sessions
                        </h3>
                        <p className="text-xs text-slate-500">
                          Launch your interactive lecture room with one click.
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveTab('schedule')}
                        className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
                      >
                        <span>Full Timetable</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-3">
                      {schedule.map((item) => (
                        <div
                          key={item.id}
                          className="p-4 rounded-lg border border-slate-200 hover:border-emerald-300 transition-all bg-slate-50/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold text-xs text-slate-700 shrink-0 shadow-xs">
                              {item.startTime.split(' ')[0]}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                                {item.status === 'live' && (
                                  <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-extrabold flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-pulse"></span>
                                    LIVE NOW
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-500 mt-0.5">
                                {item.courseTitle} • {item.studentsEnrolled} Students Enrolled
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                            <button
                              onClick={() => setActiveLiveEvent(item)}
                              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-xs inline-flex items-center gap-1.5 transition-colors"
                            >
                              <Video className="w-3.5 h-3.5" />
                              <span>Launch Room</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right (1 col): Quick Announcement Creator & Noticeboard */}
                  <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
                    <h3 className="font-bold text-slate-900 text-base">Class Noticeboard</h3>

                    <form onSubmit={handlePostAnnouncement} className="space-y-2">
                      <textarea
                        rows={2}
                        value={newAnnouncementText}
                        onChange={(e) => setNewAnnouncementText(e.target.value)}
                        placeholder="Post a notice or reminder to all students..."
                        className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-emerald-500"
                      />
                      <button
                        type="submit"
                        disabled={!newAnnouncementText.trim()}
                        className="w-full py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold text-xs rounded-lg transition-colors"
                      >
                        Publish Announcement
                      </button>
                    </form>

                    <div className="space-y-3 pt-2">
                      {announcements.map((ann) => (
                        <div
                          key={ann.id}
                          className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 text-xs"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-slate-800">{ann.title}</span>
                            <span className="text-[10px] text-slate-400">{ann.date}</span>
                          </div>
                          <p className="text-slate-600 text-[11px] leading-relaxed">
                            {ann.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Assignments & Grading Queue */}
                <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">
                        Recent Homework Submissions & Grading Queue
                      </h3>
                      <p className="text-xs text-slate-500">
                        Review student work and publish rubric evaluations.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {assignments.map((asg) => (
                      <div
                        key={asg.id}
                        className="p-4 rounded-lg border border-slate-200 bg-slate-50/40 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="font-bold text-slate-500">{asg.courseTitle}</span>
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                asg.status === 'completed'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {asg.status === 'completed' ? 'Graded' : 'Needs Grading'}
                            </span>
                          </div>
                          <h4 className="font-bold text-slate-900 text-sm mt-1">{asg.title}</h4>
                          <p className="text-xs text-slate-500 mt-2">
                            {asg.submittedCount} of {asg.totalStudents} submitted • Due {asg.dueDate}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
                          <button
                            onClick={() => handleGradeAssignment(asg.id)}
                            disabled={asg.status === 'completed'}
                            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors inline-flex items-center gap-1 ${
                              asg.status === 'completed'
                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>{asg.status === 'completed' ? 'Evaluation Saved' : 'Mark Evaluated'}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Popular Online Courses Strip in Overview */}
                <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-100 text-purple-800">
                          {language === 'np' ? 'लोकप्रिय अनलाइन कोर्सहरू' : 'Popular Online Courses'}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">TSC • TPD • SEE 2081/82</span>
                      </div>
                      <h3 className="font-extrabold text-slate-900 text-base mt-1">
                        {language === 'np' ? 'विशेष शिक्षक तथा विद्यार्थी कोर्सहरू' : 'Featured Teacher & Student Courses'}
                      </h3>
                    </div>
                    <button
                      onClick={() => setActiveTab('courses')}
                      className="text-xs font-bold text-purple-700 hover:text-purple-800 hover:underline flex items-center gap-1 self-start sm:self-auto"
                    >
                      <span>{language === 'np' ? 'सबै कोर्सहरू हेर्नुहोस्' : 'Explore All Courses'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {hubCourses.slice(0, 3).map((crs) => (
                      <div
                        key={crs.id}
                        onClick={() => setActiveTab('courses')}
                        className="p-4 rounded-xl border border-slate-200/90 hover:border-purple-300 hover:shadow-xs bg-slate-50/40 cursor-pointer transition-all flex flex-col justify-between group"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-mono font-bold text-purple-800 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                              {crs.code}
                            </span>
                            <span className="font-bold text-slate-500">{crs.priceTag}</span>
                          </div>
                          <h4 className="font-extrabold text-slate-900 text-sm line-clamp-2 group-hover:text-purple-700 transition-colors">
                            {crs.title}
                          </h4>
                          <p className="text-xs text-slate-500 line-clamp-2">
                            {crs.description}
                          </p>
                        </div>
                        <div className="mt-3 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs">
                          <span className="text-slate-500 text-[11px]">{crs.totalHours} • {crs.rating} ★</span>
                          <span className="text-purple-700 font-bold text-xs flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                            <span>{language === 'np' ? 'हेर्नुहोस्' : 'View'}</span>
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* TAB 2: MY CLASSES */}
            {activeTab === 'classes' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-900">My Class Batches</h2>
                    <p className="text-xs text-slate-500">
                      Manage course curriculums, student rosters, and virtual lecture codes.
                    </p>
                  </div>
                  <button
                    onClick={() => setNewClassModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-xs"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create New Class</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {courses.map((crs) => (
                    <div
                      key={crs.id}
                      className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs hover:border-emerald-300 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 font-mono text-xs font-bold border border-emerald-200">
                            {crs.code}
                          </span>
                          <span className="text-xs text-slate-500 font-semibold">
                            {crs.grade} • {crs.studentCount} Students
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900">{crs.title}</h3>
                        <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                          {crs.description}
                        </p>

                        {/* Progress Bar */}
                        <div className="mt-5 space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span className="text-slate-600">Syllabus Completion</span>
                            <span className="text-emerald-700">{crs.syllabusProgress}%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div
                              className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                              style={{ width: `${crs.syllabusProgress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                        <div className="text-xs text-slate-500">
                          <span className="font-mono text-slate-700 font-semibold bg-slate-100 px-2 py-1 rounded">
                            {crs.roomCode}
                          </span>
                        </div>

                        <button
                          onClick={() => {
                            const foundEvent = schedule.find((s) => s.courseCode === crs.code) || {
                              id: `sch-${Date.now()}`,
                              title: `${crs.title} Interactive Session`,
                              courseCode: crs.code,
                              courseTitle: crs.title,
                              startTime: 'Now',
                              endTime: '1 hour',
                              day: 'Monday',
                              type: 'live',
                              roomCode: crs.roomCode,
                              studentsEnrolled: crs.studentCount,
                              status: 'live',
                            };
                            setActiveLiveEvent(foundEvent);
                          }}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-xs inline-flex items-center gap-1.5"
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>Enter Live Room</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}


            {/* TAB: COURSES SECTION */}
            {activeTab === 'courses' && (
              <CoursesView
                courses={hubCourses}
                language={language}
                onToast={triggerToast}
                onUpdateCourse={handleUpdateHubCourse}
                onAddCourse={handleAddHubCourse}
                onLaunchLive={(crs) => {
                  const foundEvent = schedule.find((s) => s.courseCode === crs.code) || {
                    id: `sch-${Date.now()}`,
                    title: `${crs.title} Live Session`,
                    courseCode: crs.code,
                    courseTitle: crs.title,
                    startTime: 'Now',
                    endTime: '1 hour',
                    day: 'Monday',
                    type: 'live',
                    roomCode: `SIKSHAK-${crs.code}`,
                    studentsEnrolled: crs.studentCount,
                    status: 'live',
                  };
                  setActiveLiveEvent(foundEvent);
                }}
              />
            )}

            {/* TAB 3: LESSON PLANS & RESOURCES HUB */}
            {activeTab === 'resources' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-900">
                      {language === 'np' ? 'शिक्षक स्रोत सामग्री हब' : 'Teacher Resources Hub'}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {language === 'np'
                        ? 'नेपालका शिक्षकहरूका लागि आधिकारिक पाठ्यक्रम, पुराना प्रश्नपत्रहरू, सरकारी कागजात र निःशुल्क टुल्सको साझा भण्डार।'
                        : 'Official curriculum syllabi, model past papers, official government documents, and teacher calculators.'}
                    </p>
                  </div>
                  <button
                    onClick={() => setUploadResourceModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-xs"
                  >
                    <Upload className="w-4 h-4" />
                    <span>{language === 'np' ? 'स्रोत अपलोड गर्नुहोस्' : 'Upload Resource'}</span>
                  </button>
                </div>

                {/* 5 Featured SikshakHub Sections Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                  {/* Card 0: Teaching Phases (Featured) */}
                  <div
                    onClick={() => setActiveTab('teaching-phases')}
                    className="group bg-gradient-to-br from-teal-50 to-white rounded-xl border border-teal-200/80 p-5 shadow-xs hover:shadow-md hover:border-teal-400 transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-teal-800 text-white flex items-center justify-center shadow-xs">
                          <Layers className="w-5 h-5" />
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-100 text-teal-800">
                          {language === 'np' ? '२४ स्रोत' : '24 Items'}
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900 group-hover:text-teal-800 transition-colors">
                        {language === 'np' ? 'शिक्षणका चरणहरू' : 'Teaching Phases'}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {language === 'np'
                          ? 'शिक्षण पूर्व (तयारी), शिक्षण प्रक्रिया (सहजीकरण), मूल्याङ्कन (CAS) र प्रशासनिक चरणका सम्पूर्ण सामग्री।'
                          : 'Pre-active, interactive, post-active assessment, and teacher compliance governance kits.'}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-teal-100/70 flex items-center justify-between text-xs font-bold text-teal-800 group-hover:translate-x-0.5 transition-transform">
                      <span>{language === 'np' ? 'चरणबद्ध स्रोत हेर्नुहोस्' : 'Explore Phases'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card 1: Syllabus */}
                  <div
                    onClick={() => setActiveTab('syllabus')}
                    className="group bg-gradient-to-br from-emerald-50 to-white rounded-xl border border-emerald-200/80 p-5 shadow-xs hover:shadow-md hover:border-emerald-400 transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                          <BookOpen className="w-5 h-5" />
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800">
                          {language === 'np' ? '३५+ पाठ्यक्रम' : '35+ Items'}
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors">
                        {language === 'np' ? 'पाठ्यक्रम' : 'Syllabus'}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {language === 'np'
                          ? 'पाठ्यक्रम विकास केन्द्र (CDC) कक्षा १ देखि १२ सम्मका सबै विषय र विशिष्टीकरण ग्रिड।'
                          : 'CDC curriculum specifications, TSC examination syllabus, and NEB mark weights.'}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-emerald-100/70 flex items-center justify-between text-xs font-bold text-emerald-700 group-hover:translate-x-0.5 transition-transform">
                      <span>{language === 'np' ? 'पाठ्यक्रम हेर्नुहोस्' : 'Browse Syllabus'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card 2: Old Questions */}
                  <div
                    onClick={() => setActiveTab('old-questions')}
                    className="group bg-gradient-to-br from-rose-50 to-white rounded-xl border border-rose-200/80 p-5 shadow-xs hover:shadow-md hover:border-rose-400 transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-rose-600 text-white flex items-center justify-center shadow-xs">
                          <FileCheck className="w-5 h-5" />
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-100 text-rose-800">
                          {language === 'np' ? '५ सेट प्रश्न' : '5 Papers'}
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900 group-hover:text-rose-700 transition-colors">
                        {language === 'np' ? 'पुराना प्रश्नपत्रहरू' : 'Old Questions'}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {language === 'np'
                          ? 'TSC शिक्षक सेवा आयोग, SEE कक्षा १० का सबै प्रदेशका पुराना प्रश्नपत्र र समाधान उत्तर कुञ्जिका।'
                          : 'TSC competitive exams, SEE provincial papers, and past question bank with solution keys.'}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-rose-100/70 flex items-center justify-between text-xs font-bold text-rose-700 group-hover:translate-x-0.5 transition-transform">
                      <span>{language === 'np' ? 'प्रश्नपत्र हेर्नुहोस्' : 'Browse Questions'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card 3: Documents */}
                  <div
                    onClick={() => setActiveTab('documents')}
                    className="group bg-gradient-to-br from-amber-50 to-white rounded-xl border border-amber-200/80 p-5 shadow-xs hover:shadow-md hover:border-amber-400 transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-amber-600 text-white flex items-center justify-center shadow-xs">
                          <FileText className="w-5 h-5" />
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800">
                          {language === 'np' ? '६ कागजात' : '6 Forms'}
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900 group-hover:text-amber-800 transition-colors">
                        {language === 'np' ? 'कागजात तथा फारम' : 'Documents'}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {language === 'np'
                          ? 'शिक्षा ऐन, शिक्षक विदा निवेदन, सरुवा सहमति पत्र, CAS-50 मूल्याङ्कन लेजर र सरकारी तलबमान।'
                          : 'Official Education Act, editable Word templates for leave, transfer, and CAS marksheets.'}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-amber-100/70 flex items-center justify-between text-xs font-bold text-amber-800 group-hover:translate-x-0.5 transition-transform">
                      <span>{language === 'np' ? 'कागजात हेर्नुहोस्' : 'Browse Documents'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card 4: Free Tools */}
                  <div
                    onClick={() => setActiveTab('free-tools')}
                    className="group bg-gradient-to-br from-teal-50 to-white rounded-xl border border-teal-200/80 p-5 shadow-xs hover:shadow-md hover:border-teal-400 transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-teal-600 text-white flex items-center justify-center shadow-xs">
                          <Calculator className="w-5 h-5" />
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-100 text-teal-800">
                          {language === 'np' ? '५ टुल्स' : '5 Tools'}
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors">
                        {language === 'np' ? 'निःशुल्क शिक्षक टुल्स' : 'Free Tools'}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {language === 'np'
                          ? 'शिक्षक तलब क्यालकुलेटर (२०८१), पेन्सन तथा उपदान, SEE GPA क्यालकुलेटर, र दैनिक पाठ योजना जनरेटर।'
                          : 'Nepal Government teacher salary 2081/82, pension estimation, GPA conversion, and lesson planners.'}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-teal-100/70 flex items-center justify-between text-xs font-bold text-teal-700 group-hover:translate-x-0.5 transition-transform">
                      <span>{language === 'np' ? 'टुल्स प्रयोग गर्नुहोस्' : 'Launch Calculators'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Community Shared Files Section */}
                <div className="pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-emerald-600" />
                      <span>{language === 'np' ? 'साझेदारी गरिएका पाठ योजना तथा गाइडहरू' : 'Community Lesson Plans & Study Guides'}</span>
                    </h3>
                    <span className="text-xs text-slate-400 font-medium">
                      {resources.length} {language === 'np' ? 'फाइल उपलब्ध' : 'Files Available'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {resources.map((res) => (
                      <div
                        key={res.id}
                        className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between hover:border-emerald-300 transition-all"
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs mb-2">
                            <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                              {res.format}
                            </span>
                            <span className="text-slate-400 font-medium">{res.fileSize}</span>
                          </div>
                          <h4 className="font-bold text-slate-900 text-sm line-clamp-2">
                            {res.title}
                          </h4>
                          <p className="text-xs text-slate-500 mt-2">
                            {res.subject} • {res.grade} • By {res.uploaderName}
                          </p>
                        </div>

                        <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-[11px] text-slate-400">
                            {res.downloads.toLocaleString()} downloads
                          </span>
                          <button
                            onClick={() => triggerToast(`Downloaded "${res.title}"`)}
                            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-lg inline-flex items-center gap-1.5"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Get File</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SUBMENU TAB 0: TEACHING PHASES */}
            {activeTab === 'teaching-phases' && (
              <TeachingPhasesView
                language={language}
                onToast={triggerToast}
                onNavigateTab={(tab) => setActiveTab(tab as DashboardTab)}
              />
            )}

            {/* SUBMENU TAB 1: SYLLABUS */}
            {activeTab === 'syllabus' && (
              <SyllabusView
                language={language}
                onToast={triggerToast}
                activeItem={activeSyllabusItem}
                onSelectSyllabus={setActiveSyllabusItem}
              />
            )}

            {/* SUBMENU TAB 2: OLD QUESTIONS */}
            {activeTab === 'old-questions' && (
              <OldQuestionsView language={language} onToast={triggerToast} />
            )}

            {/* SUBMENU TAB 3: DOCUMENTS */}
            {activeTab === 'documents' && (
              <DocumentsView language={language} onToast={triggerToast} />
            )}

            {/* SUBMENU TAB 4: FREE TOOLS */}
            {activeTab === 'free-tools' && (
              <FreeToolsView language={language} onToast={triggerToast} />
            )}

            {/* TAB 4: STUDENTS & ATTENDANCE */}
            {activeTab === 'students' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-900">
                      Students & Attendance Ledger
                    </h2>
                    <p className="text-xs text-slate-500">
                      Track student engagement, attendance records, and performance metrics.
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                        <tr>
                          <th className="p-4">Student</th>
                          <th className="p-4">Roll Number</th>
                          <th className="p-4">Enrolled Course</th>
                          <th className="p-4">Attendance Rate</th>
                          <th className="p-4">Grade Avg</th>
                          <th className="p-4 text-right">Attendance Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {students.map((stu) => (
                          <tr key={stu.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={stu.avatar}
                                  alt={stu.name}
                                  className="w-8 h-8 rounded-full object-cover border border-slate-200"
                                />
                                <div>
                                  <p className="font-bold text-slate-900">{stu.name}</p>
                                  <p className="text-[11px] text-slate-400">{stu.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="p-4 font-mono font-semibold text-slate-600">
                              {stu.rollNo}
                            </td>
                            <td className="p-4 font-medium text-slate-700">{stu.enrolledCourse}</td>
                            <td className="p-4">
                              <div className="flex items-center gap-2">
                                <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden">
                                  <div
                                    className={`h-full rounded-full ${
                                      stu.attendanceRate >= 90
                                        ? 'bg-emerald-500'
                                        : stu.attendanceRate >= 80
                                        ? 'bg-blue-500'
                                        : 'bg-rose-500'
                                    }`}
                                    style={{ width: `${stu.attendanceRate}%` }}
                                  ></div>
                                </div>
                                <span className="font-bold text-slate-700">
                                  {stu.attendanceRate}%
                                </span>
                              </div>
                            </td>
                            <td className="p-4 font-bold text-slate-900">{stu.gradeAverage}</td>
                            <td className="p-4 text-right">
                              <button
                                onClick={() => handleToggleAttendance(stu.id)}
                                className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold rounded-lg border border-emerald-200 transition-colors inline-flex items-center gap-1"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Mark Present</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: SCHEDULE & TIMETABLE */}
            {activeTab === 'schedule' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    Weekly Teaching Timetable
                  </h2>
                  <p className="text-xs text-slate-500">
                    Schedules, office hours, lab experiments, and virtual rooms.
                  </p>
                </div>

                <div className="space-y-4">
                  {schedule.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 flex flex-col items-center justify-center font-bold shrink-0">
                          <span className="text-xs uppercase">{item.day.slice(0, 3)}</span>
                          <span className="text-xs">{item.startTime.split(' ')[0]}</span>
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-slate-900 text-base">{item.title}</h4>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700 uppercase">
                              {item.type}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-1">
                            {item.courseTitle} • Time: {item.startTime} - {item.endTime}
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Room Code: <span className="font-mono text-slate-700">{item.roomCode}</span>
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => setActiveLiveEvent(item)}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-1.5"
                      >
                        <Video className="w-4 h-4" />
                        <span>Launch Virtual Room</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: CDC TOOLS & GPA CALCULATOR */}
            {activeTab === 'tools' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    {language === 'np' ? 'CDC शिक्षक टुल्स र GPA क्यालकुलेटर' : 'CDC Educator Tools & GPA Calculator'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {language === 'np'
                      ? 'नेपाल पाठ्यक्रम विकास केन्द्र (CDC) को ढाँचा अनुसार पाठ योजना, अक्षराङ्कन GPA र CAS फारम।'
                      : 'Curriculum Development Centre (CDC) aligned lesson plan generator, letter grading GPA calculator, and CAS ledger.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Tool 1: CDC Lesson Plan Builder */}
                  <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                          <FileCheck2 className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 text-sm">
                            {language === 'np' ? 'दैनिक पाठ योजना जनरेटर (CDC Format)' : 'Daily Lesson Plan Generator (CDC Format)'}
                          </h3>
                          <p className="text-[11px] text-slate-400">
                            {language === 'np' ? 'कक्षा ८ देखि १२ सम्मका लागि' : 'Aligned for Grades 8 through 12'}
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        CDC Aligned
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">
                          {language === 'np' ? 'कक्षा (Grade)' : 'Select Grade'}
                        </label>
                        <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 bg-white">
                          <option>कक्षा १० (SEE Batch)</option>
                          <option>कक्षा ९ (Grade 9)</option>
                          <option>कक्षा ८ (BLE Batch)</option>
                          <option>कक्षा ११ (NEB Batch)</option>
                          <option>कक्षा १२ (NEB Board)</option>
                        </select>
                      </div>

                      <div>
                        <label className="font-bold text-slate-700 block mb-1">
                          {language === 'np' ? 'विषय (Subject)' : 'Subject'}
                        </label>
                        <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 bg-white">
                          <option>अनिवार्य गणित (Compulsory Math)</option>
                          <option>विज्ञान तथा प्रविधि (Science & Tech)</option>
                          <option>अनिवार्य अङ्ग्रेजी (Compulsory English)</option>
                          <option>अनिवार्य नेपाली (Compulsory Nepali)</option>
                          <option>सामाजिक अध्ययन (Social Studies)</option>
                        </select>
                      </div>
                    </div>

                    <div className="text-xs">
                      <label className="font-bold text-slate-700 block mb-1">
                        {language === 'np' ? 'पाठ शीर्षक र घण्टी (Topic & Period)' : 'Topic & Unit Title'}
                      </label>
                      <input
                        type="text"
                        defaultValue="एकाइ ३: वृत्तको क्षेत्रफल र परिधि (Circle Theorems)"
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800"
                      />
                    </div>

                    {/* Preview Box */}
                    <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/90 text-xs space-y-2">
                      <div className="font-bold text-slate-800 flex items-center justify-between">
                        <span>{language === 'np' ? 'पूर्वावलोकन (Standard Lesson Structure)' : 'Lesson Plan Preview (CDC)'}</span>
                        <span className="text-[10px] text-emerald-700 font-semibold">४५ मिनेट घण्टी</span>
                      </div>
                      <div className="space-y-1.5 text-[11px] text-slate-600">
                        <p><strong className="text-slate-800">१. विशिष्ट उद्देश्य:</strong> वृत्तको परिधि र व्यासको अनुपात बुझी वृत्तको क्षेत्रफल निकाल्न सक्नेछन्।</p>
                        <p><strong className="text-slate-800">२. शैक्षिक सामग्री:</strong> ज्यामितीय बक्स, वृत्त आकारको कार्डबोर्ड, स्मार्टबोर्ड चित्र।</p>
                        <p><strong className="text-slate-800">३. शिक्षण सिकाइ क्रियाकलाप:</strong> उदाहरण प्रदर्शन (१० मिनेट) → समूह अभ्यास (२० मिनेट) → निष्कर्ष (१५ मिनेट)।</p>
                        <p><strong className="text-slate-800">४. मूल्याङ्कन र गृहकार्य:</strong> अभ्यास ३.२ बाट प्रश्न १ र २ समाधान गर्ने।</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <button
                        onClick={() => triggerToast(language === 'np' ? 'पाठ योजना PDF सफलतापूर्वक डाउनलोड भयो!' : 'Lesson Plan PDF generated & downloaded!')}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{language === 'np' ? 'PDF डाउनलोड गर्नुहोस्' : 'Download Lesson Plan (PDF)'}</span>
                      </button>
                      <button
                        onClick={() => triggerToast(language === 'np' ? 'पाठ योजना क्लिपबोर्डमा कपी भयो!' : 'Lesson Plan copied to clipboard!')}
                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl inline-flex items-center gap-1.5"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{language === 'np' ? 'कपी गर्नुहोस्' : 'Copy Text'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Tool 2: SEE/NEB GPA Calculator */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                    <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                      <div className="w-8 h-8 rounded-lg bg-cyan-100 text-cyan-800 flex items-center justify-center font-bold">
                        <Calculator className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm">
                          {language === 'np' ? 'SEE / NEB GPA क्यालकुलेटर' : 'SEE & NEB Letter Grading'}
                        </h3>
                        <p className="text-[11px] text-slate-400">
                          {language === 'np' ? 'अक्षराङ्कन पद्धति २०७८' : 'Grading System (35% Pass Mark)'}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">
                          {language === 'np' ? 'सैद्धान्तिक प्राप्ताङ्क (Theory /75)' : 'Theory Marks (Out of 75)'}
                        </label>
                        <input
                          type="number"
                          defaultValue={68}
                          max={75}
                          min={0}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 font-mono font-bold"
                        />
                      </div>

                      <div>
                        <label className="font-bold text-slate-700 block mb-1">
                          {language === 'np' ? 'प्रयोगात्मक प्राप्ताङ्क (Practical /25)' : 'Practical / Internal (Out of 25)'}
                        </label>
                        <input
                          type="number"
                          defaultValue={24}
                          max={25}
                          min={0}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 font-mono font-bold"
                        />
                      </div>
                    </div>

                    {/* Calculated GPA Result card */}
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
                      <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block mb-0.5">
                        {language === 'np' ? 'कुल ग्रेड र GPA' : 'Calculated Grade & GPA'}
                      </span>
                      <div className="text-3xl font-black text-emerald-900 font-mono">
                        3.85 <span className="text-base text-emerald-700 font-sans font-bold">(A+)</span>
                      </div>
                      <p className="text-[10px] text-emerald-700 mt-1 font-medium">
                        {language === 'np' ? 'उत्कृष्ट (Outstanding Performance)' : '92% Aggregate • High Distinction'}
                      </p>
                    </div>

                    <button
                      onClick={() => triggerToast(language === 'np' ? 'CAS ५० अङ्कको लेजर फारम तयार पारियो।' : 'CAS 50-mark template exported!')}
                      className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-colors"
                    >
                      {language === 'np' ? 'CAS लेजर सिट खोल्नुहोस्' : 'Export CAS Ledger Sheet'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: EXAM QUESTION BANK & MODEL SETS */}
            {activeTab === 'exams' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-900">
                      {language === 'np' ? 'प्रश्न बैंक तथा मोडल सेटहरू' : 'Exam Question Bank & Model Sets'}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {language === 'np'
                        ? 'शिक्षक सेवा आयोग (TSC), SEE कक्षा १०, र NEB कक्षा ११-१२ का आधिकारिक मोडल प्रश्नहरू।'
                        : 'TSC competitive exams, SEE Class 10, and NEB Class 11-12 model question papers with marking schemes.'}
                    </p>
                  </div>
                  <button
                    onClick={() => triggerToast(language === 'np' ? 'सबै मोडल सेटहरू जिप (ZIP) फाइलमा डाउनलोड हुँदैछ...' : 'Downloading all exam sets as ZIP...')}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{language === 'np' ? 'सबै सेट डाउनलोड (ZIP)' : 'Download All (ZIP)'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* TSC Card */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-rose-100 text-rose-800 uppercase tracking-wider">
                          TSC Preparation
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono font-bold">२०८१/८२</span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-sm mb-1.5">
                        शिक्षक सेवा आयोग (मा.वि / नि.मा.वि)
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed mb-4">
                        सामान्य परीक्षा प्रथम पत्र (GK + शिक्षा + ऐन नियम) १०० पूर्णाङ्क ५० वस्तुगत बहुवैकल्पिक प्रश्न सेट।
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-emerald-700">१२ वटा सेट उपलब्ध</span>
                      <button
                        onClick={() => triggerToast('TSC Model Question Set 1-12 downloaded.')}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-lg inline-flex items-center gap-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </button>
                    </div>
                  </div>

                  {/* SEE Class 10 Card */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-blue-100 text-blue-800 uppercase tracking-wider">
                          SEE Class 10
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono font-bold">CDC Grid</span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-sm mb-1.5">
                        SEE अनिवार्य विषय मोडल प्रश्नहरू
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed mb-4">
                        गणित, विज्ञान, अङ्ग्रेजी, नेपाली, र सामाजिक अध्ययनका नयाँ पाठ्यक्रम अनुसारका नमुना प्रश्नहरू।
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-emerald-700">५ मुख्य विषय</span>
                      <button
                        onClick={() => triggerToast('SEE Model Question Bank downloaded.')}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-lg inline-flex items-center gap-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </button>
                    </div>
                  </div>

                  {/* NEB Class 11-12 Card */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-purple-100 text-purple-800 uppercase tracking-wider">
                          NEB 11 & 12
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono font-bold">Board Exams</span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-sm mb-1.5">
                        NEB राष्ट्रिय परीक्षा बोर्ड सेट
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed mb-4">
                        फिजिक्स, केमिस्ट्री, बायोलजी, कम्प्युटर साइन्स, अकाउन्ट र म्यानेजमेन्ट विषयका पुराना प्रश्न संग्रह।
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-emerald-700">विगत ५ वर्षका प्रश्न</span>
                      <button
                        onClick={() => triggerToast('NEB Past Question Sets downloaded.')}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-lg inline-flex items-center gap-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: REFER & EARN PORTAL */}
            {activeTab === 'referral' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-900">
                      {language === 'np' ? 'रेफर र आम्दानी पोर्टल (Refer & Earn)' : 'Educator Referral & Rewards Portal'}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {language === 'np'
                        ? 'सहकर्मी शिक्षक वा विद्यार्थीलाई जोड्नुहोस्, प्रत्येक भर्नामा रु २५० सिधै eSewa वा Khalti मा पाउनुहोस्।'
                        : 'Invite educators and learners. Earn Rs. 250 direct cash bonus per verified batch enrollment.'}
                    </p>
                  </div>

                  <button
                    onClick={() => setWithdrawModalOpen(true)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <Wallet className="w-3.5 h-3.5" />
                    <span>{language === 'np' ? 'रकम निकाल्नुहोस् (Withdraw)' : 'Withdraw Payout'}</span>
                  </button>
                </div>

                {/* 4 Metric Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      {language === 'np' ? 'कुल आर्जन (Total Earned)' : 'Total Earned'}
                    </span>
                    <div className="text-xl font-extrabold text-slate-900">रु २,५००</div>
                    <span className="text-[10px] text-emerald-700 font-bold mt-1 block">
                      +रु ७५० यो महिना
                    </span>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      {language === 'np' ? 'निकासी योग्य (Available)' : 'Available Balance'}
                    </span>
                    <div className="text-xl font-extrabold text-emerald-700">रु {walletBalance.toLocaleString()}</div>
                    <span className="text-[10px] text-slate-400 mt-1 block">
                      eSewa / Khalti Ready
                    </span>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      {language === 'np' ? 'जोडिएका साथीहरू' : 'Total Joined'}
                    </span>
                    <div className="text-xl font-extrabold text-slate-900">१६ जना</div>
                    <span className="text-[10px] text-blue-600 font-bold mt-1 block">
                      ४ जना प्रमाणित भर्ना
                    </span>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      {language === 'np' ? 'राजदूत पदवी (Rank)' : 'Ambassador Level'}
                    </span>
                    <div className="text-xl font-extrabold text-amber-600 flex items-center gap-1">
                      <Award className="w-5 h-5 text-amber-500" />
                      <span>Gold Mentor</span>
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">
                      Next: Platinum Mentor
                    </span>
                  </div>
                </div>

                {/* Referral Link & Social Share */}
                <div className="bg-gradient-to-br from-emerald-800 via-teal-900 to-slate-900 text-white rounded-2xl p-6 shadow-sm border border-emerald-700/50 space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-amber-950 font-extrabold text-[10px] uppercase tracking-wider">
                        {language === 'np' ? 'तपाईंको व्यक्तिगत सिफारिस लिङ्क' : 'Your Unique Referral Link'}
                      </span>
                      <h3 className="text-lg font-bold text-white mt-1.5">
                        https://sikshakhub.com/join?ref={referralCode}
                      </h3>
                      <p className="text-xs text-emerald-100/90 mt-1">
                        {language === 'np'
                          ? 'यो लिङ्क आफ्ना शिक्षक साथीहरू, विद्यालयका समूह वा विद्यार्थीहरूलाई पठाउनुहोस्।'
                          : 'Share this link with fellow teachers, school WhatsApp groups, or coaching students.'}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={handleCopyReferral}
                        className="px-4 py-2.5 bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-1.5 transition-colors"
                      >
                        {copiedRef ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-600" />
                            <span>{language === 'np' ? 'कपी भयो!' : 'Link Copied!'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 text-slate-600" />
                            <span>{language === 'np' ? 'लिङ्क कपी गर्नुहोस्' : 'Copy Link'}</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => {
                          const msg = `नमस्ते! SikshakHub मा जोडिनुहोस् र डिजिटल शिक्षण तथा मोडल प्रश्नहरू निःशुल्क प्रयोग गर्नुहोस्: https://sikshakhub.com/join?ref=${referralCode}`;
                          window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
                        }}
                        className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Share className="w-4 h-4" />
                        <span>WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Referral History Table */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-bold text-slate-900 text-sm">
                      {language === 'np' ? 'सिफारिस इतिहास (Referral Activity Ledger)' : 'Recent Referral Activity'}
                    </h3>
                    <span className="text-xs text-slate-400">अद्यावधिक गरिएको</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                        <tr>
                          <th className="p-3.5">Referred User</th>
                          <th className="p-3.5">Role / Affiliation</th>
                          <th className="p-3.5">Date Joined</th>
                          <th className="p-3.5">Reward Amount</th>
                          <th className="p-3.5 text-right">Payout Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        <tr className="hover:bg-slate-50/80">
                          <td className="p-3.5 font-bold text-slate-900">केशव प्रसाद अधिकारी</td>
                          <td className="p-3.5 text-slate-600">Secondary Math Teacher (Kavre)</td>
                          <td className="p-3.5 text-slate-400 font-mono">२०८१/०६/०४</td>
                          <td className="p-3.5 font-bold text-emerald-700">रु २५०.००</td>
                          <td className="p-3.5 text-right">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                              eSewa Paid
                            </span>
                          </td>
                        </tr>
                        <tr className="hover:bg-slate-50/80">
                          <td className="p-3.5 font-bold text-slate-900">सरस्वती थापा</td>
                          <td className="p-3.5 text-slate-600">Science Instructor (Pokhara)</td>
                          <td className="p-3.5 text-slate-400 font-mono">२०८१/०६/०२</td>
                          <td className="p-3.5 font-bold text-emerald-700">रु २५०.००</td>
                          <td className="p-3.5 text-right">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                              Khalti Paid
                            </span>
                          </td>
                        </tr>
                        <tr className="hover:bg-slate-50/80">
                          <td className="p-3.5 font-bold text-slate-900">विनोद कुमार यादव</td>
                          <td className="p-3.5 text-slate-600">SEE Batch Student (Janakpur)</td>
                          <td className="p-3.5 text-slate-400 font-mono">२०८१/०५/२८</td>
                          <td className="p-3.5 font-bold text-emerald-700">रु २५०.००</td>
                          <td className="p-3.5 text-right">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                              Approved / Pending
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: MUTUAL TRANSFER WORKSPACE */}
            {activeTab === 'mutual-transfer' && (
              <MutualTransferView
                currentUser={currentUser}
                language={language}
                onOpenTransferGuide={() => {
                  if (onNavigateTransferPortal) {
                    onNavigateTransferPortal();
                  } else {
                    onNavigateHome();
                  }
                }}
                onOpenLogin={onNavigateLogin}
                onToast={triggerToast}
                onAlertCountChange={setTransferAlertCount}
                subTabIntent={transferSubTabIntent}
                sharedData={{
                  activeRequests: effectiveActiveRequests,
                  myRequests: myTransferRequests,
                  connections: effectiveConnections,
                  loadingList: transferLoading,
                  syncError: transferSyncError,
                }}
                sampleMode={{
                  enabled: sampleMatchMode,
                  hasActiveRequest: Boolean(firstActiveMyRequest),
                  onEnable: handleEnableSampleMode,
                  onExit: handleExitSampleMode,
                  onSimulateIncoming: handleSimulateIncomingSample,
                  setSampleConnections,
                }}
                backend={{
                  isSupabase: dataSourceMode === 'supabase',
                  onRefreshData: refreshSupabaseTransfers,
                }}
              />
            )}

            {/* TAB: TEACHER LEADS PIPELINE */}
            {activeTab === 'leads' && (
              <TeacherLeadsView language={language} />
            )}

            {/* TAB 6: SETTINGS & PROFILE */}
            {activeTab === 'settings' && (
              <div className="space-y-6 max-w-2xl">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    {language === 'np' ? 'खाता र प्रोफाइल सेटिङ' : 'Account & Profile Settings'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {language === 'np'
                      ? 'आफ्नो शिक्षक विवरण, भाषा र डिस्प्ले थिम व्यवस्थापन गर्नुहोस्।'
                      : 'Manage your educator credentials, language, and display preferences.'}
                  </p>
                </div>

                {/* Display Language & Theme Preferences */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {language === 'np' ? 'भाषा र थिम सेटिङ' : 'Language & Appearance'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {language === 'np'
                        ? 'ड्यासबोर्डको भाषा र लाइट/डार्क मोड यहाँबाट परिवर्तन गर्नुहोस्।'
                        : 'Choose your preferred workspace language and color theme.'}
                    </p>
                  </div>

                  <div className="space-y-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                    {setLanguage && (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <div>
                            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                              {language === 'np' ? 'भाषा (Language)' : 'Language'}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              {language === 'np'
                                ? 'वेब एपमा देखिने भाषा छान्नुहोस्।'
                                : 'Select the display language for the workspace.'}
                            </p>
                          </div>
                        </div>
                        <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-0.5 shrink-0">
                          <button
                            id="settings-language-np-btn"
                            type="button"
                            onClick={() => setLanguage('np')}
                            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                              language === 'np'
                                ? 'bg-emerald-600 text-white shadow-2xs'
                                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            नेपाली (NP)
                          </button>
                          <button
                            id="settings-language-en-btn"
                            type="button"
                            onClick={() => setLanguage('en')}
                            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                              language === 'en'
                                ? 'bg-emerald-600 text-white shadow-2xs'
                                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            English (EN)
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-2.5">
                        {isDarkMode ? (
                          <Moon className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        ) : (
                          <Sun className="w-4 h-4 text-amber-500 shrink-0" />
                        )}
                        <div>
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                            {language === 'np' ? 'डिस्प्ले थिम (Theme)' : 'Display Theme'}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {language === 'np'
                              ? 'लाइट वा डार्क मोड छनोट गर्नुहोस्।'
                              : 'Switch between light and dark mode.'}
                          </p>
                        </div>
                      </div>
                      <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-0.5 shrink-0">
                        <button
                          id="settings-theme-light-btn"
                          type="button"
                          onClick={() => {
                            if (isDarkMode) toggleTheme();
                          }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                            !isDarkMode
                              ? 'bg-emerald-600 text-white shadow-2xs'
                              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          <Sun className="w-3.5 h-3.5" />
                          <span>{language === 'np' ? 'लाइट' : 'Light'}</span>
                        </button>
                        <button
                          id="settings-theme-dark-btn"
                          type="button"
                          onClick={() => {
                            if (!isDarkMode) toggleTheme();
                          }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                            isDarkMode
                              ? 'bg-emerald-600 text-white shadow-2xs'
                              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          <Moon className="w-3.5 h-3.5" />
                          <span>{language === 'np' ? 'डार्क' : 'Dark'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
                  <div className="flex items-center gap-4">
                    <img
                      src={currentUser.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120'}
                      alt={currentUser.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-emerald-500"
                    />
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-base">{currentUser.name}</h4>
                      <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">{currentUser.title}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{currentUser.email}</p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
                    <div>
                      <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Full Name</label>
                      <input
                        type="text"
                        defaultValue={currentUser.name}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-lg text-slate-800 dark:text-slate-100"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                        Institution / Academy
                      </label>
                      <input
                        type="text"
                        defaultValue={currentUser.institution}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-lg text-slate-800 dark:text-slate-100"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                        Verified Contact Email
                      </label>
                      <input
                        type="email"
                        disabled
                        value={currentUser.email}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => triggerToast('Profile settings saved successfully!')}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
                    >
                      Save Profile Changes
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* MODALS */}
      {activeLiveEvent && (
        <LiveRoomModal
          event={activeLiveEvent}
          onClose={() => setActiveLiveEvent(null)}
          currentUser={currentUser}
        />
      )}

      <NewClassModal
        isOpen={newClassModalOpen}
        onClose={() => setNewClassModalOpen(false)}
        onAddCourse={handleAddCourse}
      />

      <UploadResourceModal
        isOpen={uploadResourceModalOpen}
        onClose={() => setUploadResourceModalOpen(false)}
        onAddResource={handleAddResource}
        currentUser={currentUser}
      />

      {/* REFERRAL EARNINGS WITHDRAWAL MODAL */}
      {withdrawModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                  <Wallet className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">
                  {language === 'np' ? 'रकम निकासी गर्नुहोस्' : 'Withdraw Referral Earnings'}
                </h3>
              </div>
              <button
                onClick={() => setWithdrawModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleWithdrawRequest} className="space-y-4 pt-3 text-xs">
              {/* Available balance highlight */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-wider block">
                    {language === 'np' ? 'निकासी योग्य मौज्दात' : 'Available Balance'}
                  </span>
                  <span className="text-xl font-extrabold text-emerald-900">
                    रु {walletBalance.toLocaleString()}
                  </span>
                </div>
                <span className="px-2 py-1 rounded bg-white text-emerald-800 font-bold text-[10px] border border-emerald-200">
                  Instant Payout
                </span>
              </div>

              {/* Wallet Choice */}
              <div>
                <label className="font-bold text-slate-700 block mb-1.5">
                  {language === 'np' ? 'भुक्तानी माध्यम छान्नुहोस्' : 'Select Payout Wallet'}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setWalletMethod('esewa')}
                    className={`py-2.5 px-3 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${
                      walletMethod === 'esewa'
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    <span>eSewa Wallet</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setWalletMethod('khalti')}
                    className={`py-2.5 px-3 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${
                      walletMethod === 'khalti'
                        ? 'bg-purple-700 text-white border-purple-800 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-400"></span>
                    <span>Khalti Wallet</span>
                  </button>
                </div>
              </div>

              {/* Wallet Number */}
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {language === 'np' ? `${walletMethod.toUpperCase()} आईडी / मोबाइल नम्बर` : `${walletMethod.toUpperCase()} ID / Phone Number`}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                    +९७७
                  </span>
                  <input
                    type="tel"
                    required
                    value={walletNumber}
                    onChange={(e) => setWalletNumber(e.target.value)}
                    className="w-full pl-14 pr-3 py-2 border border-slate-200 rounded-lg text-slate-800 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <button
                  type="submit"
                  disabled={walletBalance <= 0}
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
                >
                  {language === 'np'
                    ? `रु ${walletBalance} सिधै ${walletMethod.toUpperCase()} मा पठाउनुहोस्`
                    : `Withdraw Rs. ${walletBalance} to ${walletMethod.toUpperCase()}`}
                </button>
                <button
                  type="button"
                  onClick={() => setWithdrawModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
                >
                  {language === 'np' ? 'रद्द' : 'Cancel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
