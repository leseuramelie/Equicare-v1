-- =====================================================================
-- PONY GEST — Base commune d'aliments : conditionnement (poids du sac / bidon)
-- À exécuter après base_aliments.sql. Peut être relancé sans risque. Ne supprime rien.
-- =====================================================================
alter table public.foods_catalog add column if not exists pack_kg numeric check (pack_kg is null or (pack_kg > 0 and pack_kg <= 2000));

-- L'ancienne version de la fonction (sans poids du sac) est remplacée par la nouvelle
-- (Supabase affichera un avertissement « destructive operations » à cause de cette ligne : c'est normal, aucune donnée n'est supprimée)
drop function if exists public.pg_propose_food(text,text,text,text,jsonb,text);

-- Proposer un aliment avec son conditionnement (le poids du sac saisi par l'utilisateur)
create or replace function public.pg_propose_food(p_brand text, p_name text, p_category text, p_form text, p_nutrition jsonb, p_remarks text default null, p_pack_kg numeric default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); n int; r public.foods_catalog%rowtype;
begin
  if uid is null then raise exception 'Connectez-vous pour partager un aliment.'; end if;
  if coalesce(btrim(p_name),'') = '' then raise exception 'Nom de l''aliment manquant.'; end if;
  if jsonb_typeof(coalesce(p_nutrition,'{}'::jsonb)) <> 'object' or length(p_nutrition::text) > 4000 then raise exception 'Valeurs nutritionnelles invalides.'; end if;
  select count(*) into n from public.foods_catalog where contributed_by = uid and status = 'pending';
  if n >= 20 then raise exception 'Vous avez déjà 20 aliments en attente de validation.'; end if;
  select * into r from public.foods_catalog where brand_key = lower(btrim(coalesce(p_brand,''))) and name_key = lower(btrim(p_name));
  if found then return jsonb_build_object('ok', false, 'reason', 'exists', 'status', r.status); end if;
  insert into public.foods_catalog (brand, name, category, form, nutrition_ms, remarks, status, source, contributed_by, pack_kg)
    values (btrim(coalesce(p_brand,'')), btrim(p_name), p_category, p_form, coalesce(p_nutrition,'{}'::jsonb), left(p_remarks, 500), 'pending', 'communaute', uid,
            case when p_pack_kg > 0 and p_pack_kg <= 2000 then p_pack_kg end)
    returning * into r;
  return jsonb_build_object('ok', true, 'id', r.id, 'status', r.status);
end $$;
revoke all on function public.pg_propose_food(text,text,text,text,jsonb,text,numeric) from public, anon;
grant execute on function public.pg_propose_food(text,text,text,text,jsonb,text,numeric) to authenticated;

select count(*) as aliments, count(pack_kg) as avec_poids_du_sac from public.foods_catalog;
