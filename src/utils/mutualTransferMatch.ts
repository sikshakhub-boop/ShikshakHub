import { MutualTransferRequest } from '../services/mutualTransferService';

export type MatchKind = 'exact' | 'district' | null;

export interface MatchPair {
  candidate: MutualTransferRequest;
  myReq: MutualTransferRequest;
}

export type NearMatchReason =
  | 'same_owner'
  | 'level_mismatch'
  | 'subject_mismatch'
  | 'paused'
  | 'same_district_only';

export interface NearMatchItem {
  candidate: MutualTransferRequest;
  myReq: MutualTransferRequest;
  reasons: NearMatchReason[];
}

export interface MatchSummary {
  matchBadgeById: Map<string, 'exact' | 'district'>;
  exactMatches: MatchPair[];
  districtMatches: MatchPair[];
  nearMatches: NearMatchItem[];
  totalExactGlobal: number;
  totalDistrictGlobal: number;
  selfTestMatchCount: number;
  myActiveCount: number;
  otherActiveCount: number;
}

/**
 * Normalizes Nepali location/subject strings so minor whitespace or Unicode
 * composition differences (e.g., काठमाडौं vs काठमाडौँ) do not hide valid matches.
 */
export function normalizeMatchText(value: string): string {
  return value
    .trim()
    .normalize('NFC')
    .replace(/काठमाडौं/g, 'काठमाडौँ')
    .replace(/\s+/g, ' ');
}

export function getDesiredList(req: MutualTransferRequest): string[] {
  if (req.desiredLocalBodies && req.desiredLocalBodies.length > 0) {
    return req.desiredLocalBodies;
  }
  return req.desiredLocalBody ? [req.desiredLocalBody] : [];
}

/**
 * Evaluates whether two active mutual transfer requests are reciprocal matches.
 * By default, two requests belonging to the same user account do NOT match.
 */
export function evaluateReciprocalMatch(
  a: MutualTransferRequest,
  b: MutualTransferRequest,
  allowSameOwner = false
): MatchKind {
  if (a.id === b.id || a.status !== 'active' || b.status !== 'active') return null;
  if (!allowSameOwner && a.ownerId && b.ownerId && a.ownerId === b.ownerId) return null;

  if (normalizeMatchText(a.level) !== normalizeMatchText(b.level)) return null;
  if (normalizeMatchText(a.subject) !== normalizeMatchText(b.subject)) return null;

  const aCurDist = normalizeMatchText(a.currentDistrict);
  const aDesDist = normalizeMatchText(a.desiredDistrict);
  const bCurDist = normalizeMatchText(b.currentDistrict);
  const bDesDist = normalizeMatchText(b.desiredDistrict);

  if (aCurDist !== bDesDist || aDesDist !== bCurDist) return null;

  const aCurPalika = normalizeMatchText(a.currentLocalBody);
  const bCurPalika = normalizeMatchText(b.currentLocalBody);
  const aDesired = getDesiredList(a).map(normalizeMatchText);
  const bDesired = getDesiredList(b).map(normalizeMatchText);

  if (
    aCurPalika &&
    bCurPalika &&
    aDesired.includes(bCurPalika) &&
    bDesired.includes(aCurPalika)
  ) {
    return 'exact';
  }
  return 'district';
}

