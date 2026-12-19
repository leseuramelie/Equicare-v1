-- PONY GEST — synchronisation Google Agenda (fonction ponygest-gcal)
-- Une ligne par utilisateur connecté à Google. Le jeton n'est lisible que par le serveur (service role) :
-- RLS activé SANS aucune règle, donc ni l'appli ni les autres utilisateurs ne peuvent le lire.
create table if not exists public.gcal_links (
  user_id uuid primary key references auth.users(id) on delete cascade,
  refresh_token text not null,
  calendar_id text,
  last_sync timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gcal_links enable row level security;
revoke all on public.gcal_links from anon, authenticated;
