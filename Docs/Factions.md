# Fiches des factions

La section "Ceux qui restent" de `index.html` présente les citoyens d'Azurnox, puis les factions par force de signal. Chaque élément utilise un couple natif `details` et `summary`. Le nom de groupe `factions-azurnox` permet d'ouvrir une seule fiche à la fois sur les navigateurs qui prennent en charge le groupement. L'ouverture fonctionne au clavier et sans JavaScript.

À l'ouverture d'une fiche, `script.js` aligne son en-tête sous la navigation fixe avec le retrait de défilement commun défini dans `styles.css`. Le défilement est immédiat après le changement d'état des fiches. Fermer une fiche ne déclenche aucun défilement automatique.

La fiche des citoyens décrit leur quotidien depuis la Rupture et les métiers qui permettent aux stations de fonctionner. Les autres fiches affichent une mission courte, puis leurs personnages ou leurs rangs. Les deux membres d'un duo partagent une seule carte. La fiche du Dernier Rempart affiche "En construction".

Chaque métier a une seule carte dans les fiches des citoyens et de la Fédération, quelle que soit la variante du personnage dans PixelLab. Chez les citoyens, la sécurité concerne les stations. La Fédération présente ses personnages principaux, puis le personnel de laboratoire et de confinement.

Les aperçus de personnages se trouvent dans `assets/factions/personnages`. Pour remplacer un aperçu, exporter depuis Unity ou PixelLab les images consécutives d'une action dans une seule direction. Utiliser une animation complète avec le nombre d'images et la cadence de cette action. Les actions et les angles sont choisis parmi les séquences disponibles avant publication. Les angles utilisés vont du sud à l'est ou à l'ouest, avec les deux diagonales sud.

Produire un GIF en boucle et un PNG de sa première image. Enregistrer les deux sous le même nom. Dans chaque `picture`, le PNG répond à la préférence système de réduction des animations. Le GIF conserve l'action d'origine. Le cadre humain utilise le même réglage de taille que les archives de Z. Casca et Désosseur utilisent un cadre plus petit, aligné en bas sur leur partenaire.
