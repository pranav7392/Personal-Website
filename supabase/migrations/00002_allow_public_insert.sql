-- Fix Row-Level Security policy for `inquiries` to allow anonymous (anon) inserts

-- Ensure RLS is enabled
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Remove any existing policy with the same name
DROP POLICY IF EXISTS "Allow public insert" ON public.inquiries;

-- Create a policy that allows inserts when the request is from the anon role
-- This checks the auth role explicitly for clarity and safety
CREATE POLICY "Allow public insert" ON public.inquiries
  FOR INSERT
  USING (auth.role() = 'anon')
  WITH CHECK (auth.role() = 'anon');

-- (Optional) If you'd rather allow inserts from anyone, use the following instead:
-- CREATE POLICY "Allow public insert (open)" ON public.inquiries
--   FOR INSERT
--   USING (true)
--   WITH CHECK (true);
