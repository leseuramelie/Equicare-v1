# Avatar 3D gratuit (Cloudflare Workers AI)

Coût : 0 €. L'offre gratuite de Cloudflare donne 10 000 « neurones » par jour, et un avatar en consomme environ 120, soit à peu près 80 avatars par jour.

1. Crée un compte gratuit sur https://dash.cloudflare.com/sign-up (aucune carte bancaire demandée).
2. Dans le menu, va dans **Compute (Workers) › Workers & Pages › Créer › Worker**. Nomme-le `ponygest-avatar`, puis clique sur **Déployer**.
3. Clique sur **Modifier le code**. Efface tout, colle le contenu de `ponygest-avatar-worker.js`, puis clique sur **Déployer**.
4. Va dans **Paramètres › Liaisons (Bindings) › Ajouter › Workers AI**. Mets le nom de variable `AI` (en majuscules), puis enregistre.
5. Copie l'adresse du Worker, qui ressemble à `https://ponygest-avatar.<ton-nom>.workers.dev`.
6. Dans PONY GEST, ouvre la fiche d'un cheval, touche la photo, puis **✨ Avatar 3D**. La première fois, l'appli te demande cette adresse : colle-la.
