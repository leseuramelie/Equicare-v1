-- =====================================================================
-- PONY GEST — Étape 1 : comptes, plans, quotas, codes testeurs, admin
-- À exécuter UNE fois dans Supabase › SQL Editor › New query › Run.
-- Le script peut être relancé sans risque (idempotent).
-- Il ne touche PAS à la table de synchronisation existante (equicare_user_data).
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- 0. Référentiel des plans (valeurs par défaut de chaque plan)
-- ---------------------------------------------------------------------
create table if not exists public.plans (
  code              text primary key,
  label             text    not null,
  max_horses        integer not null,
  ai_calls_limit    integer not null,
  storage_limit_mb  integer not null,
  can_share         boolean not null default false,
  sort_order        integer not null default 0
);

insert into public.plans (code, label, max_horses, ai_calls_limit, storage_limit_mb, can_share, sort_order) values
  ('free',          'Découverte (gratuit)',     1,   0,    50, false, 1),
  ('beta_tester',   'Testeur bêta',             3,  15,   500, true,  2),
  ('owner_pro',     'Propriétaire',             1,  15,  1024, true,  3),
  ('owner_ai_plus', 'Propriétaire IA+',         1,  60,  5120, true,  4),
  ('stable_pro',    'Écurie / Structure',      30, 200, 20480, true,  5)
on conflict (code) do update set
  label = excluded.label, max_horses = excluded.max_horses, ai_calls_limit = excluded.ai_calls_limit,
  storage_limit_mb = excluded.storage_limit_mb, can_share = excluded.can_share, sort_order = excluded.sort_order;

alter table public.plans enable row level security;
drop policy if exists plans_read on public.plans;
create policy plans_read on public.plans for select to anon, authenticated using (true);
revoke insert, update, delete, truncate on public.plans from anon, authenticated;

-- ---------------------------------------------------------------------
-- 1. Profils (identité + droits commerciaux)
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id                  uuid primary key references auth.users(id) on delete cascade,
  email               text unique not null,
  display_name        text,
  plan_code           text not null default 'free' references public.plans(code),
  is_beta_tester      boolean not null default false,
  beta_expires_at     timestamptz,
  max_horses          integer not null default 1,
  ai_calls_limit      integer not null default 0,
  storage_limit_mb    integer not null default 50,
  is_admin            boolean not null default false,
  stripe_customer_id  text,
  subscription_status text default 'inactive',
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

alter table public.profiles enable row level security;
drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own on public.profiles for select to authenticated using (auth.uid() = id);
drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
-- Règle 6.1 : côté client, seul display_name est modifiable (droits par colonne)
revoke insert, update, delete, truncate on public.profiles from anon, authenticated;
revoke select on public.profiles from anon;
grant select on public.profiles to authenticated;
grant update (display_name) on public.profiles to authenticated;

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------
-- 2. Quotas mensuels (IA + stockage)
-- ---------------------------------------------------------------------
create table if not exists public.usage_quotas (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references public.profiles(id) on delete cascade,
  month_key        text not null,               -- 'YYYY-MM'
  ai_calls_used    integer not null default 0,
  storage_used_mb  numeric(10,2) not null default 0,
  updated_at       timestamptz not null default now(),
  unique (user_id, month_key)
);
alter table public.usage_quotas enable row level security;
drop policy if exists usage_select_own on public.usage_quotas;
create policy usage_select_own on public.usage_quotas for select to authenticated using (auth.uid() = user_id);
revoke insert, update, delete, truncate on public.usage_quotas from anon, authenticated;
revoke select on public.usage_quotas from anon;
grant select on public.usage_quotas to authenticated;

