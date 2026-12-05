# Explore Gabon

**Guide de découverte du Gabon : provinces, parcs nationaux, faune et cultures.**

🔗 **Site en ligne : [explore-gabon.netlify.app](https://explore-gabon.netlify.app)**

![Page d'accueil d'Explore Gabon](docs/screenshots/accueil.jpg)

---

## À propos

Explore Gabon est un site vitrine indépendant qui fait découvrir le Gabon à travers ses
9 provinces, ses 13 parcs nationaux, sa faune emblématique et ses cultures. Il rassemble
dans un seul endroit des informations souvent dispersées, présentées avec une direction
artistique inspirée de la forêt équatoriale : verts profonds, or, typographie classique.

Ce n'est pas une agence de voyage : le site informe, il ne vend ni séjours ni réservations.

## Fonctionnalités

- **Carte interactive des 9 provinces** : carte SVG tracée à partir des contours
  administratifs GADM. Un clic sur une province affiche sa capitale, sa superficie, sa
  population, sa faune et ses points clés.
- **13 parcs nationaux** : fiches détaillées (histoire, faune, accès, meilleure saison).
- **Faune** : 11 espèces emblématiques avec filtres (mammifères, primates, marins…),
  statut de conservation et anecdotes.
- **Villes** : Libreville, Port-Gentil, Franceville et Lambaréné (lieux à voir, infos
  pratiques).
- **Éducation** : histoire, géographie, peuples et cultures, masques traditionnels, économie.
- **Préparer son voyage** : visa, vaccins, saisons, budget, numéros d'urgence.
- **Formulaire de contact** branché sur EmailJS.
- Écran d'introduction animé (une fois par visite), transitions entre pages, page 404.

| Carte interactive | Faune |
|---|---|
| ![Carte des provinces](docs/screenshots/carte.jpg) | ![Page faune](docs/screenshots/faune.jpg) |

| Les gardiens de la forêt | Pages villes |
|---|---|
| ![Cartes animaux](docs/screenshots/accueil-faune.jpg) | ![Page Libreville](docs/screenshots/ville.jpg) |

## Stack technique

| Domaine | Choix |
|---|---|
| Interface | React 19, React Router 7 (pages chargées à la demande) |
| Build | Vite |
| Animations | Framer Motion, CSS |
| Carte | SVG généré depuis les données GADM (niveau 1) |
| Icônes | Lucide (trait fin, couleurs de la palette) |
| Formulaire | EmailJS (pas de serveur à maintenir) |
| Hébergement | Netlify, déploiement automatique à chaque push sur `main` |

### Choix de performance

Le site vise aussi les visiteurs qui ont une connexion lente, fréquente en Afrique centrale :

- photos converties en **WebP**, 1 600 px maximum : de 146 Mo de JPEG à 6,6 Mo ;
- vignettes de 900 px pour les cartes de l'accueil ;
- chaque page est un fichier JavaScript séparé, téléchargé seulement à la visite ;
- les fichiers générés sont mis en cache longue durée par Netlify.

## Lancer le projet en local

Prérequis : Node.js 20 ou plus récent.

```bash
git clone https://github.com/victoria-ngoussi/explore-gabon.git
cd explore-gabon
npm install
npm run dev        # serveur de développement sur http://localhost:3000
npm run build      # version de production dans dist/
npm run preview    # aperçu de la version de production
```

## Configuration

- **`src/config/site.js`** regroupe tout ce qui est propre au propriétaire du site : nom,
  slogan, email, téléphone, réseaux sociaux. Pour adapter le site, il suffit de modifier
  ce fichier.
- **Formulaire de contact** : copier `.env.example` en `.env` et renseigner les trois clés
  EmailJS. Sans ces clés, le formulaire l'indique clairement au visiteur au lieu de
  simuler un envoi. Sur Netlify, ces variables se règlent dans *Site configuration →
  Environment variables*.

## Structure

```
src/
├── assets/images/   photos WebP (villes, faune, éducation, voyage, vignettes)
├── components/      Navbar, Footer, Loader, Icon, transitions
├── config/site.js   informations du propriétaire du site
├── data/            tracés SVG des provinces
├── pages/           une page par fichier (+ son CSS)
└── styles/          styles globaux et palette
```

## Sources et crédits

- **Contours des provinces** : [GADM](https://gadm.org), données gratuites pour un usage
  non commercial.
- **Photos** : banques d'images libres de droits (Pexels et autres).
- **Polices** : Cinzel, Cormorant Garamond et Jost (Google Fonts).
- **Icônes** : [Lucide](https://lucide.dev).

Les informations pratiques (visa, santé, accès aux parcs) sont données à titre indicatif :
vérifiez-les auprès des autorités gabonaises avant tout voyage.

## Évolutions prévues

- Photos pour Franceville et Lambaréné
- Version anglaise
- Images adaptées à la taille de chaque écran (`srcset`)

## Auteure

**Victoria Venus Ngoussi Koumba**, diplômée d'une licence en Intelligence Artificielle &
Big Data, Libreville (Gabon).

## Licence

Code sous licence [MIT](LICENSE). Les photos restent soumises aux licences de leurs
auteurs.
