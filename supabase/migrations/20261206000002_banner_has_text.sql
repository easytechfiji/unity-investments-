-- Update 03, part 2: a home page banner whose picture already contains its own text
-- (an advert with prices). The storefront then shows the picture whole, with nothing
-- laid over it, and puts the page heading under it as real text.

alter table public.banners
  add column has_text boolean not null default false;

-- Added at the end of the column list, the only way Postgres allows adding to a view in place.
create or replace view public.public_banners with (security_invoker = false) as
select id, name, description, image, link, sort_order, has_text
from public.banners
where status and image is not null;
