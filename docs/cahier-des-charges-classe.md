# Cahier des charges Ponygest, classé par difficulté

Version 99, 30/12/2026 (V309 à V315 : caddie, fournisseur du rachat, import des contacts, IA dans la photo, fiche technique, paramètres et Mon compte, pharmacie, bilan de la ration, liste de courses, Mes chevaux, n°347 à n°391 ; V308 : ligne « remplir le stockage » lisible, n°346 ; V307 : plus de « i » des informations manquantes, n°345 ; V306 : paramètres dans Mon compte, roue crantée supprimée, n°344 ; V305 : plus de cloches d’alerte, n°343 ; V304 : liste des races, nouvel intervenant dans l’assistant, n°341 et n°342 ; V303 : stock de sécurité supprimé, n°340 ; V302 : retour depuis Stock › Alimentation, sacs par mois, cartes Mes chevaux à bandeau, n°337 à n°339 ; V301 : capacité de stockage et liste de courses, n°336 ; V300 : doses du fabricant par tranche de poids, n°335 ; V299 : « Cheval trop maigre » en infobulle, n°334 ; V298 : calculateur, propositions classées, conseils des autres affections, infobulles, paille à 0,20 €/kg, n°333 ; V297 : calculateur, affections chroniques expliquées sous chaque ration et 3ᵉ encart adapté, n°332 ; V296 : calculateur, prix pris chez les revendeurs quand la fiche n’a pas de prix de référence, n°331 ; V295 : calculateur, « repères » renommés « critères », explication au toucher, n°330 ; V294 : section Stock harmonisée (police 14 px, mêmes interlignes, boutons sans dépassement), « Aliments archivés » masqués quand une fiche est ouverte, boutons du Stock qui s’affichaient sous l’Historique, n°329 ; V293 : section Stock de la fiche aliment (lignes de séparation, bouton « Chevaux consommateurs »), détail « Sucres + amidon » corrigé, n°327 et n°328 ; V292 : n°326 terminée, 11 matières premières INRAE ajoutées à la base commune et reconnues par le calculateur ; V291 : foin de luzerne en brins dans la base commune et reconnu par le calculateur, n°326 ; base commune : 6 aliments de l’IFCE ajoutés, n°324 ; n°326 ajoutée : rappel Feedipedia ; V290 : valeurs non déclarées complétées par les tables INRAE, une ligne par aliment avec « Compléter la fiche », bouton « Calculer 5 propositions », aucun aliment retiré de la ration actuelle, n°324 ; V289 : note d’état corporel hors de 2,5 à 3,5, alertes sourcées et mode « perte de poids », n°324 ; V288 : calculateur aligné sur l’IFCE, n°324 : besoins des tables IFCE, qualité du foin, paille, repères IFCE, 5ᵉ proposition « le plus de fourrage » ; V287 : fiche aliment Stock ouvert, stock plein / entamé / total, n°325 ; n°324 ajoutée : calculateur comparé à l’IFCE ; V286 : tests de toutes les fonctions par statut de compte, n°26, limite de chevaux du plan rétablie, 4ᵉ proposition du calculateur réparée ; V285 : nettoyage du code étape 1, n°33 ; V284 : compression des images, n°34 ; V283 : page des sources, n°42 ; V282 : « Supprimer » un cheval parti, n°88 ; V281 : rations enregistrées pour plus tard, caddie « Où acheter » à côté de chaque aliment, propositions « Ration actuelle » / « Nouvelle ration »). 389 demandes, classées à partir de `cahier-des-charges.md`, qui garde le texte exact de chaque demande.

**Livraison V236 (17/12/2026)** : tout le Niveau 1 est fait (31 demandes cochées ☑). Choix faits sur les questions ❓ : n°14 = disquette retirée, la fiche s'enregistre toute seule à chaque champ modifié, l'export reste ; n°87 = le titre devient « 1 cheval parti » / « 3 chevaux partis » et le nombre de droite est retiré ; n°110 = seul le titre de l'encart « Pré » devient « Pâture » (Box/Pré de la Localisation inchangés). Même règle que la n°14 pour la n°9 : les Seuils d'alerte s'enregistrent tout seuls.

**Livraison V237 (17/12/2026)** : parties « Paramètres et écurie » et « Fiche cheval, navigation » faites (15 demandes cochées 🟢). Corrigés aussi dans cette version : n°68 (coin vert collé au bord), n°72 (prochain vaccin = dernier vaccin + récurrence, ex. 1er décembre → 1er décembre), n°83 (bouton actualiser à la place du « + », températures en colonnes).

**Livraison V238 (17/12/2026)** : tout le reste du Niveau 2 est fait (33 demandes cochées 🟠 : Poids, Alimentation, Stock et fiche aliment, Carnet de santé et intervenants, Calendrier et compte). Choix faits : n°113 = stock de sécurité de 1 contenant par défaut pour chaque aliment, « Commander N jours avant » et l'alerte rouge « < 5 jours » retirés ; n°111 = conso réelle calculée sur les ouvertures de contenants (2 ouvertures minimum) ; n°80 = liste des mois tout en haut, « Les 7 prochains jours », « Mois en cours » ouvert avec sa légende, « Les 12 prochains mois » replié ; n°106 = un événement ajouté à la main s'affiche comme « RDV pris » (ou « Fait » une fois passé) ; n°86 = Mon compte › Abonnement affiche les fichiers envoyés (utilisé / limite du plan, espace restant) et les données gardées sur l'appareil (≈ 5 Mo).

**Livraison V246 (20/12/2026)** : 6 retours sur la V245 faits (cochés 🌸, n°234 à 239) : liste Mes chevaux (photos de même largeur, triangles d’alerte remis, bouton d’urgence sur la ligne des boutons), titres de la fiche cheval sur toute la hauteur de l’écran, fil d’Ariane sur la ligne du titre, « Équipements & Localisation » sur une ligne. Correctif de lenteur : l’ordonnanceur ajouté en V245 est retiré (chargement revenu de 4,4 s à 1,6 s).

**Livraison V245 (20/12/2026)** : 12 retours sur la V244 faits (cochés ⭐, n°221 à 233 sauf n°224 annulée) : Mes chevaux (photos entières, cartes de même hauteur), « Parti » à droite, cloches colorées à droite sans fond, icônes d’intervenants réduites, espaces du carnet, bouton « Ajouter une spécialité » (+ flottant retiré), pas de pastille si non récurrent, page intervenant (icône de récurrence verte/grise, encarts sans fond), facture de plusieurs chevaux (liste au premier plan, frais communs par poste dans le Budget), bouton Stock vers la page de choix, et une première passe du nettoyage contre l’affichage des anciennes mises en page.

**Livraison V244 (20/12/2026)** : 17 retours sur la V243 faits (cochés ⚪, n°200 à 220 sauf simulations n°201 et 208-210) : sections ouvertes sans cadre ; RDV estimé sous l’heure ; fiche aliment (caddie plat, « Apport nutritionnel », titre Stock avec fin estimée, icônes i alignées, textes homogènes) ; liste des chevaux sur fond blanc ; fiche cheval en liste avec pastilles rondes, sans fond ni triangle ; tableaux à 2 colonnes sans bordure ; encarts UFC d’origine ; document de la nouvelle visite page par page ; visite pour plusieurs chevaux (document partagé, suppression liée).

**Livraison V243 (19/12/2026)** : 6 retours sur la V242 faits (cochés 🔴, n°194 à 199) : IA de la Nouvelle visite qui classe chaque ligne de facture (vaccin, vermifuge, pharmacie, soin) et propose les vaccins et vermifuges de tous les chevaux ; suppression d’une visite avec ses entrées liées proposées une par une ; marges réduites et encarts collés en tableau sur toutes les pages, bordures neutres ; triangle d’échéance des intervenants (rien si RDV pris) ; calendrier avec ses espacements et la légende sous les filtres.

**Livraison V242 (19/12/2026)** : 6 retours sur la V241 faits (cochés ⚫, n°187 à 191) : aperçu du document choisi à la place de la photo dans la Nouvelle visite ; « RDV » au lieu de « Rendez-vous » ; encart RDV des intervenants revu (grille alignée, bande verte, corbeille simple) ; toutes les icônes Google Agenda retirées. La synchro Google Agenda dans les deux sens (n°192) est codée mais reste masquée : elle attend la configuration Google et la mise en ligne côté serveur. n°193 (iPhone) reste à étudier.

**Livraison V241 (19/12/2026)** : 12 retours sur la V240 faits (cochés 🟡, n°175 à 186) : bandeau du haut en gris, roue crantée d’origine, bouton météo plat ; boutons de Mes chevaux pleine largeur ; plan de l’écurie (glisser les secteurs, tâches Matin / Midi / Soir, renommer en touchant le nom) ; crayons remplacés par le toucher du texte partout ; intervenant (RDV aligné et plus large, « Ajouter une visite » toujours visible, historique aligné) ; Nouvelle visite (✨ dans le titre, photo + document + coût, intervenant en texte gris avec liste et saisie) ; IA : un soin par ligne de facture et facture à plusieurs chevaux (question pour créer la visite de chaque cheval, frais communs répartis).

**Livraison V240 (19/12/2026)** : retours sur la V239 et maquettes du Niveau 3 faits (cochés 🟤) : bouton urgence, bouton retour, icône Propriétaire, fiche aliment en 3 colonnes, filtres du Stock, fenêtre « Nouvelle visite » avec IA (plusieurs soins, vaccins, vermifuges, pharmacie), plan de l’écurie (n°5, proposition A, photo ou croquis et dessin propre), Pharmacie présentée comme les aliments avec lecture d’un ticket, boutons « Ajouter un cheval » et « Chevaux archivés ». Les fonctions IA « dessin propre » et « ticket de pharmacie » attendent la mise à jour de la fonction IA du serveur.

**Livraison V239 (19/12/2026)** : 24 retours sur la V238 faits (cochés 🟣, n°117 à 141 sauf la n°130, encore en attente de ta réponse). Choix faits : n°119 = un cheval parti est archivé tout seul dans « Chevaux partis » à sa date de départ ; n°122 = graphique du poids avec l'objectif NEC de chaque pesée seulement (3 par défaut), objectifs du haut retirés ; n°138 = « Unité » et « Contenant » écrits dans les champs. Corrigé aussi : l'heure des RDV des intervenants était perdue au rechargement (n°141).

**Comment le lire**
- Les numéros (n°X) sont ceux du cahier d'origine.
- Une case cochée veut dire que la modification est faite dans la version d'index.html livrée avec ce document :
  - ☑ = fait dans la V236
  - 🟢 = fait dans la V237
  - 🟠 = fait dans la V238
  - 🟣 = fait dans la V239
  - 🟤 = fait dans la V240
  - 🟡 = fait dans la V241
  - ⚫ = fait dans la V242
  - 🔴 = fait dans la V243
  - ⚪ = fait dans la V244
  - ⭐ = fait dans la V245
  - 🌸 = fait dans la V246
  - 🔵 = fait dans la V247
- Ressources mobilisées :
  - 🎨 design (CSS, mise en page, libellés)
  - 🧩 fonction de l'appli (JavaScript, données locales)
  - 🤖 IA (Gemini : coût en analyses IA, réponses à cadrer)
  - 🗄️ base Supabase (tables, comptes, migration)
  - 🖼️ maquette ou proposition à valider avant de coder
  - ❓ question à te poser avant de coder
- Les durées sont des estimations de travail de ma part, tests compris.

**Avant de commencer (règle n°57)**
- Je relis les demandes liées entre elles et je te pose les questions marquées ❓.
- Exports : n°14, 38-40, 56-57.
- Croix : n°16, 35.
- Disquettes : n°2, 9, 14, 35.
- Boutons « + » au-dessus de Pony Assist : n°22, 74, 106.

---

## Niveau 1 : petites modifications
*Design léger, libellé, taille, élément à retirer ou à déplacer. Environ 5 à 20 minutes chacune.*

### Bandeau et paramètres
- [x] ☑ **n°1** : aligner « Admin », la roue crantée et le nom de l'écurie, en lignes de la hauteur des icônes de droite. 🎨
- [x] ☑ **n°9** : retirer la disquette et la croix des Seuils d'alerte. 🎨
- [x] ☑ **n°10** : Suivi de l'écurie, dans les alertes passer à la ligne après « Urgent : » (texte en dessous). 🎨
- [x] ☑ **n°7** : Suivi de l'écurie, mettre les bonnes icônes sur les sous-sections. 🎨

### Fiche cheval
- [x] ☑ **n°14** : retirer la disquette de la fiche cheval et garder seulement l'export. 🎨 ❓ (à vérifier avec n°57)
- [x] ☑ **n°15** : retirer la fonction « détourer la photo ». 🧩
- [x] ☑ **n°11** : masquer le mode vocal de l'assistant « nouveau cheval ». 🧩
- [x] ☑ **n°46** : objectif NEC prérempli à 3 et validé pour un nouveau cheval. 🧩
- [x] ☑ **n°48** : retirer « Déterminer mon objectif ✨ » et le bloc « Objectif de poids (IA) ». 🧩
- [x] ☑ **n°68** : Affections chroniques, nombre dans un triangle vert en haut à gauche. 🎨
- [x] ☑ **n°69** : Carnet de santé, retirer « Synthèse IA » et « Exporter le carnet ». 🎨
- [x] ☑ **n°70** : pastilles des jours restants des intervenants, retour au vert du site. 🎨
- [x] ☑ **n°72 (avec n°71)** : Vaccins et vermifuges, texte fixe « Prochain vaccin : [date] » calculé d'après la récurrence. 🧩
- [x] ☑ **n°73** : case « Fait » juste sous « Prochain vaccin ». 🎨
- [x] ☑ **n°110** : titre « Pré » remplacé par « Pâture ». 🎨 ❓ (même chose pour Box/Pré dans la Localisation ?)

### Pesées et poids
- [x] ☑ **n°50** : fenêtre de pesée, fond blanc pour l'icône appareil photo. 🎨
- [x] ☑ **n°52 (remplace n°51)** : « Poids estimé » petit et gris, « X kg » en gros vert foncé à droite de la photo. 🎨
- [x] ☑ **n°53** : retirer « (1 pt ≈ 10 % du poids) ». 🎨
- [x] ☑ **n°54** : « Objectif de points NEC… » sur une seule ligne. 🎨
- [x] ☑ **n°85** : bouton « Nouvelle pesée » au design de l'historique, fond blanc et deux fois plus large. 🎨

### Alimentation et Stock
- [x] ☑ **n°23** : liste des aliments de la rubrique Alimentation, retirer le triangle de couleur. 🎨
- [x] ☑ **n°29** : titre « Informations nutritionnelles » beaucoup plus petit. 🎨
- [x] ☑ **n°30** : bouton « + » au même style que les noms des fournisseurs. 🎨
- [x] ☑ **n°58** : Eau, « Consommation par jour » sur une seule ligne. 🎨
- [x] ☑ **n°62** : graphique de la Pâture, légende de l'axe de gauche (unité et échelle). 🎨
- [x] ☑ **n°95** : « Dernier sac acheté » devient « Derniers achats » partout. 🎨

