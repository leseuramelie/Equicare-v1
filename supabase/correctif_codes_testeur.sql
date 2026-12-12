-- Correctif 12/12 : « function gen_random_bytes(integer) does not exist »
-- pgcrypto est installé dans le schéma "extensions" sur Supabase : on l'ajoute au search_path des 2 fonctions.
alter function public.admin_create_beta_codes(integer, integer, text) set search_path = public, extensions;
alter function public.admin_add_beta_email(text, integer) set search_path = public, extensions;
