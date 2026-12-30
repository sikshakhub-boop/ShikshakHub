import express, { Router } from 'express';
import type { Request, Response } from 'express';
import type { SupabaseClient } from '@supabase/supabase-js';
import { getSupabaseAdmin, isSupabaseConfigured } from './supabase.ts';
import { requireAuth, VerifiedAuthUser } from './authMiddleware.ts';
import { broadcastEvent, emitToUser, registerLiveClient } from './eventHub.ts';

const VALID_LEVELS = new Set(['प्राथमिक तह', 'निम्न माध्यमिक तह', 'माध्यमिक तह']);
const VALID_RANKS = new Set(['प्रथम श्रेणी', 'द्वितीय श्रेणी', 'तृतीय श्रेणी']);
const VALID_STEPS = new Set(['step_1', 'step_2', 'step_3', 'step_4', 'step_5', 'step_6']);
const WARD_REGEX = /^([1-9]|[12][0-9]|3[0-5])?$/;

function clip(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function sanitizePhone(value: unknown): string {
  return typeof value === 'string'
    ? value.replace(/[^0-9+\-\s]/g, '').trim().slice(0, 20)
    : '';
}

function sanitizeWard(value: unknown): string {
  const s = clip(value, 4);
  return WARD_REGEX.test(s) ? s : '';
}

function clampProvince(value: unknown): number {
  const n = Math.trunc(Number(value));
  if (!Number.isFinite(n) || n < 1) return 3;
  if (n > 7) return 7;
  return n;
}

function sanitizePalikaList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of value) {
    const cleaned = clip(raw, 120);
    if (!cleaned || seen.has(cleaned)) continue;
    seen.add(cleaned);
    out.push(cleaned);
    if (out.length >= 5) break;
  }
  return out;
}

function normalizeMatchText(value: string): string {
  return value
    .trim()
    .normalize('NFC')
    .replace(/काठमाडौं/g, 'काठमाडौँ')
    .replace(/\s+/g, ' ');
}

function isUuid(id: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}

interface DbUserRow {
  id: string;
  auth_uid: string;
  name: string;
  email: string | null;
  phone: string;
  role: string;
  category: string | null;
  title: string;
  institution: string;
  district: string;
  teaching_level: string;
  subjects: string[];
  avatar_url: string;
  joined_date: string;
  onboarding_completed: boolean;
  provider: string;
}

function ensureSupabase(res: Response): SupabaseClient | null {
  const sb = getSupabaseAdmin();
  if (!sb) {
    res.status(503).json({ error: 'Database is not configured yet' });
    return null;
  }
  return sb;
}

async function ensureUserRow(
  sb: SupabaseClient,
  authUser: VerifiedAuthUser
): Promise<DbUserRow> {
  const { data: existing, error: fetchErr } = await sb
    .from('users')
    .select('*')
    .eq('auth_uid', authUser.uid)
    .maybeSingle();

  if (fetchErr) throw new Error('User lookup failed');
  if (existing) return existing as DbUserRow;

  const fallbackName = authUser.name || authUser.email.split('@')[0] || 'शिक्षक';
  const joinedDate = new Date().toISOString().slice(0, 10);

  const { data: created, error: insertErr } = await sb
    .from('users')
    .insert({
      auth_uid: authUser.uid,
      name: clip(fallbackName, 120),
      email: authUser.email ? clip(authUser.email, 160) : null,
      phone: '',
      role: 'educator',
      category: 'gov_teacher',
      title: 'शिक्षक / Educator',
      institution: '',
      district: '',
      teaching_level: '',
      subjects: [],
      avatar_url: clip(authUser.picture, 500),
      joined_date: joinedDate,
      onboarding_completed: false,
      provider: authUser.provider,
    })
    .select('*')
    .single();

  if (insertErr || !created) throw new Error('User profile creation failed');
  return created as DbUserRow;
}

interface DbTransferRequestRow {
  id: string;
  legacy_id: string | null;
  user_id: string;
  teacher_name: string;
  phone: string;
  show_phone_publicly: boolean;
  level: string;
  rank: string;
  subject: string;
  current_province_no: number;
  current_district: string;
  current_local_body: string;
  current_ward_no: string;
  current_school_name: string;
  desired_province_no: number;
  desired_district: string;
  desired_ward_no: string;
  desired_school_name: string;
  notes: string;
  status: 'active' | 'paused' | 'completed';
  created_date: string;
  created_at: string;
  users?: { auth_uid: string } | { auth_uid: string }[] | null;
  transfer_desired_palikas?: { local_body_name: string; priority_order: number }[] | null;
}

function getAuthUidFromRel(rel: DbTransferRequestRow['users']): string {
  if (!rel) return '';
  if (Array.isArray(rel)) return rel[0]?.auth_uid || '';
  return rel.auth_uid || '';
}

