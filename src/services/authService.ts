import {
  User as FirebaseUser,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  facebookProvider,
  OperationType,
  handleFirestoreError,
} from '../firebase';
import { TeacherCategory, User, UserRole } from '../types';
import { Language } from '../data/translations';

export type SocialProvider = 'Google' | 'Facebook';
export type AuthProviderId = 'google.com' | 'facebook.com' | 'password';

const USERS_COLLECTION = 'users';

const LIMITS = {
  name: 120,
  email: 160,
  phone: 20,
  title: 120,
  institution: 160,
  district: 80,
  teachingLevel: 80,
  avatar: 500,
  subject: 80,
  maxSubjects: 10,
  joinedDate: 40,
};

function clip(value: string, max: number): string {
  return value.trim().slice(0, max);
}

function sanitizePhone(value?: string | null): string | undefined {
  if (!value) return undefined;
  const cleaned = value.replace(/[^0-9+\-\s]/g, '').trim().slice(0, LIMITS.phone);
  return cleaned.length > 0 ? cleaned : undefined;
}

function getProviderId(provider: SocialProvider): AuthProviderId {
  return provider === 'Google' ? 'google.com' : 'facebook.com';
}

function mapDocToUser(id: string, data: Record<string, unknown>, fbUser?: FirebaseUser | null): User {
  const roleVal = data.role;
  const role: UserRole =
    roleVal === 'student' || roleVal === 'institute' ? roleVal : 'educator';

  const catVal = data.category;
  const category: TeacherCategory | undefined =
    catVal === 'tsc_aspirant' ||
    catVal === 'gov_teacher' ||
    catVal === 'private_teacher' ||
    catVal === 'student' ||
    catVal === 'school'
      ? catVal
      : undefined;

  return {
    id,
    name: typeof data.name === 'string' && data.name ? data.name : (fbUser?.displayName || 'SikshakHub User'),
    email: typeof data.email === 'string' && data.email ? data.email : (fbUser?.email || undefined),
    phone: typeof data.phone === 'string' && data.phone ? data.phone : (fbUser?.phoneNumber || undefined),
    role,
    category,
    title: typeof data.title === 'string' ? data.title : 'नेपालका शिक्षक तथा अध्येता',
    institution: typeof data.institution === 'string' ? data.institution : 'सामुदायिक / संस्थागत विद्यालय (नेपाल)',
    district: typeof data.district === 'string' ? data.district : undefined,
    teachingLevel: typeof data.teachingLevel === 'string' ? data.teachingLevel : undefined,
    avatar: typeof data.avatar === 'string' && data.avatar ? data.avatar : (fbUser?.photoURL || undefined),
    subjects: Array.isArray(data.subjects) ? (data.subjects as string[]).slice(0, LIMITS.maxSubjects) : undefined,
    joinedDate: typeof data.joinedDate === 'string' ? data.joinedDate : new Date().toLocaleDateString('en-CA'),
    onboardingCompleted: Boolean(data.onboardingCompleted),
  };
}

