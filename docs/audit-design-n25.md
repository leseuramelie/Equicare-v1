# Audit design UI/UX de Ponygest (n°25)

Audit du 01/01/2027, version V359.

**Méthode**
- Captures des écrans principaux : téléphone (412 × 860 px) et ordinateur (1 280 × 800 px).
- Mesures automatiques sur chaque écran :
  - cibles tactiles de moins de 40 px ;
  - textes de moins de 12 px ;
  - contraste des textes selon la norme WCAG AA : 4,5 pour 1 pour le texte courant, 3 pour 1 pour le gros texte.
- Revue à l'œil de la cohérence, de la clarté et des parcours.

**Données de test** : deux chevaux, aliments et soins fictifs, compte « Écurie ».

---

## Mon avis en bref

Ponygest a une vraie identité :
- des couleurs beige, vert forêt et brun chaud, cohérentes et reposantes ;
- des illustrations de chevaux attachantes ;
- une seule police (Poppins) partout ;
- des contrastes de texte bons presque partout.

Les sections repliables de la fiche cheval rendent la masse d'informations abordable.

Les défauts principaux ne tiennent pas au style :
1. **Des repères sans explication** : pastilles « 84 J », bordures de couleur, « 0 ».
2. **De trop petites cibles et de trop petits textes** sur téléphone, surtout dans la fiche cheval.
3. **Des messages trompeurs ou vides** : « ✓ Enregistré » à l'ouverture, pages vides sans aide.
4. **Une version ordinateur étirée** sur toute la largeur.

| Priorité | Sujet | Écrans | Effort |
|---|---|---|---|
| 1 | « ✓ Enregistré » affiché à l'ouverture sans rien enregistrer | Tous | Petit |
| 1 | Boutons flottants qui cachent le contenu | Calendrier, listes | Petit |
| 1 | Pastilles « 84 J » et bordures de couleur non expliquées, contraste trop faible | Carnet de santé | Petit |
| 1 | Cibles tactiles trop petites (91 dans la fiche) | Fiche, Carnet, en-tête | Moyen |
| 2 | Textes de 10 à 11 px (59 dans la fiche) | Fiche, Budget | Moyen |
| 2 | Pages vides sans aide ni illustration | Ration, Stock, Budget | Petit |
| 2 | Accueil : pas de tableau de bord, même écran que Mes chevaux | Accueil | Moyen |
| 2 | Budget : deux « Période » côte à côte sans explication | Budget | Petit |
| 3 | Version ordinateur étirée sur 1 280 px | Tous | Moyen |
| 3 | Deux styles d'icônes (3D et traits) | Barre du bas, Budget, en-tête | Moyen |
| 3 | Rappels « à renseigner » en rouge, trop alarmants | En-tête, fiche, cartes | Petit |

---

## 1. Priorité 1 : à corriger d'abord

### 1.1 « ✓ Enregistré » à l'ouverture
**Constat.** Environ 1,2 s après l'ouverture de l'application, le message « ✓ Enregistré » s'affiche, sans aucune action de l'utilisateur. Une mise à jour automatique des données au démarrage déclenche l'enregistrement, et donc le message.

**Pourquoi c'est gênant.** Le message perd son sens : l'utilisateur ne sait plus si ce qu'il vient de saisir a vraiment été enregistré.

**Proposition.** N'afficher « ✓ Enregistré » qu'après une action de l'utilisateur. Les enregistrements automatiques du démarrage doivent rester silencieux.

### 1.2 Boutons flottants qui cachent le contenu
**Constat.** Dans le Calendrier, le bouton d'ajout et le bouton Pony Assist, superposés en bas à droite, couvrent la pastille « À prévoir » des événements (« À pré… » coupé). Pony Assist couvre aussi le bas des listes sur les autres pages.

**Proposition.**
- Ajouter en bas de chaque page une marge égale à la hauteur des boutons flottants (environ 90 px), pour que le dernier élément reste entièrement visible en fin de défilement.
- Dans le Calendrier, garder un seul bouton flottant : fusionner « ajouter » dans Pony Assist, ou placer « ajouter » en haut de page.

