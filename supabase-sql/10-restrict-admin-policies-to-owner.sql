-- ============================================
-- FIX: Restrict admin write access to the site owner only
-- ============================================
-- The original policies in 09-create-admin-policies.sql and
-- FIX-GALLERY-POLICIES.sql grant INSERT/UPDATE/DELETE to ANY
-- authenticated Supabase user (auth.role() = 'authenticated').
-- Since the Supabase URL + anon key are public (shipped in the
-- client bundle), anyone who can sign up for an account on this
-- Supabase project (the default setting) would get full write
-- access to all content.
--
-- This script re-scopes every "manage" policy to the single
-- admin account, identified by email. Run this once in the
-- Supabase SQL editor.

-- Drop the old, overly-broad policies
DROP POLICY IF EXISTS "Authenticated users can manage projects" ON projects;
DROP POLICY IF EXISTS "Authenticated users can manage project images" ON project_images;
DROP POLICY IF EXISTS "Authenticated users can manage tags" ON tags;
DROP POLICY IF EXISTS "Authenticated users can manage project tags" ON project_tags;
DROP POLICY IF EXISTS "Authenticated users can manage testimonials" ON testimonials;
DROP POLICY IF EXISTS "Authenticated users can manage gallery" ON gallery_images;
DROP POLICY IF EXISTS "Authenticated users can insert gallery images" ON gallery_images;
DROP POLICY IF EXISTS "Authenticated users can update gallery images" ON gallery_images;
DROP POLICY IF EXISTS "Authenticated users can delete gallery images" ON gallery_images;

-- Recreate them scoped to the owner's email
CREATE POLICY "Owner can manage projects"
ON projects FOR ALL
USING ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com')
WITH CHECK ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com');

CREATE POLICY "Owner can manage project images"
ON project_images FOR ALL
USING ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com')
WITH CHECK ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com');

CREATE POLICY "Owner can manage tags"
ON tags FOR ALL
USING ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com')
WITH CHECK ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com');

CREATE POLICY "Owner can manage project tags"
ON project_tags FOR ALL
USING ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com')
WITH CHECK ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com');

CREATE POLICY "Owner can manage testimonials"
ON testimonials FOR ALL
USING ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com')
WITH CHECK ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com');

-- gallery_images: recreate as a single ALL policy (replaces the four
-- split policies from FIX-GALLERY-POLICIES.sql) plus the public read
CREATE POLICY "Owner can manage gallery images"
ON gallery_images FOR ALL
USING ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com')
WITH CHECK ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com');

-- Sanity check: confirm only the intended policies remain.
-- Run this after the script and verify no "authenticated"-only
-- write policy is left on any table.
-- SELECT schemaname, tablename, policyname, cmd, qual
-- FROM pg_policies
-- WHERE schemaname = 'public'
-- ORDER BY tablename, policyname;

-- ============================================
-- IMPORTANT MANUAL STEP (not doable from SQL):
-- ============================================
-- Go to Supabase Dashboard -> Authentication -> Providers -> Email
-- and disable "Allow new users to sign up". There is currently no
-- signup UI in this app, but anyone can still call the Auth REST
-- API directly with the public anon key to create an account.
-- Disabling signups closes that path entirely; the email-scoped
-- policies above are the backstop in case it's ever re-enabled.
