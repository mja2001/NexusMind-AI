CREATE TABLE public.workflows (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL, goal text NOT NULL, result jsonb NOT NULL DEFAULT '{}'::jsonb, approved boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT, INSERT, UPDATE, DELETE ON public.workflows TO authenticated;
GRANT ALL ON public.workflows TO service_role;
ALTER TABLE public.workflows ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read own workflows" ON public.workflows FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "Create own workflows" ON public.workflows FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Update own workflows" ON public.workflows FOR UPDATE TO authenticated USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Delete own workflows" ON public.workflows FOR DELETE TO authenticated USING (user_id = (select auth.uid()));
CREATE INDEX workflows_owner_created_idx ON public.workflows (user_id, created_at desc, id);