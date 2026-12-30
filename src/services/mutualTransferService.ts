import {
  collection,
  doc,
  getDoc,
  query,
  where,
  limit,
  onSnapshot,
  setDoc,
  writeBatch,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import {
  db,
  OperationType,
  handleFirestoreError,
} from '../firebase';

export type TeachingLevelOption = 'प्राथमिक तह' | 'निम्न माध्यमिक तह' | 'माध्यमिक तह';
export type RankOption = 'प्रथम श्रेणी' | 'द्वितीय श्रेणी' | 'तृतीय श्रेणी';

export interface MutualTransferRequest {
  id: string;
  ownerId: string;
  teacherName: string;
  phone: string;
  showPhonePublicly?: boolean;
  phoneHidden?: boolean;
  level: TeachingLevelOption;
  rank: RankOption;
  subject: string;
  currentProvinceNo: number;
  currentDistrict: string;
  currentLocalBody: string;
  currentWardNo: string;
  currentSchoolName: string;
  desiredProvinceNo: number;
  desiredDistrict: string;
  desiredLocalBody: string;
  desiredLocalBodies: string[];
  desiredWardNo: string;
  desiredSchoolName: string;
  notes: string;
  status: 'active' | 'paused';
  createdAt: string; // Display date YYYY-MM-DD
  createdAtMs: number;
}

export interface CreateMutualTransferInput {
  teacherName: string;
  phone: string;
  level: TeachingLevelOption;
  rank: RankOption;
  subject: string;
  currentProvinceNo: number;
  currentDistrict: string;
  currentLocalBody: string;
  currentWardNo: string;
  currentSchoolName: string;
  desiredProvinceNo: number;
  desiredDistrict: string;
  desiredLocalBodies: string[];
  desiredWardNo: string;
  desiredSchoolName: string;
  notes: string;
  showPhonePublicly?: boolean;
}

const COLLECTION_NAME = 'mutualTransferRequests';
const PUBLIC_SUMMARY_COLLECTION = 'publicTransferSummaries';

// Limits mirroring firebase-blueprint.json verbatim
const LIMITS = {
  teacherName: 120,
  phone: 20,
  subject: 80,
  district: 60,
  localBody: 120,
  schoolName: 160,
  notes: 600,
  maxDesiredLocalBodies: 5,
};

const WARD_REGEX = /^([1-9]|[12][0-9]|3[0-5])?$/;

function clip(value: string, max: number): string {
  return value.trim().slice(0, max);
}

function sanitizeWard(value: string): string {
  const cleaned = value.trim();
  return WARD_REGEX.test(cleaned) ? cleaned : '';
}

function sanitizeDesiredList(items: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of items) {
    const cleaned = clip(raw, LIMITS.localBody);
    if (!cleaned || seen.has(cleaned)) continue;
    seen.add(cleaned);
    out.push(cleaned);
    if (out.length >= LIMITS.maxDesiredLocalBodies) break;
  }
  return out;
}

function clampProvince(value: number): number {
  const n = Math.trunc(value);
  if (n < 1) return 1;
  if (n > 7) return 7;
  return n;
}

