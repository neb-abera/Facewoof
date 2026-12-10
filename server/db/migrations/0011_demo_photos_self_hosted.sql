-- The demo roster's photos move from placedog.net to the app's own files.
--
-- On 2026-12-09 placedog.net began answering every request with a Cloudflare
-- challenge page instead of an image, and every demo photo broke. The roster
-- now uses 12 CC0 photos from Wikimedia Commons, served from public/demo-dogs
-- (sources in public/demo-dogs/CREDITS.md).
--
-- 0002 seeded 231 distinct placedog ids, each as /500/400?id=N. Id N becomes
-- /demo-dogs/(N mod 12).webp. A profile's photos have consecutive ids, so its
-- three photos stay three different dogs, as they were on placedog. A URL
-- without an id becomes 00. Guest accounts copied the roster's rows, so the
-- same rewrite covers them.
UPDATE profile_photos
  SET url = format('/demo-dogs/%s.webp', lpad(
    (coalesce(substring(url FROM '[?&]id=(\d+)')::bigint, 0) % 12)::text,
    2, '0'))
  WHERE url ~ '^https://placedog\.net/';

UPDATE posts
  SET photo_url = format('/demo-dogs/%s.webp', lpad(
    (coalesce(substring(photo_url FROM '[?&]id=(\d+)')::bigint, 0) % 12)::text,
    2, '0'))
  WHERE photo_url ~ '^https://placedog\.net/';