function mapRequestRow(
  row: DbTransferRequestRow,
  ownerAuthUid: string,
  canSeePhone: boolean
) {
  const palikas = (row.transfer_desired_palikas || [])
    .slice()
    .sort((a, b) => a.priority_order - b.priority_order)
    .map((p) => p.local_body_name);

  return {
    id: row.id,
    ownerId: ownerAuthUid,
    teacherName: row.teacher_name,
    phone: canSeePhone ? row.phone : '',
    showPhonePublicly: row.show_phone_publicly,
    phoneHidden: !canSeePhone && Boolean(row.phone),
    level: row.level,
    rank: row.rank,
    subject: row.subject,
    currentProvinceNo: row.current_province_no,
    currentDistrict: row.current_district,
    currentLocalBody: row.current_local_body,
    currentWardNo: row.current_ward_no,
    currentSchoolName: row.current_school_name,
    desiredProvinceNo: row.desired_province_no,
    desiredDistrict: row.desired_district,
    desiredLocalBody: palikas[0] || '',
    desiredLocalBodies: palikas,
    desiredWardNo: row.desired_ward_no,
    desiredSchoolName: row.desired_school_name,
    notes: row.notes,
    status: row.status === 'paused' ? 'paused' : 'active',
    createdAt: row.created_date,
    createdAtMs: Date.parse(row.created_at) || Date.now(),
  };
}

async function createAndPushNotification(
  sb: SupabaseClient,
  targetUserId: string,
  targetAuthUid: string,
  payload: {
    kind: string;
    title: string;
    body: string;
    targetTab: 'browse' | 'matches' | 'process' | 'my' | 'create';
    relatedId: string;
  }
) {
  const { data, error } = await sb
    .from('notifications')
    .upsert(
      {
        user_id: targetUserId,
        kind: payload.kind,
        title: clip(payload.title, 180),
        body: clip(payload.body, 400),
        target_tab: payload.targetTab,
        related_id: clip(payload.relatedId, 160),
      },
      { onConflict: 'user_id,kind,related_id', ignoreDuplicates: true }
    )
    .select('*')
    .maybeSingle();

  if (!error && data && targetAuthUid) {
    emitToUser(targetAuthUid, {
      type: 'notification',
      data: {
        id: data.id,
        kind: data.kind,
        title: data.title,
        body: data.body,
        targetTab: data.target_tab,
      },
    });
  }
}

async function runReciprocalMatchAlerts(
  sb: SupabaseClient,
  sourceRow: DbTransferRequestRow,
  sourcePalikas: string[],
  sourceOwnerAuthUid: string
) {
  if (sourceRow.status !== 'active') return;

  const { data: candidates } = await sb
    .from('transfer_requests')
    .select('*, users(auth_uid), transfer_desired_palikas(local_body_name, priority_order)')
    .eq('status', 'active')
    .eq('level', sourceRow.level)
    .eq('subject', sourceRow.subject)
    .eq('current_district', sourceRow.desired_district)
    .eq('desired_district', sourceRow.current_district)
    .neq('user_id', sourceRow.user_id)
    .limit(50);

  if (!candidates || candidates.length === 0) return;

  const srcCurP = normalizeMatchText(sourceRow.current_local_body);
  const srcDesSet = new Set(sourcePalikas.map(normalizeMatchText));

  for (const candRaw of candidates as DbTransferRequestRow[]) {
    const candPalikas = (candRaw.transfer_desired_palikas || []).map((p) =>
      normalizeMatchText(p.local_body_name)
    );
    const candCurP = normalizeMatchText(candRaw.current_local_body);
    const isExact = Boolean(srcCurP && candCurP && srcDesSet.has(candCurP) && candPalikas.includes(srcCurP));
    const kind = isExact ? 'exact_match' : 'district_match';
    const label = isExact ? 'सटीक पालिका मिलान' : 'जिल्ला-स्तरीय मिलान';

    const candAuthUid = getAuthUidFromRel(candRaw.users);
    await createAndPushNotification(sb, candRaw.user_id, candAuthUid, {
      kind,
      title: `${label}: ${sourceRow.current_district} ↔ ${sourceRow.desired_district}`,
      body: `${sourceRow.level} · ${sourceRow.subject} — विवरण हेरेर सम्पर्क गर्नुहोस्।`,
      targetTab: 'matches',
      relatedId: sourceRow.id,
    });

    await createAndPushNotification(sb, sourceRow.user_id, sourceOwnerAuthUid, {
      kind,
      title: `${label}: ${candRaw.current_district} ↔ ${candRaw.desired_district}`,
      body: `${candRaw.level} · ${candRaw.subject} — मिल्दो जोडी उपलब्ध छ।`,
      targetTab: 'matches',
      relatedId: candRaw.id,
    });
  }
}

export const apiRouter = Router();
apiRouter.use(express.json({ limit: '512kb' }));