### Calendrier, météo, Mes chevaux
- [x] ☑ **n°81** : filtre « Tout » devient « Tous les postes ». 🎨
- [x] ☑ **n°83** : météo 7 jours, bouton actualiser placé comme le « + » et températures alignées. 🎨
- [x] ☑ **n°108** : nouvelle icône « ajouter un cheval » (image fournie, fond à retirer). 🎨
- [x] ☑ **n°87** : encart « Chevaux partis », nombre placé devant et doublon de droite retiré. 🎨 ❓ (qu'est-ce qui doit être « juste devant » ?)

### Icônes dessinées
- [x] ☑ **n°35** : toutes les croix et disquettes dessinées en noir. 🎨

*Niveau 1 terminé dans la V236.*

---

## Niveau 2 : modifications moyennes
*Une fonction ou plusieurs écrans à revoir, sans IA ni base de données. Environ 30 minutes à 2 heures chacune.*

### Paramètres et écurie
- [x] 🟢 **n°2** : fenêtre de la roue crantée en liste (« Écurie », « Seuils d'alerte »), sans titre ni disquette ni croix. 🎨🧩
- [x] 🟢 **n°3** : Identité et localisation de l'écurie en tableau à 2 colonnes, nouvelles couleurs de fond. 🎨
- [x] 🟢 **n°4** : « Hébergement, litière et eau » renommé « Hébergement », affiché en liste. 🎨
- [x] 🟢 **n°6** : plages horaires sorties de la Météo dans leur propre encart. 🎨🧩
- [x] 🟢 **n°8** : Météo et Suivi de l'écurie en encarts, icônes à jour. 🎨

### Fiche cheval, navigation
- [x] 🟢 **n°12** : « Configuration à terminer » ne montre que les étapes incomplètes. 🧩
- [x] 🟢 **n°13** : « Parti » sous la photo : fenêtre date de départ, puis « archiver ? ». 🧩🎨
- [x] 🟢 **n°16** : même croix de fermeture en haut à droite dans tous les encarts du site. 🎨🧩
- [x] 🟢 **n°18** : avatar obligatoire à la création d'un cheval. 🧩
- [x] 🟢 **n°56 + n°57** : fiche cheval sans bandeau ni identité pendant la navigation, fil d'Ariane (avatar › section › sous-section), export à droite du titre. 🎨🧩 ❓ (« bandeau audio » = bandeau du haut ?) → fait : l'identité du cheval (photo, âge, affections, export) est masquée dès qu'une rubrique est ouverte ; le bandeau du haut de l'appli est gardé.
- [x] 🟢 **n°65** : marges réduites partout pour gagner de la largeur. 🎨
- [x] 🟢 **n°66** : titres des sous-sections sur 2 lignes au plus, partout. 🎨
- [x] 🟢 **n°109** : confirmation avant de remplacer les coordonnées d'un propriétaire. 🧩
- [x] 🟢 **n°115** : assistant « nouveau cheval », intervenants repris des autres chevaux sans doublons (ex. Julie Samama une seule fois). 🧩

### Poids
- [x] 🟠 **n°44** : paramètres de poids vides si non saisis (plus de valeurs grisées préremplies, 0 accepté). 🧩
- [x] 🟠 **n°47** : flèche arrondie de « objectif kg » vers « objectif NEC », avec un i. 🎨
- [x] 🟠 **n°49** : « Questionnaire au toucher » en lien sans bordure sous le champ NEC. 🎨
- [x] 🟠 **n°55** : un seul calcul NEC ↔ kg partout (les pesées et le Suivi Poids/NEC divergent). 🧩
- [x] 🟠 **n°116** : graphique du suivi du poids : objectif NEC (courbe actuelle) ET objectif en kg, quel que soit le type d'objectif choisi, l'objectif en kg en zone colorée claire, bien distincte de la courbe NEC (avec n°55). 🎨🧩

### Alimentation
- [x] 🟠 **n°21** : ration en lignes repliables (aliment + total/jour, puis matin/midi/soir). 🎨🧩
- [x] 🟠 **n°22** : Ration, « Ajouter un aliment » remplacé par le gros « + » au-dessus de Pony Assist. 🎨🧩
- [x] 🟠 **n°37** : clic sur « UFC calculé » ouvre le bilan nutritionnel. 🧩
- [x] 🟠 **n°43** : source IFCE indiquée dans les infobulles UFC cible et UFC calculé. 🎨
- [x] 🟠 **n°59** : Eau, mention « Enregistré » et « appliquer à tous les chevaux ? ». 🧩
- [x] 🟠 **n°61** : Pâture, textes entiers visibles et icônes i sur la même ligne. 🎨
- [x] 🟠 **n°63** : UFC cible et calculée côte à côte avec un petit bouton « Bilan » dessous, dans un seul cadre. 🎨🧩
- [x] 🟠 **n°64** : graphique des données brutes, valeur dans la barre à droite, barres de même hauteur, texte blanc ou beige. 🎨

### Stock et fiche aliment
- [x] 🟠 **n°92** : filtre « Tous les chevaux » sous le titre Alimentation (liste alphabétique). 🧩
- [x] 🟠 **n°93** : graphique des achats, kg au-dessus des barres et courbe du prix unitaire sur une 2e échelle. 🎨🧩
- [x] 🟠 **n°94** : bouton « Cumulé » en premier, achats et consommation cumulés, prix moyen, mois en cours plus clair. 🧩
- [x] 🟠 **n°98 + n°104** : nouveaux champs cendres, lysine, méthionine, thréonine, vitamine C et biotine. 🧩
- [x] 🟠 **n°102** : type d'aliment en haut, nouvelles valeurs (Fourrage, Fibre, Concentré, Complément/équilibreur, CMV, Huile, Autre). 🧩
- [x] 🟠 **n°103** : saisie par kg brut, conversion en MS dessous et bouton « 88 % standard ». 🧩
- [x] 🟠 **n°105** : dernier consommateur archivé ou supprimé, alors proposer d'archiver l'aliment. 🧩
- [x] 🟠 **n°111** : conso réelle = chaque contenant ouvert réparti jour par jour jusqu'à l'ouverture suivante (graphique, moyenne du mois, et remplace la moyenne sur les achats ; contenant en cours = rythme du précédent). 🧩
- [x] 🟠 **n°112** : infobulle « i » à côté des moyennes de consommation (référence et réelle) qui explique le calcul (à faire avec n°111). 🎨
- [x] 🟠 **n°113** : stock de sécurité par aliment (en sacs, rounds, litres, bidons), réglé dans Seuils › Alimentation, ligne soulignée en pointillé sur la fiche aliment ; réglable au choix en unités OU en jours (l'autre valeur calculée à côté : « 1 round → 9 jours », et « (≈ 9 jours) » sur la fiche) ; date de commande = jour où il ne reste que ce stock ; suppression de « Commander N jours avant » ; 1 contenant par défaut ; rouge quand le stock passe sous le stock de sécurité (l'alerte « < 5 jours » est supprimée). 🧩
- [x] 🟠 **n°114** : formulaire « Ajouter un aliment » : champ unité (unités existantes + saisie libre) à côté de kg/L, champs bien répartis et lisibles en entier, 1 unité achetée par défaut (au lieu de 8), message « rempli depuis la base » sous cette ligne. 🎨🧩

### Carnet de santé et intervenants
- [x] 🟠 **n°74** : « Ajouter une spécialité » devient un « + » au-dessus de Pony Assist. 🎨🧩
- [x] 🟠 **n°75** : nouvelle visite d'intervenant (favori par défaut, champ Affection, coût avant l'IA, « Ajouter un protocole » et archivage). 🧩 (à faire avec la maquette n°76) → fait sans attendre la maquette : liste des intervenants de la spécialité (favori ★ présélectionné, « Nouvel intervenant… »), champ Affection, coût juste avant l'IA, « Ajouter un protocole » par étapes puis « archiver ce protocole ? ». La maquette n°76 pourra encore changer la présentation.
- [x] 🟠 **n°77** : BUG, validation de l'import depuis les contacts cachée derrière la fenêtre. 🧩
- [x] 🟠 **n°78** : fenêtre Coordonnées (titre qui chevauche, intervenant connu → « remplir ses coordonnées ? », « Ajouter ce contact » à la place de la disquette). 🎨🧩

### Calendrier et compte
- [x] 🟠 **n°79** : cadre des 7 prochains jours de la couleur de l'alerte la plus grave. 🧩
- [x] 🟠 **n°80** : calendrier avec filtre de mois, « Mois en cours » ouvert, « 12 prochains mois », légende au-dessus. 🎨🧩
- [x] 🟠 **n°106** : bouton (icône fournie) pour ajouter un événement manuel au calendrier. 🧩
- [x] 🟠 **n°107** : anniversaires (chevaux et propriétaires) avec leur couleur et une bougie, et champ date de naissance du propriétaire. 🧩
- [x] 🟠 **n°86** : espace de stockage restant dans Mon compte. 🧩🗄️ (lecture seule)


### Retours sur la V238 (livrés dans la V239, sauf n°130 en attente)
- [x] 🟣 **n°117** : icône « ajouter un cheval » qui clignotait entre l'ancienne et la nouvelle. 🧩
- [x] 🟣 **n°118** : NEC, « Questionnaire au toucher » devient « Aide », à droite du titre NEC et du i, aligné sur le bord droit du champ. 🎨
- [x] 🟣 **n°119** : un cheval « Parti » passe tout seul dans « Chevaux partis » à sa date de départ (plus de question d'archivage). 🧩
- [x] 🟣 **n°120** : note grisée sous « Parti » : « Sera archivé dans « Chevaux partis » le … ». 🎨
- [x] 🟣 **n°121** : graphique du suivi du poids : objectif NEC en fine barre verte à côté de chaque barre de pesée (plus de ligne), chiffre de NEC réelle bien lisible. 🎨
- [x] 🟣 **n°122** : Suivi Poids / NEC sans « Objectif de poids », « Objectif de NEC » ni flèche ; le graphique montre l'objectif NEC saisi dans chaque pesée (3 par défaut), plus d'objectif en kg. 🎨🧩
- [x] 🟣 **n°123** : Ration repliée : nom de l'aliment et total sur une seule ligne (nom trop long coupé par « … »), tous les encarts de même hauteur. 🎨
- [x] 🟣 **n°124** : Ration : lien « Tout déplier / Tout replier » en haut de la liste des aliments. 🧩
- [x] 🟣 **n°125** : Ration : disquette déplacée dans le titre, à droite du bouton export (avant la croix). 🎨
- [x] 🟣 **n°126** : Eau (suite de n°59) : la question « appliquer à tous les chevaux ? » est posée en quittant la page Eau, seulement si une donnée a été modifiée. 🧩
- [x] 🟣 **n°127** : Bilan nutritionnel : le « ? » d'un élément montre les repères IFCE, les sources alimentaires puis la contribution par aliment (le calcul pour les rapports) ; la barre ouvre la même fiche. 🧩
- [x] 🟣 **n°128** : Stock : filtre « Tous les chevaux » sur fond beige foncé, sans la tête de cheval. 🎨
- [x] 🟣 **n°129** : graphique (les boutons Cumulé / Par mois / Par année sont ceux du graphique de la fiche aliment du Stock) : boutons alignés sur l'axe vertical, légende sur 2 lignes au plus (police réduite, libellés raccourcis). 🎨
- [x] 🟤 **n°130** : Calendrier, carte « Mois en cours » : légende (RDV pris, À prévoir, En retard, Fait, Anniversaire) sur une seule ligne. 🎨 (choix du 19/12 : police plus petite ; fait en V240)
- [x] 🟣 **n°131** : tous les graphiques en barres (Suivi Poids / NEC, graphique des aliments) : les chiffres se décalent pour ne chevaucher ni un autre chiffre, ni un point, ni une courbe, avec un contour clair pour rester lisibles. 🧩🎨
- [x] 🟣 **n°132** : fiche aliment, Informations nutritionnelles : textes et champs sur toute la zone beige, ce qui est entre parenthèses (unité) en plus petit à la ligne, titre sur 2 lignes de la hauteur du champ. 🎨
- [x] 🟣 **n°133** : fiche aliment, « Type d'aliment » : champ élargi ; police réduite seulement si le choix ne tient pas. 🎨
- [x] 🟣 **n°134** : Consommations : « i » avant les textes, moyenne réelle du mois sur une ligne (mois abrégé). 🎨
- [x] 🟣 **n°135** : stock restant incohérent (ex. Exquis : 42,5 kg affichés pour 2 sacs pleins + 0,5 kg estimé) → un seul calcul pour « estimés dans le sac en cours » et « Quantité restante », le jour d'ouverture compte comme consommé. 🧩
- [x] 🟣 **n°136** : fiche aliment, bloc stock : titres « Consommations » et « Stock restant » retirés, barre entre quantité restante et stock de sécurité, même police, « i » devant « Prochaine commande » (date reportée au calendrier), textes sans « i » alignés sur ceux qui en ont. 🎨
- [x] 🟣 **n°137** : Informations nutritionnelles regroupées en catégories cliquables (dépliables). 🎨🧩
- [x] 🟣 **n°138** : formulaire d'ajout d'un aliment : disquette et croix sur la ligne du titre, libellés « Unité » et « Contenant » dans les champs, contenants au pluriel entre parenthèses (Sac(s), Bidon(s), Seau(x)…). 🎨
- [x] 🟣 **n°139** : fiche aliment : « + » simple dans un rond à côté de « Derniers achats » et « Dernier sac ouvert ». 🎨
- [x] 🟣 **n°140** : intervenants, coordonnées : poubelle à côté du crayon, icône au trait même style et taille que le crayon, trait bordeaux du site. 🎨
- [x] 🟣 **n°141** : calendrier : « Les 7 prochains jours » sans le nombre d'échéances, sur une ligne ; RDV du même intervenant même jour même heure = un seul encart avec les chevaux côte à côte, heure affichée. 🎨🧩 (corrigé aussi : l'heure du RDV était perdue au rechargement)

### Retours sur la V239 (livrés dans la V240)
- [x] 🟤 **n°142** : intervenants, RDV : « Rendez-vous le » + champ date sur une ligne ; RDV pris = date soulignée en pointillés, modifiable au toucher ; ligne dessous : « à » + heure, icône Google Agenda et poubelle simple (à la place de la croix). 🎨🧩 (fait en V240)
- [x] 🟤 **n°143** : bilan, « ? » : contribution par aliment classée du plus grand apport au plus petit. 🧩 (fait en V240)
- [x] 🟤 **n°144** : barre du bas : Stock avant Calendrier. 🎨 (fait en V240)
- [x] 🟤 **n°145** : bouton urgence (n°36) seulement sur la page Mes chevaux. 🎨 (fait en V240)
- [x] 🟤 **n°146** : bouton urgence (n°36) : téléphone simple et plat à la place de la croix. 🎨 (fait en V240)
- [x] **n°147** : bouton retour (n°28) : flèche noire longue dans un petit rectangle arrondi sans 3D (≈ 4 caractères), au-dessus du titre de la rubrique, icône de la rubrique sur la hauteur des deux lignes. 🎨🧩 🖼️ (maquette envoyée le 19/12 ; remplacée par n°152, considérée faite le 20/12)
- [x] 🟤 **n°148** : bandeau du haut : icônes plates noires, 3 propositions. 🖼️🎨 (choix A le 19/12 : traits noirs sans fond ; fait en V240)
- [x] 🟤 **n°149** : Chevaux partis : encart réduit au minimum, « Archive » en petit sous le titre. 🎨 (fait en V240)
- [x] **n°150** : bouton retour (n°28) : flèche plus courte à côté du titre, même couleur que le titre, icône de la rubrique à sa taille normale. 🎨🖼️ (maquette validée, voir n°152 ; considérée faite le 20/12)
- [x] 🟤 **n°151** : bouton urgence sans ombre ni bord blanc, rond plus petit, téléphone de même taille. 🎨 (fait en V240)
- [x] 🟤 **n°152** : bouton retour (n°28) à droite du titre. Intégré : apparaît après un lien (ration → fiche aliment, calendrier → fiche cheval…), ramène à l'endroit précédent. 🎨🧩 (fait en V240)
- [x] 🟤 **n°153** : Mes chevaux : photo sur toute la hauteur de l'encart, hauteur ajustée au contenu et identique pour tous les chevaux. 🎨 (fait en V240)
- [x] 🟤 **n°154** : fiche cheval : photo de la même hauteur que le contenu à sa droite. 🎨 (fait en V240)
- [x] 🟤 **n°155** : fiche cheval : encarts plus rapprochés (8 px) ; information manquante = cloche verte seule, sans triangle ni bordure verte. 🎨 (fait en V240)
- [x] **n°156** : icône Propriétaire (n°17) : maquette B retenue, cheval et cavalier à la même hauteur. 🎨 (remplacé par n°157 ; considérée faite le 20/12)
- [x] **n°157** : icône Propriétaire (n°17) : proportions réalistes, tête du cavalier (avatar du compte) appuyée contre l'encolure du cheval. 🎨 (remplacé par n°158 ; considérée faite le 20/12)
- [x] 🟤 **n°158** : icône Propriétaire (n°17) : tête du cavalier droite et plus grande, bas des deux images alignés, tête du cavalier moins haute que celle du cheval. 🎨 (fait en V240)
- [x] 🟤 **n°159** : icône Propriétaire validée ; fiche aliment (n°31) en 3 colonnes : photo | Information nutritionnelle + ✨ Extraire | fournisseurs ; boutons blancs, police noire, bordure beige, bords arrondis. 🎨 (fait en V240)
- [x] 🟤 **n°160** : fiche aliment (n°31) : ✨ dans l'encart beige « Information nutritionnelle » comme avant ; fournisseurs en petites puces arrondies (taille actuelle) blanches, police noire, bord beige, côte à côte avec retour à la ligne. 🎨 (fait en V240)
- [x] 🟤 **n°161** : fiche aliment (n°31) : encart « Information nutritionnelle » de la même hauteur que la photo ; photo, encart et premier fournisseur alignés en haut. 🎨 (fait en V240)
- [x] 🟤 **n°162** : fiche aliment (n°31) : fournisseurs en police un peu plus petite (10,5 px), gris moyen #7a7364. 🎨 (fait en V240)
- [x] 🟤 **n°163** : fiche aliment (n°31) : texte « Information nutritionnelle » puis ✨ centré dessous, sans fond blanc ni bordure. 🎨 (fait en V240)
- [x] 🟤 **n°164** : fiche aliment (n°31) : « + » fournisseur dans la même police et le même gris que les fournisseurs. 🎨 (fait en V240)
- [x] 🟤 **n°165** : Stock › Alimentation : 2e filtre (Stock terminé / Commande à prévoir / Stock suffisant) à côté de « Tous les chevaux » + bouton vert « Ajouter un aliment » sur la même ligne ; « + » flottant retiré pour les aliments (reste pour la Pharmacie). 🎨🧩 (fait en V240)
- [x] 🟤 **n°166** : filtres du Stock au style des fournisseurs : fond blanc, bordure beige, police grise plus petite, forme arrondie. 🎨 (fait en V240)
- [x] 🟤 **n°167** : fenêtre « Nouvelle visite » = proposition A (encarts Visite / Soin / Documents et coût), icône du vétérinaire ; encart Documents revu, ✨ seule → 2 choix (extraire et remplir les champs / analyse IA) ; « venue » → « visite » partout ; mention « l'IA ne remplace pas l'avis d'un vétérinaire ou d'un nutritionniste » sur toute analyse IA santé/alimentation. 🎨🧩🤖 (fait en V240 ; la lecture des documents attend la mise à jour de la fonction IA du serveur)
- [x] 🟤 **n°168** : Nouvelle visite : bouton beige foncé « Ajouter un soin » à côté de « Ajouter un protocole » (soins 2, 3… enregistrés avec la visite) ; l'IA remplit plusieurs soins et propose, avec confirmation à chaque fois, de mettre à jour Vaccins et Vermifuges. 🎨🧩🤖 (fait en V240)
- [x] 🟤 **n°169** : Nouvelle visite : aucun « Soin 2 » à l'ouverture, il n'apparaît qu'en touchant « Ajouter un soin » (déjà le cas, vérifié). 🎨 (fait en V240)
- [x] 🟤 **n°170** : Nouvelle visite : l'IA repère les médicaments fournis sur la facture et propose de les ajouter à la Pharmacie (cases décochées par défaut, confirmation « Ajouter à la pharmacie »). 🧩🤖 (fait en V240)
- [x] 🟤 **n°171** : plan de l'écurie (n°5) = proposition A (liste par secteurs) ; bouton à côté du titre pour importer une photo ou un croquis ; en touchant la photo, bouton ✨ pour que l'IA en fasse un dessin propre. 🎨🧩🤖 (fait en V240)
- [x] 🟤 **n°172** : fenêtre ✨ Pharmacie : bouton « Tout sélectionner » en haut (devient « Tout désélectionner » quand tout est coché). 🎨 (fait en V240)
- [x] 🟤 **n°173** : Stock › Pharmacie présenté comme les aliments : titres cliquables (fiche produit), fiche avec photo, ✨ extraction IA ; un ticket de pharmacie photographié liste les produits à ajouter dans « Ajouter un élément de pharmacie ». 🎨🧩🤖 (fait en V240, commit 400bc5f)
- [x] 🟤 **n°174** : Mes chevaux : en haut, bouton vert « Ajouter un cheval » (reprend la fonction de l’icône tête de cheval + plus, icône retirée) et à côté bouton blanc police grise « Chevaux archivés (N) » (reprend le contenu de l’encart Chevaux partis, encart retiré). 🎨🧩 (fait en V240, commit dee5607)


### Retours sur la V240 (livrés dans la V241)
- [x] 🟡 **n°175** : bandeau du haut : icônes en gris #7a7364 (ou beige foncé) au lieu du noir ; roue crantée remise à côté de « Admin » comme avant ; icône de mise à jour plate. 🎨 (fait en V241)
- [x] 🟡 **n°176** : Mes chevaux : les deux boutons du haut sur toute la largeur des encarts des chevaux, texte qui tient (police réduite si besoin) ; nombre devant « chevaux archivés » (ex. « 3 chevaux archivés »), pastille du nombre retirée. 🎨 (fait en V241)
- [x] 🟡 **n°177** : plan de l’écurie : secteurs déplaçables en les glissant ; crayon remplacé par une icône checklist qui ouvre les tâches du secteur séparées Matin / Midi / Soir ; nom du secteur modifiable en touchant le titre ; même méthode (toucher le texte pour le modifier) partout où un crayon sert à modifier un texte. 🎨🧩 (fait en V241)
- [x] 🟡 **n°178** : intervenant ouvert : « Rendez-vous le » et le champ date bien alignés ; encart RDV plus large, encart Historique plus étroit. 🎨 (fait en V241)
- [x] 🟡 **n°179** : intervenant ouvert : bouton d’ajout d’une visite toujours visible sous l’encart RDV (plus seulement dans l’historique), sans « + », fond vert comme les autres boutons de création. 🎨🧩 (fait en V241)
- [x] 🟡 **n°180** : intervenant ouvert : liste des visites de l’historique alignée à gauche et à droite sur les encarts RDV + Historique. 🎨 (fait en V241)
- [x] 🟡 **n°181** : Nouvelle visite, encart « Documents et coût » : ✨ à côté du titre, bouton « Ajouter un document » seul sur sa ligne, « Coût (€) » et son champ sur la ligne du dessous. 🎨 (fait en V241)
- [x] 🟡 **n°182** : Nouvelle visite, « Documents et coût » en 2 colonnes : photo (comme la fiche aliment) sur toute la hauteur à gauche ; à droite « Ajouter un document » puis « Coût » et son champ. 🎨🧩 (fait en V241)
- [x] 🟡 **n°183** : Nouvelle visite : intervenant sans liste déroulante ni cadre, texte gris plus petit ; le toucher ouvre la liste des intervenants déjà enregistrés et permet d’en saisir un nouveau. 🎨🧩 (fait en V241)
- [x] 🟡 **n°184** : Nouvelle visite, IA « Remplir les champs » : une ligne de facture = un soin (nouveau soin créé chaque fois que nécessaire). 🧩🤖 (fait en V241)
- [x] 🟡 **n°185** : Nouvelle visite, IA : facture pour plusieurs chevaux = soins répartis par cheval. 🧩🤖 (fait en V241)
- [x] 🟡 **n°186** : Nouvelle visite, IA : comme pour la pharmacie, demander si on remplit aussi la visite du 2e cheval. 🧩🤖 (fait en V241)

### Retours sur la V241 (livrés dans la V242, sauf n°192-193)
- [x] ⚫ **n°187** : Nouvelle visite : encart photo remplacé par l’aperçu du document choisi (image ou 1re page du PDF, en grand au toucher), noms des fichiers affichés avec × pour les retirer. 🎨🧩 (fait en V242)
- [x] ⚫ **n°188** : intervenants : « RDV » au lieu de « Rendez-vous » dans l’encart RDV. 🎨 (fait en V242)
- [x] ⚫ **n°189** : encart RDV des intervenants (suite n°142) : mise en page revue, grille libellé | valeur | icône, « RDV le » et « à » alignés, date et heure dans la même police, corbeille et Google Agenda en ronds identiques à droite. 🎨 (fait en V242, disposition validée)
- [x] ⚫ **n°190** : encart RDV : bande verte derrière « ✔ RDV le » et la date quand le RDV est pris ; corbeille simple (sans fond ni bordure) à la place de l’icône Google Agenda, qui est retirée. 🎨 (fait en V242)
- [x] ⚫ **n°191** : toutes les icônes et questions Google Agenda retirées de l’appli (fiches, alertes, Pony Assist). 🎨🧩 (fait en V242)
- [ ] **n°192** : Calendrier : synchronisation dans les deux sens avec l’agenda du téléphone. 🧩🗄️🤖 (choix du 19/12 : Google Agenda ; code prêt sur la branche, en attente de la configuration Google et du déploiement)
- [ ] **n°193** : Calendrier : prévoir aussi la synchro pour les utilisateurs d’iPhone. 🧩🗄️ (en attendant : un iPhone qui a un compte Google voit le calendrier « Ponygest » dans son app Calendrier ; pour iCloud seul, à étudier)

### Retours sur la V242 (livrés dans la V243)
- [x] 🔴 **n°194** : Nouvelle visite, IA : chaque ligne de facture classée (vaccin, vermifuge, produit de pharmacie, sinon soin), vérification qu’aucune ligne n’est oubliée ; vaccins et vermifuges de tous les chevaux de la facture proposés dans une seule fenêtre à cocher. 🧩🤖 (fait en V243)
- [x] 🔴 **n°195 + n°196** : Historique, supprimer une visite : l’appli liste les entrées que la visite a créées (visites des autres chevaux de la même facture, produits de pharmacie, vaccins et vermifuges ajoutés ou mis à jour), demande si on veut les supprimer, puis les propose une par une (Supprimer / Garder). 🧩 (fait en V243)
- [x] 🔴 **n°197** : marges entre le bord du téléphone et le texte très réduites, encarts côte à côte collés en tableau 2 colonnes sans arrondis ni espacement, sur toutes les pages. 🎨🖼️ (fait en V243)
- [x] 🔴 **n°198** : plus de couleur de bordure sur les encarts (seuls les triangles d’angle gardent la couleur) ; intervenants : pastille « N J » remplacée par un triangle d’angle de la couleur de l’échéance, affiché seulement quand aucun RDV n’est pris. 🎨🖼️ (fait en V243)
- [x] 🔴 **n°199** : Calendrier : espacements d’avant gardés entre les filtres, les 7 prochains jours et les mois ; légende remontée sous les filtres. 🎨 (fait en V243)

### Retours sur la V243 (livrés dans la V244)
- [x] ⚪ **n°200** : section ouverte sans cadre beige autour (section et titre), seule la ligne sous le titre gardée, contenu collé à cette ligne, partout dans le site. 🎨 (fait en V244)
- [x] **n°201** : simulation du site sans aucune bordure et avec un fond blanc partout. 🎨🖼️ (remplacée par n°208-220) — **Fermée le 24/12/2026** (remplacée).
- [x] ⚪ **n°202** : intervenants : « Prochain RDV estimé le » sous l’heure du RDV, au-dessus de « Ajouter une visite ». 🎨 (fait en V244)
- [x] ⚪ **n°203** : intervenants ponctuels : plus de triangle gris ni de « ? » en haut à gauche. 🎨 (fait en V244)
- [x] ⚪ **n°204** : fiche aliment : caddie simple et plat à côté du titre, le même que dans le bandeau du haut. 🎨 (fait en V244)
- [x] ⚪ **n°205** : « Apport nutritionnel » au lieu de « Information(s) nutritionnelle(s) » partout ; bouton moitié moins haut, sans ✨ (le ✨ reste seulement à côté du titre une fois ouvert). 🎨 (fait en V244)
- [x] ⚪ **n°206** : fiche aliment, titre de la section Stock : « Fin ≈ … » à gauche à la place de l’icône et du mot Stock, prochaine commande à droite sans fond ; ligne « Prochaine commande » du bas retirée. 🎨 (fait en V244)
- [x] ⚪ **n°207** : fiche aliment : icônes i en fin de ligne, alignées sur les boutons +. 🎨 (fait en V244)
- [x] **n°208 + n°209 + n°210** : fond de page d’origine gardé ; Stock et Calendrier inchangés et servent de modèle : encarts des autres pages en blanc uni avec le trait fin du Stock ; Mes chevaux en lignes compactes comme la liste des aliments. 🎨🖼️ (simulation refusée le 20/12, remplacée par n°212-213) — **Fermées le 24/12/2026** (remplacées).
- [x] ⚪ **n°211** : fiche aliment, section Stock : tous les textes avec la police, la taille, la couleur et l’alignement de « Conso de référence ». 🎨 (fait en V244)
- [x] ⚪ **n°212** : liste des chevaux : encarts sur fond blanc (âge, race, affections gardés) ; fiche cheval : encarts sans fond, même fond que le site. 🎨 (fait en V244)
- [x] ⚪ **n°213** : fiche cheval : en ouvrant une section (ex. carnet de santé), sous-parties en liste comme le Stock, plus de tableau à 2 colonnes. 🎨 (fait en V244)
- [x] ⚪ **n°214** : nouvelle visite : toucher l’aperçu du document = toutes les pages ; nom du document visible seulement dans l’aperçu agrandi (avec « Retirer »). 🎨🧩 (fait en V244)
- [x] ⚪ **n°215** : encarts disposés en tableau à 2 colonnes : sans bordure (Stock et Calendrier inchangés). 🎨 (fait en V244)
- [x] ⚪ **n°216** : carnet de santé : pastilles (comme le Stock) au lieu des triangles. 🎨 (fait en V244)
- [x] ⚪ **n°217** : visite pour plusieurs chevaux : le document du 1er cheval est joint aussi aux autres ; à la suppression, les visites des autres chevaux sont proposées une par une avec confirmation. 🧩 (fait en V244)
- [x] ⚪ **n°218** : fiche cheval : tuiles du haut et sous-parties de toutes les sections en liste comme le carnet de santé (pastille ronde, icône, titre à côté), plus de triangle. 🎨 (fait en V244, validé le 20/12)
- [x] ⚪ **n°219** : encarts « UFC cible » et « UFC calculée » : mise en page d’origine (côte à côte, bordures, code couleur). 🎨 (fait en V244)
- [x] ⚪ **n°220** : Alimentation de la fiche cheval : bloc UFC + « Comment améliorer ma ration » + Bilan traité comme une ligne (pleine largeur, angles droits) ; Poids déplacé sous Pâture. 🎨 (fait en V244)

### Retours sur la V244 (livrés en V245)
- [x] ⭐ **n°221** : gros nettoyage / anciennes mises en page affichées quelques secondes : passes regroupées dans une seule image, écritures identiques ignorées. 🧩 (1re passe faite en V245)
- [x] ⭐ **n°222** : Mes chevaux : photo sans arrondi et entière, espace entre les cartes, toutes à la même hauteur (celle du contenu le plus haut). 🎨
- [x] ⭐ **n°223** : fiche cheval : « Parti » sous le bouton export, à droite. 🎨
- ~~**n°224**~~ : point de couleur sur l’icône (annulée, remplacée par n°225).
- [x] ⭐ **n°225 + n°226** : cloche seule tout à droite (verte, orange, rouge), sans fond, dans toute la partie Mes chevaux. 🎨
- [x] ⭐ **n°227** : icônes des intervenants à la hauteur du texte. 🎨
- [x] ⭐ **n°228** : carnet : espace sous Affections chroniques et sous Vaccins & vermifuges. 🎨
- [x] ⭐ **n°229** : carnet : espace avant Protocoles de soins ; bouton « Ajouter une spécialité » sous le dernier intervenant, gros + flottant retiré. 🎨🧩
- [x] ⭐ **n°230** : intervenant non récurrent : pas de pastille. 🎨
- [x] ⭐ **n°231** : page intervenant : ligne de récurrence aérée ; icône aux deux flèches cliquable (vert = récurrent, gris = non récurrent) à la place de la case ; encarts RDV et Historique sans bordure ni fond. 🎨
- [x] ⭐ **n°232** : facture de plusieurs chevaux : liste « Quel cheval ? » au premier plan ; frais communs non répartis = répartition manuelle par poste (Alimentation, Pharmacie…) avec reste à affecter et contrôle 100 %, enregistrés en frais communs dans le Budget. 🧩
- [x] ⭐ **n°233** : bouton Stock de la barre du bas = page de choix Alimentation / Eau / Pharmacie. 🧩


### Retours sur la V245 (livrés en V246)
- [x] 🌸 **n°234** : liste Mes chevaux : photos toutes de la même largeur (96 px, photo entière), avatar réduit dans cette largeur. 🎨
- [x] 🌸 **n°235** : liste Mes chevaux seulement : retour des triangles d’alerte à la place des cloches (code des cloches de la liste retiré). 🎨
- [x] 🌸 **n°236** : bouton d’appel d’urgence sur la ligne « Ajouter un cheval » / « chevaux archivés » (bouton flottant retiré). 🎨🧩
- [x] 🌸 **n°237** : fiche cheval : titres répartis sur toute la hauteur de l’écran (hauteur, icône et police proportionnelles), premier titre remonté sous la photo. 🎨🧩
- [x] 🌸 **n°238** : fil d’Ariane sans photo du cheval, en petit, sur la ligne du titre avant le titre (en gros) ; s’il n’y a pas la place (pages d’intervenant), il passe juste au-dessus. 🎨🧩
- [x] 🌸 **n°239** : titre « Équipements & Localisation » sur une seule ligne. 🎨

### Retours sur la V246 (livrés dans la V247 le 20/12/2026)
- [x] 🔵 **n°240** : fiche cheval : à l’ouverture, la hauteur des titres s’adapte pour que tout tienne sur une page, puis elle reste fixe (le défilement ne la change plus). 🧩🎨 (fait, V247 en cours : recalcul seulement pour un autre cheval, une fiche rouverte ou une rotation de l’écran)
- [x] 🔵 **n°242** : bandeau du haut : bouton actualiser en icône plate au trait, même style que le caddie et la loupe ; bouton actualiser de la Météo retiré. 🎨 (fait, V247 en cours : le bouton du bandeau est maintenant visible pour tous les comptes, puisque c’est le seul)
- [x] 🔵 **n°243** : bandeau du haut : statut du compte (Admin) à la place du numéro de version sous l’icône du profil ; roue crantée à côté du nom de la structure. 🎨 (fait, V247 en cours)
- [x] 🔵 **n°244** : numéro de version au-dessus du bouton Pony Assist. 🎨 (fait, V247 en cours : visible par l’administrateur seulement, comme avant)
- [x] 🔵 **n°245** : liste Mes chevaux : triangle d’alerte en haut à gauche plus petit. 🎨 (fait, V247 en cours : environ 22 px au lieu de 34, cloche réduite)
- [x] 🔵 **n°246** : liste Mes chevaux : plus d’effet 3D sur les photos et les avatars (ombre portée, dégradé, bordure). 🎨 (fait, V247 en cours)
- [x] 🔵 **n°247** : fiche cheval : titres moins hauts, rendu de la capture du 20/12. 🎨 (fait, V247 en cours : 66 px au plus par titre, police un peu plus grande ; toujours figée à l’ouverture, n°240)
- [x] 🔵 **n°248** : fiche cheval : anciens boutons « Enregistrer la fiche » et « Exporter en PDF » du bas supprimés, code nettoyé. 🧩 (fait, V247 en cours : ils ne sont plus créés du tout, les passes qui les cachaient après coup sont retirées)
- [x] 🔵 **n°249** : fiche cheval : icônes plates et simples devant les titres (ex. carotte pour Alimentation, i dans une bulle BD pour Identité, pansement pour Bobologie) ; les icônes 3D actuelles restent dans le titre de la page qui s’ouvre. 🎨🖼️ (choix du 20/12 : maquette A, sauf Carnet de santé = trousse de secours ; icônes et texte des titres en beige #6b5d45, déjà utilisé dans le site (choix du 20/12 sur la planche des couleurs) ; fait, V247 en cours)
- [x] 🔵 **n°250** : fil d’Ariane qui chevauchait le titre de la page ouverte quand le nom du cheval est long : il passe au-dessus du titre. 🎨🧩 (fait, V247 en cours)
- [x] 🔵 **n°251** : avatar du cheval obligatoire dans chaque fiche cheval et dans l’assistant « nouveau cheval » ; cet avatar sert à créer l’icône Propriétaire. 🧩🎨 (fait, V247 en cours : l’assistant le demandait déjà (n°18) ; une fiche sans avatar ouvre une fenêtre de choix sans croix ; la vraie photo reste affichée ; l’avatar ne peut plus être retiré, seulement changé ; l’icône Propriétaire = avatar du cheval + avatar du compte)
- [x] 🔵 **n°252** : tous les titres du site (sections, sous-sections, intervenants, Stock, Budget, Calendrier) en beige #6B5D45, comme les titres de la fiche cheval. 🎨 (fait, V247 en cours)
- [x] **n°253** : icônes plates pour tout le site à la place des icônes 3D. 🎨🖼️ (32 icônes relevées, 2 propositions chacune envoyées le 20/12. Choix du 20/12 : pour l’instant seulement le Carnet de santé, proposition A partout ; le reste inchangé. Carnet de santé fait, V247 en cours : affections chroniques, vaccins & vermifuges, vaccins, vermifuges, dentiste, maréchal, ostéopathe, vétérinaire, protocoles ; icône 3D gardée sur la page ouverte) — **Fermée le 24/12/2026** à la demande : icônes plates sur la fiche cheval et le Carnet de santé ; le reste du site garde ses icônes 3D.
- [x] 🔵 **n°254** : tous les boutons qui ajoutent une entrée au style du bouton « Ajouter un aliment ». 🎨 (fait, V247 en cours : pilule verte plate, texte blanc, sans « + » ni icône 3D ; confirmations et ajouts de photo / document laissés tels quels)
- [x] **n°255** : tous les boutons qui affichent un historique avec l’icône et la mise en forme de l’historique des intervenants. Poids, Activité, Bobologie et intervenants : sans cadre, icône dossier-horloge au-dessus du mot « Historique ». 🎨 🔵
- [x] **n°256** : nettoyage des affichages en plusieurs temps (éléments créés, cachés puis réaffichés, ex. « Parti » et l’export de la fiche cheval qui arrivent en retard) pour un affichage fluide. 🧩 (avec n°33 et n°221) — **En cours (V247, 1re étape)** : à l’ouverture d’une fiche cheval, les passes en attente sont exécutées avant que l’écran soit peint (200 ms au plus) ; « Parti », l’export, les marges et la hauteur des titres sont justes dès la première image ; trois passes lourdes (champs date, cadres des sections, titres) font leurs lectures puis leurs écritures en deux temps. Reste : icônes des titres, avatar, pastille d’alerte et soulignement du propriétaire arrivent encore en 2 ou 3 temps (gros moteur v-next de ~0,8 s : environ 160 passes qui se relancent l’une l’autre, ~1 000 exécutions à chaque ouverture) ; la vraie correction = intégrer ces mises en forme directement dans le rendu de la fiche, passe par passe. — 2e étape (V251) : les cloches (alertes, infos manquantes) sont posées dès le premier affichage de la fiche (elles arrivaient jusqu’à 2 s après sur téléphone) ; une passe repoussée sans cesse pendant que la page bouge s’exécute désormais au bout de 150 ms au plus. Ouverture d’une fiche sur téléphone simulé : 5 étapes d’affichage au lieu de 9. Reste : icônes des titres, avatar, soulignement du propriétaire. 3e étape (V251) : à l’ouverture, la fiche reste masquée (sa place gardée) le temps de sa mise en place, puis apparaît d’un coup dans son aspect final (2 états au lieu de 5) ; pas de masquage quand la fiche déjà affichée est redessinée. — **Terminée (V258, 24/12/2026)** : mesure image par image à l’ouverture d’une fiche cheval (téléphone simulé, processeur normal, 2× et 4× plus lent) : plus aucun changement visible après le premier affichage (icônes des titres, avatar, propriétaire, cloches, hauteur des sections). Les champs date des sections fermées ne sont plus préparés à l’ouverture de la fiche mais juste avant l’affichage de leur section (vérifié image par image : aucun champ date affiché sans son format JJ/MM/AA).

### Retours sur la V247 (livrés dans la V248 le 20/12/2026)
- [x] **n°257** : Alimentation : icônes plates pour Ration, Eau, Pâture et Poids (planche du 20/12). Choix : Ration = C (épi), Eau = A (goutte), Pâture = A (touffe d’herbe), Poids = B (poids « kg »). Trait #6B5D45 sur les titres fermés ; la page ouverte garde l’icône 3D. 🎨 (fait, V248)
- [x] **n°258** : Ration (tous les aliments, toutes les fiches cheval) : lien « Fiche aliment › » supprimé ; ligne dépliée, le nom de l’aliment (souligné) ouvre le Stock sur la fiche de cet aliment pour la reconfigurer (ligne repliée, un clic sur le nom la déplie). 🧩 (fait, V248)
- [x] **n°259** : Poids déplacé de l’Alimentation vers l’Identité (Identité = nom du cheval, propriétaire, poids) ; icônes plates : roue crantée pour « Paramètres » (sous-partie Profil et sa carte Paramètres), icône du titre Poids (poids « kg ») pour « Suivi du poids / NEC » (sous-partie Pesée). Alertes de pesée comptées dans l’Identité, liens « aller à la pesée » vers Identité › Poids. 🎨🧩 (fait, V248)

### Retours sur la V248 (livrés dans la V249 le 20/12/2026)

- [x] **n°260** : taille des titres harmonisée sur tout le site (15 px gras pour tout titre de section replié : fiche, Stock, Budget, sous-parties, intervenants) ; correction du titre qui restait beaucoup plus gros après avoir été ouvert puis refermé (tailles calculées pour la page ouverte effacées dès que la section change d’état). 🎨🐞 (fait, V249)
- [x] **n°261** : Identité, icônes plates #6B5D45 dessinées d’après les images fournies le 20/12 : tête de cheval au trait à côté du nom du cheval (1er titre), tête de cavalier à casque au trait pour « Propriétaire » (2e titre). Sans dégradé (demande retirée). 🎨 (fait, V249)

### Retours sur la V249 (livrés dans la V250 le 20/12/2026)

- [x] **n°262** : Équipements & Localisation, plus d’icône devant « Masque » et « Couverture » dans la liste ; icône plate A (repère de carte) pour « Localisation ». 🎨 (fait, V250)
- [x] **n°263** : Bobologie remontée dans le Carnet de santé, juste avant « Protocoles de soins » (icône plate pansement) ; liens et alertes Bobologie ouvrent le Carnet. 🧩 (fait, V250)
- [x] **n°264** : Stock, Alimentation / Eau / Pharmacie en lignes pleine largeur (même présentation que les listes de la fiche), icônes plates : épi de blé, goutte, gélule coupée en deux. 🎨 (fait, V250)
- [x] **n°265** : Calendrier, filtre de choix du mois retiré en haut de la page (toujours le mois en cours). 🧩 (fait, V250)

### Retours sur la V250 (livrés dans la V251 le 20/12/2026)

- [x] **n°266** : listes de titres cliquables (fiche cheval, toutes ses pages, Stock) en cartes comme « Mon compte » : fond blanc, coins arrondis, barre à gauche, ombre légère ; avec les 3 options choisies : chevron › (le titre ouvre une page), titres en 16 px gras, barre de gauche colorée selon l’état (vert à jour, orange échéance proche, rouge en retard, beige sinon). Budget (3 tuiles côte à côte) inchangé. 🎨 (fait, V251)
- [x] **n°267** : en-têtes de page sur une seule ligne partout : icône, puis fil d’Ariane en petit, puis nom de la page en plus gros. Si la ligne est trop longue : les deux polices baissent ensemble (titre au moins 14 px, fil d’Ariane au moins 9 px), chaque étape du fil d’Ariane est raccourcie par « … », puis l’en-tête est compacté (icônes et espaces réduits) ; le titre n’est raccourci qu’en dernier recours. Pages du Stock : « Stock › » ajouté avant le nom de la page. 🎨 (fait, V251)
- [x] **n°268** : intérieur des pages (fiche cheval et Stock), style « A sans grande carte » choisi : chaque bloc est une carte blanche pleine largeur (coins 16 px, ombre légère, sans liseré) ; une page sans bloc devient elle-même une carte ; champs sur fond beige clair sans bordure ; libellés en beige-brun avec la police d’origine (pas de majuscules) ; libellés rouges des champs à renseigner gardés ; barres 3D des graphiques gardées. Lignes d’aliments du Stock en cartes « Mon compte » avec la barre de couleur à gauche (n°266) ; filtres du Stock inchangés. 🎨 (fait, V251)
- [x] **n°269** : Bobologie : le gros « + » 3D pour ajouter une affection devient une pastille « + » au même style que les autres (« Gale de boue »…). 🎨 (fait, V251)
- [x] **n°270** : icône « + » en 3D supprimée du code (ainsi que la conversion automatique des « + » en icône) : bouton DOC des intervenants avec un simple « + » ; Ration : bouton flottant supprimé, le bouton de la page devient la pilule « Ajouter un aliment » (style des boutons d’ajout du site). 🎨 (fait, V251)

### Retours sur la V251 (livrés dans la V252 le 20/12/2026)
- [x] **n°271** : lignes d’aliments de la Ration en cartes blanches arrondies, bordure gauche beige ; couleur seulement en cas d’alerte (orange : stock sous le seuil de sécurité, rouge : rupture). Même règle dans la liste Stock › Alimentation. 🎨 (fait, V252)
- [x] **n°272** : icônes d’en-tête (export, croix) à la couleur (#7a7364) et à la taille des icônes plates du menu du haut ; fil d’Ariane stabilisé (tailles calculées une fois, sans à-coups) avec priorité au titre (le fil d’Ariane se réduit puis se raccourcit avant que le titre ne baisse sous 18 px). 🎨 (fait, V252)
- [x] **n°274** : plus aucune disquette : enregistrement automatique (Ration, valeurs nutritionnelles, fiche structure, en plus de la fiche cheval et des seuils déjà automatiques) à chaque modification et à chaque fermeture, avec « ✓ Enregistré » ; formulaires de création = pilule « Enregistrer … » et pilule « Annuler ». (fait, V252)
- [x] **n°275** : menu « ⋯ » juste avant la croix des titres de page ; l’export y passe (« Exporter la fiche cheval ») et les futures actions s’y ajouteront ; l’action principale reste en pilule en bas de page. 🎨 (fait, V252)

### Retours sur la V252 (livrés dans la V253 le 21/12/2026)
- [x] **n°276** : fiche aliment (Stock) : les ronds foncés « + » (Derniers achats, Dernier sac ouvert) deviennent un « + » simple, trait fin #7a7364, comme les autres « + » du site. 🎨 (fait, V253)
- [x] **n°277** : fiche cheval › Identité : plus de grande carte blanche autour du contenu ; icône du propriétaire plate (plus de composite 3D). 🎨 (fait, V253)
- [x] **n°278** : le titre de page (ex. « Bella ») garde sa taille ; plus de « ⋯ » sur les résumés fermés ni sur la cloche. 🎨 (fait, V253)
- [x] **n°279** : lenteurs à l'ouverture des fiches : moins de recalculs (un seul passage, mutations inutiles ignorées). 🧩 (fait, V253)
- [x] **n°280** : Poids › Pesée : le contenu ne déborde plus de la carte. 🎨 (fait, V253)
- [x] **n°281** : historisation des rendez-vous : proposition B validée (case « Fait »). 🖼️ (maquettes prop/rdv_fait_*.png)
- [x] **n°282** : case « Fait » sur la ligne du rendez-vous → fenêtre de visite pré-remplie (date, heure, intervenant, prochain RDV estimé) → « Classer dans l'historique ». 🧩 (fait, V253)
- [x] **n°283** : si un autre cheval avait un rendez-vous avec le même intervenant au même moment, demander s'il faut aussi le marquer fait ; si oui, même fenêtre de saisie pour ce cheval. 🧩 (fait, V253)
- [x] **n°284** : Poids › Profil : l'étape Paramètres disparaît, son contenu se déplie directement sous le titre Profil ; le titre reste « Poids ». 🎨 (fait, V253)
- [x] **n°285** : fiche aliment en sections, comme la fiche cheval : Stock › Alimentation (filtres conservés) › aliment → Infos produit (bordure beige) / Stock (bordure selon l'alerte, fin estimée à côté) / Historique. Infos produit : document, fournisseur, apport nutritionnel avec « ✨ Remplir avec l'IA » sur la ligne du titre. Stock : 3 blocs espacés, pilules « ＋ Achat » / « ＋ Ouverture », chevaux consommateurs, bouton graphique. Menu « ⋯ » : liste de courses, supprimer. 🖼️🎨 (maquette prop/food_sections.png validée ; fait, V253)
- [x] **n°286** : fiche aliment : apport nutritionnel avec les libellés sur une seule ligne (unité comprise, ex. « Densité (kg/L) ») et sans traits entre les éléments ; chevaux consommateurs en boutons, sans « Ration › » : le nom souligné ouvre la ration du cheval avec la ligne de l'aliment dépliée (matin / midi / soir). 🎨🧩 (fait, V253)
- [x] **n°287** : chevaux archivés : bouton « Supprimer » sous « Réintégrer », même forme, pour supprimer définitivement le cheval (avec confirmation). 🧩 (fait, V253)

### Retours sur la V253 (livrés dans la V254 le 21/12/2026)
- [x] **n°288** : fenêtre « Livret SIRE » remise en forme (fond blanc, titre et croix, tuiles « Photos du livret » et « Remplir avec l'IA » côte à côte, champs dessous) ; « Remplir avec l'IA » lit enfin les photos importées (service IA du compte) et remplit N° SIRE, transpondeur, père, mère, et naissance / sexe / race s'ils sont vides. 🎨🧩 (fait, V254)
- [x] **n°289** : ouverture d'une fiche cheval depuis Mes chevaux trop lente : les passes de mise en forme ne mesurent plus les sections fermées ni les onglets masqués, lectures puis écritures groupées, moteur regroupé hors ouverture. Temps de calcul après le clic divisé par deux. 🧩 (fait, V254 ; suite : n°292)
- [x] **n°290** : sur chaque page, flèche de retour vers la page consultée juste avant, au-dessus du fil d'Ariane ; flèche + fil d'Ariane = hauteur de l'icône de la page. Historique des pages consultées (onglets, fiche cheval et ses sections, fiche aliment et ses sections) ; sans historique, la flèche remonte d’un niveau ; remplace l’ancien bouton retour à droite du titre. 🎨🧩
- [x] **n°291** : fiche cheval : export et « Parti » regroupés dans un menu « ⋯ » (Exporter les données / Archiver le cheval) ; archiver demande si le cheval est parti, puis la date ; « Parti le jj/mm/aa » affiché sous la race dans l'en-tête des chevaux archivés ; case à cocher « Parti » supprimée. 🧩

---

## Niveau 3 : gros chantiers
*Plusieurs écrans, IA, base de données ou nouvelle logique. Une demi-journée ou plus chacun.*

### À valider d'abord sur maquette 🖼️
- [x] 🟤 **n°5** : plan de l'écurie (secteurs, box, prés, placement des chevaux, tâches par secteur). Plusieurs propositions avec des estimations de temps. 🖼️🧩 (maquette A validée le 19/12, voir n°171) ; fait en V240
- [x] 🟤 **n°17** : icône du propriétaire = avatar du cheval + avatar du compte superposés. 🖼️🎨 (maquette B validée le 19/12, ajustée n°156-158 ; fait en V240)
- [x] 🟤 **n°28** : bouton « retour à l'endroit précédent » discret. 🖼️🧩 (fait en V240, voir n°152)
- [x] 🟤 **n°31** : nouvelle mise en page de la fiche aliment (photo, infos nutritionnelles, fournisseurs). 🖼️🎨 (maquettes refusées, 3 colonnes demandées n°159-164, validé ; fait en V240)
- [x] 🟤 **n°36** : bouton urgence en 3D en haut à droite. 🖼️🎨 (maquette validée le 19/12 = rond de la A avec la croix blanche sur fond rouge de la C, sous le bandeau à droite ; fait en V240)
- [x] 🟤 **n°76** : fenêtre d'ajout d'une visite d'intervenant (avec n°75). 🖼️🎨 (maquette A validée le 19/12, n°167 ; fait en V240)
- [x] 🟤 **n°82** : pastille « à configurer » à la place de « 0 J », liste des aliments sans cloche ni i. 🖼️🎨 (maquette B validée le 19/12, roue remplacée par « ? », sans texte sous le nom : pastille grise « ? » pour un aliment sans aucun achat ; fait en V240)

### Exports et documents
- [x] **n°38 + n°39 + n°40** : export selon l'endroit (fiche, carnet, bobologie…), choix de la période, option « tout » et option « avec les documents ». 🧩
  - **Fait (V270)** : une seule fenêtre « Exporter », ouverte depuis le menu « ⋯ » de chaque page de la fiche cheval (et depuis le menu du cheval) ; les sections de la page d’origine sont déjà cochées (ex. Carnet de santé : vaccins et vermifuges, visites, bobologie, protocoles ; Pesées : pesées) ; bouton « Tout » ; période : tout, 12 derniers mois, cette année ou dates au choix (s’applique aux pesées, visites, bobos et activité) ; « avec les documents » ajoute les photos des bobos, des visites et des pesées et le livret SIRE (les PDF joints sont cités par leur nom, sans être intégrés) ; résultat : un PDF à imprimer ou enregistrer, titré selon le contenu (« Carnet de santé », « Pesées »…).

### Pony Assist (IA)
- [x] **n°84 + n°96 + n°97** : Pony Assist modifie n'importe quel champ par la voix en posant ses questions (cheval, date, champ, valeur) et ouvre directement la bonne fenêtre. Exemples : la dernière pesée, ou copier le fournisseur sur les anciens achats. Corriger aussi « IA générale n'a pas pu répondre » et « Réponse illisible ». 🤖🧩
  - **Fait (V271)** : nouvelles saisies vocales, toujours validées avec ✔ : corriger une pesée (la dernière ou une autre), un achat (date, nombre de sacs, poids du sac, prix, fournisseur), une visite d’intervenant, la fiche d’un aliment (nom, poids du sac, valeurs nutritionnelles) ; recopier un fournisseur sur les anciens achats d’un aliment (seulement ceux sans fournisseur, ou tous). S’il manque le cheval, la date, le champ ou la valeur, Pony Assist pose une question à la fois. « Montre-moi… » / « ouvre… » ouvre directement la page (fiche, ration, pesées, carnet, vaccins, vermifuges, bobologie, fiche aliment, Stock, Calendrier, Budget) ; après chaque saisie validée, un bouton « Voir » ouvre la page concernée.
  - « Réponse illisible » : la réponse n’est plus coupée (place doublée) et une réponse mal formée s’affiche quand même en texte simple. « L’IA générale n’a pas pu répondre » : consigne dédiée côté serveur, et la raison s’affiche en cas d’échec. Fonction « ponygest-ia » redéployée sur Supabase le 25/12/2026 (version 10).
- [x] **n°89** : « Aujourd'hui tu dois… », liste des thèmes cliquables, détail à la demande. 🤖🧩
  - **Fait (V272)** : à l’ouverture de Pony Assist, une carte « Aujourd’hui tu dois… » liste les thèmes du jour en pilules avec leur nombre (rouge s’il y a de l’urgent) : soins à faire (vaccins, vermifuges), rendez-vous (à venir dans le délai d’alerte des intervenants, ou à prendre), bobos en cours, stock bas, liste de courses, pesées, pharmacie (périmée ou bientôt). Pas d’alerte sur les rations hors tolérance IFCE (retirée à la demande d’Amélie). Un clic sur un thème affiche le détail ; un clic sur une ligne ferme Pony Assist et ouvre la bonne page. « Qu’est-ce que je dois faire aujourd’hui ? » (à l’écrit ou à la voix) affiche la même carte et la résume à voix haute, sans appel à l’IA. Rien d’urgent : « tout est à jour ».

- [ ] **n°317** : créer une page récap. Amélie montrera ce qu’elle veut (contenu et mise en page à préciser). 🖼️🧩

- [x] **n°318** : récap de la visite d’un intervenant : pouvoir ajouter un bobo pendant la saisie (il rejoint la bobologie du cheval, avec la date de la visite). 🧩
  - **Fait (V276)** : fenêtre de visite, encart « Soin » : « Ajouter un bobo » (quoi, avec raccourcis et « Affection » de la visite pré-remplie ; où ; protocole ; déjà guéri ; cheval à choisir pour un intervenant de l’écurie). Plusieurs bobos possibles. À l’enregistrement de la visite, ils rejoignent la bobologie du cheval à la date de la visite, avec la remarque « Constaté lors de la visite : … », et restent liés à la visite (affichés « déjà dans la bobologie » quand on la rouvre). Un bobo en cours de saisie est pris lui aussi.

- [ ] **n°322** : Pony Assist doit pouvoir faire toutes les modifications et consultations qu’un utilisateur peut faire à la main : répondre à toutes les questions sur les données du site, et accéder à la saisie de tous les champs (chevaux, carnet de santé, bobos, pesées, alimentation, stock, achats, pharmacie, calendrier, intervenants, budget, réglages…). Chaque modification reste soumise à validation ✔. 🤖🧩🧩

### Alimentation intelligente
- [x] **n°91** : Calculateur de ration sans IA (repartir de zéro ou de la ration actuelle, seuils IFCE, coût), avec import de la base vérifiée de 106 aliments et ajout des colonnes prix, doses et rôle. 🧩🗄️
  **Cadrage validé le 24/12/2026 :**
  - **Base** : fichier « aliments prêts à importer » (106 aliments : rôle, doses mini / maxi pour 500 kg, prix de référence et sa source, sans céréales / sans mélasse, indications, fiabilité). Import dans la base commune (foods_catalog) : 3 aliments « à retirer » enlevés (CMV Essentiel Mila Moka, Adult Specific Energy et Yearling Reverdy) ; Destrier Club et Sport importés avec la mention « valeurs non vérifiées » ; Exquis Confort Digest = marque Arterris (la fiche « Lambey » est remplacée).
  - **4 propositions** pour un cheval à la fois : 2 points de départ × 2 objectifs.
    - *Repartir de zéro* : fourrage en base (≥ 1,5 % du poids en MS), doses des fabricants respectées, 4 à 6 aliments au plus.
    - *Depuis la ration actuelle* : aliments actuels gardés (sauf s’ils font dépasser un maximum), quantités modifiées de 30 % au plus chacune, 2 aliments ajoutés au plus.
    - *La plus équilibrée* : la ration qui respecte le plus les repères IFCE (chaque élément au plus près du milieu de sa fourchette ; maximums jamais dépassés ; énergie et protéines prioritaires ; coût ignoré).
    - *La moins chère* : coût le plus bas, quitte à s’éloigner un petit peu des repères IFCE.
  - **Aliments proposés** : toute la base et le Stock à égalité ; un aliment absent du Stock est signalé « pas dans ton Stock ».
  - **Prix** : prix d’achat de l’utilisateur quand il a déjà acheté l’aliment, sinon prix de référence de la base ; sans aucun prix : « prix manquant », l’aliment reste proposé dans les deux options.
  - **Contraintes** (le maximum) : conserver certains aliments (cochés par l’utilisateur), case « se référer aux affections chroniques » (le calculateur applique les limites de chaque affection, ex. ulcères : amidon < 10 % de la ration ; SME, Cushing, fourbure : sucres + amidon limités), nombre de repas, budget maximum par mois, et les autres contraintes utiles à proposer sur la maquette.
  - **Impossible d’atteindre un repère** : meilleure ration possible, avec ce qui manque et ce qui n’a pas été trouvé.
  - **Emplacement** : bouton « Calculer une ration » dans Fiche cheval › Alimentation, près du bilan IFCE.
  - **Accès** : tous les comptes pour l’instant ; réservé aux comptes premium quand les abonnements seront configurés (n°90).
  - Étapes : maquette à valider → import de la base → calculateur.
  - **Fait (V259)** : base importée (103 aliments approuvés, 3 retirés) ; maquette validée le 24/12/2026 ; calculateur livré.
    - Le résultat de chaque proposition est vérifié par le bilan IFCE de la fiche (même nombre de repères après « Appliquer cette ration »).
    - Un aliment du Stock est calculé avec ses propres valeurs (comme le bilan) ; une fiche vide est signalée « Fiche à compléter ».
    - Le foin du Stock remplace le foin « générique » des tables ; un seul foin par ration ; mashs et aliments « ponctuels » non proposés ; aliments sans UFC connue non proposés (nombre indiqué).
    - Haut des repères minéraux et vitaminiques traité comme une plage conseillée (pénalité douce) ; potassium, fer et manganèse apportés par le fourrage non comptés comme dépassement ; maximums stricts : amidon (jour et repas), sucres + amidon, matières grasses, concentrés par repas, budget.
    - Sans prix : estimation au prix médian du type, un peu majorée, pour le calcul seulement ; affichage « prix manquant » et coût « au moins ».
    - Nombre de repas : 1 à 3 (Matin, Midi, Soir), quantités réparties à parts égales. Budget maximum en €/jour.
    - « Appliquer » : confirmation, aliments hors Stock ajoutés à l’onglet Aliments sans achat, aliments retirés de la ration (le cheval n’en est plus consommateur).
    - **Design (V260)** : écran aux couleurs de la fiche cheval (en-tête avec illustration, fil d’Ariane et ✕ ; tuiles Poids / Besoin UFC / Ration actuelle comme UFC cible / calculée ; sections repliables à bord coloré). Réglages repliés, résumés en une ligne ; chaque explication derrière un bouton « ? ». Chaque proposition est repliable (repères, coût et cloche du nombre de points à surveiller visibles fermée) ; la première est ouverte. « Points à surveiller » et « Bilan complet » repliés ; boutons verts comme « Ajouter un aliment ».
- [x] **n°301** : simuler soi-même la ration de son cheval en choisissant parmi les aliments disponibles (Stock et base commune) pour voir ce que ça donne. 🧩
  - **Fait (V261)** : onglet « Simuler moi-même » dans l’écran du calculateur (bouton « Calculer ou simuler une ration » de Fiche cheval › Alimentation).
    - Départ : la ration actuelle (ou vide avec « Tout retirer ») ; « Ajuster moi-même » sur une proposition du calculateur la charge dans le simulateur.
    - Ajout d’un aliment par une liste (Mon Stock, puis la base commune par type, avec le prix) ; quantité de départ = dose mini du fabricant, sinon une quantité usuelle (fourrage : 1,5 % du poids en MS).
    - Quantité par jour réglable avec − / + ou au clavier (kg, g pour CMV et compléments, L pour les huiles) ; retrait par ✕ ; dose du fabricant affichée.
    - Résultat recalculé à chaque changement avec le bilan IFCE : repères respectés, coût, amidon, UFC / MADC / Ca-P, points à surveiller (y compris dose du fabricant dépassée ou non atteinte), bilan complet ; réglages affections chroniques, pâture et nombre de repas.
    - Rien n’est enregistré avant « Appliquer cette ration » (même confirmation que le calculateur).
- [x] **n°302** : quand on clique sur un aliment proposé, afficher sa fiche technique récapitulative dans une infobulle. 🧩
  - **Fait (V262)** : nom de l’aliment cliquable dans les propositions et le simulateur. La fiche montre la marque, le type, la présence dans le Stock, sans céréales / sans mélasse, les indications, la dose du fabricant ramenée au poids du cheval (et sa note), le prix (dernier achat ou référence, poids du sac), la source et le lien vers la fiche technique, les principales valeurs pour 1 kg (ou 1 L) tel que distribué (UFC, avec « estimée » si besoin, MADC, protéines, amidon, sucres, matières grasses, cellulose, minéraux, oligo-éléments, vitamines), la matière sèche et la composition (repliée). Fermeture par ✕, Échap ou un clic à côté ; en bas de l’écran sur téléphone.
- [x] **n°303** : un champ de recherche en haut de la liste des aliments pour trouver un aliment plus vite. 🧩
  - **Fait (V262)** : dans le simulateur, recherche par nom, marque ou type (sans tenir compte des accents), résultats au fil de la frappe (Stock d’abord, 25 au plus), un toucher ajoute l’aliment ; la liste complète reste disponible en dessous.
  - **Complété (V263)** : la même recherche au-dessus des deux autres listes d’aliments. Fiche cheval › Ration › « Ajouter un aliment » : recherche dans les aliments du Stock, plus « Nouvel aliment (absent de la liste) ». Stock › Alimentation › « Ajouter un aliment » : recherche dans toute la base (aliments de base et aliments du commerce, par nom ou marque) ; le choix remplit la liste « aliment de base » ou Marque / Produit comme si on les avait choisis à la main.
- [x] **n°304** : base aliments : Lambey Gastri Fiber ajouté (fiche technique Lambey) ; Reverdy Adult Specific Energy remis avec les valeurs de sa fiche technique ; UFC estimée pour les aliments dont la fiche ne la donne pas (Lambey Energy Fiber 0,97, Gastri Fiber 0,95, Green Mix 1,03, Régul Digest 1,04 UFC/kg MS), signalée « UFC estimée ». 🗄️
  - Estimation : régression sur les 80 concentrés, fibres et compléments de la base dont l’UFC est connue (cellulose, matières grasses, amidon, protéines, cendres par kg de MS) ; écart moyen ± 0,06 UFC/kg MS.
- [x] **n°305** : vitamine E : le repère était faux d’un facteur 10 au repos (0,1 à 0,2 UI/kg de poids, soit 105 UI pour 525 kg). Désormais : besoin 1 UI/kg de poids au repos, 1,6 à 2 UI/kg au travail selon le niveau d’activité ; le haut du repère est la limite de sécurité de 20 UI/kg (NRC 2007). Source : NRC 2007 (besoin 1 UI/kg à l’entretien, 1,6 / 1,8 / 2 UI/kg en travail léger / moyen / intense ; maximum 1 000 UI/kg de MS ingérée, soit environ 20 UI/kg de poids). Pour les autres minéraux et vitamines, le haut de la fourchette s’appelle « au-dessus de la fourchette conseillée » et non plus « maximum ». 🧩
  - **Fait (V264)** : corrigé dans la règle commune (bilan de la fiche cheval et calculateur).
- [x] **n°306** : calculateur : avec des ulcères, un SME, un Cushing ou une fourbure, aucun nouvel aliment à base de céréales ou sucré n’est proposé : céréales en grain (orge, avoine, maïs, blé…), floconnés, mueslis, mash, aliments mélassés, sauf ceux marqués « sans céréales » dans la base. Un aliment déjà dans la ration du cheval reste ajustable. 🧩
  - Sources : consensus ECEIM 2015 sur les ulcères (amidon ≤ 2 g/kg de poids par jour et ≤ 1 g/kg par repas ; concentrés avec la plus grande prudence, pas d’aliments sucrés) ; IFCE (limiter les concentrés riches en céréales) ; consensus ECEIM 2019 sur le SME (ration < 10 % de sucres + amidon dans la MS). Aucune source ne donne de seuil d’amidon par aliment : pas de seuil chiffré (un seuil de 25 % envisagé a été abandonné).
  - Les limites d’amidon total du calculateur restent plus strictes que l’ECEIM pour les ulcères (1 g/kg par jour, 0,5 g/kg par repas).
  - **Fait (V264)** : la règle est affichée dans Réglages › Tenir compte des affections chroniques.

- [ ] **n°307** : 🔔 RAPPEL (à faire par Amélie) : demander aux fabricants si ces aliments sont sans céréales. Ils sont à visée digestive ou plutôt pauvres en amidon, mais la base ne les marque pas « sans céréales » : depuis la V264, ils ne sont donc plus proposés aux chevaux avec ulcères, SME, Cushing ou fourbure. Si un fabricant confirme qu’un produit est sans céréales, cocher « sans céréales » dans la base : il sera de nouveau proposé. 🗄️
  - **Lambey** : Régul Digest (ulcères, soutien digestif ; 12,5 % d’amidon) ; Green Mix (18 %).
  - **Dynavena** : Protect (risque d’ulcères ; 24 %) ; Fibra (surpoids, fourbure ; 15 %) ; Myo (myosites ; 11 %).
  - **Cavalor** : Pianissimo (chevaux sensibles de l’estomac ; 19 %).
  - **Marstall** : MyoCare-Müsli (sensibles à l’amidon ; 5 %) ; Senior-Aktiv (pauvre en amidon ; 5 %).
  - **Pavo** : 18Plus (19 %) ; Nature’s Best (19 %) ; Podo Junior (16,5 %).
  - Amidon en % de la matière sèche, d’après la base au 24/12/2026.

- [x] **n°308** : fiche aliment : les 3 lignes Infos produit, Stock et Historique se déplient sur place, en accordéon. Les autres lignes restent visibles en dessous ; ouvrir une ligne referme celle qui était ouverte ; toucher de nouveau la ligne ouverte la referme. 🧩
  - **Fait (V265)** : l’en-tête garde le nom de l’aliment ; la croix ferme la fiche.

- [x] **n°310** : en-têtes de page : titre plus petit (18 px au lieu de 21-22) et fil d’Ariane réduit à la seule page précédente (ex. « Alimentation › Ration » au lieu de « Pur-Sang Arabe › Alimentation › Ration »), sur la fiche cheval, la fiche aliment, le Stock et le calculateur de ration. 🎨
  - **Fait (V266)**.
- [x] **n°311** : Stock : la pilule « Liste de courses » est retirée de la page Stock ; le caddie du bandeau du haut suffit. 🎨
  - **Fait (V266)**.
- [x] **n°312** : aliments archivés : mise en page conforme au reste du site : section blanche à bordure beige avec icône plate et nombre d’aliments ; chaque aliment en tuile beige qui se déplie (nom + date d’archivage) ; tuiles Archivé le / Contenance / Total acheté ; fournisseurs en pilules ; apport nutritionnel avec noms complets et unités ; achats et ouvertures en lignes ; boutons pilules « Réactiver » et « Supprimer définitivement ». 🎨
  - **Fait (V266)**.

- [x] **n°313** : harmoniser les points et les virgules : tous les nombres décimaux s’affichent avec une virgule (1,40 et non 1.40) ; dans les champs de saisie, la virgule et le point sont acceptés indifféremment, selon la préférence de l’utilisateur. 🧩
  - **Fait (V267)** : les textes de la page passent « 1.40 » en « 1,40 » (les numéros à plusieurs points, comme un téléphone 06.12.34.56.78, ne sont pas touchés) ; les champs numériques deviennent des champs texte à clavier décimal, qui affichent la virgule et acceptent « 12,5 » comme « 12.5 ».

- [x] **n°314** : calculateur et bilan : contrôler les valeurs absentes (null) et les unités. Une valeur absente de la fiche d’un aliment ne compte plus pour zéro en silence (ex. potassium absent de 48 concentrés sur 66 et 14 compléments sur 20 : le total K venait presque seulement des fourrages). 🧩
  - Unités vérifiées dans la base : cohérentes (g/kg MS pour les macro-minéraux, mg/kg MS pour les oligo-éléments, UI/kg MS pour les vitamines ; pas de valeur hors échelle).
  - **Fait (V268)** : dans le calcul des propositions, une valeur absente prend la valeur type (médiane des aliments du même type de la base) ; dans le bilan (fiche cheval et calculateur), la ligne est marquée incomplète, son total s’affiche « ≥ » et « Points à surveiller » nomme les aliments concernés ; sous le minimum du repère, la ligne passe en ℹ️ (on ne peut pas conclure).
  - CMV et huiles : un élément non déclaré sur l’étiquette compte pour zéro, sans signalement (dose de quelques dizaines de grammes : apport négligeable).

- [x] **n°315** : calculateur de ration, bilan complet : un clic sur chaque élément ouvre une fenêtre (même modèle que la fiche aliment) qui détaille l’apport de chaque aliment, classé du plus grand au plus petit. 🧩
  - **Fait (V269)** : apport par jour dans l’unité de l’élément, part en % avec une barre, total ; aliment sans valeur : « valeur absente de la fiche » (CMV, huile : « non déclaré, compté 0 ») ; Ca/P : deux tableaux (calcium, phosphore) ; sodium : la pierre à sel apparaît comme une ligne ; cellulose, sucres, matières grasses : quantité en g/j (le repère reste en % de la MS).

- [x] **n°316** : potassium : plus de maximum dans le bilan et le calculateur (repère ≥ 1,4 g/kg MS). L’excès est éliminé dans les urines (Kentucky Equine Research) ; aucun seuil propre au cheval sain dans les sources consultées (NRC 2005 : 2 % de la MS toutes espèces ; Merck : 1 % de la MS seulement pour les chevaux HYPP). Le foin seul contient souvent 1,5 à 3 % de la MS en potassium. 🧩 (fait, V270)

- [x] **n°319** : filtre « Vendus en France uniquement » : l’utilisateur choisit entre les aliments vendus en France seulement, ou aussi ceux vendus à l’étranger. 🧩🗄️
  - **Fait (V273**, préparé dans une autre conversation sous le nom V272) : case dans Stock › Alimentation › « Ajouter une référence d’aliment » (recherche, listes Marque et Produit) et dans les Réglages du calculateur de ration (propositions et simulation). Choix unique, gardé sur l’appareil ; décochée par défaut (toute la base). Un aliment étranger est signalé « livré depuis l’étranger » ou « pas trouvé en France ». Les aliments du Stock restent toujours proposés.
  - Base : nouvelle colonne `foods_catalog.market` (france, livre_etranger, etranger ; vide = non vérifié, toujours proposé).

- [x] **n°320** : message « la sauvegarde sur cet appareil a échoué (mémoire pleine) » : la mémoire rapide du navigateur (localStorage, ≈ 5 Mo partagés par tous les sites de leseuramelie.github.io) était presque pleine. 🧩
  - **Fait (V274)** : les données sont enregistrées dans IndexedDB (mémoire du navigateur sans limite gênante) ; une copie rapide reste dans localStorage quand elle rentre, sinon elle est retirée. Au démarrage, la copie la plus récente est gardée ; la synchronisation cloud attend cette relecture. Limite d’ajout de documents portée à 30 Mo. Compte › « Données sur cet appareil » détaille : mémoire principale Ponygest, mémoire rapide (copie Ponygest, base d’aliments, réglages, autres sites de la même adresse, avec la liste de leurs éléments).

- [x] **n°321** : liste de courses : en cochant un aliment commandé, demander s’il est en ma possession ou s’il faut prévoir une livraison. Livraison : demander la date et l’ajouter au calendrier. En ma possession : proposer de l’ajouter au stock avec un achat, et si oui ouvrir la fenêtre d’achat. 🧩
  - **Fait (V275)** : s’applique aux articles liés à un aliment du Stock (lien ou même nom) et aux lignes importées automatiquement ; les autres articles se cochent comme avant. Trois choix : « Il est en ma possession », « Prévoir une livraison », « Juste cocher ». Livraison : date (+ heure facultative) → événement « 🚚 Livraison : … » dans le calendrier (quantité, magasin, rappel d’enregistrer l’achat), mention « Livraison le … » sous l’article ; une nouvelle date remplace l’événement à venir. En ma possession → « Oui, enregistrer l’achat » ouvre « Nouvel achat » devant la liste, pré-rempli (nombre de sacs de l’article, magasin).

- [x] **n°67** : encart IA « Améliorer ma ration » dans le bilan IFCE (synthèse, conseils, proposer une nouvelle ration). 🤖🧩 ✅ V277 (carte « Améliorer ma ration » dans le bilan IFCE : synthèse, conseils, ration proposée à appliquer ou annuler)
- [x] **n°101 + n°99** : un seul bouton IA avec confirmation (lire la photo, sinon valeurs moyennes), plus avertissement « étiquette incomplète, compléter avec des valeurs moyennes ? ». 🤖🧩 ✅ V277 (fiche aliment : « ✨ Remplir avec l’IA » → lire l’étiquette ou valeurs moyennes ; champs complétés marqués « moyenne »)

- [ ] **n°323** : calculateur de ration : sous les 4 propositions de ration, une option pour afficher les liens vers les revendeurs de chaque aliment, en mettant en avant ceux qui proposent le meilleur prix. Suppose d’entretenir régulièrement la base d’aliments : idéalement au moins 3 revendeurs par aliment, avec leur prix et le lien vers leur site (date du relevé). 🧩🗄️🔁 ⏳ V278 : affichage fait (bouton « 🛒 Où acheter au meilleur prix » sous les 4 propositions, revendeurs classés au prix du kilo, « meilleur prix », date du relevé, lien « Chercher d’autres revendeurs ») ; base : colonne `offers` ajoutée à la base d’aliments, 25 aliments renseignés le 26/12/2026 (Cavalor, Dynavena, Pavo, Destrier) ; reste à compléter les ~195 autres et à viser 3 revendeurs avec prix par aliment, puis à rafraîchir régulièrement. V281 : le bandeau sous les propositions est remplacé par un caddie à côté de chaque aliment (propositions et simulateur) : revendeurs du moins cher au plus cher au kilo + « Ajouter à ma liste de courses ».
- [x] **n°324** : revoir le calculateur de ration à partir d’un comparatif avec le calculateur de rations de l’IFCE. ❓🧩 (demande du 27/12) **Fait en V288.**
  - Étudier comment l’IFCE calcule (besoins, apports, repères) et en faire un récapitulatif ; s’en servir de base pour les simulations de notre calculateur.
  - L’IFCE demande la qualité nutritive du foin : prévoir où saisir cette information dans Ponygest.
  - Garder ce que l’IFCE n’a pas : nos marques d’aliments et de CMV de la base, proposés dans les rations.
  - Proposer les choix (mode de calcul, modifications du calculateur actuel) et les valider ensemble avant de développer.
  - Comparatif fait le 27/12 : `docs/benchmark-ifce-calculateur.md` (fonctionnement du simulateur, foins types, seuils, besoins des 90 catégories, écarts avec Ponygest).
  - Choix validés le 27/12 : qualité du foin en 3 choix (foin type IFCE, analyse, « je ne sais pas » = foin moyen) ; ordre de calcul IFCE (fourrage d’abord, puis concentré, puis CMV de notre base) ; 2 niveaux de repères (seuils IFCE, puis nos repères en plus) ; 5 propositions au lieu de 4.
  - Validé aussi le 27/12 : (1) besoins pris dans les tables IFCE, interpolés selon le poids réel ; (2) travail intense = prolongement léger → modéré, signalé comme estimation ; (3) correction selon la NEC gardée et affichée, alerte IFCE dès NEC 4 ; (4) 5 propositions : ration actuelle la plus équilibrée / la moins chère, nouvelle ration la plus équilibrée / la moins chère, nouvelle ration « le plus de fourrage » ; (5) paille parmi les fourrages possibles, au plus 30 % des fourrages.
  - V288 : besoins (UFC, MADC, Ca, P, MS mini-maxi) pris dans les tables IFCE, interpolés selon le poids ; libellés d’activité IFCE (entretien < 3 h/semaine, léger ≈ 1 h/jour, modéré ≈ 2 h/jour, intense estimé) et alerte si les heures renseignées ne correspondent pas ; mois de gestation et de lactation enfin pris en compte (le calcul lisait un mauvais champ) ; alerte IFCE dès une NEC de 4.
  - V288 : fiche d’un fourrage › Apport nutritionnel : « Qualité nutritive du fourrage » (bon, moyen, tardif, paille, valeurs d’analyse, je ne sais pas) ; un foin sans valeur est calculé comme un foin moyen, avec un avertissement.
  - V288 : calculateur : paille de céréales (valeurs IFCE) parmi les fourrages, au plus 30 % des fourrages ; repères IFCE (MS de la catégorie, part de fourrage ≥ 35 % adulte, 50 % poulinière, 40 à 90 % en croissance, huile ≤ 5 % des concentrés, MADC ≤ +70 %) ; 5ᵉ proposition « Nouvelle ration · le plus de fourrage » (foin et paille d’abord, puis le minimum de concentré, puis un CMV). Bilan de la fiche : mêmes repères (lignes « Part de fourrage », « Paille dans les fourrages », « Huile dans les concentrés »).
  - V289 (choix B validé le 27/12) : plus de correction chiffrée selon la note d’état corporel (les +10 % / −12,5 % n’avaient pas de source ; l’IFCE ne change pas les besoins). Note sous 2,5 : alerte « cheval trop maigre » (texte IFCE, remontée progressive à base de fourrage, vétérinaire si la note est très basse). Note au-dessus de 3,5 : alerte « mode perte de poids » qui explique la source (IFCE : ration non adaptée hors de 2,5 à 3,5 ; consensus ECEIM 2019 résumé par Kentucky Equine Research : perte de 0,5 à 1 % du poids par semaine, fourrage de 1,4 à 1,7 % du poids, jamais moins de 1,15 % ; Université de Liverpool : 1,25 % du poids en MS) ; le calculateur vise 1,15 à 1,45 % du poids en MS, ne dépasse pas le besoin en énergie et limite les concentrés. Les anciens écrans « Détail du calcul » affichent maintenant le calcul IFCE.
  - V290 (validé le 27/12, A + B) : une valeur absente d’une étiquette veut dire « non déclarée », pas « nulle ». Dans les propositions, une seule ligne par aliment : éléments non déclarés, puis ce que le calcul utilise pour chacun (tables INRAE de la même matière première dans la base commune, sinon médiane du même type, sinon rien = compté à zéro), et un bouton « Compléter la fiche » pour les aliments du Stock (fenêtre « Valeurs moyennes », qui propose aussi les valeurs INRAE). Matières premières reconnues : pulpe de betterave non mélassée, son de blé, orge, avoine, graines de lin, huile de lin, luzerne déshydratée, foin (pas les granulés). Paille : rien de plus que les 5 valeurs IFCE (pas de source fiable trouvée pour le reste).
  - V290 (demande du 27/12) : propositions « Ration actuelle » : aucun aliment de la ration actuelle n’est retiré, même s’il fait dépasser un seuil (avant, un aliment qui faisait dépasser un maximum pouvait être retiré, par exemple le foin de prairie de Bella).
  - Base commune (27/12) : 6 aliments du simulateur de l’IFCE ajoutés, marque « Générique (IFCE) », valeurs relevées sur le bilan du simulateur : foin de bonne qualité, foin de qualité moyenne, foin récolté tardivement, paille de céréales, tourteau de soja 46, huile végétale (MS, UFC, MADC, Ca, P seulement).
- [x] **n°325** : fiche aliment : Stock déplié à l’ouverture, Infos produit et Historique repliés ; stock restant détaillé : total en tête (plein + entamé), puis sacs/rounds pleins (avec leur quantité) et sac/round entamé (quantité estimée). Le poids d’un contenant plein est celui du dernier achat (un round de 180 kg ne compte plus pour la contenance par défaut). (demande du 27/12, fait, V287)
- [x] **n°326** : 🔔 RAPPEL : aller chercher les données sur Feedipedia (base INRAE-CIRAD-AFZ-FAO) pour compléter la base commune. (demande du 27/12, fait, V291 et V292)
  - À ajouter : **luzerne classique en brins, vendue en botte** (foin de luzerne : demande du 27/12) ; foin de prairie générique complet (vitamines A et D, cobalt…) ; paille (minéraux, vitamines) ; maïs, blé, féverole, pois ; tourteaux de tournesol, de colza et de lin ; huiles de colza et de tournesol détaillées.
  - Comment : soit autoriser www.feedipedia.org (et feedtables.com, déjà source de la luzerne déshydratée) dans les réglages réseau de l’environnement, soit coller le texte des fiches dans la conversation.
  - Fait (V291) : sites autorisés (www.feedipedia.org, feedtables.com, equipedia.ifce.fr). **Foin de luzerne en brins** ajouté à la base commune, marque « Générique (INRAE) », en 2 fiches : 1er cycle (bourgeonnement, FF3220 : 0,58 UFC, 114 g MADC, 12,5 g Ca, 2,4 g P par kg MS) et 2e cycle (FF3370 : 0,54 UFC, 108 g MADC, 11,0 g Ca, 2,2 g P). UFC, MADC, MAT, Ca, P, Mg : tables INRA 2012 publiées par l’IFCE (Équipédia) ; MS, cellulose, matières grasses, K, Na, Zn, Cu, Mn, Fe : Feedipedia « Alfalfa hay ». Un aliment du Stock nommé « foin de luzerne » ou « luzerne en brins / en botte » est complété par la fiche 1er cycle (et plus par le foin de prairie).
  - Fait (V292, 28/12) : 11 matières premières ajoutées, marque « Générique (INRAE) », valeurs complètes des tables INRAE-CIRAD-AFZ (feedtables.com) par kg de MS, UFC et MADC cheval compris : maïs grain, maïs floconné, blé tendre, féverole, pois protéagineux, tourteau de tournesol (non décortiqué et décortiqué), tourteau de colza, tourteau de lin (expeller), huile de colza, huile de tournesol. Paille de céréales (IFCE) complétée par les teneurs de la paille de blé (protéines, cellulose, minéraux, oligo-éléments, acides aminés), les 5 valeurs de l’IFCE gardées. Le calculateur complète un aliment du Stock nommé ainsi (maïs, blé, féverole, pois, tourteau de…, huile de…, paille…) avec ces fiches ; le foin de luzerne de la base reste proposé même si le Stock a du foin.
  - Non trouvé : vitamines A et D, cobalt, iode et sélénium d’un foin de prairie générique. Ni l’IFCE, ni les tables INRAE, ni Feedipedia ne donnent de valeur moyenne (ces vitamines varient surtout avec la conservation du foin). Seule une analyse du foin peut les donner.

### Application mobile
- [x] **n°327** : fiche aliment, section Stock : « (… kg estimés dans le sac entamé) » retiré sous « Dernier sac ouvert » (l’info est déjà en tête) ; lignes de séparation ajoutées entre « Stock de sécurité » et « Conso de référence », et entre « Moy. réelle » et « Derniers achats » (même trait que sous « sac entamé ») ; « Conso de référence » en noir ; « Chevaux consommateurs » devient un bouton à côté de « Graphique des consommations » : au clic, la liste des chevaux avec leur pourcentage et le lien vers leur ration (un seul des deux ouvert à la fois). (demande du 28/12, fait, V293)
- [x] **n°328** : bilan, ligne « Sucres + amidon » (cheval avec SME, Cushing ou fourbure) : la barre additionnait sucres et amidon, mais la « Contribution par aliment » ne comptait que les sucres (ex. 12,8 % contre 11,2 %). Le détail additionne maintenant les deux, aliment par aliment. (demande du 28/12, fait, V293)
- [x] **n°329** : fiche aliment, section Stock : polices et interlignes harmonisés (14 px partout, lignes de même hauteur) ; boutons « Graphique des consommations » et « Chevaux consommateurs » en 12 px, hauteur adaptée au texte (plus de texte qui dépasse) ; « Aliments archivés » affichés seulement avec la liste complète des aliments, plus quand une fiche aliment est ouverte. Bug corrigé : les deux boutons du Stock apparaissaient, sans style, sous l’Historique ouvert. (demande du 28/12, fait, V294)
- [x] **n°330** : calculateur de ration : le mot « repères » (ex. « 19/22 repères ») n’était pas compris ; remplacé par « critères » partout dans le calculateur. Toucher l’étiquette « x/y critères » affiche une explication (chaque valeur nutritionnelle comparée à la fourchette conseillée pour ce cheval, IFCE / NRC ; y valeurs vérifiées, x dans la fourchette ; une valeur non déclarée ou une ligne seulement informative n’est pas comptée) ; un second toucher la referme, sans déplier la proposition. (demande du 28/12, fait, V295)
- [x] **n°331** : calculateur : « prix manquant » affiché pour Arbalou Senior alors que « Où acheter » donne un prix (La Boutique de l’Arbalou, 72,99 € le sac de 1,5 kg). Cause : le calculateur ne lisait que le prix de référence de la fiche (vide). Maintenant, sans prix de référence, il prend le prix le plus bas au kilo des revendeurs relevés. Dans la base commune, 3 aliments étaient dans ce cas ; 62 aliments n’ont encore aucun prix. (demande du 28/12, fait, V296)
- [x] **n°332** : calculateur, cheval avec une affection chronique (ulcères, SME, Cushing, fourbure) : sous chaque ration proposée, un encadré « 🩺 Affection chronique » dit ce qui est exclu des aliments proposés (céréales en grain, floconnés, mueslis, mash, aliments mélassés ; pour les ulcères seuls, sauf « sans céréales ») et les limites appliquées (sucres + amidon ≤ 10 % MS ; amidon ≤ 10 % MS et ≤ 1 g/kg/j pour les ulcères ; amidon ≤ 0,5 g/kg par repas, en grammes pour ce cheval), avec les aliments gardés parce qu’ils sont déjà dans la ration actuelle, et la source (ECEIM, IFCE). Le 3ᵉ encart (à côté du coût par jour et par mois) s’adapte : « Sucres + amidon » (SME, Cushing, fourbure) ou « Amidon » (ulcères), avec le maximum et l’amidon du plus gros repas, en rouge en cas de dépassement ; sans affection, « Amidon » comme avant. Case des affections décochée : l’encadré le signale. Colonne « Repère » du bilan complet renommée « Critère ». (demande du 28/12, fait, V297)
- [x] **n°333** : calculateur, suite. (1) Les 5 propositions sont classées de la plus conseillée pour le cheval à la moins conseillée (le coût ne compte pas) : le moins de limites strictes dépassées, puis le moins de critères hors fourchette, puis la plus grande part de critères respectés, puis l’écart le plus faible au milieu des fourchettes ; la première porte « 🏆 Conseillée » et un bandeau vert sur le côté (au lieu du beige), les suivantes « n°2 » à « n°5 ». (2) Titres sur deux lignes : « Ration actuelle adaptée » (au lieu de « Ration actuelle ») ou « Nouvelle ration », puis à la ligne « La moins chère », « La plus équilibrée » ou « Le plus de fourrage ». (3) Affections sans limite chiffrée : encadré vert « 🩺 Conseils » sous chaque ration (emphysème : fourrage peu poussiéreux, trempé ou à la vapeur, enrubanné ; arthrose et tendinopathie : poids de forme ; uvéite et sarcoïdes : pas de règle alimentaire reconnue), sans effet sur le calcul. (4) Points à surveiller, aliment dont une valeur manque : « Non communiqué par le fournisseur » (au lieu de « non déclaré sur la fiche ») ; seul le texte en gras reste, le détail s’ouvre au toucher du « ? » à côté. (5) « ⚠️ Mode perte de poids » (calculateur et détail IFCE) : titre seul avec un « ? » ; le détail s’ouvre au toucher, organisé en parties (pourquoi, sources, ce que fait le calculateur, suivi) avec listes. (6) Paille de céréales (base commune, Générique IFCE) : prix de référence 0,20 €/kg (2 € les 10 kg), aussi pour la paille proposée par défaut. (demande du 28/12, fait, V298)
- [x] **n°334** : « ⚠️ Cheval trop maigre » (détail IFCE de la fiche) : même présentation que le mode perte de poids, titre seul avec un « ? » ; le détail s’ouvre au toucher, organisé en parties (pourquoi, conseils des sources vétérinaires en liste, protocole de réalimentation si la note est très basse, repère IFCE, suivi). (demande du 28/12, fait, V299)
- [x] **n°335** : calculateur, doses du fabricant par tranche de poids. Le CMV Senior de Mila Moka (50 g de 400 à 600 kg) déclenchait « en dessous de la dose du fabricant (50 g pour 52 g min) » pour un cheval de 520 kg, parce que la dose « pour 500 kg » était ramenée au poids exact. Base commune : nouvelle colonne dose_bands (tranches du fabricant, en kg/j), renseignée pour les Mila Moka CMV Senior, CMV Crok’Min, CMV Metabolik (400 à 600 kg seulement), Vermi’Regul, Allur’Tonik, Pulmo’Kalm et Glyc’Agrum, d’après leurs notes de dose. Calculateur : avec une tranche, la dose de la tranche du cheval, sans calcul proportionnel, aussi pour les aliments de la ration actuelle ; l’alerte indique la tranche ; la fiche produit affiche « (tranche 400 à 600 kg du fabricant) ». Sans tranche, la dose reste ramenée au poids, avec une marge de 10 % avant l’alerte pour les CMV et compléments. (demande du 28/12, fait, V300)
- [x] **n°336** : fiche aliment, section Stock : sous « Stock de sécurité », champ numérique « Capacité de stockage : [ ] sacs » (rounds, bidons… selon l’aliment), enregistré sur l’aliment (storageCap). Liste de courses : à acheter = capacité − contenants pleins restants − le contenant entamé s’il n’est pas vide (ex. 1 sac plein + 1 entamé, capacité 3 → 1 sac). Ligne automatique (🔒 auto, magasin du dernier achat), affichée même si « Importer automatiquement » est décoché, avec « Pour remplir le stockage (3 sacs) » et la quantité ; « Acheté » ajoute l’achat au stock et la ligne disparaît quand le stockage est plein. Pour un aliment avec une capacité, cette règle remplace celle de la date de commande. Message de confirmation à la saisie. (demande du 30/12, fait, V301)
- [x] **n°337** : bug : Stock › Alimentation puis « retour » : la section Alimentation restait ouverte (la liste Alimentation / Eau / Pharmacie ne revenait pas). Le retour referme maintenant les sections du Stock qui n’étaient pas ouvertes. (demande du 30/12, fait, V302)
- [x] **n°338** : fiche aliment, Consommations : sous « Conso de référence » et « Moy. réelle » du mois précédent, en petit, en gris (couleur « muted » du site) et entre parenthèses, l’équivalent en contenants par mois : « (≈ 2,2 sacs par mois) » (conso par jour × 30,4 ÷ poids d’un contenant plein). (demande du 30/12, fait, V302)
- [x] **n°339** : Mes chevaux : retour au petit bandeau de couleur à gauche (beige ; orange = alerte ; rouge = alerte urgente), carte blanche comme les sections de la fiche. Code supprimé : coin triangulaire en relief (bloc V224), petite cloche blanche du coin (V229), ouverture de la fenêtre d’alertes par le toucher du coin (V225), masques et ajustements des cartes liés au coin. La fenêtre d’alertes reste ouverte au toucher d’une cloche dans la fiche. (demande du 30/12, fait, V302)
- [x] **n°340** : stock de sécurité des aliments supprimé (donnée abandonnée) : ligne « Stock de sécurité » de la fiche aliment, réglage par aliment de Seuils d’alerte › Aliments, et tout le code associé (calcul, lien vers les seuils, styles). Retour des seuils en jours : rouge (critique) = moins de N jours de stock (stockAlertDays), orange = vigilance, vert = normal ; date de commande (fiche aliment, calendrier, liste de courses) = fin de stock estimée moins le délai de commande (« Commander N jours avant la fin du stock », Seuils › Aliments), bloc de nouveau visible. Alerte « Stock critique : x jour(s) restant(s) ». (demande du 30/12, fait, V303)
- [x] **n°341** : race du cheval (assistant « Ajouter un cheval » et fiche) : la liste native ne s’affichait pas sur téléphone. Liste déroulante maison : toute la liste au toucher du champ, puis seulement les races qui contiennent la saisie (accents et majuscules ignorés, celles qui commencent par la saisie d’abord). Choix au toucher ou aux flèches + Entrée ; une race absente de la liste reste possible. (demande du 30/12, fait, V304)
- [x] **n°342** : assistant « Ajouter un cheval », étape Intervenants : chaque liste « Contact » propose « ➕ Nouvel intervenant… » (même sans contact enregistré), qui ouvre la saisie Prénom, Nom ou société, Téléphone, E-mail ; le contact est enregistré dans les contacts du cheval avec le métier de la ligne. (demande du 30/12, fait, V304)
- [x] **n°343** : suppression de tout le système de cloches d’alerte et du nombre d’alertes : la couleur du bandeau de gauche suffit (orange = alerte, rouge = urgent). Supprimés : cloche et nombre dans les titres des sections et l’en-tête de page de la fiche cheval, rond à cloche sur la photo et sa fenêtre « À compléter » (V229/V230), ronds de la photo (V206), cloche des alertes dans la fenêtre des titres (seules les infos manquantes « i » s’y affichent encore), cloche et nombre de points à surveiller sur les propositions du calculateur (la liste « Points à surveiller » reste), cloches de la bulle « À mettre à jour », styles et icônes 🔔 (remplacées par 🚦 pour « Seuils d’alerte » et « Suivi de l’écurie »). Les pastilles d’alerte restent dans la page, invisibles, pour calculer la couleur des bandeaux. Les « i » des informations manquantes sont conservés. (demande du 30/12, fait, V305)
- [x] **n°344** : roue crantée du bandeau supprimée (bouton, styles, réglage de hauteur V224, image V222 du bouton). Les paramètres s’ouvrent depuis Mon compte (icône du cavalier) : nouvelle partie « Paramètres » juste sous « Mon profil », qui contient « Préférences » (dépliable sur place, enregistrée avec Mon compte) puis les lignes « Écurie », « Seuils d’alerte » et « Sources » (ouvrent la page des paramètres sur la bonne partie ; question « Enregistrer ? » si des préférences ont changé). La partie « Préférences » séparée de Mon compte est supprimée. Présentation unifiée en cartes blanches à bandeau beige à gauche, en liste pleine largeur : sous-parties de Mon compte › Paramètres, lignes Écurie / Seuils d’alerte / Sources, et sous-parties de ces pages (Météo, Plages horaires, Suivi de l’écurie, Identité et localisation, Hébergement, Plan de l’écurie…) à la place des anciennes tuiles côte à côte. Le nom de l’écurie dans le bandeau ouvre toujours Écurie. (demande du 30/12, fait, V306)
- [x] **n°345** : suppression des « i » des informations manquantes et de leur nombre (titres des sections et en-tête de page de la fiche cheval, cartes Mes chevaux), comme les cloches (n°343). Code supprimé : fenêtre ouverte au toucher d’un « i » (V225/V227) et ses styles, « i » au trait fin et bulle compacte « À mettre à jour » (V206), icônes de la bulle (V167), styles des pastilles « i ». Les pastilles restent dans la page, invisibles, pour la couleur du bandeau (orange si une information manque dans Identité). Les champs vides restent signalés dans les fiches (texte « non renseigné », icônes « valeur manquante » des valeurs nutritionnelles et du bilan IFCE). (demande du 30/12, fait, V307)
- [x] **n°346** : liste de courses, ligne « Pour remplir le stockage » : le nombre entre parenthèses était la capacité (ex. 8 rounds) et la pastille, coupée sur téléphone, la quantité à acheter. Une seule information maintenant, en entier : « Pour remplir le stockage : 7 rounds de 300 kg » (quantité à acheter = capacité − contenants pleins − contenant entamé non vide). (demande du 30/12, fait, V308)
- [x] **n°347** : caddie à côté d’un article (aliment, pharmacie) : si l’article est déjà dans la liste de courses, encart orange « Déjà dans ta liste de courses » avec la commande prévue (quantité, fournisseur, « calcul automatique » pour les lignes automatiques). Case « À racheter » supprimée : le bouton « Ajouter à la liste » ajoute l’article à racheter ; « Retirer de la liste » s’il y est déjà par le caddie. (demande du 30/12, fait, V309)
- [x] **n°348** : fiche aliment › Infos produit : toucher un fournisseur de l’aliment (pastilles à côté de la photo) en fait le « fournisseur du rachat », affiché en vert foncé (2e toucher = retiré) ; rien dans la section Stock. Les lignes automatiques de la liste de courses (capacité de stockage, import automatique) vont chez ce fournisseur (sinon celui du dernier achat) ; le caddie le propose par défaut. (demande du 30/12, fait, V310)
- [x] **n°349** : bouton « 📇 Importer depuis mes contacts » (carnet d’adresses du téléphone) : fiche d’un fournisseur (adresse, téléphone, e-mail ; le nom du magasin est gardé s’il est rempli), ajout de coordonnées d’un intervenant et nouvel intervenant de l’assistant (prénom, nom, téléphone, e-mail). Possible avec Chrome sur Android (API Contact Picker) ; ailleurs, un message l’explique. (demande du 30/12, fait, V311)
- [x] **n°350** : fiche aliment : « ✨ Remplir avec l’IA » quitte la ligne « Apport nutritionnel du produit » ; toucher la photo (ou « Photo ou document ») ouvre un choix : voir / ajouter la photo, ✨ Remplir avec l’IA, Annuler. (demande du 30/12, fait, V312)
- [x] **n°351** : aliment ajouté depuis la base commune : le lien de sa fiche technique (PDF ou page du fabricant, colonne source_url) est gardé dans la fiche (aussi pour les aliments déjà ajoutés). Sans photo à soi, l’emplacement de la photo montre une icône PDF (ou « site du fabricant ») ; un toucher ouvre le lien. Avec une photo, le menu de la photo propose « Ouvrir la fiche technique ». Les PDF eux-mêmes ne sont pas copiés (la base n’a que des liens). (demande du 30/12, fait, V313)
- [x] **n°352** : Mon compte › Paramètres › Écurie (ou Seuils d’alerte, Sources) : la page n’affiche que la partie choisie, sans la liste Écurie / Seuils d’alerte / Sources. Toutes les icônes devant les titres des paramètres sont supprimées du code (lignes, Identité et localisation, Hébergement, Plan de l’écurie, encarts des seuils, Plages horaires, roue crantée devant « Paramètres » dans Mon compte). (demande du 30/12, fait, V314)
- [x] **n°353** : Mon compte : titres alignés à gauche, plus de croix « Replier » dans les titres ; pastille de l’abonnement stable (le nom du plan passait sans arrêt de « Structure » à « Écurie » : deux passes se contredisaient ; il est maintenant renommé une seule fois, et « Écurie / Écurie » devient « Écurie »). (demande du 30/12, fait, V314)
- [x] **n°354** : Mon compte : boutons Fermer / Enregistrer supprimés du code ; la croix du titre ferme, et s’il y a des modifications demande « Quitter et enregistrer » ou « Quitter sans enregistrer ». (demande du 30/12, fait, V314)
- [x] **n°355** : Stock › Pharmacie : cartes de la liste à la même hauteur que celles des aliments (58 px), avec le même bandeau beige à gauche et les mêmes angles. (demande du 30/12, fait, V315)
- [x] **n°356** : fiche du cheval › Alimentation : « Bilan nutritionnel IFCE » devient « Ma ration : Bilan » (bouton et titre de l’encart). (demande du 30/12, fait, V315)
- [x] **n°357** : bouton « ✨ Comment améliorer ma ration ? » supprimé du code (le calculateur de ration est juste en dessous), ainsi que l’encart IA « Améliorer ma ration » du bilan (V277). (demande du 30/12, fait, V315)
- [x] **n°358** : bilan de la ration : « ? » sur « Part de fourrage dans la ration », « Paille dans les fourrages » et « Huile dans les concentrés », avec repère IFCE et liste des aliments qui donnent le chiffre (kg MS, % et total) ; pour l’huile, liste des concentrés comptés. Un aliment en litres n’est compté comme huile que s’il est de type « Huile » (ou sans type et nommé « huile… » / en litres) : un complément liquide typé « Complément » ne l’est plus. (demande du 30/12, fait, V316)
- [x] **n°359** : liste de courses : plus d’icône caddie devant les articles (supprimée du code) ; un crayon avant la croix sur chaque article saisi à la main ouvre la fenêtre de l’article pré-remplie (article, fournisseur, quantité) pour le modifier. (demande du 30/12, fait, V317)
- [x] **n°360** : fiche aliment : à l’ouverture, Infos produit ne s’affiche plus puis se replie ; la fiche s’ouvre directement avec Infos produit et Historique fermés, Stock ouvert. Même chose quand la liste est redessinée (synchronisation, enregistrement) : plus d’Infos produit qui apparaît puis disparaît. (demande du 30/12, fait, V318)
- [x] **n°361** : fiche aliment, Infos produit : pilules des fournisseurs plus grandes et décalées vers la droite, elles ne recouvrent plus la photo. (demande du 30/12, fait, V318)
- [x] **n°362** : liste de courses : le « + » flottant pour ajouter un article était invisible (son image avait été supprimée avec n°270) ; il devient un rond vert avec un « + ». (demande du 30/12, fait, V318)
- [x] **n°363** : liste de courses : toucher le nom du fournisseur ou sa ligne « site internet » ouvre le site défini dans ses coordonnées, sinon le site affiché à côté de l’icône internet. (demande du 30/12, fait, V318)
- [x] **n°364** : liste de courses : crayon aussi sur les articles ajoutés avec le caddie d’une fiche aliment ou pharmacie ; il ouvre la fenêtre du caddie de ce produit (quantité, fournisseur, retirer), désormais au-dessus de la liste. (demande du 30/12, fait, V319)
- [x] **n°365** : Ma ration : Bilan : sous « Poids requis (aucune pesée exploitable) », lien « Renseigner le poids du cheval → » qui ouvre Suivi Poids / NEC sur la nouvelle pesée. (demande du 30/12, fait, V319)
- [x] **n°366** : Mes chevaux : bandeaux le moins hauts possible (proposition A) : affections chroniques en petites pastilles sous l’âge et la race (sur une ligne « 15 ans · PS »), 2 lignes au plus, le reste dans une pastille « +N ». Suppression du calcul qui donnait à toutes les photos la hauteur du cheval ayant le plus d’affections. (demande du 30/12, fait, V320)
- [x] **n°367** : Mes chevaux : photo ou avatar toujours dans le même carré de 96 × 96 ; dans la fiche du cheval, la photo s’affiche en entier (plus coupée). (demande du 30/12, fait, V320)
- [x] **n°368** : Nouvelle pesée : les boutons « Enregistrer » / « Annuler » ne se superposent plus en haut du formulaire après une saisie ; la croix devient la disquette verte prévue. (demande du 30/12, fait, V320)
- [x] **n°369** : Ma ration : Bilan : après avoir enregistré une pesée (par exemple depuis le lien « Renseigner le poids du cheval »), le bilan est recalculé ; avant, il gardait « Poids requis (aucune pesée exploitable) » au retour alors que la pesée était bien enregistrée. (demande du 30/12, fait, V320)
- [x] **n°370** : liste de courses : état « Commandé, livraison à prévoir » = case cochée en vert transparent, ligne hachurée, « 📦 Commandé le … · livraison à prévoir » (ou « 🚚 Commandé · livraison le … »). Toucher la case ouvre une fenêtre : article vide → Commandé (date de livraison au calendrier, ou « Date pas encore connue ») / Reçu ; article commandé → Reçu / Modifier la livraison / Annuler la commande. Aussi pour les lignes calculées automatiquement. Pour un aliment, « Reçu » propose comme avant d’enregistrer l’achat dans le stock. (demande du 30/12, fait, V321)
- [x] **n°371** : Calculer une ration : quand la pesée manque, bouton « Ajouter une pesée → » sous « Il manque » (il ferme le calculateur et ouvre la nouvelle pesée) ; la pesée n’est plus citée deux fois. (demande du 30/12, fait, V322)
- [x] **n°372** : poids du cheval (calculateur, bilan, besoins UFC) : on prend la dernière pesée exploitable et non la dernière pesée tout court ; si la pesée n’a pas de hauteur au garrot, celle de la fiche du cheval sert au calcul ; un poids saisi directement est accepté. Avant, une pesée bien enregistrée pouvait être ignorée (« aucune pesée exploitable »). (demande du 30/12, fait, V322)
- [x] **n°373** : calculateur, « Où acheter » : sous la liste, mention « Revendeurs pris en référence pour les prix : ce ne sont que des exemples, la liste n’est pas exhaustive » ; bouton « ✨ Aperçu IA du produit » (produits de marque) : l’IA fait une recherche internet et affiche le produit en bref, où l’acheter (revendeur, prix, format, lien), les points d’attention pour le cheval et les sources ; « Chercher d’autres revendeurs ↗ » (Google) reste en secours. Fonction serveur ponygest-ia : nouvelle tâche « product_overview » (une analyse IA décomptée du quota). (demande du 31/12, fait côté app, V323 ; fonction serveur déployée le 31/12)
- [x] **n°374** : « Où acheter » : avant « Ajouter à ma liste de courses », liste « Chez quel revendeur ? » (revendeurs de la liste avec leur prix au kg, puis mes fournisseurs, puis « Sans fournisseur ») ; par défaut le moins cher au kilo ; la quantité suit le format du revendeur choisi ; l’article est rangé sous ce fournisseur dans la liste de courses (fournisseur existant retrouvé par son nom ou son site, sinon créé avec son site). (demande du 31/12, fait, V324)
- [x] **n°375** : aperçu IA : message d’erreur clair quand le service IA ne répond pas (IA gratuite saturée ou quota de recherche atteint) et bouton « ↻ Réessayer l’aperçu IA ». (demande du 31/12, fait, V325)
- [x] **n°376** : « Où acheter » : en bas, seulement le bouton « Ajouter à ma liste de courses » ; au clic, une fenêtre séparée demande le revendeur (le moins cher par défaut) et la quantité, avec Annuler / Ajouter. (demande du 31/12, fait, V326)
- [x] **n°377** : « Où acheter » : quand la marque vend en ligne, le lien vers son site passe en premier (mention « site de la marque ») ; les autres vendeurs restent classés du moins cher au plus cher et la mention « meilleur prix » reste sur le moins cher. Cause du cas Equifolia Sensiva : prix relevé par erreur chez DLS Équitation, qui ne vend pas ce produit ; corrigé dans la base commune, avec des liens directs vers les pages produits (V327)
- [x] **n°378** : filtre « Vendus en France uniquement » coché par défaut (chacun peut le décocher, choix gardé sur l’appareil) et appliqué aussi à « Où acheter » : seuls les vendeurs établis en France sont proposés, même si un vendeur étranger a un site en français (Equus Vitalis, Zooplus, Horze, HypoStore, Equin’Ox, Hartog…). Liste dans `PG_market.sellerAbroad`. (demande du 31/12, V327)
- [x] **n°379** : « Où acheter » : quand le prix d’un vendeur dépend du département de livraison (Horse Up), l’indiquer au lieu de « prix sur le site » (champ `n` de l’offre dans la base). (demande du 31/12, V327)
- [x] **n°380** : calculateur, 6 propositions. L’ancienne « La moins chère » (compromis prix / critères) s’appelle « Le meilleur rapport qualité-prix » (ration actuelle et nouvelle ration). Nouvelle proposition « Nouvelle ration · La moins chère » (`zero-min`) : coût le plus bas parmi les rations qui respectent les limites strictes, l’énergie (±10 %), les protéines (≥ 90 % du besoin) et le minimum de fourrage ; jamais plus chère qu’une autre nouvelle ration qui respecte ces règles. Seuls les aliments au prix connu (ou conservés) sont comparés ; 20 fourrages de départ essayés. En tête de carte, un coût partiel s’affiche « x €/j + aliment sans prix » au lieu de « ≥ x ». (demande du 31/12, V328)
- [x] **n°381** : calculateur : quand une ration proposée manque de sodium, « Sel de table » est ajouté à la ration avec le bon grammage (déficit de sodium ÷ 0,393, arrondi aux 5 g au-dessus, 150 g max), étiquette « sodium » ; dans « Points à surveiller » : grammage par jour et équivalent en cuillères (café 5 g, soupe rase 15 g) ; le bilan et les critères en tiennent compte ; « Appliquer cette ration » l’ajoute (le sel du Stock est repris s’il existe). Pas pour « Simuler moi-même ». (demande du 31/12, fait, V329)
- [x] **n°382** : le sel de table ajouté à une proposition est repris quand on l’enregistre pour plus tard, quand on l’ouvre dans « Simuler moi-même » et quand on rouvre une ration enregistrée ; il est aussi disponible dans la liste des aliments de la simulation. (demande du 01/01, fait, V330)
- [x] **n°383** : photo du cheval : après le choix d’une photo, écran « Recadrer la photo » avec un cadre carré (la partie affichée dans Mes chevaux et sur la fiche), zoom (curseur, − / +, pincement, molette) et déplacement au doigt ; image enregistrée en 800 × 800. Menu « Photo du cheval » : pilules sans icône, de même taille, alignées (Changer la photo, Recadrer la photo, Choisir mon avatar, Revenir à la photo d’origine si besoin, Annuler) ; le sous-titre de « Choisir mon avatar » est retiré. (demande du 01/01, fait, V331)
- [x] **n°384** : fiche cheval : le crayon de la photo est toujours en bas à droite de la photo, quel que soit son format (le cadre épouse exactement la photo). (demande du 01/01, fait, V332)
- [x] **n°385** : Mon compte › Abonnement : les textes passent à la ligne au lieu d’être coupés ; bouton « Vider la mémoire rapide » (après confirmation : copie de la base d’aliments, rechargée toute seule, et éléments des autres sites de la même adresse ; jamais les données Ponygest, les réglages ni la connexion). (demande du 01/01, fait, V333)
- [x] **n°386** : Mon compte : « Télécharger l’application Ponygest » en bouton pleine largeur, fond vert foncé, avec sous-titre (écran d’accueil, plein écran, sans réseau) ; une fois installée : « Application : installée ✓ ». (demande du 01/01, fait, V334)
- [x] **n°387** : tout le site : la petite flèche des titres dépliables est tout à droite du titre (comme « Abonnement ») ; si le titre a une pastille à droite, la flèche la suit. (demande du 01/01, fait, V335)
- [x] **n°388** : page Écurie au même design que le Stock et la fiche cheval : cartes blanches de 56 px (barre beige, icône plate, titre 16 px, chevron ›) ; partie ouverte seule affichée, avec l’en-tête « Mon écurie › Titre » et la croix ; Hébergement avec les mêmes champs que Identité (libellé au-dessus, 2 colonnes) au lieu du tableau beige. (demande du 01/01, fait, V336)
- [x] **n°389** : croix qui ne fermait pas « Hébergement » (ses sous-parties toujours ouvertes étaient refermées puis rouvertes sans fin) ; « retour » du téléphone sur la page Écurie : referme la partie ouverte, puis revient à la page précédente. Croix vérifiées sur la fiche cheval, le Stock, le Budget et l’Écurie. (demande du 01/01, fait, V336)
- [x] **n°390** : calculateur de ration : le bouton « ✏️ Modifier dans « Simuler moi-même » » devient « Modifier », avec un crayon simple dessiné en traits. (demande du 01/01, fait, V337)
- [x] **n°391** : calculateur de ration : bouton « Annuler » retiré des propositions (ajouté automatiquement à côté de « Enregistrer pour plus tard », il ne faisait rien). (demande du 01/01, fait, V338)
- [x] **n°241** : transformer le site web en application mobile. 🧩 (choix du 20/12 : application installable depuis le navigateur, « Ajouter à l’écran d’accueil » : icône Ponygest, plein écran sans barre d’adresse, hors ligne ; à développer plus tard. Publication sur Google Play / App Store possible ensuite sans rien refaire) ✅ V277 (manifeste, icônes Ponygest, plein écran, hors ligne, proposition d’installation et ligne dans Mon compte)

### Retours sur la V254 (n°293 livré dans la V255, n°294 dans la V256, n°295 à 297 dans la V257, n°298 dans la V258, le 24/12/2026)

- [x] **n°293** : la flèche de retour ajoutée au-dessus du fil d’Ariane (n°290) est retirée ; le retour à la page précédente passe par la flèche « retour » du navigateur et le bouton retour du téléphone (chaque page consultée devient une entrée de l’historique du navigateur ; « suivant » marche aussi). 🧩
- [x] **n°294** : problèmes d’affichage sur le téléphone (grandes icônes 3D dans la liste des sections de la fiche cheval, lignes Eau / Pâture sans carte). Cause trouvée grâce à l’outil de diagnostic (adresse + #diag) : une section ouverte puis refermée gardait les marques « section ouverte » ; elles sont maintenant retirées à la fermeture. 🎨
- [x] **n°295** : retour du navigateur depuis une sous-section (ex. Eau) : revient directement à la section du dessus (Alimentation) sans repasser par l’accueil de la fiche cheval. 🧩
- [x] **n°296** : vérifier que l’UFC calculée compte la pâture et les pierres à sel. Vérifié : la pâture est comptée quand l’accès à l’herbe est renseigné dans « Pâture » (heures par jour) ; Sacramento n’en a pas, et pour Bella (prairie pauvre, 1 h, herbe rase) l’apport de décembre est très faible (≈ 0,07 UFC). Le sel et l’eau n’apportent pas d’énergie (0 UFC). Le calcul est donc juste et n’a pas été modifié. 🧩
- [x] **n°297** : « ? » de l’UFC calculée : liste de l’apport de chaque aliment, du plus grand au plus petit (en UFC et en % du total), eau, pâture et pierres à sel comprises, au-dessus du calcul détaillé. 🧩
- [x] **n°298** : sodium des données brutes : les pierres à sel comptent (sel mangé par jour d’après la durée de la dernière pierre, partagé entre ses chevaux, × 39,3 % de sodium) ; ligne dans la contribution par aliment ; avec une seule date de changement : « consommation inconnue (il faut deux dates de changement) ». 🧩

### Tout le site
- [x] **n°100** : champ de recherche dans toutes les listes déroulantes de plus de 10 éléments. 🧩 ✅ V277 (fenêtre de choix avec recherche, accents ignorés)
- [ ] **n°32** : fluidité et chargement rapide, en ligne comme hors ligne. 🧩
- [ ] **n°33** : nettoyage du code (lignes inutiles, couches de patchs). 🧩 (risqué : à faire avec les tests n°26) ⏳ V285, étape 1 : les 2 291 suites « body:not(#v1):not(#v2)… » / « main:not(#z1)… » qui forçaient la priorité des styles sont remplacées par « body#pgB#pgB… » / « main#pgM#pgM… » (même priorité, la page et la zone principale reçoivent ces identifiants) : index.html passe de 4 452 à 3 724 Ko. Contrôle : 16 écrans identiques au pixel près avant/après, tests de non-régression sans erreur. Reste : fonctions redéfinies plusieurs fois par les couches de patchs, code mort (à faire avec les tests n°26).
- [x] **n°34** : compression maximale des images et icônes. 🎨 ✅ V284 : 56 images intégrées réencodées en webp plus compact sans différence visible (contrôle écart ≥ 38 dB et comparaison à l’œil), logo en double retiré (l’onglet du navigateur utilise icons/icon-192.png) : index.html passe de 4 597 à 4 452 Ko. Icônes de l’application installée laissées telles quelles (la réduction de couleurs ternissait le blanc). Le reste du poids vient du code (voir n°33 et n°299).
- [x] **n°292** : vérifier toutes les boucles (observateurs de la page, minuteries, passes de mise en forme répétées) pour optimiser la vitesse de navigation sur tout le site. 🧩 — **Fait (V258, 24/12/2026)** : relevé de toutes les boucles (195 observateurs de la page, 24 minuteries répétées, ~160 passes de mise en forme). 1) Les minuteries ne tournent plus quand l’appli n’est pas à l’écran (onglet en arrière-plan, téléphone verrouillé). 2) Les trois vérifications « toutes les 2 s » ne s’exécutent plus si la page n’a pas changé (une fois toutes les 10 s par sécurité). 3) Champs date : seuls les champs affichés sont préparés. Mesuré sur téléphone simulé 4× plus lent : travail de fond au repos sur l’accueil 278 → 74 ms par 10 s, fiche ouverte 507 → 56 ms par 10 s ; ouverture d’une fiche ≈ 3 % plus rapide. Reste lourd : l’ouverture d’une fiche (≈ 1,8 s sur ordinateur, ~7 s sur téléphone simulé 4× plus lent), due au nombre de passes de mise en forme empilées ; les accélérer davantage demande de les intégrer au dessin de la fiche (gros chantier, à décider).
- [ ] **n°299** : intégrer directement dans le dessin des pages (fiche cheval d’abord, puis Stock, Calendrier, Budget) les mises en forme aujourd’hui ajoutées après coup par environ 160 passes empilées (icônes et hauteur des titres, cadres et cartes des sections, champs date JJ/MM/AA, cloches, avatar, propriétaire…), puis retirer ces passes une à une. But : temps d’affichage le plus court possible, condition pour une **version commercialisable correcte**. Point de départ mesuré le 24/12/2026 (V258) : ouverture d’une fiche cheval ≈ 1,8 s sur ordinateur, ≈ 7 s sur téléphone simulé 4× plus lent. Objectif : moins de 0,5 s sur ordinateur et moins de 1,5 s sur téléphone simulé 4× plus lent, sans aucun changement d’apparence. Méthode : une passe à la fois, comparaison image par image avant / après et série de tests complète à chaque étape, livraisons successives. 🧩 (gros chantier, avec n°33 et n°32)
- [x] **n°309** : vérifier chaque retour d’une page à la précédente, car il y a des bugs. Pour chaque page du site (onglets, fiche cheval et chacune de ses sections et sous-sections, fiche aliment, Stock et ses sections, Calendrier, Budget, calculateur de ration, fenêtres et formulaires), tester le retour par la flèche du navigateur, le bouton retour du téléphone, la croix et le fil d’Ariane : on doit revenir exactement à la page consultée juste avant, sans étape en trop ni page sautée, sans affichage cassé, et sans quitter le site par erreur. Corriger chaque cas qui ne va pas et noter la liste des parcours testés. 🧩 ✅ V278. Corrigé : 1) premier « retour » sur l’accueil = message « appuie encore pour quitter » (hors de l’accueil : retour à la liste des chevaux), plus de sortie du site par erreur ; 2) toute fenêtre ouverte (achat, visite, liste de choix, Pony Assist, confirmations, fenêtres IA…) se ferme au « retour », la page en dessous ne bouge plus ; 3) fiche aliment : le retour depuis une section revient à la fiche ; 4) croix et fil d’Ariane = vrai « retour » (plus de section rouverte en trop) ; 5) les pages ouvertes sans clic (recherche, Pony Assist, liens) entrent dans l’historique. Parcours testés : onglets Mes chevaux → Stock → Calendrier → Budget et retours ; liste → fiche cheval → section → sous-section et retours ; croix d’une section ; Stock → fiche aliment → section Infos et retours ; croix de la fiche aliment ; calculateur de ration ouvert depuis la section Alimentation ; liste de courses ; fenêtre d’achat seule et par-dessus la liste de courses ; liste de choix (Identité) ; carnet de santé ; Pony Assist ; retours successifs jusqu’à l’accueil.

