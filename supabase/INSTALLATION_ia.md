# PONY GEST : installer le service IA (fonction « ponygest-ia »)

Prérequis : le script de l'étape 1 (`etape1_comptes_plans.sql`) doit être exécuté. Il contient le décompte des quotas IA.

## 1. Créer la clé API Claude (Anthropic)

1. Créez un compte sur https://platform.claude.com.
2. Ouvrez **Billing** et achetez des crédits. Le minimum est de 5 $, ce qui représente environ 150 analyses de photo avec Sonnet.
3. Ouvrez **API Keys** › **Create Key**. Copiez la clé, qui commence par `sk-ant-…`. Ne la partagez avec personne.

Conseil : dans **Limits**, fixez une limite de dépense mensuelle, par exemple 20 $.

## 2. Créer la fonction dans Supabase

1. Dans le tableau de bord Supabase du projet PONY GEST, ouvrez **Edge Functions**.
2. Cliquez sur **Deploy a new function** › **Via Editor**.
3. Nommez la fonction exactement `ponygest-ia`.
4. Remplacez le code d'exemple par tout le contenu de `functions/ponygest-ia/index.ts`, puis cliquez sur **Deploy function**.
5. Laissez l'option « Verify JWT » activée. Elle garantit que seuls les utilisateurs connectés peuvent appeler la fonction.

## 3. Enregistrer la clé dans les secrets

Dans **Edge Functions** › **Secrets** (ou **Project Settings** › **Edge Functions**), ajoutez :

- `ANTHROPIC_API_KEY` avec la clé copiée à l'étape 1 ;
- `ANTHROPIC_MODEL` (facultatif) avec `claude-sonnet-5-5`, la valeur par défaut. Vous pouvez la remplacer par un autre modèle plus tard.

Les secrets `SUPABASE_URL`, `SUPABASE_ANON_KEY` et `SUPABASE_SERVICE_ROLE_KEY` sont fournis automatiquement par Supabase.

## 4. Tester

Dans PONY GEST, avec un compte connecté dont le plan inclut l'IA :

- **Pesée** : ajoutez une photo avec 📷, puis touchez ✨. La NEC estimée s'affiche avec un bouton « Appliquer ».
- **Poids et état corporel** : touchez ✨ à droite de « Objectif de poids ». Un objectif s'affiche avec ses sources (IFCE, INRAE, écoles vétérinaires…).

Chaque analyse compte pour 1 dans le quota mensuel du compte. Une analyse qui échoue n'est pas comptée.

## Coût indicatif (tarifs de décembre 2026)

- Analyse d'une photo (NEC) : environ 0,03 $.
- Objectif de poids avec recherche web : environ 0,05 à 0,08 $. Ce montant comprend 0,01 $ par recherche, avec au plus 4 recherches.

## Mise à jour V183 : assistant vocal

La fonction `ponygest-ia` gère maintenant aussi l'assistant vocal (tâche `assistant`).
Si la fonction était déjà installée, redéployez-la avec le nouveau fichier `supabase/functions/ponygest-ia/index.ts` (même procédure qu'à l'installation).
L'assistant est réservé aux abonnements **Propriétaire IA+** et **Pro Écurie** (et au compte administrateur) ; chaque phrase compte pour 1 appel IA dans le quota du mois.