// Public mode check (exposes zero secrets or backend URLs)
apiRouter.get('/data-source', (_req: Request, res: Response) => {
  res.json({ mode: isSupabaseConfigured() ? 'supabase' : 'firestore' });
});

// Public zero-PII anonymized route search for the landing page
apiRouter.get('/public/transfer-routes', async (_req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;

  try {
    const { data, error } = await sb
      .from('public_transfer_routes')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);

    if (error) throw error;

    const items = (data || []).map((r) => ({
      id: r.id,
      level: r.level,
      rank: r.rank,
      subject: r.subject,
      currentProvinceNo: r.current_province_no,
      currentDistrict: r.current_district,
      currentLocalBody: r.current_local_body,
      desiredProvinceNo: r.desired_province_no,
      desiredDistrict: r.desired_district,
      desiredLocalBody: Array.isArray(r.desired_local_bodies) ? r.desired_local_bodies[0] || '' : '',
      desiredLocalBodies: Array.isArray(r.desired_local_bodies) ? r.desired_local_bodies : [],
      status: r.status,
      createdDate: r.created_date,
      createdAtMs: Date.parse(r.created_at) || 0,
    }));

    res.json({ items });
  } catch {
    res.status(500).json({ error: 'Unable to load public transfer routes' });
  }
});

// Authenticated real-time event stream (strictly header Bearer token)
apiRouter.get('/events', requireAuth, (req: Request, res: Response) => {
  const uid = req.authUser!.uid;
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();
  res.write(`event: ping\ndata: ${JSON.stringify({ ok: true })}\n\n`);

  const cleanup = registerLiveClient(uid, res);
  req.on('close', () => {
    cleanup();
    res.end();
  });
});

// Sync / fetch / update user profile
apiRouter.post('/users/sync', requireAuth, async (req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;

  try {
    const userRow = await ensureUserRow(sb, req.authUser!);
    res.json({ user: userRow });
  } catch {
    res.status(500).json({ error: 'Unable to sync user profile' });
  }
});

apiRouter.get('/users/me', requireAuth, async (req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;

  try {
    const userRow = await ensureUserRow(sb, req.authUser!);
    res.json({ user: userRow });
  } catch {
    res.status(500).json({ error: 'Unable to load user profile' });
  }
});

apiRouter.patch('/users/me', requireAuth, async (req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;

  try {
    const userRow = await ensureUserRow(sb, req.authUser!);
    const body = req.body || {};
    const updates: Record<string, unknown> = {};

    if (typeof body.name === 'string' && body.name.trim()) updates.name = clip(body.name, 120);
    if (typeof body.phone === 'string') updates.phone = sanitizePhone(body.phone);
    if (typeof body.institution === 'string') updates.institution = clip(body.institution, 160);
    if (typeof body.district === 'string') updates.district = clip(body.district, 80);
    if (typeof body.teachingLevel === 'string') updates.teaching_level = clip(body.teachingLevel, 80);
    if (typeof body.title === 'string') updates.title = clip(body.title, 120);
    if (typeof body.onboardingCompleted === 'boolean') updates.onboarding_completed = body.onboardingCompleted;
    if (Array.isArray(body.subjects)) {
      updates.subjects = body.subjects
        .filter((s: unknown): s is string => typeof s === 'string' && s.trim().length > 0)
        .map((s: string) => clip(s, 80))
        .slice(0, 10);
    }

    const { data, error } = await sb
      .from('users')
      .update(updates)
      .eq('id', userRow.id)
      .select('*')
      .single();

    if (error) throw error;
    res.json({ user: data });
  } catch {
    res.status(500).json({ error: 'Unable to update profile' });
  }
});

// List active + own transfer requests with server-side phone privacy enforcement
apiRouter.get('/transfer/requests', requireAuth, async (req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;

  try {
    const userRow = await ensureUserRow(sb, req.authUser!);

    const [{ data: activeRows, error: activeErr }, { data: myRows, error: myErr }, { data: acceptedConns }] =
      await Promise.all([
        sb
          .from('transfer_requests')
          .select('*, users(auth_uid), transfer_desired_palikas(local_body_name, priority_order)')
          .eq('status', 'active')
          .order('created_at', { ascending: false })
          .limit(150),
        sb
          .from('transfer_requests')
          .select('*, users(auth_uid), transfer_desired_palikas(local_body_name, priority_order)')
          .eq('user_id', userRow.id)
          .order('created_at', { ascending: false })
          .limit(50),
        sb
          .from('transfer_connections')
          .select('sender_request_id, receiver_request_id')
          .or(`sender_id.eq.${userRow.id},receiver_id.eq.${userRow.id}`)
          .in('status', ['accepted', 'completed']),
      ]);

    if (activeErr || myErr) throw new Error('Request query failed');

    const unlockedRequestIds = new Set<string>();
    for (const c of acceptedConns || []) {
      unlockedRequestIds.add(c.sender_request_id);
      unlockedRequestIds.add(c.receiver_request_id);
    }

    const activeRequests = ((activeRows || []) as DbTransferRequestRow[]).map((row) => {
      const ownerAuthUid = getAuthUidFromRel(row.users);
      const isMine = row.user_id === userRow.id;
      const canSeePhone = isMine || row.show_phone_publicly || unlockedRequestIds.has(row.id);
      return mapRequestRow(row, ownerAuthUid, canSeePhone);
    });

    const myRequests = ((myRows || []) as DbTransferRequestRow[]).map((row) =>
      mapRequestRow(row, req.authUser!.uid, true)
    );

    res.json({ activeRequests, myRequests });
  } catch {
    res.status(500).json({ error: 'Unable to load transfer requests' });
  }
});