---

## Audits et documents (sans modifier l'appli)
*Des rapports que je te livre. Environ 1 à 3 heures chacun.*
- [ ] **n°24** : audit de sécurité des données (Supabase, clés, fonctions, données locales, IA) avec mon avis.
- [ ] **n°25** : audit design UI/UX.
- [x] **n°26** : tests de toutes les fonctions, avec chaque statut de compte, et liste des dysfonctionnements. (fait, V286) Dossier `tests/` : 30 scénarios (chevaux, fiche et sections, assistant « Nouveau cheval », archivage/suppression, pesée, bilan IFCE, calculateur et rations enregistrées, caddie, Stock, achats, sacs, fiche aliment, pharmacie, liste de courses, visites, Calendrier, Budget, réglages, recherche, export, conservation des données, Mon compte, Pony Assist, bouton retour) × 7 statuts (hors connexion, Découverte, Testeur bêta, Propriétaire, Propriétaire IA+, Écurie, Administrateur), compte et IA simulés sans toucher à la vraie base. Rapport : `tests/rapport.md`, 210/210. Dysfonctionnements trouvés et corrigés : (1) la limite de chevaux du plan n’était plus appliquée depuis l’assistant « Nouveau cheval » (un compte gratuit pouvait ajouter des chevaux sans limite) ; (2) l’en-tête « Nouvelle ration · la moins chère » prenait le style des boutons d’ajout (barre verte par-dessus la carte, signalé le 27/12).
- [ ] **n°27** : mentions légales obligatoires pour une mise en production, avec propositions de rédaction.
- [x] **n°42** : page des sources (IFCE, INRAE, NRC…) dans les infos du site. ✅ V283 : tuile « 📚 Sources » dans la roue crantée (à côté d’Écurie et Seuils d’alerte), aussi trouvable par la recherche : IFCE/INRAE, NRC 2007, tables INRA 2011, Feedipedia, étiquettes des fabricants, prix des revendeurs, formule de poids IFCE, Open-Meteo, Météo-France, IA.

