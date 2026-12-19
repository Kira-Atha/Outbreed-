# Fiches des factions

La section "Ceux qui restent" de `index.html` présente les factions par force de signal, puis les citoyens d'Azurnox. Chaque élément utilise un couple natif `details` et `summary`. Le nom de groupe `factions-azurnox` permet d'ouvrir une seule fiche à la fois sur les navigateurs qui prennent en charge le groupement. L'ouverture fonctionne au clavier et sans JavaScript.

Chaque fiche ouverte affiche une mission courte, puis ses personnages ou ses rangs. Les deux membres d'un duo partagent une seule carte. La fiche du Dernier Rempart affiche "En construction".

Les aperçus de personnages se trouvent dans `assets/factions/personnages`. Pour remplacer un aperçu, exporter depuis Unity ou PixelLab les images consécutives d'une action dans une seule direction. Utiliser une animation complète avec le nombre d'images et la cadence de cette action. Les personnages nommés sont affichés de face au repos. Les exemples anonymes sont tirés dans les exports disponibles avant publication et restent identiques pendant la consultation du site.

Produire un GIF en boucle et un PNG de sa première image. Enregistrer les deux sous le même nom. Dans chaque `picture`, le PNG répond à la préférence système de réduction des animations. Le GIF conserve l'action d'origine, comme la marche ou la respiration. Le cadre d'affichage est un carré de 64 px par sprite et conserve les proportions de l'image.