// Create transfer request + normalized desired palikas + instant match alerts
apiRouter.post('/transfer/requests', requireAuth, async (req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;

  try {
    const userRow = await ensureUserRow(sb, req.authUser!);
    const body = req.body || {};

    const teacherName = clip(body.teacherName, 120);
    const level = clip(body.level, 40);
    const rank = clip(body.rank, 40);
    const subject = clip(body.subject, 80);
    const currentDistrict = clip(body.currentDistrict, 60);
    const currentLocalBody = clip(body.currentLocalBody, 120);
    const desiredDistrict = clip(body.desiredDistrict, 60);
    const desiredPalikas = sanitizePalikaList(body.desiredLocalBodies);

    if (
      !teacherName ||
      !VALID_LEVELS.has(level) ||
      !VALID_RANKS.has(rank) ||
      !subject ||
      !currentDistrict ||
      !currentLocalBody ||
      !desiredDistrict ||
      desiredPalikas.length === 0
    ) {
      res.status(400).json({ error: 'Please complete all required transfer fields' });
      return;
    }

    const { data: created, error: createErr } = await sb
      .from('transfer_requests')
      .insert({
        user_id: userRow.id,
        teacher_name: teacherName,
        phone: sanitizePhone(body.phone),
        show_phone_publicly: body.showPhonePublicly !== false,
        level,
        rank,
        subject,
        current_province_no: clampProvince(body.currentProvinceNo),
        current_district: currentDistrict,
        current_local_body: currentLocalBody,
        current_ward_no: sanitizeWard(body.currentWardNo),
        current_school_name: clip(body.currentSchoolName, 160),
        desired_province_no: clampProvince(body.desiredProvinceNo),
        desired_district: desiredDistrict,
        desired_ward_no: sanitizeWard(body.desiredWardNo),
        desired_school_name: clip(body.desiredSchoolName, 160),
        notes: clip(body.notes, 600),
        status: 'active',
        created_date: new Date().toISOString().slice(0, 10),
      })
      .select('*')
      .single();

    if (createErr || !created) throw createErr;

    const palikaRows = desiredPalikas.map((name, idx) => ({
      request_id: created.id,
      local_body_name: name,
      priority_order: idx + 1,
    }));
    const { error: palikaErr } = await sb.from('transfer_desired_palikas').insert(palikaRows);
    if (palikaErr) throw palikaErr;

    await runReciprocalMatchAlerts(
      sb,
      created as DbTransferRequestRow,
      desiredPalikas,
      req.authUser!.uid
    );
    broadcastEvent({ type: 'transfers_updated' });

    res.status(201).json({ id: created.id });
  } catch {
    res.status(500).json({ error: 'Unable to save transfer request' });
  }
});

