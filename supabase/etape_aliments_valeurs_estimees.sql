-- PONY GEST V343 — Base commune d'aliments : valeurs sûres et valeurs estimées, valeur par valeur
-- nutrition_est = liste des clés de nutrition_ms qui sont des valeurs moyennes ou estimées
-- (les autres sont données par le fabricant ou le revendeur).
alter table public.foods_catalog add column if not exists nutrition_est jsonb not null default '[]'::jsonb;
alter table public.foods_catalog drop constraint if exists foods_catalog_nutrition_est_check;
alter table public.foods_catalog add constraint foods_catalog_nutrition_est_check check (jsonb_typeof(nutrition_est) = 'array');

-- remplissage d'après ce qui est déjà connu :
-- produits issus des tables (ou estimés) : toutes leurs valeurs sont des moyennes
update public.foods_catalog set nutrition_est = coalesce((select jsonb_agg(k order by k) from jsonb_object_keys(nutrition_ms) k where k <> 'densityKgL'), '[]'::jsonb)
  where reliability in ('table','estime') and nutrition_ms is not null and jsonb_typeof(nutrition_ms) = 'object';
-- UFC estimée (calculée, pas donnée par le fabricant)
update public.foods_catalog set nutrition_est = nutrition_est || '["ufcPerKgMS"]'::jsonb
  where ufc_estimated is true and not (nutrition_est ? 'ufcPerKgMS') and nutrition_ms ? 'ufcPerKgMS';

-- partage communautaire : les valeurs moyennes de l'aliment partagé restent marquées
drop function if exists public.pg_propose_food(text,text,text,text,jsonb,text,numeric);
create or replace function public.pg_propose_food(p_brand text, p_name text, p_category text, p_form text, p_nutrition jsonb, p_remarks text default null, p_pack_kg numeric default null, p_est jsonb default null)
returns jsonb language plpgsql security definer set search_path to 'public' as $function$
declare uid uuid := auth.uid(); n int; r public.foods_catalog%rowtype; est jsonb;
begin
  if uid is null then raise exception 'Connectez-vous pour partager un aliment.'; end if;
  if coalesce(btrim(p_name),'') = '' then raise exception 'Nom de l''aliment manquant.'; end if;
  if jsonb_typeof(coalesce(p_nutrition,'{}'::jsonb)) <> 'object' or length(p_nutrition::text) > 4000 then raise exception 'Valeurs nutritionnelles invalides.'; end if;
  est := case when jsonb_typeof(p_est) = 'array' and length(p_est::text) <= 1000
    then coalesce((select jsonb_agg(distinct e) from jsonb_array_elements_text(p_est) e where coalesce(p_nutrition,'{}'::jsonb) ? e), '[]'::jsonb) else '[]'::jsonb end;
  select count(*) into n from public.foods_catalog where contributed_by = uid and status = 'pending';
  if n >= 20 then raise exception 'Vous avez déjà 20 aliments en attente de validation.'; end if;
  select * into r from public.foods_catalog where brand_key = lower(btrim(coalesce(p_brand,''))) and name_key = lower(btrim(p_name));
  if found then return jsonb_build_object('ok', false, 'reason', 'exists', 'status', r.status); end if;
  insert into public.foods_catalog (brand, name, category, form, nutrition_ms, nutrition_est, remarks, status, source, contributed_by, pack_kg)
    values (btrim(coalesce(p_brand,'')), btrim(p_name), p_category, p_form, coalesce(p_nutrition,'{}'::jsonb), est, left(p_remarks, 500), 'pending', 'communaute', uid,
            case when p_pack_kg > 0 and p_pack_kg <= 2000 then p_pack_kg end)
    returning * into r;
  return jsonb_build_object('ok', true, 'id', r.id, 'status', r.status);
end $function$;
revoke all on function public.pg_propose_food(text,text,text,text,jsonb,text,numeric,jsonb) from public, anon;
grant execute on function public.pg_propose_food(text,text,text,text,jsonb,text,numeric,jsonb) to authenticated;
