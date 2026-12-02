-- ============================================
-- STEP 13 (optional): Seed placeholder projects
-- ============================================
-- Two fully-populated placeholder projects so every section of the
-- rebuilt site (statement banner, palette, concept story, labeled
-- gallery, next-project link) has real data to render while real
-- content is being prepared. All images are from placehold.co
-- (a placeholder-image service meant for exactly this) -- swap the
-- image_url values for real photos whenever they're ready.

INSERT INTO projects (
  title, slug, description, client_name, project_type, year, featured,
  display_order, status, role, statement, deliverables,
  concept_heading, concept_body, palette, thumbnail_url
) VALUES (
  'Riverside Coffee Co.',
  'riverside-coffee-co',
  'Riverside roasts small batches of single-origin coffee and wanted a identity warm enough for a cafe counter and sturdy enough for a shipping box. The mark had to read instantly at thumbnail size and still feel hand-made up close.',
  'Riverside Coffee Co.',
  'Brand Identity',
  2026,
  true,
  1,
  'published',
  'Brand strategy, wordmark, packaging, art direction',
  'Warm by design.',
  'Wordmark, packaging system, cup sleeves, signage, social templates',
  'The wave mark',
  'The mark is built from a single curved stroke, standing in for the river the farm sits beside and the steam off a fresh cup. It works as a one-colour stamp on kraft board and as a full-colour lockup on signage.',
  '[{"name":"Roast","hex":"#6b3f2a"},{"name":"Cream","hex":"#f3e6d3"},{"name":"Moss","hex":"#4a5d3a"},{"name":"Rust","hex":"#b5542e"}]'::jsonb,
  'https://placehold.co/800x600/6b3f2a/f3e6d3?text=Riverside+Coffee'
), (
  'North & Pine Studio',
  'north-and-pine-studio',
  'North & Pine is a small architecture studio that wanted a visual identity as restrained as the buildings they design. The brief was simple: one typeface, one mark, no decoration that doesn''t earn its place.',
  'North & Pine Studio',
  'Visual Strategy',
  2025,
  true,
  2,
  'published',
  'Brand strategy, wordmark, visual identity, stationery',
  'Quiet, on purpose.',
  'Wordmark, letterhead, business cards, presentation covers, signage',
  'The N mark',
  'The N is drawn from two overlapping roof lines, a nod to the studio''s focus on pitched-roof residential work. It sits comfortably alone as a favicon or stamped into a cover page.',
  '[{"name":"Charcoal","hex":"#2e2e2e"},{"name":"Stone","hex":"#d9d4c8"},{"name":"Pine","hex":"#2f4035"}]'::jsonb,
  'https://placehold.co/800x600/2e2e2e/d9d4c8?text=North+%26+Pine'
);

-- Gallery + concept images for Riverside Coffee Co.
INSERT INTO project_images (project_id, image_url, caption, alt_text, display_order, is_thumbnail, section, gallery_label)
SELECT id, 'https://placehold.co/900x700/6b3f2a/f3e6d3?text=Wordmark+study', 'Wordmark construction', 'Riverside wordmark construction sketch', 0, false, 'concept', NULL
FROM projects WHERE slug = 'riverside-coffee-co'
UNION ALL
SELECT id, 'https://placehold.co/900x700/4a5d3a/f3e6d3?text=Wave+mark', 'The wave mark isolated', 'Riverside wave mark isolated on cream', 1, false, 'concept', NULL
FROM projects WHERE slug = 'riverside-coffee-co'
UNION ALL
SELECT id, 'https://placehold.co/800x600/6b3f2a/f3e6d3?text=Bag+label', NULL, 'Riverside coffee bag label', 0, true, 'gallery', 'Packaging'
FROM projects WHERE slug = 'riverside-coffee-co'
UNION ALL
SELECT id, 'https://placehold.co/800x600/b5542e/f3e6d3?text=Cup+sleeve', NULL, 'Riverside cup sleeve', 1, false, 'gallery', 'Cup sleeve'
FROM projects WHERE slug = 'riverside-coffee-co'
UNION ALL
SELECT id, 'https://placehold.co/800x600/4a5d3a/f3e6d3?text=Signage', NULL, 'Riverside storefront signage', 2, false, 'gallery', 'Signage'
FROM projects WHERE slug = 'riverside-coffee-co';

-- Gallery + concept images for North & Pine Studio
INSERT INTO project_images (project_id, image_url, caption, alt_text, display_order, is_thumbnail, section, gallery_label)
SELECT id, 'https://placehold.co/900x700/2e2e2e/d9d4c8?text=Roofline+study', 'Roofline construction', 'North and Pine roofline mark construction', 0, false, 'concept', NULL
FROM projects WHERE slug = 'north-and-pine-studio'
UNION ALL
SELECT id, 'https://placehold.co/800x600/2e2e2e/d9d4c8?text=Letterhead', NULL, 'North and Pine letterhead', 0, true, 'gallery', 'Letterhead'
FROM projects WHERE slug = 'north-and-pine-studio'
UNION ALL
SELECT id, 'https://placehold.co/800x600/2f4035/d9d4c8?text=Business+card', NULL, 'North and Pine business card', 1, false, 'gallery', 'Business card'
FROM projects WHERE slug = 'north-and-pine-studio'
UNION ALL
SELECT id, 'https://placehold.co/800x600/d9d4c8/2e2e2e?text=Presentation+cover', NULL, 'North and Pine presentation cover', 2, false, 'gallery', 'Presentation cover'
FROM projects WHERE slug = 'north-and-pine-studio';