// Update transfer request (owner only)
apiRouter.patch('/transfer/requests/:id', requireAuth, async (req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;
  const id = String(req.params.id || '');
  if (!isUuid(id)) {
    res.status(400).json({ error: 'Invalid request ID' });
    return;
  }

  try {
    const userRow = await ensureUserRow(sb, req.authUser!);
    const body = req.body || {};
    const level = clip(body.level, 40);
    const rank = clip(body.rank, 40);
    const desiredPalikas = sanitizePalikaList(body.desiredLocalBodies);

    if (!VALID_LEVELS.has(level) || !VALID_RANKS.has(rank) || desiredPalikas.length === 0) {
      res.status(400).json({ error: 'Invalid transfer request fields' });
      return;
    }

    const nextStatus = body.status === 'paused' ? 'paused' : 'active';
    const { data: updated, error: updErr } = await sb
      .from('transfer_requests')
      .update({
        teacher_name: clip(body.teacherName, 120),
        phone: sanitizePhone(body.phone),
        show_phone_publicly: body.showPhonePublicly !== false,
        level,
        rank,
        subject: clip(body.subject, 80),
        current_province_no: clampProvince(body.currentProvinceNo),
        current_district: clip(body.currentDistrict, 60),
        current_local_body: clip(body.currentLocalBody, 120),
        current_ward_no: sanitizeWard(body.currentWardNo),
        current_school_name: clip(body.currentSchoolName, 160),
        desired_province_no: clampProvince(body.desiredProvinceNo),
        desired_district: clip(body.desiredDistrict, 60),
        desired_ward_no: sanitizeWard(body.desiredWardNo),
        desired_school_name: clip(body.desiredSchoolName, 160),
        notes: clip(body.notes, 600),
        status: nextStatus,
      })
      .eq('id', id)
      .eq('user_id', userRow.id)
      .select('*')
      .maybeSingle();

    if (updErr) throw updErr;
    if (!updated) {
      res.status(404).json({ error: 'Request not found' });
      return;
    }

    await sb.from('transfer_desired_palikas').delete().eq('request_id', id);
    await sb.from('transfer_desired_palikas').insert(
      desiredPalikas.map((name, idx) => ({
        request_id: id,
        local_body_name: name,
        priority_order: idx + 1,
      }))
    );

    if (nextStatus === 'active') {
      await runReciprocalMatchAlerts(
        sb,
        updated as DbTransferRequestRow,
        desiredPalikas,
        req.authUser!.uid
      );
    }
    broadcastEvent({ type: 'transfers_updated' });
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: 'Unable to update transfer request' });
  }
});

apiRouter.patch('/transfer/requests/:id/status', requireAuth, async (req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;
  const id = String(req.params.id || '');
  if (!isUuid(id)) {
    res.status(400).json({ error: 'Invalid request ID' });
    return;
  }

  try {
    const userRow = await ensureUserRow(sb, req.authUser!);
    const nextStatus = req.body?.status === 'paused' ? 'paused' : 'active';
    const { data, error } = await sb
      .from('transfer_requests')
      .update({ status: nextStatus })
      .eq('id', id)
      .eq('user_id', userRow.id)
      .select('*')
      .maybeSingle();

    if (error) throw error;
    if (!data) {
      res.status(404).json({ error: 'Request not found' });
      return;
    }
    broadcastEvent({ type: 'transfers_updated' });
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: 'Unable to change request status' });
  }
});

apiRouter.delete('/transfer/requests/:id', requireAuth, async (req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;
  const id = String(req.params.id || '');
  if (!isUuid(id)) {
    res.status(400).json({ error: 'Invalid request ID' });
    return;
  }

  try {
    const userRow = await ensureUserRow(sb, req.authUser!);
    const { error } = await sb
      .from('transfer_requests')
      .delete()
      .eq('id', id)
      .eq('user_id', userRow.id);

    if (error) throw error;
    broadcastEvent({ type: 'transfers_updated' });
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: 'Unable to delete transfer request' });
  }
});

// Two-party connections & 6-step process tracker
apiRouter.get('/transfer/connections', requireAuth, async (req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;

  try {
    const userRow = await ensureUserRow(sb, req.authUser!);
    const { data: rows, error } = await sb
      .from('transfer_connections')
      .select(
        '*, sender:users!transfer_connections_sender_id_fkey(auth_uid), receiver:users!transfer_connections_receiver_id_fkey(auth_uid), sender_req:transfer_requests!transfer_connections_sender_request_id_fkey(teacher_name,phone,show_phone_publicly,current_district,current_local_body,level,subject), receiver_req:transfer_requests!transfer_connections_receiver_request_id_fkey(teacher_name,phone,show_phone_publicly,current_district,current_local_body,level,subject), transfer_process_steps(step_code,completed)'
      )
      .or(`sender_id.eq.${userRow.id},receiver_id.eq.${userRow.id}`)
      .order('updated_at', { ascending: false })
      .limit(100);

    if (error) throw error;

    const connections = (rows || []).map((c: Record<string, unknown>) => {
      const sender = (Array.isArray(c.sender) ? c.sender[0] : c.sender) as { auth_uid?: string } | null;
      const receiver = (Array.isArray(c.receiver) ? c.receiver[0] : c.receiver) as { auth_uid?: string } | null;
      const sReq = (Array.isArray(c.sender_req) ? c.sender_req[0] : c.sender_req) as Record<string, unknown> | null;
      const rReq = (Array.isArray(c.receiver_req) ? c.receiver_req[0] : c.receiver_req) as Record<string, unknown> | null;
      const steps = Array.isArray(c.transfer_process_steps) ? c.transfer_process_steps : [];
      const unlocked = c.status === 'accepted' || c.status === 'completed';

      const sPalika = sReq?.current_local_body ? ` — ${sReq.current_local_body}` : '';
      const rPalika = rReq?.current_local_body ? ` — ${rReq.current_local_body}` : '';

      const canSeeSenderPhone =
        sender?.auth_uid === req.authUser!.uid || unlocked || sReq?.show_phone_publicly === true;
      const canSeeReceiverPhone =
        receiver?.auth_uid === req.authUser!.uid || unlocked || rReq?.show_phone_publicly === true;

      return {
        id: c.id,
        senderId: sender?.auth_uid || '',
        senderName: String(sReq?.teacher_name || ''),
        senderPhone: canSeeSenderPhone ? String(sReq?.phone || '') : '',
        senderRequestId: c.sender_request_id,
        senderLocation: `${sReq?.current_district || ''}${sPalika}`,
        receiverId: receiver?.auth_uid || '',
        receiverName: String(rReq?.teacher_name || ''),
        receiverPhone: canSeeReceiverPhone ? String(rReq?.phone || '') : '',
        receiverRequestId: c.receiver_request_id,
        receiverLocation: `${rReq?.current_district || ''}${rPalika}`,
        matchType: c.match_type,
        level: String(sReq?.level || ''),
        subject: String(sReq?.subject || ''),
        message: String(c.message || ''),
        status: c.status,
        completedSteps: steps
          .filter((s: { completed?: boolean }) => s.completed)
          .map((s: { step_code: string }) => s.step_code),
        createdAtMs: Date.parse(String(c.created_at || '')) || Date.now(),
        updatedAtMs: Date.parse(String(c.updated_at || '')) || Date.now(),
      };
    });

    res.json({ connections });
  } catch {
    res.status(500).json({ error: 'Unable to load connections' });
  }
});

