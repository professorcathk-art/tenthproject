-- Web onboarding (mandatory short survey after first login for web flows)
-- + listing_format for opportunity type (separate from listing_kind project/roadshow)

BEGIN;

ALTER TABLE public.desks ADD COLUMN IF NOT EXISTS listing_format TEXT;

CREATE TABLE IF NOT EXISTS public.tp_web_onboarding (
  user_id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  primary_role text NOT NULL,
  affiliation text NOT NULL DEFAULT '',
  bio text NOT NULL,
  intent text NOT NULL,
  completed_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.tp_web_onboarding ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "tp_web_onboarding select own" ON public.tp_web_onboarding;
CREATE POLICY "tp_web_onboarding select own" ON public.tp_web_onboarding
  FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "tp_web_onboarding insert own" ON public.tp_web_onboarding;
CREATE POLICY "tp_web_onboarding insert own" ON public.tp_web_onboarding
  FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "tp_web_onboarding update own" ON public.tp_web_onboarding;
CREATE POLICY "tp_web_onboarding update own" ON public.tp_web_onboarding
  FOR UPDATE USING (auth.uid() = user_id);

COMMIT;
