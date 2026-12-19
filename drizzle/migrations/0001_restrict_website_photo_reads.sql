DROP POLICY IF EXISTS "website_photos_read" ON storage.objects;
DROP POLICY IF EXISTS "website_photos_read_authenticated" ON storage.objects;

CREATE POLICY "website_photos_read_admin" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'website-photos' AND (SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));