export function computeMatchSummary(
  uid: string | null,
  activeRequests: MutualTransferRequest[],
  myRequests: MutualTransferRequest[]
): MatchSummary {
  const matchBadgeById = new Map<string, 'exact' | 'district'>();

  for (let i = 0; i < activeRequests.length; i += 1) {
    for (let j = i + 1; j < activeRequests.length; j += 1) {
      const a = activeRequests[i];
      const b = activeRequests[j];
      const kind = evaluateReciprocalMatch(a, b, false);
      if (!kind) continue;
      if (kind === 'exact' || !matchBadgeById.has(a.id)) matchBadgeById.set(a.id, kind);
      if (kind === 'exact' || !matchBadgeById.has(b.id)) matchBadgeById.set(b.id, kind);
    }
  }

  const exactMatches: MatchPair[] = [];
  const districtMatches: MatchPair[] = [];
  const nearMatches: NearMatchItem[] = [];
  let selfTestMatchCount = 0;
  let myActiveCount = 0;
  let otherActiveCount = 0;

  if (uid) {
    const myActive = myRequests.filter((r) => r.status === 'active');
    const othersActive = activeRequests.filter((r) => r.ownerId !== uid);
    myActiveCount = myActive.length;
    otherActiveCount = othersActive.length;

    const seenExact = new Set<string>();
    const seenDistrict = new Set<string>();
    const seenNear = new Set<string>();

    for (const mine of myActive) {
      for (const other of othersActive) {
        const kind = evaluateReciprocalMatch(mine, other, false);
        if (kind === 'exact' && !seenExact.has(other.id)) {
          seenExact.add(other.id);
          exactMatches.push({ candidate: other, myReq: mine });
        } else if (
          kind === 'district' &&
          !seenExact.has(other.id) &&
          !seenDistrict.has(other.id)
        ) {
          seenDistrict.add(other.id);
          districtMatches.push({ candidate: other, myReq: mine });
        }
      }
    }

    // Build honest near-match diagnostics comparing ALL user requests against active listings
    const allPool = activeRequests;
    for (const mine of myRequests) {
      const mCurDist = normalizeMatchText(mine.currentDistrict);
      const mDesDist = normalizeMatchText(mine.desiredDistrict);
      const mLevel = normalizeMatchText(mine.level);
      const mSubject = normalizeMatchText(mine.subject);

      for (const cand of allPool) {
        if (cand.id === mine.id) continue;
        if (seenExact.has(cand.id) || seenDistrict.has(cand.id)) continue;

        const cCurDist = normalizeMatchText(cand.currentDistrict);
        const cDesDist = normalizeMatchText(cand.desiredDistrict);
        const isReciprocalDist = mCurDist === cDesDist && mDesDist === cCurDist;
        const isOneWayDist = mDesDist === cCurDist || mCurDist === cDesDist;

        if (!isReciprocalDist && !isOneWayDist) continue;

        const reasons: NearMatchReason[] = [];
        if (mine.status !== 'active') reasons.push('paused');
        if (cand.ownerId === mine.ownerId) reasons.push('same_owner');
        if (!isReciprocalDist) reasons.push('same_district_only');
        if (normalizeMatchText(cand.level) !== mLevel) reasons.push('level_mismatch');
        if (normalizeMatchText(cand.subject) !== mSubject) reasons.push('subject_mismatch');

        const pairKey = `${mine.id}__${cand.id}`;
        const revKey = `${cand.id}__${mine.id}`;
        if (reasons.length > 0 && !seenNear.has(pairKey) && !seenNear.has(revKey)) {
          seenNear.add(pairKey);
          nearMatches.push({ candidate: cand, myReq: mine, reasons });
        }
      }
    }

    // Prioritize reciprocal-district near-matches first
    nearMatches.sort((a, b) => {
      const aOneWay = a.reasons.includes('same_district_only') ? 1 : 0;
      const bOneWay = b.reasons.includes('same_district_only') ? 1 : 0;
      if (aOneWay !== bOneWay) return aOneWay - bOneWay;
      return a.reasons.length - b.reasons.length;
    });

    // Detect if the user posted two opposite requests from the SAME account while testing
    for (let i = 0; i < myActive.length; i += 1) {
      for (let j = i + 1; j < myActive.length; j += 1) {
        if (evaluateReciprocalMatch(myActive[i], myActive[j], true)) {
          selfTestMatchCount += 1;
        }
      }
    }
  }

  let totalExactGlobal = 0;
  let totalDistrictGlobal = 0;
  matchBadgeById.forEach((v) => {
    if (v === 'exact') totalExactGlobal += 1;
    else totalDistrictGlobal += 1;
  });

  return {
    matchBadgeById,
    exactMatches,
    districtMatches,
    nearMatches: nearMatches.slice(0, 10),
    totalExactGlobal,
    totalDistrictGlobal,
    selfTestMatchCount,
    myActiveCount,
    otherActiveCount,
  };
}

