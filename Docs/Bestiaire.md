# Bestiaire des Outlings

La section `#outlings` de `index.html` présente les spécimens recensés par famille. Chaque carte conserve son propre spécimen actif. Les boutons natifs fonctionnent au clavier et à la souris. `script.js` met à jour l'image, son texte alternatif et l'état `aria-pressed` du bouton actif.

Pour ajouter un spécimen, exporter ses images depuis PixelLab et convertir une séquence directionnelle complète en GIF en boucle. Placer le fichier dans `assets/specimens` et ajouter un bouton dans la liste de la famille, avec le chemin du GIF dans `data-specimen-image`. Répartir les actions disponibles et les vues de face, de trois quarts sud et de profil entre les spécimens. Les six aperçus initiaux sont dans `assets/media`.

Un bouton par carte est actif à l'ouverture. Pour changer le spécimen initial, mettre à jour ce bouton, le `data-source` de l'image et son texte alternatif. Pendant le chargement ou en cas d'erreur, le cadre affiche le sigle de la famille. Seul l'aperçu sélectionné est chargé dans chaque carte.
