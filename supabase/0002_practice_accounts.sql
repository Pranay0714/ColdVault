BEGIN;

CREATE TABLE IF NOT EXISTS public.coldvault_practice_accounts (
  id uuid PRIMARY KEY,
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  enabled boolean NOT NULL DEFAULT true,
  access_version uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  revision bigint NOT NULL DEFAULT 0 CHECK (revision >= 0),
  data jsonb NOT NULL CHECK (jsonb_typeof(data) = 'object')
);

ALTER TABLE public.coldvault_practice_accounts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.coldvault_practice_accounts FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.coldvault_practice_accounts TO service_role;

COMMIT;
