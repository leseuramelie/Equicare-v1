# Calculateur de ration : comparaison avec le simulateur de l'IFCE (n°324)

Relevé du 27/12/2026 sur simulation.ifce.fr (outil « Élaborer une ration alimentaire » et page « Conseils et définitions »). Les données de l'IFCE viennent des tables INRA 2011-2012. Le guide PDF de l'outil (DIR-WBC-outil_rationnement.pdf) n'a pas pu être lu : le site le protège contre les lecteurs automatiques.

## 1. Le simulateur de l'IFCE

### Étape 1 : le cheval
- **Type :** cheval de sang, poney (moins de 150 cm) ou cheval de trait.
- **Situation :** poulinière, cheval en croissance (0 à 36 mois), ou cheval au travail ou à l'entretien.
- **Activité :**
  - entretien : sans activité physique, ou monté moins de 3 h par semaine ;
  - travail léger : monté 1 h par jour ;
  - travail modéré : monté 2 h par jour (cheval d'instruction) ;
  - travail intense : l'équivalent d'1 h de sortie par jour pour un cheval de compétition. Ce choix existe dans le formulaire, mais aucune table de besoins n'y correspond.
- **Stade de la poulinière :** début de gestation (0 à 4 mois), gestation du 5ᵉ au 8ᵉ mois, gestation du 9ᵉ au 11ᵉ mois, début de lactation (1ᵉʳ et 2ᵉ mois), fin de lactation (3ᵉ au 6ᵉ mois).
- **Âge du poulain :** 0-5 mois, 6-12 mois, sevrage, 13-17, 18-24, 25-29, 30-36 mois.
- **Poids, par classe :**
  - chevaux de sang : 450-499, 500-549, 550-599, 600 kg et plus ;
  - poneys : 200-299, 300-399, 400 kg et plus ;
  - chevaux de trait : 700-799, 800 kg et plus.
- **Note d'état corporel (NEC) :** les rations sont prévues pour une NEC de 2,5 à 3,5. À partir de 4, l'outil prévient que la ration ne convient pas.

### Étape 2 : le type de ration
- **« Consulter des rations types »** : on choisit la qualité du foin et le type d'aliment (traditionnels ou du commerce). L'outil propose **5 rations**. Elles sont calculées pour **apporter le plus de fourrage possible**, avec du foin pour fourrage de base.
- **« Vérifier la ration de votre cheval »** : jusqu'à 6 aliments, dont au moins un fourrage principal.
  - On saisit les kg bruts distribués par jour.
  - Les valeurs viennent de leurs aliments types, ou on les saisit soi-même : MS en %, UFC, g de MADC, g de Ca et g de P. Elles sont par kg de MS pour les fourrages et par kg brut pour les concentrés.

### Fourrages types (valeurs par kg de MS)
| Fourrage | Description IFCE | MS | UFC | g MADC | g Ca | g P | Source |
|---|---|---|---|---|---|---|---|
| Foin de bonne qualité nutritive | récolté mi-mai, majorité de feuilles, peu d'épis | 85 % | 0,62 | 68 | 4,6 | 3,2 | INRA 2012 (ff0060) |
| Foin de qualité nutritive moyenne | récolté en juin, avec épis et feuilles | 85 % | 0,53 | 48 | 4,2 | 3,1 | INRA 2012 (ff0170) |
| Foin récolté tardivement | 1ʳᵉ coupe mi-juillet, majorité de tiges et d'épis, non moisi ni poussiéreux, bien pourvu en calcium | 85 % | 0,45 | 25 | 4,3 | 2,0 | équi-pâture 2017 |
| Paille | (valeurs non affichées) | | | | | | |
| Autre fourrage | valeurs d'analyse saisies | | | | | | |

Concentrés types : orge, avoine, luzerne déshydratée 17, tourteau de soja 46, huile végétale. S'y ajoutent 23 aliments du commerce complémentaires de céréales et 93 complémentaires de fourrages, sans marque. Les valeurs affichées sont des moyennes, par exemple « concentré complémentaire de fourrage » : 89 % de MS, 0,91 UFC, 82 g de MADC, 10,2 g de Ca et 5,1 g de P par kg brut.

Si la MS n'est pas indiquée sur une étiquette, l'IFCE prend 88 % par défaut.

### Exemple de rations types (cheval de sang, 500-549 kg, travail léger, foin moyen)
- **Aliments traditionnels :**
  1. 10 kg de foin et 0,62 kg d'orge ;
  2. 10 kg de foin, 1 kg de paille et 0,31 kg d'orge ;
  3. 9 kg de foin, 3 kg de paille et 0,25 kg d'avoine ;
  4. 9 kg de foin, 0,93 kg d'orge et 0,60 kg de luzerne ;
  5. 8 kg de foin, 3 kg de paille, 0,50 kg d'avoine, 2,2 cl d'huile et 0,33 kg de concentré.
- **Aliments du commerce :** par exemple 7 kg de foin, 2 kg de paille, 0,25 kg d'avoine et 1,30 kg de concentré complémentaire de fourrage.

### Le bilan affiché
Pour chaque ration, un tableau **kg brut · kg MS · UFC · g MADC · g Ca · g P**. Il donne une ligne par aliment, le total, les apports recommandés, et le **% apports / besoins**. Par exemple, pour la ration 1 : MS 86 %, UFC 97 %, MADC 118 %, Ca 120 %, P 150 %.

Il est suivi de jauges colorées (vert, orange, rouge, au-dessus ou en dessous) pour : quantité de MS, % de fourrage, UFC, MADC, MADC/UFC, Ca, P, Ca/P. Un clic sur une jauge affiche un commentaire.

### Seuils de l'IFCE (d'après INRA 2012), comparés aux besoins des tables
| Critère | Optimal (vert) | Tolérance acceptable (orange) | Limite (rouge au-delà) |
|---|---|---|---|
| Quantité de MS | entre le minimum et le maximum de la catégorie | ≤ +10 % du maximum | ≥ −10 % du minimum |
| UFC | −5 % à +5 % | −10 % / plus de +5 % | ≤ +10 % |
| MADC | −5 % à +50 % | −10 % | ≤ +70 % |
| MADC/UFC | 100 % du besoin de la catégorie (120 : adultes et poulains de 6-12 mois ; 130 : poulinières et poulains de plus de 12 mois) | pas de minimum ni de maximum | |
| Ca | ≥ −10 % ; ≤ +25 % en croissance, ≤ +50 % adulte | adulte : +25 % à +50 % | −10 % à +80 % |
| P | ≥ −10 % ; ≤ +25 % en croissance, ≤ +50 % adulte | +25 % à +50 % | −10 % à +80 % |
| Ca/P | ≥ −5 % du besoin de la catégorie (3) | | |
| Taux de fourrage (en MS) | adulte ≥ 35 %, poulinière ≥ 50 %, poulain 40-75 %, poulain de plus de 12 mois 75-90 % | | |
| Huile | ≤ 5 % de la MS des concentrés | ≤ 7 % | |
| Paille | ≤ 30 % de la MS des fourrages | ≤ 60 % | |

**Minéraux et vitamines :**
- Avec des aliments traditionnels, l'IFCE conseille un AMV (aliment minéral vitaminé, notre CMV) pour corriger les déficits.
- Le calcul est le suivant : g d'AMV par jour = déficit en Ca (g) × 100 / % de Ca de l'AMV. Par exemple, pour un déficit de 9 g avec un AMV à 12 % de Ca, il faut 75 g par jour.
- Si le déficit est faible (moins de 10 à 20 %), un bloc à lécher suffit.
- Avec un aliment du commerce, les minéraux et vitamines sont considérés comme apportés.

**Fourrage :** entre 1,5 et 2 % du poids en kg de MS par jour. Le cheval ne doit pas rester plus de 4 h d'affilée à jeun, et le repas du soir fait environ 50 % de la quantité du jour.

### Besoins de l'IFCE par catégorie (relevés dans l'outil, NEC 2,5)
| Format | Physiologie | Activité | Poids | kg MS/j | UFC | g MADC | g Ca | g P |
|---|---|---|---|---|---|---|---|---|
| Cheval de sang | Adulte | Entretien | 450 à 499kg | 7,0 à 8,5 (1,6%–1,9% du PV) | 3,80 | 247 | 18,0 | 13,0 |
| Cheval de sang | Adulte | Travail modéré | 450 à 499kg | 10,5 à 12,5 (2,3%–2,8% du PV) | 7,20 | 518 | 32,0 | 19,0 |
| Cheval de sang | Adulte | Travail léger | 450 à 499kg | 8,5 à 9,5 (1,9%–2,1% du PV) | 5,00 | 360 | 27,0 | 17,0 |
| Cheval de sang | Adulte | Entretien | 500 à 549kg | 7,5 à 9,5 (1,5%–1,9% du PV) | 4,10 | 267 | 20,0 | 14,0 |
| Cheval de sang | Adulte | Travail modéré | 500 à 549kg | 11,0 à 13,5 (2,2%–2,7% du PV) | 7,80 | 562 | 35,0 | 21,0 |
| Cheval de sang | Adulte | Travail léger | 500 à 549kg | 9,0 à 10,5 (1,8%–2,1% du PV) | 5,30 | 382 | 30,0 | 19,0 |
| Cheval de sang | Adulte | Entretien | 550 à 599kg | 8,5 à 10,5 (1,5%–1,9% du PV) | 4,50 | 293 | 22,0 | 16,0 |
| Cheval de sang | Adulte | Travail modéré | 550 à 599kg | 11,5 à 15,5 (2,1%–2,8% du PV) | 8,60 | 620 | 39,0 | 23,0 |
| Cheval de sang | Adulte | Travail léger | 550 à 599kg | 9,5 à 11,5 (1,7%–2,1% du PV) | 5,90 | 424 | 33,0 | 21,0 |
| Cheval de sang | Adulte | Entretien | > ou = 600kg | 9,0 à 11,5 (1,5%–1,9% du PV) | 4,80 | 312 | 24,0 | 17,0 |
| Cheval de sang | Adulte | Travail modéré | > ou = 600kg | 13,0 à 16,0 (2,2%–2,7% du PV) | 9,20 | 664 | 42,0 | 25,0 |
| Cheval de sang | Adulte | Travail léger | > ou = 600kg | 10,5 à 12,5 (1,8%–2,1% du PV) | 6,30 | 450 | 36,0 | 23,0 |
| Cheval de sang | Cheval en croissance 6-12 mois |  | 450 à 499kg | 5,5 à 7,5 (1,2%–1,7% du PV) | 3,90 | 378 | 26,0 | 18,0 |
| Cheval de sang | Cheval en croissance 18-24 mois |  | 450 à 499kg | 7,5 à 9,5 (1,7%–2,1% du PV) | 5,30 | 310 | 35,0 | 24,0 |
| Cheval de sang | Cheval en croissance 30-36 mois |  | 450 à 499kg | 8,0 à 10,0 (1,8%–2,2% du PV) | 5,70 | 288 | 35,0 | 24,0 |
| Cheval de sang | Cheval en croissance 6-12 mois |  | 500 à 549kg | 6,0 à 8,0 (1,2%–1,6% du PV) | 4,30 | 425 | 29,0 | 20,0 |
| Cheval de sang | Cheval en croissance 18-24 mois |  | 500 à 549kg | 8,0 à 10,5 (1,6%–2,1% du PV) | 5,90 | 344 | 40,0 | 27,0 |
| Cheval de sang | Cheval en croissance 30-36 mois |  | 500 à 549kg | 8,5 à 11,0 (1,7%–2,2% du PV) | 6,20 | 308 | 39,0 | 26,0 |
| Cheval de sang | Cheval en croissance 6-12 mois |  | 550 à 599kg | 6,5 à 8,5 (1,2%–1,5% du PV) | 4,40 | 461 | 32,0 | 22,0 |
| Cheval de sang | Cheval en croissance 18-24 mois |  | 550 à 599kg | 8,5 à 11,0 (1,5%–2,0% du PV) | 6,40 | 369 | 45,0 | 30,0 |
| Cheval de sang | Cheval en croissance 30-36 mois |  | 550 à 599kg | 9,5 à 12,0 (1,7%–2,2% du PV) | 6,60 | 329 | 42,0 | 29,0 |
| Cheval de sang | Cheval en croissance 6-12 mois |  | > ou = 600kg | 7,5 à 9,5 (1,3%–1,6% du PV) | 5,00 | 496 | 35,0 | 24,0 |
| Cheval de sang | Cheval en croissance 18-24 mois |  | > ou = 600kg | 9,5 à 12,0 (1,6%–2,0% du PV) | 6,90 | 394 | 47,0 | 32,0 |
| Cheval de sang | Cheval en croissance 30-36 mois |  | > ou = 600kg | 10,0 à 12,5 (1,7%–2,1% du PV) | 7,00 | 350 | 45,0 | 31,0 |
| Cheval de sang | Poulinière gestante (1er stade) |  | 450 à 499kg | 6,5 à 9,0 (1,4%–2,0% du PV) | 4,50 | 351 | 26,0 | 19,0 |
| Cheval de sang | Poulinière gestante (fin de gestation) |  | 450 à 499kg | 7,5 à 11,0 (1,7%–2,4% du PV) | 5,10 | 485 | 37,0 | 29,0 |
| Cheval de sang | Poulinière Début de lactation |  | 450 à 499kg | 10,5 à 13,5 (2,3%–3,0% du PV) | 7,80 | 868 | 50,0 | 44,0 |
| Cheval de sang | Poulinière Fin de lactation |  | 450 à 499kg | 7,5 à 9,5 (1,7%–2,1% du PV) | 5,90 | 472 | 31,0 | 26,0 |
| Cheval de sang | Poulinière gestante (1er stade) |  | 500 à 549kg | 7,0 à 9,5 (1,4%–1,9% du PV) | 4,90 | 381 | 29,0 | 21,0 |
| Cheval de sang | Poulinière gestante (fin de gestation) |  | 500 à 549kg | 8,0 à 11,5 (1,6%–2,3% du PV) | 5,50 | 530 | 41,0 | 32,0 |
| Cheval de sang | Poulinière Début de lactation |  | 500 à 549kg | 11,5 à 15,0 (2,3%–3,0% du PV) | 8,50 | 956 | 56,0 | 49,0 |
| Cheval de sang | Poulinière Fin de lactation |  | 500 à 549kg | 8,5 à 11,0 (1,7%–2,2% du PV) | 6,50 | 516 | 34,0 | 28,0 |
| Cheval de sang | Poulinière gestante (1er stade) |  | 550 à 599kg | 7,5 à 10,0 (1,4%–1,8% du PV) | 5,30 | 412 | 32,0 | 24,0 |
| Cheval de sang | Poulinière gestante (fin de gestation) |  | 550 à 599kg | 8,0 à 12,0 (1,5%–2,2% du PV) | 6,00 | 576 | 46,0 | 35,0 |
| Cheval de sang | Poulinière Début de lactation |  | 550 à 599kg | 12,5 à 16,5 (2,3%–3,0% du PV) | 9,30 | 1044 | 61,0 | 54,0 |
| Cheval de sang | Poulinière Fin de lactation |  | 550 à 599kg | 9,5 à 12,0 (1,7%–2,2% du PV) | 7,10 | 560 | 38,0 | 31,0 |
| Cheval de sang | Poulinière gestante (1er stade) |  | > ou = 600kg | 8,5 à 10,5 (1,4%–1,8% du PV) | 5,70 | 441 | 35,0 | 26,0 |
| Cheval de sang | Poulinière gestante (fin de gestation) |  | > ou = 600kg | 9,5 à 12,5 (1,6%–2,1% du PV) | 6,50 | 620 | 50,0 | 38,0 |
| Cheval de sang | Poulinière Début de lactation |  | > ou = 600kg | 13,5 à 18,0 (2,3%–3,0% du PV) | 10,10 | 1131 | 67,0 | 58,0 |
| Cheval de sang | Poulinière Fin de lactation |  | > ou = 600kg | 10,5 à 13,0 (1,8%–2,2% du PV) | 7,60 | 603 | 41,0 | 34,0 |
| Poney | Adulte | Entretien | 200 à 299kg | 3,0 à 3,8 (1,5%–1,9% du PV) | 1,70 | 122 | 8,0 | 6,0 |
| Poney | Adulte | Travail modéré | 200 à 299kg | 4,4 à 5,7 (2,2%–2,9% du PV) | 3,00 | 219 | 14,0 | 9,0 |
| Poney | Adulte | Travail léger | 200 à 299kg | 3,6 à 4,2 (1,8%–2,1% du PV) | 2,10 | 148 | 12,0 | 8,0 |
| Poney | Adulte | Entretien | 300 à 399 kg | 4,5 à 5,7 (1,5%–1,9% du PV) | 2,40 | 173 | 12,0 | 8,0 |
| Poney | Adulte | Travail modéré | 300 à 399 kg | 6,6 à 8,1 (2,2%–2,7% du PV) | 4,50 | 324 | 21,0 | 13,0 |
| Poney | Adulte | Travail léger | 300 à 399 kg | 5,4 à 6,3 (1,8%–2,1% du PV) | 3,00 | 216 | 18,0 | 11,0 |
| Poney | Adulte | Entretien | > ou = 400kg | 6,0 à 7,6 (1,5%–1,9% du PV) | 3,20 | 230 | 16,0 | 11,0 |
| Poney | Adulte | Travail modéré | > ou = 400kg | 8,8 à 10,8 (2,2%–2,7% du PV) | 6,00 | 432 | 28,0 | 17,0 |
| Poney | Adulte | Travail léger | > ou = 400kg | 7,2 à 8,4 (1,8%–2,1% du PV) | 4,00 | 288 | 24,0 | 15,0 |
| Poney | Cheval en croissance 6-12 mois |  | 200 à 299kg | 2,5 à 3,5 (1,3%–1,8% du PV) | 1,90 | 217 | 13,0 | 9,0 |
| Poney | Cheval en croissance 18-24 mois |  | 200 à 299kg | 3,5 à 4,0 (1,8%–2,0% du PV) | 2,30 | 133 | 15,0 | 10,0 |
| Poney | Cheval en croissance 30-36 mois |  | 200 à 299kg | 4,0 à 5,0 (2,0%–2,5% du PV) | 2,50 | 125 | 16,0 | 11,0 |
| Poney | Cheval en croissance 6-12 mois |  | 300 à 399 kg | 4,0 à 5,0 (1,3%–1,7% du PV) | 2,70 | 304 | 19,0 | 13,0 |
| Poney | Cheval en croissance 18-24 mois |  | 300 à 399 kg | 5,0 à 6,0 (1,7%–2,0% du PV) | 3,40 | 203 | 22,0 | 15,0 |
| Poney | Cheval en croissance 30-36 mois |  | 300 à 399 kg | 5,5 à 6,5 (1,8%–2,2% du PV) | 3,70 | 192 | 24,0 | 16,0 |
| Poney | Cheval en croissance 6-12 mois |  | > ou = 400kg | 5,0 à 6,5 (1,3%–1,6% du PV) | 3,60 | 388 | 25,0 | 18,0 |
| Poney | Cheval en croissance 18-24 mois |  | > ou = 400kg | 6,5 à 7,5 (1,6%–1,9% du PV) | 4,50 | 265 | 29,0 | 20,0 |
| Poney | Cheval en croissance 30-36 mois |  | > ou = 400kg | 7,0 à 8,0 (1,8%–2,0% du PV) | 4,90 | 255 | 32,0 | 21,0 |
| Poney | Poulinière gestante (1er stade) |  | 200 à 299kg | 3,2 à 4,5 (1,6%–2,3% du PV) | 2,00 | 156 | 12,0 | 9,0 |
| Poney | Poulinière gestante (fin de gestation) |  | 200 à 299kg | 3,8 à 5,2 (1,9%–2,6% du PV) | 2,30 | 216 | 17,0 | 13,0 |
| Poney | Poulinière Début de lactation |  | 200 à 299kg | 5,0 à 6,6 (2,5%–3,3% du PV) | 3,50 | 386 | 22,0 | 20,0 |
| Poney | Poulinière Fin de lactation |  | 200 à 299kg | 3,8 à 5,0 (1,9%–2,5% du PV) | 2,60 | 210 | 14,0 | 12,0 |
| Poney | Poulinière gestante (1er stade) |  | 300 à 399 kg | 5,1 à 6,5 (1,7%–2,2% du PV) | 2,90 | 224 | 18,0 | 12,0 |
| Poney | Poulinière gestante (fin de gestation) |  | 300 à 399 kg | 5,7 à 7,8 (1,9%–2,6% du PV) | 3,30 | 313 | 25,0 | 19,0 |
| Poney | Poulinière Début de lactation |  | 300 à 399 kg | 7,2 à 9,6 (2,4%–3,2% du PV) | 5,00 | 497 | 34,0 | 29,0 |
| Poney | Poulinière Fin de lactation |  | 300 à 399 kg | 5,7 à 7,2 (1,9%–2,4% du PV) | 3,80 | 305 | 20,0 | 16,0 |
| Poney | Poulinière gestante (1er stade) |  | > ou = 400kg | 6,0 à 8,5 (1,5%–2,1% du PV) | 3,80 | 298 | 23,0 | 17,0 |
| Poney | Poulinière gestante (fin de gestation) |  | > ou = 400kg | 7,5 à 10,0 (1,9%–2,5% du PV) | 4,30 | 417 | 33,0 | 25,0 |
| Poney | Poulinière Début de lactation |  | > ou = 400kg | 9,5 à 12,5 (2,4%–3,1% du PV) | 6,70 | 758 | 45,0 | 39,0 |
| Poney | Poulinière Fin de lactation |  | > ou = 400kg | 7,0 à 9,0 (1,8%–2,3% du PV) | 5,10 | 406 | 27,0 | 22,0 |
| Cheval de trait | Cheval en croissance 6-12 mois |  | 700 à 799kg | 7,5 à 8,5 (1,1%–1,2% du PV) | 5,60 | 590 | 45,0 | 31,0 |
| Cheval de trait | Cheval en croissance 18-24 mois |  | 700 à 799kg | 10,5 à 11,5 (1,5%–1,6% du PV) | 6,00 | 440 | 48,0 | 33,0 |
| Cheval de trait | Cheval en croissance 30-36 mois |  | 700 à 799kg | 11,5 à 12,5 (1,6%–1,8% du PV) | 6,10 | 380 | 49,0 | 34,0 |
| Cheval de trait | Cheval en croissance 6-12 mois |  | > ou = 800kg | 8,5 à 9,5 (1,1%–1,2% du PV) | 6,50 | 600 | 50,0 | 35,0 |
| Cheval de trait | Cheval en croissance 18-24 mois |  | > ou = 800kg | 11,5 à 12,5 (1,4%–1,6% du PV) | 6,70 | 490 | 57,0 | 39,0 |
| Cheval de trait | Cheval en croissance 30-36 mois |  | > ou = 800kg | 12,5 à 13,5 (1,6%–1,7% du PV) | 6,80 | 410 | 55,0 | 38,0 |
| Cheval de trait | Poulinière gestante (1er stade) |  | 700 à 799kg | 9,5 à 11,5 (1,4%–1,6% du PV) | 6,20 | 500 | 41,0 | 30,0 |
| Cheval de trait | Poulinière gestante (fin de gestation) |  | 700 à 799kg | 10,5 à 13,5 (1,5%–1,9% du PV) | 7,10 | 709 | 58,0 | 45,0 |
| Cheval de trait | Poulinière Début de lactation |  | 700 à 799kg | 16,0 à 21,0 (2,3%–3,0% du PV) | 13,60 | 1305 | 78,0 | 68,0 |
| Cheval de trait | Poulinière Fin de lactation |  | 700 à 799kg | 11,5 à 15,0 (1,6%–2,1% du PV) | 10,00 | 689 | 48,0 | 40,0 |
| Cheval de trait | Poulinière gestante (1er stade) |  | > ou = 800kg | 10,0 à 12,0 (1,3%–1,5% du PV) | 6,80 | 557 | 47,0 | 34,0 |
| Cheval de trait | Poulinière gestante (fin de gestation) |  | > ou = 800kg | 11,0 à 14,0 (1,4%–1,8% du PV) | 7,80 | 780 | 66,0 | 51,0 |
| Cheval de trait | Poulinière Début de lactation |  | > ou = 800kg | 17,0 à 24,0 (2,1%–3,0% du PV) | 13,90 | 1477 | 90,0 | 78,0 |
| Cheval de trait | Poulinière Fin de lactation |  | > ou = 800kg | 12,5 à 17,0 (1,6%–2,1% du PV) | 10,20 | 773 | 54,0 | 45,0 |
| Cheval de trait | Adulte | Entretien | 700 à 799kg | 9,5 à 10,5 (1,4%–1,5% du PV) | 5,10 | 357 | 28,0 | 20,0 |
| Cheval de trait | Adulte | Travail modéré | 700 à 799kg | 13,0 à 15,5 (1,9%–2,2% du PV) | 8,60 | 602 | 49,0 | 29,0 |
| Cheval de trait | Adulte | Travail léger | 700 à 799kg | 12,5 à 13,5 (1,8%–1,9% du PV) | 7,70 | 539 | 42,0 | 27,0 |
| Cheval de trait | Adulte | Entretien | > ou = 800kg | 10,5 à 11,5 (1,3%–1,4% du PV) | 5,60 | 392 | 32,0 | 22,0 |
| Cheval de trait | Adulte | Travail modéré | > ou = 800kg | 14,0 à 16,5 (1,8%–2,1% du PV) | 8,80 | 616 | 56,0 | 34,0 |
| Cheval de trait | Adulte | Travail léger | > ou = 800kg | 13,0 à 14,5 (1,6%–1,8% du PV) | 7,80 | 546 | 48,0 | 30,0 |
(Valeurs complétées le 27/12.)

## 2. Ce que fait Ponygest aujourd'hui, et les écarts

| Point | Ponygest (V287) | IFCE |
|---|---|---|
| Besoin en UFC | formule : 4,1 × (poids / 500)^0,75 × coefficient de format (poney 0,925, selle 1, trait 0,975), plus travail (+15 à +100 % selon les heures par semaine), plus physiologie, × NEC (±10 à 12,5 %) | tables par catégorie et classe de poids |
| Besoin en MADC | 300 g × (poids / 500)^0,75 × les mêmes coefficients | tables |
| Ca, P, MS | Ca 2 à 4,6 g/kg MS, P 1,6 à 4,4 g/kg MS, MS 1,5 à 2,5 % du poids | tables (Ca et P en g/jour, MS mini et maxi par catégorie) |
| Qualité du foin | valeurs de la fiche de l'aliment, sans choix de qualité | 3 foins types, ou analyse |
| Repères | 22 repères, dont oligo-éléments, vitamines, amidon par repas, sucres et pathologies | MS, UFC, MADC, MADC/UFC, Ca, P, Ca/P, taux de fourrage, huile, paille |
| Rations proposées | 4 (ration actuelle ou nouvelle × la plus équilibrée ou la moins chère), avec nos marques, nos prix et le caddie | 5 rations types sans marque, avec le plus de fourrage possible |

**Comparaison chiffrée** (même poids, au milieu de la classe IFCE) :

| Cas | Ponygest | IFCE | Écart |
|---|---|---|---|
| Selle 525 kg, entretien | 4,25 UFC / 311 g MADC | 4,10 / 267 | +4 % / +16 % |
| Selle 525 kg, travail léger | 5,00 / 365 | 5,30 / 382 | −6 % / −4 % |
| Selle 525 kg, travail modéré (2 h/jour) | 6,06 / 443 | 7,80 / 562 | **−22 % / −21 %** |
| Poney 350 kg, entretien | 2,90 / 212 | 2,40 / 173 | **+21 % / +23 %** |
| Poney 350 kg, travail léger | 3,45 / 252 | 3,00 / 216 | +15 % / +17 % |
| Trait 750 kg, entretien | 5,42 / 396 | 5,10 / 357 | +6 % / +11 % |
| Trait 750 kg, travail léger | 6,39 / 467 | 7,70 / 539 | **−17 % / −13 %** |

**Conclusion :** les plus gros écarts sont pour les poneys, que nous surestimons, et pour le travail modéré, que nous sous-estimons. Notre échelle de travail en heures par semaine ne correspond pas à celle de l'IFCE (1 h par jour pour le léger, 2 h par jour pour le modéré).

## 3. Choix validés le 27/12
- **Qualité du foin, 3 choix :** un foin type de l'IFCE (bon, moyen, tardif, et paille), les valeurs d'analyse, ou « je ne sais pas » (valeurs du foin moyen, signalées comme telles).
- **Ordre de calcul de l'IFCE :** d'abord le fourrage, au plus près de 1,5 à 2 % du poids en MS ; puis le concentré de notre base pour compléter UFC et MADC ; puis le CMV de notre base pour les minéraux et vitamines.
- **Deux niveaux de repères :**
  - niveau 1 : les critères et seuils de l'IFCE ci-dessus ;
  - niveau 2 : nos repères en plus (oligo-éléments, vitamines, amidon par repas, sucres, pathologies).
- **5 propositions.**

## 4. Choix complémentaires validés le 27/12
1. **Besoins :** tables de l'IFCE, avec interpolation linéaire entre deux classes de poids selon le poids réel du cheval. Au-delà des classes extrêmes, proportionnel au poids^0,75.
2. **Travail intense :** prolongement de la progression entre travail léger et travail modéré, signalé comme estimation.
3. **NEC :** la correction actuelle est gardée (+10 % d'UFC sous 2,5, −12,5 % au-dessus de 3,5) et affichée clairement, avec l'alerte de l'IFCE dès une NEC de 4.
4. **5 propositions :**
   - ration actuelle · la plus équilibrée ;
   - ration actuelle · la moins chère ;
   - nouvelle ration · la plus équilibrée ;
   - nouvelle ration · la moins chère ;
   - nouvelle ration · le plus de fourrage (foin, éventuellement paille, minimum de concentré et de CMV).
5. **Paille :** possible parmi les fourrages, limitée à 30 % des fourrages (en MS).
