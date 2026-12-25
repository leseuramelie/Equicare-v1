-- V272 (n°318) : où l'aliment se vend. Déjà appliqué sur Supabase le 25/12/2026.
alter table public.foods_catalog add column if not exists market text;
alter table public.foods_catalog drop constraint if exists foods_catalog_market_check;
alter table public.foods_catalog add constraint foods_catalog_market_check check (market is null or market in ('france','livre_etranger','etranger'));
update public.foods_catalog f set market = case d.details->'vente_france'->>'statut'
  when 'vendu_en_france' then 'france' when 'livre_depuis_letranger' then 'livre_etranger' when 'non_trouve_en_france' then 'etranger' end
from public.foods_catalog_details d where d.food_id = f.id;
