# PONY GEST : installer l'étape 1 (comptes, plans, codes testeurs)

L'application (V173 et suivantes) fonctionne normalement même si ce script n'est pas encore installé. Dans ce cas, la section « Abonnement » indique simplement « Abonnement indisponible pour le moment ».

## 1. Mettre votre adresse e-mail dans le script

Ouvrez `etape1_comptes_plans.sql`. Tout en bas, remplacez `VOTRE_EMAIL_ICI` par l'adresse avec laquelle vous vous connectez à PONY GEST, en gardant les apostrophes. C'est ce qui donne à votre compte les droits d'administrateur et le plan maximal.

## 2. Exécuter le script dans Supabase

1. Allez sur https://supabase.com/dashboard et ouvrez le projet de PONY GEST.
2. Dans le menu de gauche, ouvrez **SQL Editor**, puis **New query**.
3. Collez tout le contenu du fichier et cliquez sur **Run**.
4. En bas, un tableau doit afficher votre adresse avec `is_admin = true` et `plan_code = stable_pro`.

Le script peut être relancé sans risque. Il ne modifie pas vos données actuelles (table `equicare_user_data`).

## 3. Vérifier dans l'application

1. Rechargez PONY GEST et connectez-vous.
2. Le badge **Admin** apparaît à côté du numéro de version.
3. Dans Informations › Mon compte :
   - **Abonnement** affiche votre plan et vos quotas ;
   - **Administration** permet de générer les 30 codes testeurs (90 jours par défaut), de les copier, de réserver un accès à un e-mail et de changer le plan d'un compte.

## Distribuer les codes testeurs

- **Avec un code** : le testeur crée son compte, puis saisit le code dans Mon compte › Abonnement › Code testeur › Activer.
- **Avec un e-mail pré-approuvé** : ajoutez son adresse dans Administration. Son accès testeur s'active tout seul à l'inscription, ou tout de suite s'il a déjà un compte.
- À la fin des 90 jours, le compte repasse automatiquement en plan gratuit, sans perte de données.

## Plans installés

| Plan | Chevaux | Analyses IA / mois | Stockage |
|---|---|---|---|
| Découverte (gratuit) | 1 | 0 | 50 Mo |
| Testeur bêta | 3 | 15 | 500 Mo |
| Propriétaire | 1 (+ options) | 15 | 1 Go |
| Propriétaire IA+ | 1 (+ options) | 60 | 5 Go |
| Écurie / Structure | 30 | 200 | 20 Go |

Pour modifier une valeur, changez le bloc `insert into public.plans` du script et relancez-le. Les comptes déjà attribués gardent leurs valeurs jusqu'à ce que leur plan soit réappliqué depuis l'écran Administration.

## Ce qui viendra ensuite

- **Fonction serveur IA (Edge Function)** : elle sera écrite quand le fournisseur sera choisi. Elle appellera `check_and_increment_ai_quota()` avant chaque analyse.
- **Étape 2** : partage d'un cheval (soigneur, DP, lecteur) par lien d'invitation, avec les tables par cheval et leurs règles de sécurité.