apiRouter.post('/transfer/connections', requireAuth, async (req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;

  try {
    const userRow = await ensureUserRow(sb, req.authUser!);
    const myRequestId = clip(req.body?.myRequestId, 64);
    const partnerRequestId = clip(req.body?.partnerRequestId, 64);
    const matchType = req.body?.matchType === 'exact' ? 'exact' : 'district';
    const message = clip(req.body?.message, 400);

    if (!isUuid(myRequestId) || !isUuid(partnerRequestId) || myRequestId === partnerRequestId) {
      res.status(400).json({ error: 'Invalid transfer request pair' });
      return;
    }

    const [{ data: myReq }, { data: partnerReq }] = await Promise.all([
      sb
        .from('transfer_requests')
        .select('id, user_id, teacher_name, status')
        .eq('id', myRequestId)
        .eq('user_id', userRow.id)
        .maybeSingle(),
      sb
        .from('transfer_requests')
        .select('id, user_id, status, users(auth_uid)')
        .eq('id', partnerRequestId)
        .maybeSingle(),
    ]);

    if (!myReq || !partnerReq || myReq.status !== 'active' || partnerReq.status !== 'active') {
      res.status(400).json({ error: 'Both requests must be active to connect' });
      return;
    }
    if (partnerReq.user_id === userRow.id) {
      res.status(400).json({ error: 'Cannot connect two requests from the same account' });
      return;
    }

    const pairKey = [myRequestId, partnerRequestId].sort().join('__');
    const { data: conn, error: insErr } = await sb
      .from('transfer_connections')
      .upsert(
        {
          pair_key: pairKey,
          sender_id: userRow.id,
          sender_request_id: myRequestId,
          receiver_id: partnerReq.user_id,
          receiver_request_id: partnerRequestId,
          match_type: matchType,
          message,
          status: 'pending',
        },
        { onConflict: 'pair_key', ignoreDuplicates: true }
      )
      .select('*')
      .maybeSingle();

    if (insErr) throw insErr;

    const partnerAuthUid = getAuthUidFromRel(partnerReq.users as DbTransferRequestRow['users']);
    if (conn) {
      await createAndPushNotification(sb, partnerReq.user_id, partnerAuthUid, {
        kind: 'incoming_connection',
        title: `नयाँ सम्पर्क प्रस्ताव: ${myReq.teacher_name}`,
        body: message || 'स्वीकार गरेपछि ६-चरण प्रक्रिया ट्र्याकर खुल्नेछ।',
        targetTab: 'process',
        relatedId: conn.id,
      });
    }
    emitToUser(partnerAuthUid, { type: 'connections_updated' });
    emitToUser(req.authUser!.uid, { type: 'connections_updated' });

    res.status(201).json({ id: conn?.id || null });
  } catch {
    res.status(500).json({ error: 'Unable to send connection request' });
  }
});

