-- ============================================
-- STEP 9: Create Admin Policies
-- ============================================
-- These policies allow the SITE OWNER (identified by email) to
-- manage content. Deliberately NOT "any authenticated user" --
-- the Supabase anon key is public by design, so scoping these to
-- auth.role() = 'authenticated' would let anyone who can sign up
-- for this Supabase project manage and delete all content.

-- Allow the owner to do EVERYTHING with projects
CREATE POLICY "Owner can manage projects"
ON projects FOR ALL
USING ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com')
WITH CHECK ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com');

-- Allow the owner to do EVERYTHING with project images
CREATE POLICY "Owner can manage project images"
ON project_images FOR ALL
USING ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com')
WITH CHECK ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com');

-- If you created tags tables, allow the owner to manage them
CREATE POLICY "Owner can manage tags"
ON tags FOR ALL
USING ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com')
WITH CHECK ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com');

CREATE POLICY "Owner can manage project tags"
ON project_tags FOR ALL
USING ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com')
WITH CHECK ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com');

-- If you created testimonials table, allow the owner to manage them
CREATE POLICY "Owner can manage testimonials"
ON testimonials FOR ALL
USING ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com')
WITH CHECK ((auth.jwt() ->> 'email') = 'biggathanlyf@gmail.com');

-- Now you can add/edit/delete projects when logged in as the
-- owner account above. Also disable public sign-ups in Supabase
-- Dashboard -> Authentication -> Providers -> Email.
