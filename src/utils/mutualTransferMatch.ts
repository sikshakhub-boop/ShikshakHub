import { MutualTransferRequest } from '../services/mutualTransferService';

export type MatchKind = 'exact' | 'district' | null;

export interface MatchPair {
  candidate: MutualTransferRequest;
  myReq: MutualTransferRequest;
}

export interface MatchSummary {
  matchBadgeById: Map<string, 'exact' | 'district'>;
  exactMatches: MatchPair[];
  districtMatches: MatchPair[];
  totalExactGlobal: number;
  totalDistrictGlobal: number;
  selfTestMatchCount: number;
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
  let selfTestMatchCount = 0;

  if (uid) {
    const myActive = myRequests.filter((r) => r.status === 'active');
    const othersActive = activeRequests.filter((r) => r.ownerId !== uid);
    const seenExact = new Set<string>();
    const seenDistrict = new Set<string>();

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
    totalExactGlobal,
    totalDistrictGlobal,
    selfTestMatchCount,
  };
}
