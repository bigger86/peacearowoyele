-- ============================================
-- STEP 12: Add richer project-detail fields
-- ============================================
-- Additive only -- existing tables/rows are untouched. Needed for the
-- rebuilt project-detail page (role, statement banner, deliverables,
-- concept story, colour palette, labeled gallery images).

ALTER TABLE projects
  ADD COLUMN IF NOT EXISTS role TEXT,
  ADD COLUMN IF NOT EXISTS statement TEXT,
  ADD COLUMN IF NOT EXISTS deliverables TEXT,
  ADD COLUMN IF NOT EXISTS concept_heading TEXT,
  ADD COLUMN IF NOT EXISTS concept_body TEXT,
  ADD COLUMN IF NOT EXISTS palette JSONB DEFAULT '[]'::jsonb;

ALTER TABLE project_images
  ADD COLUMN IF NOT EXISTS section TEXT DEFAULT 'gallery' CHECK (section IN ('concept','gallery')),
  ADD COLUMN IF NOT EXISTS gallery_label TEXT;

COMMENT ON COLUMN projects.role IS 'e.g. "Brand strategy, wordmark, visual identity, art direction"';
COMMENT ON COLUMN projects.statement IS 'Big banner headline shown mid-page on the project detail view';
COMMENT ON COLUMN projects.deliverables IS 'Free-text list, e.g. "Wordmark, palette, pattern, swing tags"';
COMMENT ON COLUMN projects.concept_heading IS 'Heading for the concept/story section, e.g. "The icon & wordmark"';
COMMENT ON COLUMN projects.concept_body IS 'Body copy for the concept/story section';
COMMENT ON COLUMN projects.palette IS 'Array of {"name": "Brick", "hex": "#b5432e"} swatches';
COMMENT ON COLUMN project_images.section IS 'Which part of the project page this image belongs to';
COMMENT ON COLUMN project_images.gallery_label IS 'Short caption shown under a gallery thumbnail, e.g. "Billboard"';