export async function fetchUserProfile(uid: string): Promise<User | null> {
  const path = `${USERS_COLLECTION}/${uid}`;
  try {
    const snap = await getDoc(doc(db, USERS_COLLECTION, uid));
    if (!snap.exists()) return null;
    return mapDocToUser(uid, snap.data() as Record<string, unknown>, auth.currentUser);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function signInWithSocialProvider(
  provider: SocialProvider
): Promise<{ user: User; isNewUser: boolean }> {
  const providerObj = provider === 'Google' ? googleProvider : facebookProvider;
  const credential = await signInWithPopup(auth, providerObj);
  const fbUser = credential.user;
  const providerId = getProviderId(provider);

  const path = `${USERS_COLLECTION}/${fbUser.uid}`;
  let existingData: Record<string, unknown> | null = null;

  try {
    const snap = await getDoc(doc(db, USERS_COLLECTION, fbUser.uid));
    if (snap.exists()) {
      existingData = snap.data() as Record<string, unknown>;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  if (existingData) {
    return {
      user: mapDocToUser(fbUser.uid, existingData, fbUser),
      isNewUser: !Boolean(existingData.onboardingCompleted),
    };
  }

  const displayName = clip(fbUser.displayName || (provider === 'Google' ? 'Google Educator' : 'Facebook Educator'), LIMITS.name);
  const email = fbUser.email ? clip(fbUser.email, LIMITS.email) : undefined;
  const phone = sanitizePhone(fbUser.phoneNumber);
  const avatar = fbUser.photoURL ? clip(fbUser.photoURL, LIMITS.avatar) : undefined;
  const joinedDate = clip(new Date().toLocaleDateString('en-CA'), LIMITS.joinedDate);

  const profilePayload: Record<string, unknown> = {
    uid: fbUser.uid,
    name: displayName,
    role: 'educator' as UserRole,
    category: 'gov_teacher' as TeacherCategory,
    title: 'नेपालका शिक्षक तथा अध्येता',
    institution: 'सामुदायिक / संस्थागत विद्यालय (नेपाल)',
    district: 'Kathmandu',
    subjects: ['सामान्य परीक्षा (TSC)'],
    joinedDate,
    onboardingCompleted: false,
    provider: providerId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (email) profilePayload.email = email;
  if (phone) profilePayload.phone = phone;
  if (avatar) profilePayload.avatar = avatar;

  try {
    await setDoc(doc(db, USERS_COLLECTION, fbUser.uid), profilePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  return {
    user: {
      id: fbUser.uid,
      name: displayName,
      email,
      phone,
      role: 'educator',
      category: 'gov_teacher',
      title: 'नेपालका शिक्षक तथा अध्येता',
      institution: 'सामुदायिक / संस्थागत विद्यालय (नेपाल)',
      district: 'Kathmandu',
      avatar,
      subjects: ['सामान्य परीक्षा (TSC)'],
      joinedDate,
      onboardingCompleted: false,
    },
    isNewUser: true,
  };
}

export async function saveUserOnboardingProfile(
  uid: string,
  updates: {
    category: TeacherCategory;
    title: string;
    institution: string;
    district: string;
    subjects: string[];
  }
): Promise<void> {
  const path = `${USERS_COLLECTION}/${uid}`;
  const cleanSubjects = updates.subjects
    .map((s) => clip(s, LIMITS.subject))
    .filter((s) => s.length > 0)
    .slice(0, LIMITS.maxSubjects);

  try {
    await updateDoc(doc(db, USERS_COLLECTION, uid), {
      category: updates.category,
      title: clip(updates.title, LIMITS.title),
      institution: clip(updates.institution || 'विद्यालय / कलेज (नेपाल)', LIMITS.institution),
      district: clip(updates.district || 'Kathmandu', LIMITS.district),
      subjects: cleanSubjects.length > 0 ? cleanSubjects : ['सामान्य परीक्षा'],
      onboardingCompleted: true,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function signOutFirebase(): Promise<void> {
  await signOut(auth);
}

export function getReadableAuthError(
  error: unknown,
  language: Language,
  provider: SocialProvider
): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';

  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return language === 'np'
      ? `${provider} लगइन पपअप बन्द गरियो। कृपया पुनः प्रयास गर्नुहोस्।`
      : `${provider} sign-in popup was closed. Please try again.`;
  }

  if (code === 'auth/popup-blocked') {
    return language === 'np'
      ? 'ब्राउजरले पपअप रोक्यो। कृपया पपअप अनुमति (Allow popups) दिएर पुनः प्रयास गर्नुहोस्।'
      : 'Your browser blocked the sign-in popup. Please allow popups and try again.';
  }

  if (code === 'auth/operation-not-allowed') {
    if (provider === 'Facebook') {
      return language === 'np'
        ? 'Firebase Console मा Facebook लगइन अझै सक्रिय गरिएको छैन। कृपया Firebase Console → Authentication → Sign-in method मा गएर Meta App ID र App Secret राखी Facebook सक्रिय गर्नुहोस्।'
        : 'Facebook Sign-In is not enabled yet in Firebase Console. Go to Authentication → Sign-in method → Facebook and enter your Meta App ID and App Secret.';
    }
    return language === 'np'
      ? 'Firebase Console मा Google लगइन सक्रिय छैन।'
      : 'Google Sign-In is not enabled in Firebase Console.';
  }

  if (code === 'auth/account-exists-with-different-credential') {
    return language === 'np'
      ? 'यो इमेलबाट पहिले नै अर्को माध्यम (Google वा Facebook) प्रयोग गरी खाता बनाइएको छ। कृपया सोही माध्यमबाट लगइन गर्नुहोस्।'
      : 'An account already exists with this email using a different sign-in provider. Please sign in with that provider instead.';
  }

  if (code === 'auth/unauthorized-domain') {
    return language === 'np'
      ? 'यो डोमेन Firebase Authorized Domains मा थपिएको छैन। कृपया Firebase Console → Authentication → Settings मा यो डोमेन थप्नुहोस्।'
      : 'This domain is not listed under Firebase Authorized Domains. Add it in Firebase Console → Authentication → Settings.';
  }

  if (code === 'auth/network-request-failed') {
    return language === 'np'
      ? 'इन्टरनेट जडानमा समस्या देखियो। कृपया पुनः प्रयास गर्नुहोस्।'
      : 'Network error while signing in. Please check your connection and try again.';
  }

  const rawMessage = error instanceof Error ? error.message : String(error);
  if (rawMessage.includes('Quota exceeded')) {
    return language === 'np'
      ? 'आजको Firestore डेटाबेस कोटा सकियो। कृपया भोलि पुनः प्रयास गर्नुहोस्।'
      : 'Daily Firestore quota exceeded. Please try again after midnight Pacific.';
  }

  return language === 'np'
    ? `${provider} बाट लगइन गर्न सकिएन। कृपया पुनः प्रयास गर्नुहोस्।`
    : `Could not sign in with ${provider}. Please try again.`;
}