apiRouter.patch(
  '/transfer/connections/:id/respond',
  requireAuth,
  async (req: Request, res: Response) => {
    const sb = ensureSupabase(res);
    if (!sb) return;
    const id = String(req.params.id || '');
    const decision = req.body?.decision === 'accepted' ? 'accepted' : 'declined';
    if (!isUuid(id)) {
      res.status(400).json({ error: 'Invalid connection ID' });
      return;
    }

    try {
      const userRow = await ensureUserRow(sb, req.authUser!);
      const { data: conn, error } = await sb
        .from('transfer_connections')
        .update({ status: decision })
        .eq('id', id)
        .eq('receiver_id', userRow.id)
        .eq('status', 'pending')
        .select('*, sender:users!transfer_connections_sender_id_fkey(auth_uid)')
        .maybeSingle();

      if (error) throw error;
      if (!conn) {
        res.status(404).json({ error: 'Pending connection not found' });
        return;
      }

      const senderObj = (Array.isArray(conn.sender) ? conn.sender[0] : conn.sender) as { auth_uid?: string } | null;
      const senderAuthUid = senderObj?.auth_uid || '';
      await createAndPushNotification(sb, conn.sender_id, senderAuthUid, {
        kind: decision === 'accepted' ? 'connection_accepted' : 'connection_declined',
        title:
          decision === 'accepted'
            ? 'तपाईंको पारस्परिक सरुवा प्रस्ताव स्वीकार भयो!'
            : 'तपाईंको सरुवा प्रस्ताव अस्वीकार गरियो।',
        body:
          decision === 'accepted'
            ? 'अब दुवै शिक्षकका लागि ६-चरणको साझा ट्र्याकर खुलेको छ।'
            : 'तपाईं अन्य मिल्दो जोडीसँग सम्पर्क गर्न सक्नुहुन्छ।',
        targetTab: decision === 'accepted' ? 'process' : 'matches',
        relatedId: conn.id,
      });

      emitToUser(senderAuthUid, { type: 'connections_updated' });
      emitToUser(req.authUser!.uid, { type: 'connections_updated' });
      res.json({ ok: true });
    } catch {
      res.status(500).json({ error: 'Unable to update connection' });
    }
  }
);

apiRouter.patch(
  '/transfer/connections/:id/steps',
  requireAuth,
  async (req: Request, res: Response) => {
    const sb = ensureSupabase(res);
    if (!sb) return;
    const id = String(req.params.id || '');
    if (!isUuid(id)) {
      res.status(400).json({ error: 'Invalid connection ID' });
      return;
    }

    try {
      const userRow = await ensureUserRow(sb, req.authUser!);
      const { data: conn } = await sb
        .from('transfer_connections')
        .select('id, sender_id, receiver_id, sender_request_id, receiver_request_id, status, sender:users!transfer_connections_sender_id_fkey(auth_uid), receiver:users!transfer_connections_receiver_id_fkey(auth_uid)')
        .eq('id', id)
        .or(`sender_id.eq.${userRow.id},receiver_id.eq.${userRow.id}`)
        .maybeSingle();

      if (!conn || conn.status !== 'accepted') {
        res.status(404).json({ error: 'Accepted connection not found' });
        return;
      }

      const incomingSteps = Array.isArray(req.body?.completedSteps)
        ? Array.from(
            new Set(
              req.body.completedSteps.filter((s: unknown): s is string => typeof s === 'string' && VALID_STEPS.has(s))
            )
          )
        : [];
      const markCompleted = Boolean(req.body?.markCompleted);
      const completedSet = new Set(incomingSteps);
      const nowIso = new Date().toISOString();

      await sb.from('transfer_process_steps').upsert(
        Array.from(VALID_STEPS).map((stepCode) => ({
          connection_id: id,
          step_code: stepCode,
          completed: markCompleted ? true : completedSet.has(stepCode),
          completed_by: userRow.id,
          completed_at: markCompleted || completedSet.has(stepCode) ? nowIso : null,
        })),
        { onConflict: 'connection_id,step_code' }
      );

      if (markCompleted) {
        await sb.from('transfer_connections').update({ status: 'completed' }).eq('id', id);
        await sb
          .from('transfer_requests')
          .update({ status: 'paused' })
          .eq('id', conn.sender_id === userRow.id ? conn.sender_request_id : conn.receiver_request_id)
          .eq('user_id', userRow.id);
      }

      const senderObj = (Array.isArray(conn.sender) ? conn.sender[0] : conn.sender) as { auth_uid?: string } | null;
      const receiverObj = (Array.isArray(conn.receiver) ? conn.receiver[0] : conn.receiver) as { auth_uid?: string } | null;
      if (senderObj?.auth_uid) emitToUser(senderObj.auth_uid, { type: 'connections_updated' });
      if (receiverObj?.auth_uid) emitToUser(receiverObj.auth_uid, { type: 'connections_updated' });
      res.json({ ok: true });
    } catch {
      res.status(500).json({ error: 'Unable to update process steps' });
    }
  }
);

apiRouter.delete('/transfer/connections/:id', requireAuth, async (req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;
  const id = String(req.params.id || '');
  if (!isUuid(id)) {
    res.status(400).json({ error: 'Invalid connection ID' });
    return;
  }

  try {
    const userRow = await ensureUserRow(sb, req.authUser!);
    await sb
      .from('transfer_connections')
      .delete()
      .eq('id', id)
      .eq('sender_id', userRow.id)
      .in('status', ['pending', 'declined']);

    emitToUser(req.authUser!.uid, { type: 'connections_updated' });
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: 'Unable to remove connection' });
  }
});

