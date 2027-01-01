-- n°24 : corrections de l'audit de sécurité (01/01/2027)

-- 1. Les comptes et les visiteurs ne peuvent plus vider une table (TRUNCATE passe outre les règles d'accès),
--    ni poser de déclencheurs ou de références. Aucun effet sur l'application, qui ne s'en sert pas.
revoke truncate, trigger, references on all tables in schema public from anon, authenticated;
alter default privileges for role postgres in schema public revoke truncate, trigger, references on tables from anon, authenticated;

-- 7. Réglages signalés par Supabase
alter function public.pg_month_key() set search_path = public;
alter function public.touch_updated_at() set search_path = public;
-- Règles d'accès en double sur les données des écuries (les règles « authenticated » restent, identiques)
drop policy if exists "Users can insert their own EquiCare data" on public.equicare_user_data;
drop policy if exists "Users can read their own EquiCare data" on public.equicare_user_data;
drop policy if exists "Users can update their own EquiCare data" on public.equicare_user_data;
-- is_admin() reste appelable par les visiteurs : la règle de lecture de la base d'aliments s'en sert pour tout le monde
-- (elle répond toujours « non » à un visiteur).

-- 2. Fichiers joints : 15 Mo au plus, images et PDF seulement
update storage.buckets set file_size_limit = 15728640, allowed_mime_types = array['image/*', 'application/pdf']
  where id = 'equicare-documents';

-- 4. Lecture des liens de la liste de courses : 60 par compte et par jour
create table if not exists public.link_preview_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  n integer not null default 0,
  primary key (user_id, day)
);
alter table public.link_preview_usage enable row level security;
revoke all on public.link_preview_usage from anon, authenticated;

create or replace function public.check_link_preview_quota()
returns boolean language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); used integer;
begin
  if uid is null then return false; end if;
  insert into public.link_preview_usage as u (user_id, day, n) values (uid, (now() at time zone 'Europe/Paris')::date, 1)
    on conflict (user_id, day) do update set n = u.n + 1 where u.n < 60
    returning n into used;
  return used is not null;
end $$;
revoke all on function public.check_link_preview_quota() from public, anon;
grant execute on function public.check_link_preview_quota() to authenticated;
