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
import { db, OperationType, handleFirestoreError } from '../firebase';
import { MutualTransferRequest } from './mutualTransferService';

export type ConnectionStatus = 'pending' | 'accepted' | 'declined' | 'completed';
export type TransferStepId = 'step_1' | 'step_2' | 'step_3' | 'step_4' | 'step_5' | 'step_6';

export const TRANSFER_PROCESS_STEPS: {
  id: TransferStepId;
  order: number;
  titleNp: string;
  titleEn: string;
  descNp: string;
  descEn: string;
}[] = [
  {
    id: 'step_1',
    order: 1,
    titleNp: 'पारस्परिक सहमति र विवरण रुजु',
    titleEn: 'Mutual Consent & Eligibility Check',
    descNp: 'दुवै शिक्षकको तह, विषय, दरबन्दी प्रकार (स्थायी/करार/राहत) र श्रेणी मिल्छ कि मिल्दैन फोनमा रुजु गर्नुहोस्।',
    descEn: 'Verify that both teachers share matching level, subject, and post type.',
  },
  {
    id: 'step_2',
    order: 2,
    titleNp: 'विद्यालय सहमति र प्र.अ. सिफारिस',
    titleEn: 'School Consent & Headteacher Recommendation',
    descNp: 'दुवै विद्यालयका प्रधानाध्यापक र विद्यालय व्यवस्थापन समिति (वि.व्य.स.) बाट पारस्परिक सरुवा सहमति पत्र लिनुहोस्।',
    descEn: 'Obtain mutual consent/recommendation letters from both Headteachers and SMCs.',
  },
  {
    id: 'step_3',
    order: 3,
    titleNp: 'आवश्यक कागजात संकलन',
    titleEn: 'Prepare Required Documents',
    descNp: 'नियुक्ति पत्र, स्थायी पत्र, नागरिकता, अध्यापन अनुमति पत्र र निवेदनको प्रतिलिपि तयार गर्नुहोस्।',
    descEn: 'Collect appointment letter, permanency letter, citizenship, license, and application form.',
  },
  {
    id: 'step_4',
    order: 4,
    titleNp: 'स्थानीय तह शिक्षा शाखाको स्वीकृति',
    titleEn: 'Local Government Education Office Approval',
    descNp: 'आ-आफ्नो नगरपालिका/गाउँपालिकाको शिक्षा शाखाबाट सहमति र सिफारिस पत्र स्वीकृत गराउनुहोस्।',
    descEn: 'Submit applications to both municipal/rural municipal education sections for endorsement.',
  },
  {
    id: 'step_5',
    order: 5,
    titleNp: 'EDCU समन्वय र निवेदन पेश',
    titleEn: 'EDCU Coordination & Filing',
    descNp: 'दुवै जिल्लाका शिक्षा विकास तथा समन्वय इकाइ (EDCU) मा आवश्यक कागजातसहित निवेदन पेश गर्नुहोस्।',
    descEn: 'Coordinate and file the complete transfer package at both District EDCU offices.',
  },
  {
    id: 'step_6',
    order: 6,
    titleNp: 'अन्तिम सरुवा पत्र र रमाना',
    titleEn: 'Final Transfer Order & Release Letter',
    descNp: 'आधिकारिक सरुवा आदेश र रमाना पत्र प्राप्त भएपछि तल "सरुवा सम्पन्न" चिन्ह लगाउनुहोस्।',
    descEn: 'Receive official transfer order and release letter, then mark this transfer completed.',
  },
];

const VALID_STEP_SET = new Set<string>(TRANSFER_PROCESS_STEPS.map((s) => s.id));

export interface TransferConnection {
  id: string;
  senderId: string;
  senderName: string;
  senderPhone: string;
  senderRequestId: string;
  senderLocation: string;
  receiverId: string;
  receiverName: string;
  receiverPhone: string;
  receiverRequestId: string;
  receiverLocation: string;
  matchType: 'exact' | 'district';
  level: MutualTransferRequest['level'];
  subject: string;
  message: string;
  status: ConnectionStatus;
  completedSteps: TransferStepId[];
  createdAtMs: number;
  updatedAtMs: number;
}

const COLLECTION_NAME = 'transferConnections';

function clip(value: string, max: number): string {
  return value.trim().slice(0, max);
}

function sanitizePhone(value: string): string {
  return value.replace(/[^0-9+\-\s]/g, '').trim().slice(0, 20);
}

function buildLocationSummary(req: MutualTransferRequest): string {
  const palika = req.currentLocalBody ? ` — ${req.currentLocalBody}` : '';
  return clip(`${req.currentDistrict}${palika}`, 180);
}

export function buildConnectionId(reqAId: string, reqBId: string): string {
  const sorted = [reqAId, reqBId].sort();
  return `conn-${sorted[0]}__${sorted[1]}`.slice(0, 128);
}

