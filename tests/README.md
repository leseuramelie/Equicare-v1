# Tests de Ponygest (n°26)

Ces tests ouvrent l'application dans un navigateur, déroulent les fonctions comme un utilisateur et vérifient le résultat.

Ils passent par **chaque statut de compte** :
- hors connexion ;
- Découverte (gratuit) ;
- Testeur bêta ;
- Propriétaire ;
- Propriétaire IA+ ;
- Écurie / Structure ;
- Administrateur.

## Ce qui est simulé

- **Aucune requête ne part vers Internet ni vers la vraie base Supabase.**
  - Le compte est simulé par `fake-supabase.js`, avec les limites réelles des plans (table `plans`).
  - L'IA répond « Réponse de test » ou refuse, comme la fonction `ponygest-ia` : premium, plan sans IA, quota.
- Les données de départ sont les données de démonstration de l'application.
- Le catalogue d'aliments vient de `fixtures/catalogue.json`. Ce sont des données publiques de fabricants.

## Lancer

```
node tests/run.js                 # tous les statuts, tous les scénarios (~15 min)
node tests/run.js free,admin      # seulement ces statuts
node tests/run.js all calc,stock  # seulement ces scénarios (début de l'identifiant)
```

Il faut Node.js et Playwright (Chromium).

Le résultat est écrit dans `tests/rapport.md` : un tableau des fonctions par statut et la liste des anomalies.

## Ajouter un scénario

Ajoutez une entrée dans `cases.js` : `{id, area, title, run:async (T,statut,plan,erreurs)=>{…}}`.

- `T` fournit les outils : `click`, `fill`, `tab`, `dlg`/`dlgOk` (fenêtres de l'application), `ev` (code dans la page).
- Un scénario échoue s'il lève une erreur ou si la page produit une erreur JavaScript.
- Pour un scénario sauté, renvoyez « sauté (raison) ».
