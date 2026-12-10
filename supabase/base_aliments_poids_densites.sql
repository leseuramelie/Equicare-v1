-- =====================================================================
-- PONY GEST — Base commune d'aliments : poids du sac + densité (g/L)
-- À exécuter APRÈS 5_conditionnement.sql. Peut être relancé sans risque.
-- Ne supprime rien : ajoute une colonne et met à jour les 36 aliments existants.
-- =====================================================================
alter table public.foods_catalog add column if not exists density_g_l numeric check (density_g_l is null or (density_g_l > 0 and density_g_l <= 2000));

update public.foods_catalog c set
  pack_kg = coalesce(v.kg, c.pack_kg),
  density_g_l = coalesce(v.gl, c.density_g_l),
  nutrition_ms = case when v.gl is null then c.nutrition_ms
                      else coalesce(c.nutrition_ms,'{}'::jsonb) || jsonb_build_object('densityKgL', round(v.gl/1000.0, 3)) end,
  updated_at = now()
from (values
  ('Cavalor', 'FiberForce', 15.0, 350),
  ('Cavalor', 'Pianissimo', 20.0, 450),
  ('Destrier', 'Club', 20.0, 650),
  ('Destrier', 'Open Floc', 20.0, 480),
  ('Destrier', 'Sport', 20.0, 650),
  ('Dynavena', 'Activ 100', 20.0, 480),
  ('Dynavena', 'Fib & Fib', 15.0, 400),
  ('Dynavena', 'Mash', 20.0, 480),
  ('Dynavena', 'Myo', 20.0, 480),
  ('Dynavena', 'Senior', 20.0, 450),
  ('Générique (INRAE)', 'Avoine entière', 25.0, 500),
  ('Générique (INRAE)', 'Foin de prairie naturelle (1ère coupe standard)', null::numeric, 120),
  ('Générique (INRAE)', 'Graines de lin extrudées', 20.0, 550),
  ('Générique (INRAE)', 'Huile de lin vierge', 5.0, 920),
  ('Générique (INRAE)', 'Luzerne déshydratée (bouchons ou brins)', 25.0, 650),
  ('Générique (INRAE)', 'Orge aplatie', 25.0, 520),
  ('Générique (INRAE)', 'Pulpe de betterave déshydratée (non mélassée)', 25.0, 600),
  ('Générique (INRAE)', 'Son de blé', 25.0, 250),
  ('Hartog', 'Compact Grass', 20.0, 220),
  ('Hartog', 'Haycobs', 20.0, 450),
  ('Hartog', 'Lucerne-mix', 18.0, 200),
  ('Lambey', 'Exquis Confort Digest', 15.0, 430),
  ('Mila Moka', 'CMV Essentiel', 2.5, 800),
  ('Mila Moka', 'CMV Metabolik', 2.5, 800),
  ('Pavo', 'Care4Life', 15.0, 420),
  ('Pavo', 'SpeediBeet', 15.0, 550),
  ('Reverdy', 'Adult', 20.0, 700),
  ('Reverdy', 'Adult Energy', 20.0, 700),
  ('Reverdy', 'Adult Science Energy', 20.0, 650),
  ('Reverdy', 'Adult Specific Energy', 20.0, 680),
  ('Reverdy', 'Cereal Free', 20.0, 620),
  ('Reverdy', 'Oligovit', 3.0, 750),
  ('Reverdy', 'Yearling', 20.0, 700),
  ('Royal Horse', 'C-200', 20.0, 650),
  ('Royal Horse', 'H-250', 20.0, 460),
  ('Royal Horse', 'S-100', 20.0, 650)
) as v(brand, name, kg, gl)
where c.brand_key = lower(btrim(v.brand)) and c.name_key = lower(btrim(v.name));

select count(*) as aliments, count(pack_kg) as avec_poids_du_sac, count(density_g_l) as avec_densite from public.foods_catalog;
