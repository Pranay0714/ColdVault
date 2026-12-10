BEGIN;
CREATE TABLE IF NOT EXISTS public.coldvault_workspace (
  id integer PRIMARY KEY CHECK (id = 1),
  revision bigint NOT NULL CHECK (revision >= 0),
  data jsonb NOT NULL CHECK (jsonb_typeof(data) = 'object')
);
ALTER TABLE public.coldvault_workspace ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.coldvault_workspace FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.coldvault_workspace TO service_role;
COMMIT;
