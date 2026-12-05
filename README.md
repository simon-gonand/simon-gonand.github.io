# Portfolio — Hugo + thème Showcase

Site d'une seule page : en-tête personnel puis la liste de tes projets, filtrable (Unreal / Unity / Autres).
Chaque projet affiche directement : une image (un clic ouvre une visionneuse avec les autres captures),
le titre, studio · rôle · année, des tags (technos et plateformes), des boutons (Steam, Trailer…),
une courte présentation et des bullets.

Testé avec **Hugo extended 0.170.1** et **Node 22**.

## Lancer en local

```bash
npm install          # une seule fois (Tailwind + PostCSS pour le thème)
hugo server -D       # puis ouvre http://localhost:1313/
```

Si `hugo` ou `npm` est introuvable : installe Hugo (version *extended*) et Node.js.

## Personnaliser

1. **`hugo.toml`** : cherche les lignes `← À PERSONNALISER` (nom, titre, bio, compétences, liens, e-mail, URL du site).
2. **CV** : dépose tes PDF dans `static/cv/` puis renseigne `cvFr` / `cvEn` dans `hugo.toml`.
3. **Projets** : un fichier `.md` par projet dans `content/<section>/`. Pour en créer un :

   ```bash
   hugo new unreal/mon-jeu.md
   ```

   Le modèle (`archetypes/default.md`) contient tous les champs. Dépose tes images dans `static/img/mon-jeu/`.
   Les 5 fichiers `*-exemple.md` sont là pour illustrer : supprime-les ou remplace-les.

### Champs d'une fiche projet

| Champ | Rôle |
|---|---|
| `title` | Titre du projet |
| `image` | Image principale (sans image : dégradé) |
| `studio`, `role`, `year` | Ligne de méta sous le titre |
| `engines`, `platforms` | Pastilles bleues (technos) et grises (plateformes) |
| `links` | Boutons (Steam, Trailer, stores…) |
| `screenshots` | Autres images, visibles dans la visionneuse au clic (flèches du clavier, Échap, balayage sur mobile) |
| `weight` | `1` pour afficher un projet en premier ; sinon tri par date, le plus récent d'abord |
| `exclude: "true"` | Cache le projet de la liste |

Le corps du fichier (Markdown) contient la présentation (un paragraphe) puis les bullets.
Les fichiers de projets ne génèrent pas de page individuelle : tout est sur la page d'accueil.

## Les filtres = les dossiers de `content/`

Le menu de filtres est généré automatiquement depuis les dossiers (`unreal`, `unity`, `autres`).
Pour ajouter une catégorie :

1. crée `content/ma-categorie/_index.md` avec `title: Ma categorie`
2. **le nom du dossier doit être le titre en minuscules, sans accent ni espace**, sinon le filtre ne marche pas
3. n'appelle pas une section `other` (nom réservé par le script du thème)

Pour exclure un dossier du menu : `private: true` dans son `_index.md`.

## Mettre en ligne

```bash
npm install && hugo --gc --minify     # génère le dossier public/
```

Dépose le contenu de `public/` sur ton hébergement (GitHub Pages, Netlify, Cloudflare Pages…).
N'oublie pas de mettre ton vrai domaine dans `baseURL` (`hugo.toml`).
Sur Netlify/Cloudflare, commande de build : `npm install && hugo --gc --minify`, dossier : `public`.

## Ce qui a été adapté par rapport au thème d'origine

Le thème Showcase date de 2020 et ne fonctionne plus tel quel avec un Hugo récent. Sans toucher à `themes/showcase/`,
ces fichiers du dossier `layouts/` le surchargent :

- `partials/head.html` : API Hugo récente (`hugo.IsServer`, `css.PostCSS`), police Bree Serif en chemin absolu
- `partials/footer.html` : réseaux sociaux lus dans `params.social`, Google Analytics retiré (supprimé de Hugo), filtres adaptés aux nouvelles fiches
- `partials/header.html` : menu en français, test de page d'accueil/section corrigé
- `partials/no-pagination.html` : la fiche complète de chaque projet (image, tags, présentation, bullets, boutons)
- `partials/footer.html` : en plus, la visionneuse d'images (CSS + JS sans dépendance)
- `partials/custom-message.html` : en-tête d'accueil (nom, titre, bio, compétences, CV)
- `hugo.toml` (`[[cascade]]`) : les projets ne génèrent pas de page individuelle
- `postcss.config.js` : indique à PurgeCSS où se trouvent les templates du thème