// Persistent notifications inbox
apiRouter.get('/notifications', requireAuth, async (req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;

  try {
    const userRow = await ensureUserRow(sb, req.authUser!);
    const { data, error } = await sb
      .from('notifications')
      .select('*')
      .eq('user_id', userRow.id)
      .order('created_at', { ascending: false })
      .limit(40);

    if (error) throw error;
    res.json({
      notifications: (data || []).map((n) => ({
        id: n.id,
        kind: n.kind,
        title: n.title,
        body: n.body,
        targetTab: n.target_tab,
        isRead: n.is_read,
        createdAtMs: Date.parse(n.created_at) || Date.now(),
      })),
    });
  } catch {
    res.status(500).json({ error: 'Unable to load notifications' });
  }
});

apiRouter.patch('/notifications/:id/read', requireAuth, async (req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;
  const id = String(req.params.id || '');
  if (!isUuid(id)) {
    res.status(400).json({ error: 'Invalid notification ID' });
    return;
  }

  try {
    const userRow = await ensureUserRow(sb, req.authUser!);
    await sb
      .from('notifications')
      .update({ is_read: true, read_at: new Date().toISOString() })
      .eq('id', id)
      .eq('user_id', userRow.id);
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: 'Unable to mark notification read' });
  }
});

apiRouter.post('/notifications/read-all', requireAuth, async (req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;

  try {
    const userRow = await ensureUserRow(sb, req.authUser!);
    await sb
      .from('notifications')
      .update({ is_read: true, read_at: new Date().toISOString() })
      .eq('user_id', userRow.id)
      .eq('is_read', false);
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: 'Unable to mark notifications read' });
  }
});

// Safe idempotent import for moving a user's existing Firestore requests into Supabase
apiRouter.post('/migrate/firestore-import', requireAuth, async (req: Request, res: Response) => {
  const sb = ensureSupabase(res);
  if (!sb) return;

  try {
    const userRow = await ensureUserRow(sb, req.authUser!);
    const requests = Array.isArray(req.body?.requests) ? req.body.requests.slice(0, 25) : [];
    let imported = 0;

    for (const r of requests) {
      const legacyId = clip(r.id, 128);
      const level = clip(r.level, 40);
      const rank = clip(r.rank, 40);
      if (!legacyId || !VALID_LEVELS.has(level) || !VALID_RANKS.has(rank)) continue;

      const { data: row, error } = await sb
        .from('transfer_requests')
        .upsert(
          {
            legacy_id: legacyId,
            user_id: userRow.id,
            teacher_name: clip(r.teacherName, 120) || userRow.name,
            phone: sanitizePhone(r.phone),
            show_phone_publicly: r.showPhonePublicly !== false,
            level,
            rank,
            subject: clip(r.subject, 80) || 'सामान्य (सबै विषय)',
            current_province_no: clampProvince(r.currentProvinceNo),
            current_district: clip(r.currentDistrict, 60) || 'काठमाडौँ',
            current_local_body: clip(r.currentLocalBody, 120),
            current_ward_no: sanitizeWard(r.currentWardNo),
            current_school_name: clip(r.currentSchoolName, 160),
            desired_province_no: clampProvince(r.desiredProvinceNo),
            desired_district: clip(r.desiredDistrict, 60) || 'काठमाडौँ',
            desired_ward_no: sanitizeWard(r.desiredWardNo),
            desired_school_name: clip(r.desiredSchoolName, 160),
            notes: clip(r.notes, 600),
            status: r.status === 'paused' ? 'paused' : 'active',
            created_date: /^\d{4}-\d{2}-\d{2}$/.test(String(r.createdAt || ''))
              ? String(r.createdAt)
              : new Date().toISOString().slice(0, 10),
          },
          { onConflict: 'legacy_id' }
        )
        .select('id')
        .single();

      if (error || !row) continue;

      const palikas = sanitizePalikaList(
        Array.isArray(r.desiredLocalBodies) && r.desiredLocalBodies.length > 0
          ? r.desiredLocalBodies
          : r.desiredLocalBody
          ? [r.desiredLocalBody]
          : []
      );
      if (palikas.length > 0) {
        await sb.from('transfer_desired_palikas').delete().eq('request_id', row.id);
        await sb.from('transfer_desired_palikas').insert(
          palikas.map((name, idx) => ({
            request_id: row.id,
            local_body_name: name,
            priority_order: idx + 1,
          }))
        );
      }
      imported += 1;
    }

    res.json({ imported });
  } catch {
    res.status(500).json({ error: 'Migration import failed' });
  }
});
