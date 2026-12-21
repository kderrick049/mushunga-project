CREATE TABLE public.site_settings(
  key text PRIMARY KEY CHECK (key ~ '^(theme|layout:[a-z]{2,20})$'),
  value jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.site_settings TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.site_settings TO authenticated;
GRANT ALL ON public.site_settings TO service_role;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY site_settings_public ON public.site_settings FOR SELECT TO anon USING (true);
CREATE POLICY site_settings_read ON public.site_settings FOR SELECT TO authenticated USING (true);
CREATE POLICY site_settings_insert ON public.site_settings FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()),'admin')));
CREATE POLICY site_settings_update ON public.site_settings FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()),'admin'))) WITH CHECK ((select public.has_role((select auth.uid()),'admin')));
CREATE POLICY site_settings_delete ON public.site_settings FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()),'admin')));