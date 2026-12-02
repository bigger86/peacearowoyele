-- ============================================
-- FIX: Gallery Images Not Showing
-- ============================================
-- Run this if images aren't appearing on frontend

-- Drop existing policies
DROP POLICY IF EXISTS "Anyone can view gallery images" ON gallery_images;
DROP POLICY IF EXISTS "Authenticated users can manage gallery" ON gallery_images;
DROP POLICY IF EXISTS "Authenticated users can insert gallery images" ON gallery_images;
DROP POLICY IF EXISTS "Authenticated users can update gallery images" ON gallery_images;
DROP POLICY IF EXISTS "Authenticated users can delete gallery images" ON gallery_images;

-- Recreate policies with correct permissions
CREATE POLICY "Public can view all gallery images"
ON gallery_images FOR SELECT
TO public
USING (true);

-- Scoped to the owner's email, not every authenticated user --
-- the anon key is public, so "TO authenticated" alone would let
-- anyone who can sign up for this Supabase project write/delete
-- gallery images.
CREATE POLICY "Owner can manage gallery images"
ON gallery_images FOR ALL
TO authenticated
USING ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com')
WITH CHECK ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com');

-- Verify RLS is enabled
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