function mapDocToRequest(id: string, data: Record<string, unknown>): MutualTransferRequest {
  const ts = data.createdAt;
  const createdAtMs =
    ts instanceof Timestamp ? ts.toMillis() : Date.now();

  const levelVal = data.level;
  const level: TeachingLevelOption =
    levelVal === 'प्राथमिक तह' ||
    levelVal === 'निम्न माध्यमिक तह' ||
    levelVal === 'माध्यमिक तह'
      ? levelVal
      : 'निम्न माध्यमिक तह';

  const rankVal = data.rank;
  const rank: RankOption =
    rankVal === 'प्रथम श्रेणी' ||
    rankVal === 'द्वितीय श्रेणी' ||
    rankVal === 'तृतीय श्रेणी'
      ? rankVal
      : 'तृतीय श्रेणी';

  const legacyDesired = typeof data.desiredLocalBody === 'string' ? data.desiredLocalBody.trim() : '';
  const rawDesiredArr = Array.isArray(data.desiredLocalBodies)
    ? data.desiredLocalBodies.filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
    : [];
  const desiredLocalBodies =
    rawDesiredArr.length > 0
      ? sanitizeDesiredList(rawDesiredArr)
      : legacyDesired
      ? [legacyDesired]
      : [];

  return {
    id,
    ownerId: typeof data.ownerId === 'string' ? data.ownerId : '',
    teacherName: typeof data.teacherName === 'string' ? data.teacherName : '',
    phone: typeof data.phone === 'string' ? data.phone : '',
    level,
    rank,
    subject: typeof data.subject === 'string' ? data.subject : '',
    currentProvinceNo: typeof data.currentProvinceNo === 'number' ? data.currentProvinceNo : 3,
    currentDistrict: typeof data.currentDistrict === 'string' ? data.currentDistrict : '',
    currentLocalBody: typeof data.currentLocalBody === 'string' ? data.currentLocalBody : '',
    currentWardNo: typeof data.currentWardNo === 'string' ? data.currentWardNo : '',
    currentSchoolName: typeof data.currentSchoolName === 'string' ? data.currentSchoolName : '',
    desiredProvinceNo: typeof data.desiredProvinceNo === 'number' ? data.desiredProvinceNo : 3,
    desiredDistrict: typeof data.desiredDistrict === 'string' ? data.desiredDistrict : '',
    desiredLocalBody: desiredLocalBodies[0] || legacyDesired,
    desiredLocalBodies,
    desiredWardNo: typeof data.desiredWardNo === 'string' ? data.desiredWardNo : '',
    desiredSchoolName: typeof data.desiredSchoolName === 'string' ? data.desiredSchoolName : '',
    notes: typeof data.notes === 'string' ? data.notes : '',
    status: data.status === 'paused' ? 'paused' : 'active',
    createdAt: typeof data.createdDate === 'string' ? data.createdDate : new Date().toISOString().slice(0, 10),
    createdAtMs,
  };
}

export function subscribeActiveTransferRequests(
  onData: (items: MutualTransferRequest[]) => void,
  onError: (err: unknown) => void
): () => void {
  const q = query(
    collection(db, COLLECTION_NAME),
    where('status', '==', 'active'),
    limit(100)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs
        .map((d) => mapDocToRequest(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, COLLECTION_NAME);
      } catch (wrapped) {
        onError(wrapped);
      }
    }
  );
}

export function subscribeMyTransferRequests(
  ownerId: string,
  onData: (items: MutualTransferRequest[]) => void,
  onError: (err: unknown) => void
): () => void {
  const q = query(
    collection(db, COLLECTION_NAME),
    where('ownerId', '==', ownerId),
    limit(50)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs
        .map((d) => mapDocToRequest(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, COLLECTION_NAME);
      } catch (wrapped) {
        onError(wrapped);
      }
    }
  );
}

function buildNormalizedFields(input: CreateMutualTransferInput) {
  const desiredLocalBodies = sanitizeDesiredList(input.desiredLocalBodies);
  const sanitizedPhone = input.phone.replace(/[^0-9+\-\s]/g, '').trim().slice(0, LIMITS.phone);

  return {
    teacherName: clip(input.teacherName, LIMITS.teacherName),
    phone: sanitizedPhone,
    level: input.level,
    rank: input.rank,
    subject: clip(input.subject, LIMITS.subject),
    currentProvinceNo: clampProvince(input.currentProvinceNo),
    currentDistrict: clip(input.currentDistrict, LIMITS.district),
    currentLocalBody: clip(input.currentLocalBody, LIMITS.localBody),
    currentWardNo: sanitizeWard(input.currentWardNo),
    currentSchoolName: clip(input.currentSchoolName, LIMITS.schoolName),
    desiredProvinceNo: clampProvince(input.desiredProvinceNo),
    desiredDistrict: clip(input.desiredDistrict, LIMITS.district),
    desiredLocalBody: desiredLocalBodies[0] || '',
    desiredLocalBodies,
    desiredWardNo: sanitizeWard(input.desiredWardNo),
    desiredSchoolName: clip(input.desiredSchoolName, LIMITS.schoolName),
    notes: clip(input.notes, LIMITS.notes),
  };
}

function buildPublicSummaryFields(fields: ReturnType<typeof buildNormalizedFields>, status: 'active' | 'paused') {
  return {
    level: fields.level,
    rank: fields.rank,
    subject: fields.subject,
    currentProvinceNo: fields.currentProvinceNo,
    currentDistrict: fields.currentDistrict,
    currentLocalBody: fields.currentLocalBody,
    desiredProvinceNo: fields.desiredProvinceNo,
    desiredDistrict: fields.desiredDistrict,
    desiredLocalBody: fields.desiredLocalBody,
    desiredLocalBodies: fields.desiredLocalBodies,
    status,
  };
}

