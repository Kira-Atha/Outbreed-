# Vidéos des Archives

La rubrique `#videos` de `index.html` présente les captures de développement. Chaque carte indique ce que montre la vidéo et sa date de capture ou d'export. Le lecteur natif conserve le cadrage d'origine et démarre sur demande avec ses propres commandes.

Pour ajouter ou remplacer une vidéo, placer le MP4 (H.264, audio AAC si présent, métadonnées de lecture au début du fichier) et sa miniature JPEG dans `assets/media`. Mettre à jour la source, la miniature, le lien et la date dans la carte de `index.html`. Vérifier la lecture dans la page et la disponibilité du MP4 après le déploiement.

L'aperçu du menu reprend sept images de `Assets/Cinematique/MenuPrincipal` dans le projet Unity. Pour le réexporter, suivre l'ordre de `boucle.txt` et la durée de 0,2 seconde par image de `FondMenuPrincipal`, puis reprendre le cache et le logo de `Assets/Scenes/MenuPrincipal.unity`. L'aperçu montre trois répétitions du fond animé, sans les commandes du menu.
