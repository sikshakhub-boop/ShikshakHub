import {
  collection,
  getDocs,
  limit,
  query,
  where,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../firebase';
import { RankOption, TeachingLevelOption } from './mutualTransferService';
import { normalizeMatchText } from '../utils/mutualTransferMatch';
import { getDataSourceMode } from './apiClient';

/**
 * Strictly anonymized public route preview (ZERO PII: no name, phone, email,
 * school name, ward, or owner UID).
 */
export interface PublicTransferSummary {
  id: string;
  level: TeachingLevelOption;
  rank: RankOption;
  subject: string;
  currentProvinceNo: number;
  currentDistrict: string;
  currentLocalBody: string;
  desiredProvinceNo: number;
  desiredDistrict: string;
  desiredLocalBody: string;
  desiredLocalBodies: string[];
  status: 'active' | 'paused';
  createdDate: string;
  createdAtMs: number;
}

export interface TransferSearchIntent {
  currentDistrict: string;
  currentLocalBody: string;
  desiredDistrict: string;
  desiredLocalBody: string;
  level: '' | TeachingLevelOption;
  subject: string;
  action: 'view' | 'create';
}

export const PUBLIC_SUMMARY_COLLECTION = 'publicTransferSummaries';
const ROUTE_INTENT_STORAGE_KEY = 'sikshakhub_transfer_route_intent';

function mapSummaryDoc(id: string, data: Record<string, unknown>): PublicTransferSummary {
  const ts = data.createdAt;
  const createdAtMs = ts instanceof Timestamp ? ts.toMillis() : 0;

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
  const desiredLocalBodies = Array.isArray(data.desiredLocalBodies)
    ? data.desiredLocalBodies
        .filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
        .slice(0, 5)
    : legacyDesired
    ? [legacyDesired]
    : [];

  return {
    id,
    level,
    rank,
    subject: typeof data.subject === 'string' ? data.subject : '',
    currentProvinceNo: typeof data.currentProvinceNo === 'number' ? data.currentProvinceNo : 3,
    currentDistrict: typeof data.currentDistrict === 'string' ? data.currentDistrict : '',
    currentLocalBody: typeof data.currentLocalBody === 'string' ? data.currentLocalBody : '',
    desiredProvinceNo: typeof data.desiredProvinceNo === 'number' ? data.desiredProvinceNo : 3,
    desiredDistrict: typeof data.desiredDistrict === 'string' ? data.desiredDistrict : '',
    desiredLocalBody: desiredLocalBodies[0] || legacyDesired,
    desiredLocalBodies,
    status: data.status === 'paused' ? 'paused' : 'active',
    createdDate: typeof data.createdDate === 'string' ? data.createdDate : '',
    createdAtMs,
  };
}

/**
 * One-time bounded fetch of active anonymized route summaries for pre-login search.
 * Uses getDocs (not onSnapshot) to keep read quota usage low on the public landing page.
 */
export async function fetchActivePublicTransferSummaries(): Promise<PublicTransferSummary[]> {
  const mode = await getDataSourceMode();
  if (mode === 'supabase') {
    const res = await fetch('/api/public/transfer-routes');
    if (res.ok) {
      const json = (await res.json()) as { items?: PublicTransferSummary[] };
      return Array.isArray(json.items) ? json.items : [];
    }
  }

  const q = query(
    collection(db, PUBLIC_SUMMARY_COLLECTION),
    where('status', '==', 'active'),
    limit(100)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs
    .map((d) => mapSummaryDoc(d.id, d.data() as Record<string, unknown>))
    .sort((a, b) => b.createdAtMs - a.createdAtMs);
}

export type PublicMatchKind = 'exact' | 'district' | 'related';

export interface PublicRouteSearchResult {
  summary: PublicTransferSummary;
  matchKind: PublicMatchKind;
}

export function searchPublicTransferSummaries(
  items: PublicTransferSummary[],
  criteria: {
    currentDistrict: string;
    currentLocalBody: string;
    desiredDistrict: string;
    desiredLocalBody: string;
    level: string;
    subject: string;
  }
): {
  exact: PublicRouteSearchResult[];
  district: PublicRouteSearchResult[];
  related: PublicRouteSearchResult[];
} {
  const cCurDist = normalizeMatchText(criteria.currentDistrict);
  const cCurPalika = normalizeMatchText(criteria.currentLocalBody);
  const cDesDist = normalizeMatchText(criteria.desiredDistrict);
  const cDesPalika = normalizeMatchText(criteria.desiredLocalBody);
  const cLevel = normalizeMatchText(criteria.level);
  const cSubject = normalizeMatchText(criteria.subject);

  const exact: PublicRouteSearchResult[] = [];
  const district: PublicRouteSearchResult[] = [];
  const related: PublicRouteSearchResult[] = [];

  for (const item of items) {
    if (item.status !== 'active') continue;
    const iLevel = normalizeMatchText(item.level);
    const iSubject = normalizeMatchText(item.subject);
    if (cLevel && iLevel !== cLevel) continue;
    if (cSubject && iSubject !== cSubject) continue;

    const iCurDist = normalizeMatchText(item.currentDistrict);
    const iDesDist = normalizeMatchText(item.desiredDistrict);
    const iCurPalika = normalizeMatchText(item.currentLocalBody);
    const iDesPalikas = (
      item.desiredLocalBodies.length > 0 ? item.desiredLocalBodies : [item.desiredLocalBody]
    )
      .filter(Boolean)
      .map(normalizeMatchText);

    // If user entered both current & desired districts, evaluate true reciprocal swaps first
    if (cCurDist && cDesDist) {
      if (iCurDist === cDesDist && iDesDist === cCurDist) {
        const palikaMatches =
          cCurPalika &&
          cDesPalika &&
          iCurPalika === cDesPalika &&
          iDesPalikas.includes(cCurPalika);

        if (palikaMatches) {
          exact.push({ summary: item, matchKind: 'exact' });
        } else {
          district.push({ summary: item, matchKind: 'district' });
        }
        continue;
      }
      // One-way route interest shown separately as related
      if (iCurDist === cDesDist || iDesDist === cCurDist) {
        related.push({ summary: item, matchKind: 'related' });
      }
      continue;
    }

    // If only one district or level/subject entered, filter matching active routes
    if (cCurDist && iDesDist !== cCurDist && iCurDist !== cCurDist) continue;
    if (cDesDist && iCurDist !== cDesDist && iDesDist !== cDesDist) continue;
    if (cCurPalika && iCurPalika !== cCurPalika && !iDesPalikas.includes(cCurPalika)) continue;
    if (cDesPalika && iCurPalika !== cDesPalika && !iDesPalikas.includes(cDesPalika)) continue;

    related.push({ summary: item, matchKind: 'related' });
  }

  return { exact, district, related };
}

export function saveTransferSearchIntent(intent: TransferSearchIntent): void {
  try {
    sessionStorage.setItem(ROUTE_INTENT_STORAGE_KEY, JSON.stringify(intent));
  } catch {
    // ignore storage errors
  }
}

export function consumeTransferSearchIntent(): TransferSearchIntent | null {
  try {
    const raw = sessionStorage.getItem(ROUTE_INTENT_STORAGE_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(ROUTE_INTENT_STORAGE_KEY);
    const parsed = JSON.parse(raw) as Partial<TransferSearchIntent>;
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      currentDistrict: typeof parsed.currentDistrict === 'string' ? parsed.currentDistrict : '',
      currentLocalBody: typeof parsed.currentLocalBody === 'string' ? parsed.currentLocalBody : '',
      desiredDistrict: typeof parsed.desiredDistrict === 'string' ? parsed.desiredDistrict : '',
      desiredLocalBody: typeof parsed.desiredLocalBody === 'string' ? parsed.desiredLocalBody : '',
      level:
        parsed.level === 'प्राथमिक तह' ||
        parsed.level === 'निम्न माध्यमिक तह' ||
        parsed.level === 'माध्यमिक तह'
          ? parsed.level
          : '',
      subject: typeof parsed.subject === 'string' ? parsed.subject : '',
      action: parsed.action === 'create' ? 'create' : 'view',
    };
  } catch {
    return null;
  }
}
