CREATE TABLE public.admin_access_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  email text NOT NULL CHECK (char_length(email) <= 254),
  code_hash text NOT NULL,
  attempts integer NOT NULL DEFAULT 0 CHECK (attempts >= 0),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','declined')),
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  decided_at timestamptz,
  decided_by uuid
);
CREATE INDEX admin_access_requests_user_idx ON public.admin_access_requests (user_id, created_at DESC);
CREATE INDEX admin_access_requests_status_idx ON public.admin_access_requests (status, created_at DESC);
GRANT SELECT (id, user_id, email, attempts, status, created_at, expires_at, decided_at, decided_by) ON public.admin_access_requests TO authenticated;
GRANT ALL ON public.admin_access_requests TO service_role;
ALTER TABLE public.admin_access_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY admin_access_requests_read_admin ON public.admin_access_requests FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));