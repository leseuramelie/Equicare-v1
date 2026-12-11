# Installer les avatars dans Supabase

1. Ouvre Supabase › ton projet « Equicare Supabase » › **SQL Editor** › **New query**.
2. Colle tout le contenu du fichier `etape_avatars.sql`, puis touche **Run**.
3. Le message « Success. No rows returned » confirme l'installation.

Le script crée la bibliothèque commune `avatars` (30 lignes avatar_01 … avatar_30), ajoute la colonne `avatar_id` au profil et fait renvoyer cet identifiant par `get_my_account`.
Les images ne sont pas dans la base : elles sont stockées une seule fois avec l'application, dans le dossier `avatars/` du site.
Tant que le script n'est pas installé, l'avatar choisi est quand même gardé dans tes données (synchronisées comme le reste) et il sera envoyé à Supabase automatiquement ensuite.