/**
 * Generates 2 clearly-labeled in-memory sample teacher requests matched
 * directly to the user's active request so they can test alerts, handshakes,
 * and the 6-step tracker without polluting the live Firestore database.
 */
export function buildSampleMatchesForRequest(
  myReq: MutualTransferRequest,
  getPalikas: (districtNp: string) => { nameNp: string }[]
): MutualTransferRequest[] {
  const myDesiredList = getDesiredList(myReq);
  const myCurPalikas = getPalikas(myReq.currentDistrict).map((p) => p.nameNp);
  const myDesPalikas = getPalikas(myReq.desiredDistrict).map((p) => p.nameNp);

  const exactCurPalika = myDesiredList[0] || myDesPalikas[0] || myReq.desiredDistrict;
  const exactDesPalika = myReq.currentLocalBody || myCurPalikas[0] || myReq.currentDistrict;

  const altCurPalika =
    myDesPalikas.find((name) => !myDesiredList.includes(name)) ||
    myDesPalikas[0] ||
    myReq.desiredDistrict;
  const altDesPalika =
    myCurPalikas.find((name) => name !== myReq.currentLocalBody) ||
    myCurPalikas[0] ||
    myReq.currentDistrict;

  const today = new Date().toISOString().slice(0, 10);
  const nowMs = Date.now();

  const exactSample: MutualTransferRequest = {
    id: `sample-exact-${myReq.id}`,
    ownerId: 'sample-teacher-1',
    teacherName: 'रमेश अधिकारी (नमूना)',
    phone: '9800000001',
    level: myReq.level,
    rank: myReq.rank,
    subject: myReq.subject,
    currentProvinceNo: myReq.desiredProvinceNo,
    currentDistrict: myReq.desiredDistrict,
    currentLocalBody: exactCurPalika,
    currentWardNo: '4',
    currentSchoolName: 'श्री जनज्योति माध्यमिक विद्यालय (नमूना)',
    desiredProvinceNo: myReq.currentProvinceNo,
    desiredDistrict: myReq.currentDistrict,
    desiredLocalBody: exactDesPalika,
    desiredLocalBodies: [exactDesPalika],
    desiredWardNo: myReq.currentWardNo || '',
    desiredSchoolName: '',
    notes: 'परीक्षणका लागि सिर्जना गरिएको सटीक पालिका मिलान नमूना अनुरोध (वास्तविक डेटा होइन)।',
    status: 'active',
    createdAt: today,
    createdAtMs: nowMs,
  };

  const districtSample: MutualTransferRequest = {
    id: `sample-district-${myReq.id}`,
    ownerId: 'sample-teacher-2',
    teacherName: 'सीता शर्मा (नमूना)',
    phone: '9800000002',
    level: myReq.level,
    rank: myReq.rank,
    subject: myReq.subject,
    currentProvinceNo: myReq.desiredProvinceNo,
    currentDistrict: myReq.desiredDistrict,
    currentLocalBody: altCurPalika,
    currentWardNo: '2',
    currentSchoolName: 'श्री सरस्वती आधारभूत विद्यालय (नमूना)',
    desiredProvinceNo: myReq.currentProvinceNo,
    desiredDistrict: myReq.currentDistrict,
    desiredLocalBody: altDesPalika,
    desiredLocalBodies: [altDesPalika],
    desiredWardNo: '',
    desiredSchoolName: '',
    notes: 'परीक्षणका लागि सिर्जना गरिएको जिल्ला-स्तरीय मिलान नमूना अनुरोध (वास्तविक डेटा होइन)।',
    status: 'active',
    createdAt: today,
    createdAtMs: nowMs - 1000,
  };

  return [exactSample, districtSample];
}

export function isSampleId(id: string): boolean {
  return id.startsWith('sample-') || id.startsWith('conn-sample-') || id.includes('__sample-');
}
