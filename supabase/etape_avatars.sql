-- =====================================================================
-- PONY GEST — Avatars (à exécuter APRÈS l'étape 1 « comptes et plans »)
-- Bibliothèque commune de 30 avatars + identifiant de l'avatar choisi dans le profil.
-- Les images sont stockées UNE SEULE FOIS avec l'application (dossier avatars/ du site) ;
-- la base ne garde que leur identifiant et leur chemin. Script ré-exécutable sans risque.
-- =====================================================================

-- 1. Bibliothèque commune des avatars (lisible par tous)
create table if not exists public.avatars (
  id          text primary key,              -- avatar_01 … avatar_30
  image_path  text not null,                 -- chemin de l'image dans l'application
  sort_order  integer not null default 0,
  active      boolean not null default true
);
alter table public.avatars enable row level security;
drop policy if exists avatars_read on public.avatars;
create policy avatars_read on public.avatars for select to anon, authenticated using (true);
revoke insert, update, delete, truncate on public.avatars from anon, authenticated;
grant select on public.avatars to anon, authenticated;

insert into public.avatars (id, image_path, sort_order)
select 'avatar_' || lpad(i::text, 2, '0'), 'avatars/avatar_' || lpad(i::text, 2, '0') || '.webp', i
from generate_series(1, 30) as i
on conflict (id) do update set image_path = excluded.image_path, sort_order = excluded.sort_order;

-- 2. Profil : seul l'identifiant de l'avatar est enregistré
alter table public.profiles add column if not exists avatar_id text references public.avatars(id) on delete set null;
grant update (display_name, avatar_id) on public.profiles to authenticated;

-- 3. get_my_account renvoie aussi avatar_id
create or replace function public.get_my_account() returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); p public.profiles%rowtype; u public.usage_quotas%rowtype; lbl text;
begin
  if uid is null then raise exception 'Non connecté'; end if;
  if not exists (select 1 from public.profiles where id = uid) then
    insert into public.profiles (id, email) values (uid, coalesce(auth.email(), uid::text || '@sans-email.local')) on conflict do nothing;
  end if;
  perform public._expire_beta(uid);
  select * into p from public.profiles where id = uid;
  select * into u from public.usage_quotas where user_id = uid and month_key = public.pg_month_key();
  select label into lbl from public.plans where code = p.plan_code;
  return jsonb_build_object(
    'email', p.email, 'display_name', p.display_name,
    'plan_code', p.plan_code, 'plan_label', lbl,
    'is_beta_tester', p.is_beta_tester, 'beta_expires_at', p.beta_expires_at,
    'max_horses', p.max_horses, 'ai_calls_limit', p.ai_calls_limit, 'storage_limit_mb', p.storage_limit_mb,
    'ai_calls_used', coalesce(u.ai_calls_used, 0), 'storage_used_mb', coalesce(u.storage_used_mb, 0),
    'month_key', public.pg_month_key(), 'is_admin', p.is_admin,
    'subscription_status', p.subscription_status,
    'avatar_id', p.avatar_id);
end $$;