-- ---------------------------------------------------------------------
-- 3. Codes testeurs (usage unique) et e-mails pré-approuvés
-- ---------------------------------------------------------------------
create table if not exists public.beta_invites (
  code          text primary key,
  email         text,                 -- si renseigné : réservé à cet e-mail (activation automatique à l'inscription)
  duration_days integer not null default 90,
  note          text,
  created_by    uuid references public.profiles(id) on delete set null,
  created_at    timestamptz not null default now(),
  used_by       uuid references public.profiles(id) on delete set null,
  used_at       timestamptz
);
alter table public.beta_invites enable row level security;   -- aucune politique : accès uniquement via les fonctions ci-dessous
revoke all on public.beta_invites from anon, authenticated;

-- ---------------------------------------------------------------------
-- 4. Fonctions utilitaires
-- ---------------------------------------------------------------------
create or replace function public.pg_month_key() returns text language sql stable as $$
  select to_char(now() at time zone 'Europe/Paris', 'YYYY-MM') $$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false) $$;

-- Applique les valeurs d'un plan à un profil
create or replace function public._apply_plan(p_user uuid, p_plan text, p_beta_days integer default null)
returns void language plpgsql security definer set search_path = public as $$
declare pl public.plans%rowtype;
begin
  select * into pl from public.plans where code = p_plan;
  if not found then raise exception 'Plan inconnu : %', p_plan; end if;
  update public.profiles set
    plan_code        = p_plan,
    is_beta_tester   = (p_plan = 'beta_tester'),
    beta_expires_at  = case when p_plan = 'beta_tester' then now() + make_interval(days => coalesce(p_beta_days, 90)) else beta_expires_at end,
    max_horses       = pl.max_horses,
    ai_calls_limit   = pl.ai_calls_limit,
    storage_limit_mb = pl.storage_limit_mb
  where id = p_user;
end $$;

-- Fin de période de test : retour au plan gratuit, données conservées
create or replace function public._expire_beta(p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.profiles where id = p_user and is_beta_tester and beta_expires_at is not null and beta_expires_at <= now()) then
    perform public._apply_plan(p_user, 'free');
  end if;
end $$;

create or replace function public.expire_beta_accounts() returns integer
language plpgsql security definer set search_path = public as $$
declare n integer := 0; r record;
begin
  for r in select id from public.profiles where is_beta_tester and beta_expires_at <= now() loop
    perform public._apply_plan(r.id, 'free'); n := n + 1;
  end loop;
  return n;
end $$;

-- ---------------------------------------------------------------------
-- 5. Création automatique du profil à l'inscription (+ e-mail pré-approuvé)
-- ---------------------------------------------------------------------
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare inv public.beta_invites%rowtype;
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, coalesce(new.email, new.id::text || '@sans-email.local'), coalesce(new.raw_user_meta_data->>'display_name', split_part(coalesce(new.email,''), '@', 1)))
  on conflict (id) do nothing;
  if new.email is not null then
    select * into inv from public.beta_invites where lower(email) = lower(new.email) and used_by is null limit 1 for update;
    if found then
      perform public._apply_plan(new.id, 'beta_tester', inv.duration_days);
      update public.beta_invites set used_by = new.id, used_at = now() where code = inv.code;
    end if;
  end if;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Comptes déjà existants
insert into public.profiles (id, email, display_name)
select u.id, coalesce(u.email, u.id::text || '@sans-email.local'), split_part(coalesce(u.email,''), '@', 1)
from auth.users u on conflict (id) do nothing;

-- ---------------------------------------------------------------------
-- 6. Fonctions appelées par l'application
-- ---------------------------------------------------------------------
-- Mon compte : plan effectif, limites et consommation du mois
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
    'subscription_status', p.subscription_status);
end $$;

-- Activation d'un code testeur (claim_beta_access)
create or replace function public.claim_beta_access(p_code text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); inv public.beta_invites%rowtype; p public.profiles%rowtype;
begin
  if uid is null then raise exception 'Non connecté'; end if;
  select * into inv from public.beta_invites where upper(code) = upper(trim(p_code)) for update;
  if not found then raise exception 'Code testeur invalide.'; end if;
  if inv.used_by is not null then raise exception 'Ce code a déjà été utilisé.'; end if;
  if inv.email is not null and lower(inv.email) <> lower(coalesce(auth.email(), '')) then raise exception 'Ce code est réservé à une autre adresse e-mail.'; end if;
  select * into p from public.profiles where id = uid;
  if p.plan_code in ('owner_pro', 'owner_ai_plus', 'stable_pro') then raise exception 'Votre compte a déjà un abonnement supérieur.'; end if;
  perform public._apply_plan(uid, 'beta_tester', inv.duration_days);
  update public.beta_invites set used_by = uid, used_at = now() where code = inv.code;
  return public.get_my_account();