---

## Plus tard : configuration des comptes
*À traiter ensemble, en te guidant option par option (n°90). Chantier lourd 🗄️🧩.*
- [ ] **n°20** : nouveaux statuts Propriétaire gérant, Demi-pension et Intervenant, avec des droits propres à chacun.
- [ ] **n°19** : flux financiers propriétaire ↔ écurie (pension, frais), visibles des deux côtés.
- [ ] **n°60** : compte Écurie, groupes de chevaux.
- [x] **n°88** : « Supprimer » un cheval parti, en rouge à côté de « Réintégrer ». Il est masqué pour ce compte et ses données restent pour le propriétaire. (Le bouton et le masquage local peuvent se faire avant les comptes.) ✅ V282 : dans les chevaux archivés, « Supprimer » masque le cheval (données conservées) ; « Chevaux supprimés (n) » permet de les afficher, de les « Restaurer » ou de les « Effacer » définitivement.
- [ ] **n°41** : partage de chaque document (privé ou partagé, avec qui, inclus dans l'export), réglable depuis le document. 🧩🗄️ (le vrai partage dépend des comptes, voir « Plus tard ») (rangée ici le 25/12/2026 à la demande d’Amélie : à traiter avec les comptes)
- [ ] **n°90** : méthode, tu me guides question par question.

---

## Annulée
- ~~**n°45**~~ : écarts de l'objectif IA, annulée et remplacée par le n°48.
- ~~**n°300**~~ : prix de référence pour les 78 aliments de la base sans prix, retirée le 25/12/2026 : Amélie fait la recherche elle-même.