function mapDocToConnection(id: string, data: Record<string, unknown>): TransferConnection {
  const statusVal = data.status;
  const status: ConnectionStatus =
    statusVal === 'accepted' || statusVal === 'declined' || statusVal === 'completed'
      ? statusVal
      : 'pending';

  const rawSteps = Array.isArray(data.completedSteps) ? data.completedSteps : [];
  const completedSteps = rawSteps.filter(
    (s): s is TransferStepId => typeof s === 'string' && VALID_STEP_SET.has(s)
  );

  const createdTs = data.createdAt;
  const updatedTs = data.updatedAt;

  return {
    id,
    senderId: typeof data.senderId === 'string' ? data.senderId : '',
    senderName: typeof data.senderName === 'string' ? data.senderName : '',
    senderPhone: typeof data.senderPhone === 'string' ? data.senderPhone : '',
    senderRequestId: typeof data.senderRequestId === 'string' ? data.senderRequestId : '',
    senderLocation: typeof data.senderLocation === 'string' ? data.senderLocation : '',
    receiverId: typeof data.receiverId === 'string' ? data.receiverId : '',
    receiverName: typeof data.receiverName === 'string' ? data.receiverName : '',
    receiverPhone: typeof data.receiverPhone === 'string' ? data.receiverPhone : '',
    receiverRequestId: typeof data.receiverRequestId === 'string' ? data.receiverRequestId : '',
    receiverLocation: typeof data.receiverLocation === 'string' ? data.receiverLocation : '',
    matchType: data.matchType === 'exact' ? 'exact' : 'district',
    level:
      data.level === 'प्राथमिक तह' || data.level === 'माध्यमिक तह'
        ? data.level
        : 'निम्न माध्यमिक तह',
    subject: typeof data.subject === 'string' ? data.subject : '',
    message: typeof data.message === 'string' ? data.message : '',
    status,
    completedSteps,
    createdAtMs: createdTs instanceof Timestamp ? createdTs.toMillis() : Date.now(),
    updatedAtMs: updatedTs instanceof Timestamp ? updatedTs.toMillis() : Date.now(),
  };
}

export function subscribeMyTransferConnections(
  uid: string,
  onData: (items: TransferConnection[]) => void,
  onError: (err: unknown) => void
): () => void {
  let sentItems: TransferConnection[] = [];
  let receivedItems: TransferConnection[] = [];

  const emitMerged = () => {
    const byId = new Map<string, TransferConnection>();
    for (const item of sentItems) byId.set(item.id, item);
    for (const item of receivedItems) byId.set(item.id, item);
    const merged = Array.from(byId.values()).sort((a, b) => b.updatedAtMs - a.updatedAtMs);
    onData(merged);
  };

  const sentQ = query(
    collection(db, COLLECTION_NAME),
    where('senderId', '==', uid),
    limit(50)
  );
  const receivedQ = query(
    collection(db, COLLECTION_NAME),
    where('receiverId', '==', uid),
    limit(50)
  );

  const handleErr = (error: unknown) => {
    try {
      handleFirestoreError(error, OperationType.LIST, COLLECTION_NAME);
    } catch (wrapped) {
      onError(wrapped);
    }
  };

  const unsubSent = onSnapshot(
    sentQ,
    (snap) => {
      sentItems = snap.docs.map((d) => mapDocToConnection(d.id, d.data() as Record<string, unknown>));
      emitMerged();
    },
    handleErr
  );

  const unsubReceived = onSnapshot(
    receivedQ,
    (snap) => {
      receivedItems = snap.docs.map((d) => mapDocToConnection(d.id, d.data() as Record<string, unknown>));
      emitMerged();
    },
    handleErr
  );

  return () => {
    unsubSent();
    unsubReceived();
  };
}

export async function sendTransferConnectionRequest(params: {
  myRequest: MutualTransferRequest;
  partnerRequest: MutualTransferRequest;
  matchType: 'exact' | 'district';
  message: string;
}): Promise<string> {
  const { myRequest, partnerRequest, matchType, message } = params;
  const connectionId = buildConnectionId(myRequest.id, partnerRequest.id);
  const path = `${COLLECTION_NAME}/${connectionId}`;

  const payload = {
    senderId: myRequest.ownerId,
    senderName: clip(myRequest.teacherName, 120),
    senderPhone: sanitizePhone(myRequest.phone),
    senderRequestId: myRequest.id,
    senderLocation: buildLocationSummary(myRequest),
    receiverId: partnerRequest.ownerId,
    receiverName: clip(partnerRequest.teacherName, 120),
    receiverPhone: sanitizePhone(partnerRequest.phone),
    receiverRequestId: partnerRequest.id,
    receiverLocation: buildLocationSummary(partnerRequest),
    matchType,
    level: myRequest.level,
    subject: clip(myRequest.subject, 80),
    message: clip(message, 400),
    status: 'pending' as const,
    completedSteps: [] as TransferStepId[],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, COLLECTION_NAME, connectionId), payload);
    return connectionId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function respondToTransferConnection(
  connectionId: string,
  decision: 'accepted' | 'declined'
): Promise<void> {
  const path = `${COLLECTION_NAME}/${connectionId}`;
  try {
    await updateDoc(doc(db, COLLECTION_NAME, connectionId), {
      status: decision,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateTransferConnectionSteps(
  connectionId: string,
  completedSteps: TransferStepId[],
  markCompleted = false
): Promise<void> {
  const path = `${COLLECTION_NAME}/${connectionId}`;
  const cleanSteps = Array.from(new Set(completedSteps.filter((s) => VALID_STEP_SET.has(s)))).slice(0, 6);

  try {
    if (markCompleted) {
      await updateDoc(doc(db, COLLECTION_NAME, connectionId), {
        status: 'completed',
        completedSteps: cleanSteps,
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, COLLECTION_NAME, connectionId), {
        completedSteps: cleanSteps,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function cancelTransferConnection(connectionId: string): Promise<void> {
  const path = `${COLLECTION_NAME}/${connectionId}`;
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, connectionId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
