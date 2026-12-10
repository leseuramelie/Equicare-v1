# PONY GEST : installer l'IA GRATUITE (Google Gemini) pour les tests

Cette version utilise l'offre gratuite de Google AI Studio. Elle est sans carte bancaire et sans abonnement. Elle est faite pour tester.

À savoir :
- Google peut lire et utiliser les échanges faits avec une clé gratuite. Évitez d'y mettre des données sensibles.
- Le nombre d'appels par minute et par jour est limité. Les limites s'affichent dans AI Studio.
- En Europe, l'offre gratuite convient à vos propres tests. Si l'appli est ouverte à d'autres utilisateurs, il faudra passer à une offre payante (Gemini payant ou Claude).

## 1. Créer la clé gratuite (2 minutes)
1. Ouvrez **aistudio.google.com** et connectez-vous avec un compte Google.
2. Touchez **Get API key**, puis **Create API key**. Acceptez la création d'un projet si on vous la propose.
3. Copiez la clé, qui commence par `AIza…`. Ne la partagez avec personne et ne la mettez pas dans l'appli.

## 2. Créer la fonction dans Supabase
1. Dans Supabase, ouvrez **Edge Functions**, puis **Deploy a new function** › **Via Editor**.
2. Nommez la fonction exactement `ponygest-ia`.
3. Remplacez le code d'exemple par tout le contenu du fichier `index.ts`, puis touchez **Deploy function**.
4. Laissez l'option « Verify JWT » activée.

## 3. Enregistrer la clé
Dans **Edge Functions** › **Secrets**, ajoutez deux secrets :
- `GEMINI_API_KEY` : la clé copiée à l'étape 1 ;
- `AI_PROVIDER` : `gemini`.

Facultatif : `GEMINI_MODEL` pour choisir un autre modèle gratuit. Par défaut, c'est `gemini-flash-latest`.

## 4. Tester
Déconnectez-vous puis reconnectez-vous dans PONY GEST. Ensuite :
- touchez ✨ « Déterminer mon objectif » dans une fiche cheval ;
- ou utilisez le bouton micro, par exemple : « Quel âge a Sacramento ? ».

## Passer plus tard à Claude
Ajoutez le secret `ANTHROPIC_API_KEY`, puis remplacez `AI_PROVIDER` par `claude`. Le code n'a pas besoin d'être modifié.