end $$;

-- Contrôle + décompte atomique d'un appel IA (check_and_increment_ai_quota)
-- À appeler par la fonction serveur IA AVANT l'appel au fournisseur.
create or replace function public.check_and_increment_ai_quota() returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); p public.profiles%rowtype; mk text := public.pg_month_key(); used integer;
begin
  if uid is null then raise exception 'Non connecté'; end if;
  perform public._expire_beta(uid);
  select * into p from public.profiles where id = uid;
  if not found or p.ai_calls_limit <= 0 then
    return jsonb_build_object('ok', false, 'reason', 'plan', 'used', 0, 'limit', coalesce(p.ai_calls_limit, 0), 'remaining', 0);
  end if;
  insert into public.usage_quotas as q (user_id, month_key, ai_calls_used) values (uid, mk, 1)
  on conflict (user_id, month_key) do update set ai_calls_used = q.ai_calls_used + 1, updated_at = now()
    where q.ai_calls_used < p.ai_calls_limit
  returning ai_calls_used into used;
  if used is null then
    select ai_calls_used into used from public.usage_quotas where user_id = uid and month_key = mk;
    return jsonb_build_object('ok', false, 'reason', 'quota', 'used', used, 'limit', p.ai_calls_limit, 'remaining', 0);
  end if;
  return jsonb_build_object('ok', true, 'used', used, 'limit', p.ai_calls_limit, 'remaining', p.ai_calls_limit - used);
end $$;

