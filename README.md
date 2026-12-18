# Manon — Cours particuliers de tennis de table à Bordeaux

Maquette vitrine **mobile-first** conçue sur-mesure pour présenter les cours particuliers et séances duo de tennis de table de **Manon** sur Bordeaux et sa Métropole.

Site statique pur (HTML5, CSS3, JavaScript natif, images WebP/JPG optimisées) : aucune dépendance, aucun serveur requis, prêt à être déployé en un clic sur **Hostinger** ou **GitHub Pages**.

## Déployer sur Hostinger (2 options rapides)

### Option 1 — Déploiement automatique via Git (recommandé)
1. Ouvrez votre espace **Hostinger hPanel** > votre hébergement > **Avancé** > **Git**.
2. Ajoutez ce dépôt GitHub :
   - **Dépôt** : `https://github.com/JULLESANGENY/manon-ping-bordeaux.git`
   - **Branche** : `main`
   - **Chemin d'installation** : laissez vide (pour publier directement dans `public_html`).
3. Cliquez sur **Créer** puis **Déployer**. À chaque modification poussée sur GitHub, un clic met le site à jour sur Hostinger.

### Option 2 — Envoi manuel dans `public_html`
1. Téléchargez le dépôt en ZIP depuis GitHub (`Code` > `Download ZIP`).
2. Dans **Hostinger hPanel** > **Gestionnaire de fichiers**, ouvrez `public_html` et importez le contenu (`index.html`, `favicon.svg` et le dossier `assets/`).

## Personnaliser rapidement pour Manon

- **Téléphone & e-mail** : remplacez `06 12 34 56 78` et `bonjour@manon-ping-bordeaux.fr` dans `index.html` et `assets/js/main.js` (`COACH_CONFIG`).
- **Photos réelles de Manon** : remplacez les 3 images dans `assets/img/` (`manon-coach`, `seance-coaching`, `materiel-ping`) par ses propres photos.
- **Clin d'œil pour Filippe** : la clause humoristique (`id="tarif-filippe"` dans `index.html`) peut être conservée ou retirée facilement une fois que Manon aura honoré le cours gratuit.