### 1.3 Carnet de santé : repères non expliqués
**Constats.**
- Pastilles « 84 J », « 12 J », « 13 J » : on ne sait pas si c'est « dans 84 jours » ou « il y a 84 jours ».
- Pastille « 0 » devant « Affections chroniques » : rien ne dit ce qu'elle compte.
- Bordure gauche verte, orange ou beige selon les lignes, sans légende.
- Contraste de ces pastilles mesuré à 3,2 pour 1 (texte blanc sur orange, en 11 px), sous le minimum de 4,5 pour 1.

**Proposition.**
- Écrire « dans 12 j » ou « en retard de 3 j » en toutes lettres. Si c'est trop long, afficher une petite légende sous le titre : « ● à jour ● à prévoir bientôt ● en retard ».
- Utiliser un orange plus foncé (par exemple #B45309) avec un texte de 12 px en gras.
- Ne pas afficher la pastille « 0 ».

### 1.4 Cibles tactiles trop petites
**Constat.** La recommandation est de 44 × 44 px (Apple) ou 48 × 48 px (Android).
- En-tête : 4 icônes de 32 × 32 px (recharger, courses, recherche, météo).
- « Nom de l'écurie à renseigner » : 159 × 16 px.
- Fiche cheval : 91 éléments de moins de 40 px (boutons « Replier » de 32 px, champs de 34 px de haut, liens de 14 px de haut).
- Stock : filtres de 28 px de haut.

**Proposition.**
- Passer la zone tactile des icônes à 44 px, sans agrandir le dessin : marge intérieure.
- Donner 44 px de haut aux champs et aux filtres.
- Rendre toute la ligne cliquable plutôt que le seul petit lien.

---

## 2. Priorité 2

### 2.1 Textes trop petits
**Constat.**
- Fiche cheval : 59 textes de 10 à 11 px (libellés des champs « Nom usuel », « Race », « Hauteur au garrot »…).
- Budget : 9 textes de 10 à 11 px (« Total de la période », « JAN 27 »).
- En-tête : « Nom de l'écurie à renseigner » en 11,7 px.

Sous 12 px, la lecture devient difficile en plein air, à l'écurie, un cas d'usage courant.

**Proposition.**
- Minimum de 12 px partout.
- Libellés des champs : 13 px.
- Texte courant : 15 px, comme aujourd'hui.

### 2.2 Pages vides sans aide
**Constat.**
- Ration vide : phrase de 12 px alignée à gauche, coupée en « … Ajouter un aliment / ». », et petit bouton.
- Budget vide : « Aucune dépense sur cette période » répété deux fois.

**Proposition.** Un « état vide » soigné et centré, avec :
- une illustration de cheval (le style existe déjà) ;
- une phrase qui dit à quoi sert la page ;
- un grand bouton d'action.

Exemple pour la ration : « La ration de Bella est vide. Ajoute son foin et ses aliments pour calculer ses apports. [+ Ajouter un aliment] ».

### 2.3 Accueil
**Constat.** L'onglet d'accueil affiche la même liste que « Mes chevaux ». La vue d'ensemble de la journée existe dans Pony Assist (« Aujourd'hui tu dois… » : soins, rendez-vous, stock bas, pesées, pharmacie) mais pas sur l'écran d'accueil.

**Proposition.** En haut de la liste des chevaux, un bandeau « Aujourd'hui » reprenant ces mêmes pastilles, qu'on touche pour aller à l'écran concerné. On voit l'essentiel sans ouvrir l'assistant.

Autres points de cet écran :
- Le bouton « 0 cheval archivé » est inutile quand il n'y en a aucun : le masquer à 0. Au pluriel, écrire « 2 chevaux partis ».
- Le bouton rouge avec un téléphone n'a pas de texte : ajouter « Urgence » sous l'icône, pour qu'on comprenne qu'il appelle le vétérinaire.

### 2.4 Cartes des chevaux
**Constats.**
- La colonne de l'avatar laisse un grand vide beige sous le cheval.
- L'âge est écrit deux fois : « Pur-Sang Arabe (15 ans) » puis « 15 ans ».
- « Race non renseignée » apparaît à côté d'un titre qui contient déjà la race.