-- Remboursement d'un appel IA en échec (appelé UNIQUEMENT par la fonction serveur, clé service_role)
create or replace function public.refund_ai_call(p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  update public.usage_quotas set ai_calls_used = greatest(ai_calls_used - 1, 0), updated_at = now()
  where user_id = p_user and month_key = public.pg_month_key();
end $$;
revoke all on function public.refund_ai_call(uuid) from public, anon, authenticated;
grant execute on function public.refund_ai_call(uuid) to service_role;

-- ---------------------------------------------------------------------
-- 7. Fonctions d'administration (réservées aux comptes is_admin)
-- ---------------------------------------------------------------------
create or replace function public.admin_list_accounts()
returns table (id uuid, email text, display_name text, plan_code text, is_beta_tester boolean, beta_expires_at timestamptz,
               max_horses integer, ai_calls_limit integer, ai_calls_used integer, storage_limit_mb integer, is_admin boolean, created_at timestamptz)
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Réservé à l''administrateur.'; end if;
  return query select p.id, p.email, p.display_name, p.plan_code, p.is_beta_tester, p.beta_expires_at, p.max_horses, p.ai_calls_limit,
    coalesce(q.ai_calls_used, 0), p.storage_limit_mb, p.is_admin, p.created_at
  from public.profiles p left join public.usage_quotas q on q.user_id = p.id and q.month_key = public.pg_month_key()
  order by p.created_at;
end $$;

create or replace function public.admin_set_plan(p_user uuid, p_plan text, p_max_horses integer default null, p_beta_days integer default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Réservé à l''administrateur.'; end if;
  perform public._apply_plan(p_user, p_plan, p_beta_days);
  if p_max_horses is not null then update public.profiles set max_horses = p_max_horses where id = p_user; end if;
end $$;

create or replace function public.admin_create_beta_codes(p_count integer default 30, p_days integer default 90, p_note text default null)
returns setof text language plpgsql security definer set search_path = public, extensions as $$
declare i integer; c text;
begin
  if not public.is_admin() then raise exception 'Réservé à l''administrateur.'; end if;
  if p_count < 1 or p_count > 200 then raise exception 'Nombre de codes entre 1 et 200.'; end if;
  for i in 1..p_count loop
    loop
      c := 'PONY-' || upper(substr(encode(gen_random_bytes(6), 'hex'), 1, 4)) || '-' || upper(substr(encode(gen_random_bytes(6), 'hex'), 1, 4));
      exit when not exists (select 1 from public.beta_invites where code = c);
    end loop;
    insert into public.beta_invites (code, duration_days, note, created_by) values (c, p_days, p_note, auth.uid());
    return next c;
  end loop;
end $$;

create or replace function public.admin_add_beta_email(p_email text, p_days integer default 90)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare c text; uid uuid;
begin
  if not public.is_admin() then raise exception 'Réservé à l''administrateur.'; end if;
  c := 'PONY-' || upper(substr(encode(gen_random_bytes(6), 'hex'), 1, 4)) || '-' || upper(substr(encode(gen_random_bytes(6), 'hex'), 1, 4));
  insert into public.beta_invites (code, email, duration_days, created_by) values (c, lower(trim(p_email)), p_days, auth.uid());
  -- compte déjà inscrit avec cet e-mail : activation immédiate
  select id into uid from public.profiles where lower(email) = lower(trim(p_email)) and plan_code not in ('owner_pro','owner_ai_plus','stable_pro');
  if uid is not null then
    perform public._apply_plan(uid, 'beta_tester', p_days);
    update public.beta_invites set used_by = uid, used_at = now() where code = c;
  end if;
  return c;
end $$;

create or replace function public.admin_list_beta_codes()
returns table (code text, email text, duration_days integer, note text, created_at timestamptz, used_by_email text, used_at timestamptz)
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Réservé à l''administrateur.'; end if;
  return query select b.code, b.email, b.duration_days, b.note, b.created_at, p.email, b.used_at
  from public.beta_invites b left join public.profiles p on p.id = b.used_by order by b.created_at desc, b.code;
end $$;

create or replace function public.admin_delete_beta_code(p_code text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Réservé à l''administrateur.'; end if;
  delete from public.beta_invites where code = p_code and used_by is null;
end $$;

-- Droits d'exécution : uniquement les comptes connectés ; fonctions internes fermées
revoke all on function public._apply_plan(uuid, text, integer) from public, anon, authenticated;
revoke all on function public._expire_beta(uuid) from public, anon, authenticated;
revoke all on function public.expire_beta_accounts() from public, anon, authenticated;
revoke all on function public.handle_new_user() from public, anon, authenticated;
revoke all on function public.get_my_account() from public, anon;
revoke all on function public.claim_beta_access(text) from public, anon;
revoke all on function public.check_and_increment_ai_quota() from public, anon;
revoke all on function public.admin_list_accounts() from public, anon;
revoke all on function public.admin_set_plan(uuid, text, integer, integer) from public, anon;
revoke all on function public.admin_create_beta_codes(integer, integer, text) from public, anon;
revoke all on function public.admin_add_beta_email(text, integer) from public, anon;
revoke all on function public.admin_list_beta_codes() from public, anon;
revoke all on function public.admin_delete_beta_code(text) from public, anon;
grant execute on function public.get_my_account(), public.claim_beta_access(text), public.check_and_increment_ai_quota(),
  public.admin_list_accounts(), public.admin_set_plan(uuid, text, integer, integer), public.admin_create_beta_codes(integer, integer, text),
  public.admin_add_beta_email(text, integer), public.admin_list_beta_codes(), public.admin_delete_beta_code(text), public.is_admin()
  to authenticated;

-- ---------------------------------------------------------------------
-- 8. VOTRE COMPTE ADMINISTRATEUR (droits maximaux)
--    Remplacez VOTRE_EMAIL_ICI par l'adresse avec laquelle vous vous connectez à PONY GEST.
-- ---------------------------------------------------------------------
update public.profiles set
  is_admin = true, plan_code = 'stable_pro', is_beta_tester = false, beta_expires_at = null,
  max_horses = 999, ai_calls_limit = 1000, storage_limit_mb = 51200, subscription_status = 'active'
where lower(email) = lower('VOTRE_EMAIL_ICI');

-- Vérification : doit afficher votre compte avec is_admin = true
select email, plan_code, is_admin, max_horses, ai_calls_limit from public.profiles order by created_at;