export async function createMutualTransferRequest(
  ownerId: string,
  input: CreateMutualTransferInput
): Promise<string> {
  const requestId = `mt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const path = `${COLLECTION_NAME}/${requestId}`;
  const today = new Date().toISOString().slice(0, 10);
  const fields = buildNormalizedFields(input);

  const payload = {
    ownerId,
    ...fields,
    status: 'active' as const,
    createdDate: today,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const summaryPayload = {
    ...buildPublicSummaryFields(fields, 'active'),
    createdDate: today,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, COLLECTION_NAME, requestId), payload);
    batch.set(doc(db, PUBLIC_SUMMARY_COLLECTION, requestId), summaryPayload);
    await batch.commit();
    return requestId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateMutualTransferRequest(
  id: string,
  status: 'active' | 'paused',
  input: CreateMutualTransferInput
): Promise<void> {
  const path = `${COLLECTION_NAME}/${id}`;
  const fields = buildNormalizedFields(input);
  const summaryRef = doc(db, PUBLIC_SUMMARY_COLLECTION, id);

  try {
    const summarySnap = await getDoc(summaryRef);
    const batch = writeBatch(db);
    batch.update(doc(db, COLLECTION_NAME, id), {
      ...fields,
      status,
      updatedAt: serverTimestamp(),
    });
    if (summarySnap.exists()) {
      batch.update(summaryRef, {
        ...buildPublicSummaryFields(fields, status),
        updatedAt: serverTimestamp(),
      });
    } else {
      batch.set(summaryRef, {
        ...buildPublicSummaryFields(fields, status),
        createdDate: new Date().toISOString().slice(0, 10),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function toggleMutualTransferStatus(
  id: string,
  nextStatus: 'active' | 'paused'
): Promise<void> {
  const path = `${COLLECTION_NAME}/${id}`;
  const summaryRef = doc(db, PUBLIC_SUMMARY_COLLECTION, id);
  try {
    const summarySnap = await getDoc(summaryRef);
    const batch = writeBatch(db);
    batch.update(doc(db, COLLECTION_NAME, id), {
      status: nextStatus,
      updatedAt: serverTimestamp(),
    });
    if (summarySnap.exists()) {
      batch.update(summaryRef, {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteMutualTransferRequest(id: string): Promise<void> {
  const path = `${COLLECTION_NAME}/${id}`;
  const summaryRef = doc(db, PUBLIC_SUMMARY_COLLECTION, id);
  try {
    const summarySnap = await getDoc(summaryRef);
    const batch = writeBatch(db);
    if (summarySnap.exists()) {
      batch.delete(summaryRef);
    }
    batch.delete(doc(db, COLLECTION_NAME, id));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/**
 * One-shot helper that publishes anonymized public route summaries for any
 * existing active requests created before /publicTransferSummaries was added.
 */
export async function ensurePublicSummariesSynced(
  myRequests: MutualTransferRequest[]
): Promise<void> {
  const active = myRequests.filter((r) => r.status === 'active').slice(0, 10);
  for (const req of active) {
    try {
      const summaryRef = doc(db, PUBLIC_SUMMARY_COLLECTION, req.id);
      const snap = await getDoc(summaryRef);
      if (snap.exists()) continue;

      const desiredList = sanitizeDesiredList(
        req.desiredLocalBodies.length > 0
          ? req.desiredLocalBodies
          : req.desiredLocalBody
          ? [req.desiredLocalBody]
          : []
      );
      await setDoc(summaryRef, {
        level: req.level,
        rank: req.rank,
        subject: clip(req.subject, LIMITS.subject),
        currentProvinceNo: clampProvince(req.currentProvinceNo),
        currentDistrict: clip(req.currentDistrict, LIMITS.district),
        currentLocalBody: clip(req.currentLocalBody, LIMITS.localBody),
        desiredProvinceNo: clampProvince(req.desiredProvinceNo),
        desiredDistrict: clip(req.desiredDistrict, LIMITS.district),
        desiredLocalBody: desiredList[0] || '',
        ...(desiredList.length > 0 ? { desiredLocalBodies: desiredList } : {}),
        status: 'active',
        createdDate: /^\d{4}-\d{2}-\d{2}$/.test(req.createdAt)
          ? req.createdAt
          : new Date().toISOString().slice(0, 10),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch {
      // Non-fatal background sync
    }
  }
}
