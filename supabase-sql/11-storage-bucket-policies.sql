-- ============================================
-- STEP 11: Storage Bucket Policies for portfolio-images
-- ============================================
-- The app uploads to a bucket called "portfolio-images" (see
-- AddProject.jsx and useGallery.js) but no policy for it has ever
-- been defined here. If that bucket was created as "Public" in
-- the Supabase dashboard with no RLS policies added, Supabase's
-- default behavior still requires explicit policies on
-- storage.objects for INSERT/UPDATE/DELETE -- but a bucket marked
-- public with no policies can sometimes be left wide open to
-- anonymous uploads depending on how it was configured. Run this
-- to make the rule explicit and consistent with the table
-- policies: anyone can view, only the owner can write.

-- Public can view/download anything in the bucket (needed so
-- visitors can see project and gallery images)
CREATE POLICY "Public can view portfolio images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'portfolio-images');

-- Only the owner can upload new files
CREATE POLICY "Owner can upload portfolio images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'portfolio-images'
  AND (auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com'
);

-- Only the owner can replace/move files
CREATE POLICY "Owner can update portfolio images"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'portfolio-images'
  AND (auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com'
)
WITH CHECK (
  bucket_id = 'portfolio-images'
  AND (auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com'
);

-- Only the owner can delete files
CREATE POLICY "Owner can delete portfolio images"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'portfolio-images'
  AND (auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com'
);

-- Note: if the bucket already has conflicting policies from when
-- it was first created in the dashboard, drop them first:
-- SELECT policyname FROM pg_policies WHERE tablename = 'objects' AND schemaname = 'storage';
-- DROP POLICY IF EXISTS "<existing policy name>" ON storage.objects;
