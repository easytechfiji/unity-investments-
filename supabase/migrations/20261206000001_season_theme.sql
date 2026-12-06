-- Update 03, part 1: the seasonal theme on the storefront.
--
-- auto: Christmas for all of December, New Year from 1 to 10 January (Fiji time),
-- nothing the rest of the year. christmas, new-year: always that theme. off: none.
-- The API works out the date; the database only stores the owner's choice.

alter table public.site_settings
  add column season_theme text not null default 'auto'
    check (season_theme in ('auto', 'christmas', 'new-year', 'off'));

-- Added at the end of the column list, the only way Postgres allows adding to a view in place.
create or replace view public.public_site_settings with (security_invoker = false) as
select site_name, phone, phone_2, email, address, opening_hours, website_url,
       facebook_url, instagram_url, whatsapp, logo, season_theme
from public.site_settings
where id = 1;
