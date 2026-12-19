# Vidéos des Archives

La rubrique `#videos` de `index.html` présente les captures de développement sous la ligne du temps d'Azurnox. La cinématique "Menu principal" ouvre la rubrique. Les autres cartes sont regroupées par mois et par année, avec les captures les plus anciennes en premier dans chaque groupe. Seuls le mois et l'année sont affichés. Le lecteur natif conserve le cadrage d'origine et démarre sur demande.

Pour ajouter ou remplacer une vidéo, placer le MP4 H.264 sans piste audio et sa miniature JPEG dans `assets/media`. Un remuxage FFmpeg avec `-map 0:v:0 -an -c:v copy -movflags +faststart` retire le son tout en conservant la piste vidéo. Mettre à jour la source, la miniature et le lien de la carte, puis placer la carte dans son groupe de mois dans `index.html`. Vérifier la lecture dans la page et la disponibilité du MP4 après le déploiement.

L'aperçu du menu reprend sept images de `Assets/Cinematique/MenuPrincipal` dans le projet Unity. Pour le réexporter, suivre l'ordre de `boucle.txt` et la durée de 0,2 seconde par image de `FondMenuPrincipal`, puis reprendre le cache et le logo de `Assets/Scenes/MenuPrincipal.unity`. L'aperçu montre trois répétitions du fond animé, sans les commandes du menu.
