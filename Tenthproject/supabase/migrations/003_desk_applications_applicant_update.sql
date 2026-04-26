-- Allow applicants to update their own application when re-submitting (upsert / amend).
-- Without this, only founders had UPDATE on desk_applications; PostgREST upsert fails on conflict.

BEGIN;

DROP POLICY IF EXISTS "Applicants update own reopenable applications" ON public.desk_applications;
CREATE POLICY "Applicants update own reopenable applications" ON public.desk_applications
  FOR UPDATE
  USING (
    auth.uid() = applicant_id
    AND (status = 'pending' OR status = 'rejected' OR status = 'declined')
  )
  WITH CHECK (
    auth.uid() = applicant_id
    AND status = 'pending'
  );

COMMIT;
