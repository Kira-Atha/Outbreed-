# Bestiaire des Outlings

La section `#outlings` de `index.html` présente les spécimens recensés par famille. Chaque carte conserve son propre spécimen actif. Les boutons natifs fonctionnent au clavier et à la souris. `script.js` met à jour l'image, son texte alternatif et l'état `aria-pressed` du bouton actif.

Pour ajouter un spécimen, exporter depuis PixelLab la séquence complète de son action en vue de face (`south`), puis la convertir en GIF en boucle à la cadence de cette action. Placer le fichier dans `assets/specimens` et ajouter un bouton à sa place alphabétique dans la liste de la famille, avec le chemin du GIF dans `data-specimen-image`. Six GIF du bestiaire se trouvent dans `assets/media`.

Le premier bouton de chaque carte est actif à l'ouverture. Si l'ordre change, mettre à jour l'état des boutons, le `data-source` de l'image et son texte alternatif. Le cadre reste vide pendant le chargement ou en cas d'erreur. Seul l'aperçu sélectionné est chargé dans chaque carte.