**Proposition.**
- Réduire la hauteur des cartes à celle de l'avatar.
- Écrire l'âge une seule fois.
- Placer sous le nom les informations utiles du jour : prochain soin, alerte, poids.

### 2.5 Budget : deux périodes côte à côte
**Constat.** Deux blocs « Période » (JAN 27 et DÉC 26) avec les mêmes totaux, sans titre pour dire que c'est une comparaison.

**Proposition.** Un seul sélecteur de période, et une ligne « par rapport à décembre : +12 % » ; ou un titre « Comparer deux périodes » au-dessus des deux blocs.

---

## 3. Priorité 3 : finitions

### 3.1 Version ordinateur
**Constat.** À 1 280 px de large, les lignes de la fiche cheval s'étirent sur toute la largeur. Le titre est à gauche, la flèche à 1 200 px : l'œil doit traverser tout l'écran. La barre du bas s'étale aussi.

**Proposition.**
- Limiter la largeur du contenu à environ 760 px, centré.
- Ou, à partir de 1 100 px, passer sur deux colonnes : liste des chevaux à gauche, fiche à droite.
- La barre du bas peut devenir une barre latérale à gauche.

### 3.2 Deux styles d'icônes
**Constat.**
- En-tête et sections de la fiche : icônes plates au trait.
- Barre du bas et tuiles du Budget (pièces, étincelles, courbe) : icônes 3D en couleur.

Les deux sont réussis, mais ensemble ils donnent une impression d'assemblage.

**Proposition.** Garder les illustrations 3D pour les moments d'accueil (états vides, assistant, avatars) et des icônes plates partout où l'on agit : barre du bas, tuiles, boutons.

### 3.3 Rappels « à renseigner »
**Constat.** « Nom de l'écurie à renseigner » (en-tête) et « Propriétaire non renseigné » (en rouge, souligné) s'affichent en permanence. Le rouge est la couleur des alertes de santé : ici il inquiète pour une simple information manquante.

**Proposition.**
- Informations manquantes en gris avec un petit « + Ajouter ».
- Rouge réservé aux vraies alertes (soins en retard, stock épuisé).
- Une fois l'écurie renseignée, son nom en en-tête devient utile ; d'ici là, afficher « Ponygest ».

### 3.4 Boutons
**Constat.** Les boutons d'ajout verts font environ 30 px de haut, en 13 px (« Ajouter un cheval », « Ajouter une spécialité », « Ajouter un aliment »). Ailleurs, les boutons principaux font 44 px.

**Proposition.** Deux tailles seulement : 44 px pour l'action principale d'une page, 36 px pour les actions secondaires dans une liste.

---

## Ce qui fonctionne bien (à garder)

- **Couleurs** : beige, vert et brun, sobres, lisibles, propres au monde équestre. Aucun problème de contraste sur le texte courant.
- **Une seule police** (Poppins), avec une hiérarchie claire des titres.
- **Fiche cheval en sections** (Identité, Alimentation, Carnet, Équipements, Activité) : simple à comprendre, avec fil d'Ariane et retour fiable.
- **Calendrier** : légende des couleurs, mois lisible, événements regroupés.
- **Pony Assist** : suggestions de départ (« échéances du jour », « actions de ce soir ») et cartes à valider ✔ / ✕, très clair.
- **Illustrations des chevaux** : un vrai capital de marque.

---

## Ordre de travail proposé

1. **Lot rapide** (une version, fait en V360, sauf le nom « Ponygest » en en-tête, gardé tel quel) : points 1.1, 1.2, 1.3, 2.3 (« 0 cheval archivé », bouton Urgence) et 3.3.
2. **Lisibilité** (fait en V362) : points 1.4 et 2.1 (cibles de 44 px, textes de 12 px au minimum), écran par écran, avec comparaison des captures avant / après.
3. **États vides** (2.2) et **cartes des chevaux** (2.4) : fait en V363 (la hauteur des cartes est gardée, elle suit celle de la photo).
4. **Accueil « Aujourd'hui »** (2.3) et **Budget** (2.5) : fait en V364 (le bandeau est placé au-dessus des boutons).
5. **Version ordinateur** (3.1) : fait en V365 (pages centrées sur 880 px à partir de 1 000 px de large). **Icônes** (3.2) : à décider.
