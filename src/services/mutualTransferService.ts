import {
  collection,
  doc,
  query,
  where,
  limit,
  onSnapshot,
  setDoc,
  updateDoc,
  deleteDoc,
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
  level: TeachingLevelOption;
  rank: RankOption;
  subject: string;
  currentProvinceNo: number;
  currentDistrict: string;
  currentLocalBody: string;
  desiredProvinceNo: number;
  desiredDistrict: string;
  desiredLocalBody: string;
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
  desiredProvinceNo: number;
  desiredDistrict: string;
  desiredLocalBody: string;
  notes: string;
}

const COLLECTION_NAME = 'mutualTransferRequests';

// Limits mirroring firebase-blueprint.json verbatim
const LIMITS = {
  teacherName: 120,
  phone: 20,
  subject: 80,
  district: 60,
  localBody: 120,
  notes: 600,
};

function clip(value: string, max: number): string {
  return value.trim().slice(0, max);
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
    desiredProvinceNo: typeof data.desiredProvinceNo === 'number' ? data.desiredProvinceNo : 3,
    desiredDistrict: typeof data.desiredDistrict === 'string' ? data.desiredDistrict : '',
    desiredLocalBody: typeof data.desiredLocalBody === 'string' ? data.desiredLocalBody : '',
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

export async function createMutualTransferRequest(
  ownerId: string,
  input: CreateMutualTransferInput
): Promise<string> {
  const requestId = `mt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const path = `${COLLECTION_NAME}/${requestId}`;
  const today = new Date().toISOString().slice(0, 10);

  const sanitizedPhone = input.phone.replace(/[^0-9+\-\s]/g, '').trim().slice(0, LIMITS.phone);

  const payload = {
    ownerId,
    teacherName: clip(input.teacherName, LIMITS.teacherName),
    phone: sanitizedPhone,
    level: input.level,
    rank: input.rank,
    subject: clip(input.subject, LIMITS.subject),
    currentProvinceNo: clampProvince(input.currentProvinceNo),
    currentDistrict: clip(input.currentDistrict, LIMITS.district),
    currentLocalBody: clip(input.currentLocalBody, LIMITS.localBody),
    desiredProvinceNo: clampProvince(input.desiredProvinceNo),
    desiredDistrict: clip(input.desiredDistrict, LIMITS.district),
    desiredLocalBody: clip(input.desiredLocalBody, LIMITS.localBody),
    notes: clip(input.notes, LIMITS.notes),
    status: 'active' as const,
    createdDate: today,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, COLLECTION_NAME, requestId), payload);
    return requestId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function toggleMutualTransferStatus(
  id: string,
  nextStatus: 'active' | 'paused'
): Promise<void> {
  const path = `${COLLECTION_NAME}/${id}`;
  try {
    await updateDoc(doc(db, COLLECTION_NAME, id), {
      status: nextStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteMutualTransferRequest(id: string): Promise<void> {
  const path = `${COLLECTION_NAME}/${id}`;
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
