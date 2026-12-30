-- ============================================================================
-- SikshakHub — Production Supabase (PostgreSQL) Schema
-- Run this entire script ONCE inside Supabase Dashboard -> SQL Editor.
--
-- Security Model:
--   • Row-Level Security (RLS) is ENABLED on every table with zero public
--     policies (default-deny). All browser reads/writes pass through the
--     verified Express backend using SUPABASE_SERVICE_ROLE_KEY + Firebase Auth
--     ID token verification.
--   • Public landing-page search reads ONLY the anonymized view
--     `public_transfer_routes` (zero names, phones, emails, schools, or UIDs).
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- Shared trigger helper to keep `updated_at` accurate on every update
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- 1. SCHOOLS (Normalized master directory for future growth & zero typos)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.schools (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_code     TEXT UNIQUE,
  name            TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 160),
  province_no     SMALLINT NOT NULL CHECK (province_no BETWEEN 1 AND 7),
  district        TEXT NOT NULL CHECK (char_length(district) BETWEEN 1 AND 60),
  local_body      TEXT NOT NULL CHECK (char_length(local_body) BETWEEN 1 AND 120),
  ward_no         SMALLINT CHECK (ward_no IS NULL OR (ward_no BETWEEN 1 AND 35)),
  school_type     TEXT CHECK (school_type IS NULL OR school_type IN ('community', 'institutional', 'other')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_schools_location
  ON public.schools (district, local_body, name);

DROP TRIGGER IF EXISTS trg_schools_updated_at ON public.schools;
CREATE TRIGGER trg_schools_updated_at
  BEFORE UPDATE ON public.schools
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 2. USERS (Core profile mapped to Firebase Auth Google/Facebook UID)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.users (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_uid             TEXT NOT NULL UNIQUE CHECK (char_length(auth_uid) BETWEEN 1 AND 128),
  name                 TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  email                TEXT CHECK (email IS NULL OR char_length(email) <= 160),
  phone                TEXT DEFAULT '' CHECK (char_length(phone) <= 20),
  role                 TEXT NOT NULL DEFAULT 'educator' CHECK (role IN ('educator', 'student', 'institute')),
  category             TEXT CHECK (category IS NULL OR category IN ('tsc_aspirant', 'gov_teacher', 'private_teacher', 'student', 'school', 'admin')),
  title                TEXT NOT NULL DEFAULT '' CHECK (char_length(title) <= 120),
  institution          TEXT NOT NULL DEFAULT '' CHECK (char_length(institution) <= 160),
  district             TEXT DEFAULT '' CHECK (char_length(district) <= 80),
  teaching_level       TEXT DEFAULT '' CHECK (char_length(teaching_level) <= 80),
  subjects             TEXT[] NOT NULL DEFAULT '{}' CHECK (cardinality(subjects) <= 10),
  avatar_url           TEXT DEFAULT '' CHECK (char_length(avatar_url) <= 500),
  joined_date          TEXT NOT NULL DEFAULT '',
  onboarding_completed BOOLEAN NOT NULL DEFAULT FALSE,
  provider             TEXT NOT NULL DEFAULT 'google.com' CHECK (provider IN ('google.com', 'facebook.com', 'password')),
  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_district_role
  ON public.users (district, role);

DROP TRIGGER IF EXISTS trg_users_updated_at ON public.users;
CREATE TRIGGER trg_users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. TEACHER PROFILES (1-to-1 educator metadata for future growth)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.teacher_profiles (
  user_id          UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
  school_id        UUID REFERENCES public.schools(id) ON DELETE SET NULL,
  license_number   TEXT CHECK (license_number IS NULL OR char_length(license_number) <= 60),
  employment_type  TEXT CHECK (employment_type IS NULL OR employment_type IN ('permanent', 'temporary', 'relief', 'private', 'aspirant')),
  teaching_level   TEXT CHECK (teaching_level IS NULL OR teaching_level IN ('प्राथमिक तह', 'निम्न माध्यमिक तह', 'माध्यमिक तह')),
  rank_class       TEXT CHECK (rank_class IS NULL OR rank_class IN ('प्रथम श्रेणी', 'द्वितीय श्रेणी', 'तृतीय श्रेणी')),
  primary_subject  TEXT CHECK (primary_subject IS NULL OR char_length(primary_subject) <= 80),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_teacher_profiles_updated_at ON public.teacher_profiles;
CREATE TRIGGER trg_teacher_profiles_updated_at
  BEFORE UPDATE ON public.teacher_profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 4. STUDENT PROFILES (1-to-1 student metadata — strictly isolated PII)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.student_profiles (
  user_id        UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
  school_id      UUID REFERENCES public.schools(id) ON DELETE SET NULL,
  grade_level    TEXT CHECK (grade_level IS NULL OR char_length(grade_level) <= 40),
  stream         TEXT CHECK (stream IS NULL OR char_length(stream) <= 60),
  target_exam    TEXT CHECK (target_exam IS NULL OR char_length(target_exam) <= 80),
  guardian_phone TEXT CHECK (guardian_phone IS NULL OR char_length(guardian_phone) <= 20),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_student_profiles_updated_at ON public.student_profiles;
CREATE TRIGGER trg_student_profiles_updated_at
  BEFORE UPDATE ON public.student_profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 5. MUTUAL TRANSFER REQUESTS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.transfer_requests (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  legacy_id            TEXT UNIQUE,
  user_id              UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  teacher_name         TEXT NOT NULL CHECK (char_length(teacher_name) BETWEEN 1 AND 120),
  phone                TEXT NOT NULL DEFAULT '' CHECK (char_length(phone) <= 20),
  show_phone_publicly  BOOLEAN NOT NULL DEFAULT TRUE,
  level                TEXT NOT NULL CHECK (level IN ('प्राथमिक तह', 'निम्न माध्यमिक तह', 'माध्यमिक तह')),
  rank                 TEXT NOT NULL CHECK (rank IN ('प्रथम श्रेणी', 'द्वितीय श्रेणी', 'तृतीय श्रेणी')),
  subject              TEXT NOT NULL CHECK (char_length(subject) BETWEEN 1 AND 80),
  current_province_no  SMALLINT NOT NULL CHECK (current_province_no BETWEEN 1 AND 7),
  current_district     TEXT NOT NULL CHECK (char_length(current_district) BETWEEN 1 AND 60),
  current_local_body   TEXT NOT NULL DEFAULT '' CHECK (char_length(current_local_body) <= 120),
  current_ward_no      TEXT NOT NULL DEFAULT '' CHECK (char_length(current_ward_no) <= 4),
  current_school_name  TEXT NOT NULL DEFAULT '' CHECK (char_length(current_school_name) <= 160),
  desired_province_no  SMALLINT NOT NULL CHECK (desired_province_no BETWEEN 1 AND 7),
  desired_district     TEXT NOT NULL CHECK (char_length(desired_district) BETWEEN 1 AND 60),
  desired_ward_no      TEXT NOT NULL DEFAULT '' CHECK (char_length(desired_ward_no) <= 4),
  desired_school_name  TEXT NOT NULL DEFAULT '' CHECK (char_length(desired_school_name) <= 160),
  notes                TEXT NOT NULL DEFAULT '' CHECK (char_length(notes) <= 600),
  status               TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused', 'completed')),
  created_date         DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Fast reciprocal match index for 100k+ teacher listings
CREATE INDEX IF NOT EXISTS idx_transfer_requests_match
  ON public.transfer_requests (level, subject, current_district, desired_district)
  WHERE status = 'active';

CREATE INDEX IF NOT EXISTS idx_transfer_requests_owner
  ON public.transfer_requests (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_transfer_requests_active_created
  ON public.transfer_requests (created_at DESC)
  WHERE status = 'active';

DROP TRIGGER IF EXISTS trg_transfer_requests_updated_at ON public.transfer_requests;
CREATE TRIGGER trg_transfer_requests_updated_at
  BEFORE UPDATE ON public.transfer_requests
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 6. PREFERRED LOCAL GOVERNMENTS (Up to 5 per request, normalized)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.transfer_desired_palikas (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id      UUID NOT NULL REFERENCES public.transfer_requests(id) ON DELETE CASCADE,
  local_body_name TEXT NOT NULL CHECK (char_length(local_body_name) BETWEEN 1 AND 120),
  priority_order  SMALLINT NOT NULL CHECK (priority_order BETWEEN 1 AND 5),
  CONSTRAINT uq_request_palika UNIQUE (request_id, local_body_name),
  CONSTRAINT uq_request_priority UNIQUE (request_id, priority_order)
);

CREATE INDEX IF NOT EXISTS idx_desired_palikas_lookup
  ON public.transfer_desired_palikas (local_body_name, request_id);

-- ----------------------------------------------------------------------------
-- 7. TRANSFER CONNECTIONS (Strict two-party handshake)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.transfer_connections (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  legacy_id            TEXT UNIQUE,
  pair_key             TEXT NOT NULL UNIQUE,
  sender_id            UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  sender_request_id    UUID NOT NULL REFERENCES public.transfer_requests(id) ON DELETE CASCADE,
  receiver_id          UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  receiver_request_id  UUID NOT NULL REFERENCES public.transfer_requests(id) ON DELETE CASCADE,
  match_type           TEXT NOT NULL CHECK (match_type IN ('exact', 'district')),
  message              TEXT NOT NULL DEFAULT '' CHECK (char_length(message) <= 400),
  status               TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'completed')),
  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_no_self_connection CHECK (sender_id <> receiver_id),
  CONSTRAINT chk_distinct_requests CHECK (sender_request_id <> receiver_request_id)
);

CREATE INDEX IF NOT EXISTS idx_connections_sender
  ON public.transfer_connections (sender_id, status, updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_connections_receiver
  ON public.transfer_connections (receiver_id, status, updated_at DESC);

DROP TRIGGER IF EXISTS trg_transfer_connections_updated_at ON public.transfer_connections;
CREATE TRIGGER trg_transfer_connections_updated_at
  BEFORE UPDATE ON public.transfer_connections
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 8. TRANSFER PROCESS STEPS (Shared 6-step audit checklist)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.transfer_process_steps (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  connection_id  UUID NOT NULL REFERENCES public.transfer_connections(id) ON DELETE CASCADE,
  step_code      TEXT NOT NULL CHECK (step_code IN ('step_1', 'step_2', 'step_3', 'step_4', 'step_5', 'step_6')),
  completed      BOOLEAN NOT NULL DEFAULT FALSE,
  completed_by   UUID REFERENCES public.users(id) ON DELETE SET NULL,
  completed_at   TIMESTAMPTZ,
  CONSTRAINT uq_connection_step UNIQUE (connection_id, step_code)
);

-- ----------------------------------------------------------------------------
-- 9. PERSISTENT NOTIFICATIONS (Real-time Bell inbox with read state)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.notifications (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  kind        TEXT NOT NULL CHECK (kind IN ('exact_match', 'district_match', 'incoming_connection', 'connection_accepted', 'connection_declined', 'step_updated', 'transfer_completed', 'system')),
  title       TEXT NOT NULL CHECK (char_length(title) BETWEEN 1 AND 180),
  body        TEXT NOT NULL DEFAULT '' CHECK (char_length(body) <= 400),
  target_tab  TEXT NOT NULL DEFAULT 'matches' CHECK (target_tab IN ('browse', 'matches', 'process', 'my', 'create')),
  related_id  TEXT,
  is_read     BOOLEAN NOT NULL DEFAULT FALSE,
  read_at     TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_notifications_inbox
  ON public.notifications (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_notifications_unread
  ON public.notifications (user_id, created_at DESC)
  WHERE is_read = FALSE;

-- Avoid duplicate alerts for the exact same event/target
CREATE UNIQUE INDEX IF NOT EXISTS uq_notifications_dedupe
  ON public.notifications (user_id, kind, related_id)
  WHERE related_id IS NOT NULL;

-- ----------------------------------------------------------------------------
-- 10. PHASE-2 READY TABLES (Leads, Blog, Subscribers, Tool Requests)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.teacher_leads (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id     UUID REFERENCES public.users(id) ON DELETE SET NULL,
  title         TEXT NOT NULL CHECK (char_length(title) BETWEEN 1 AND 180),
  category      TEXT NOT NULL CHECK (char_length(category) <= 80),
  district      TEXT NOT NULL DEFAULT '' CHECK (char_length(district) <= 60),
  level         TEXT NOT NULL DEFAULT '' CHECK (char_length(level) <= 60),
  subject       TEXT NOT NULL DEFAULT '' CHECK (char_length(subject) <= 80),
  description   TEXT NOT NULL DEFAULT '' CHECK (char_length(description) <= 1000),
  contact_phone TEXT NOT NULL DEFAULT '' CHECK (char_length(contact_phone) <= 20),
  status        TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'closed')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.lead_unlocks (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  lead_id     UUID NOT NULL REFERENCES public.teacher_leads(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_user_lead_unlock UNIQUE (user_id, lead_id)
);

CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email      TEXT NOT NULL UNIQUE CHECK (char_length(email) BETWEEN 3 AND 160),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.blog_bookmarks (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  post_slug  TEXT NOT NULL CHECK (char_length(post_slug) BETWEEN 1 AND 200),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_user_blog_bookmark UNIQUE (user_id, post_slug)
);

CREATE TABLE IF NOT EXISTS public.blog_comments (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES public.users(id) ON DELETE SET NULL,
  post_slug   TEXT NOT NULL CHECK (char_length(post_slug) BETWEEN 1 AND 200),
  author_name TEXT NOT NULL CHECK (char_length(author_name) BETWEEN 1 AND 120),
  content     TEXT NOT NULL CHECK (char_length(content) BETWEEN 1 AND 1000),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.tool_requests (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES public.users(id) ON DELETE SET NULL,
  tool_name   TEXT NOT NULL CHECK (char_length(tool_name) BETWEEN 1 AND 180),
  details     TEXT NOT NULL DEFAULT '' CHECK (char_length(details) <= 1000),
  status      TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'planned', 'completed')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 11. ANONYMIZED PUBLIC ROUTE VIEW (ZERO PII — safe for landing-page search)
-- ----------------------------------------------------------------------------
CREATE OR REPLACE VIEW public.public_transfer_routes AS
SELECT
  tr.id,
  tr.level,
  tr.rank,
  tr.subject,
  tr.current_province_no,
  tr.current_district,
  tr.current_local_body,
  tr.desired_province_no,
  tr.desired_district,
  COALESCE(
    (
      SELECT ARRAY_AGG(dp.local_body_name ORDER BY dp.priority_order)
      FROM public.transfer_desired_palikas dp
      WHERE dp.request_id = tr.id
    ),
    ARRAY[]::TEXT[]
  ) AS desired_local_bodies,
  tr.status,
  tr.created_date,
  tr.created_at
FROM public.transfer_requests tr
WHERE tr.status = 'active';

-- ----------------------------------------------------------------------------
-- 12. ROW-LEVEL SECURITY (Default Deny on ALL tables)
--     Only our Express server (using SUPABASE_SERVICE_ROLE_KEY after verifying
--     Google/Facebook login tokens) reads/writes user records.
-- ----------------------------------------------------------------------------
ALTER TABLE public.schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teacher_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transfer_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transfer_desired_palikas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transfer_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transfer_process_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teacher_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_unlocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tool_requests ENABLE ROW LEVEL SECURITY;

-- Restrict direct anon/authenticated access to the anonymized view too;
-- public landing-page requests go through GET /api/public/transfer-routes.
REVOKE ALL ON public.public_transfer_routes FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.public_transfer_routes TO service_role;
