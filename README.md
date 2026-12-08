<div align="center">

<img src="./public/images/icon.png" alt="Logo du portfolio de Téo Partesi" width="96">

# Portfolio · Téo Partesi

**DevOps · Développement web · Cloud**

Mon portfolio et mon projet de pratique DevOps : une application Next.js,
conteneurisée et déployée sur OVH et Azure Container Apps.

[🌐 Voir le portfolio](https://teopartesi.fr/) · [🚀 Démarrer en local](#-démarrer-en-local) · [📚 Documentation](#-documentation) · [👔 LinkedIn](https://www.linkedin.com/in/t%C3%A9o-partesi/)

<p>
  <a href="https://github.com/teopartesi/portfolio/actions/workflows/ci.yml?query=event%3Apull_request"><img src="https://img.shields.io/github/actions/workflow/status/teopartesi/portfolio/ci.yml?event=pull_request&amp;style=flat&amp;label=CI%20%C2%B7%20PR&amp;logo=githubactions&amp;logoColor=white&amp;labelColor=1f2937" alt="État de la CI sur les pull requests"></a>
  <a href="https://github.com/teopartesi/portfolio/actions/workflows/release.yml?query=branch%3Amain"><img src="https://img.shields.io/github/actions/workflow/status/teopartesi/portfolio/release.yml?branch=main&amp;style=flat&amp;label=Release&amp;logo=githubactions&amp;logoColor=white&amp;labelColor=1f2937" alt="État du workflow de release lancé sur main"></a>
  <a href="https://github.com/teopartesi/portfolio/releases/latest"><img src="https://img.shields.io/github/v/release/teopartesi/portfolio?style=flat&amp;label=Version&amp;logo=github&amp;logoColor=white&amp;labelColor=1f2937&amp;color=0891b2" alt="Dernière version publiée sur GitHub"></a>
  <a href="https://github.com/teopartesi/portfolio/pkgs/container/portfolio"><img src="https://img.shields.io/badge/GHCR-images-2563eb?style=flat&amp;logo=docker&amp;logoColor=white&amp;labelColor=1f2937" alt="Images Docker du portfolio sur GHCR"></a>
</p>

</div>

## ✨ Le projet

- **Une vitrine personnelle** : présentation, compétences, projets et parcours.
- **Une interface sombre et responsive** : menu mobile à ouverture fluide sous la navbar, liens tactiles accessibles au clavier et liens de contact depuis le profil et le pied de page.
- **Des aperçus pour le partage** : métadonnées SEO, sitemap, `robots.txt` et images Open Graph/Twitter.
- **Un projet DevOps concret** : contrôles CI, releases sémantiques, images Docker versionnées et deux cibles de déploiement.

## CV téléchargeable

Depuis l’accueil, **Consulter mon CV** ouvre `/cv`. Choisir **Clair** (sans photo) ou **Pro** (avec photo), puis **Télécharger le PDF**. Les deux versions reprennent le profil, les compétences, le projet personnel, la formation et les expériences de `lib/data.ts`. Pour chaque expérience, le CV affiche les deux premières réalisations et le champ facultatif `aiUsage`. Utiliser `includeInCv: false` pour réserver la fiche détaillée au portfolio.

La commande `npm run cv:pdf` régénère les PDF A4 à partir du même composant que l’aperçu HTML. Elle s’exécute avant `npm run dev` et `npm run build`. En développement, la relancer après une modification du contenu pour rafraîchir les téléchargements. Installer Google Chrome localement ou définir `CHROME_BIN` avec le chemin vers Chromium. Les fichiers générés dans `public/cv-downloads/` sont exclus de Git. La CI les rend disponibles dans l’artefact **cv-pdf**.

Sur macOS, les messages Chrome `task_policy_set TASK_CATEGORY_POLICY` et `TASK_SUPPRESSION_POLICY` avec `invalid argument (4)` sont filtrés après une génération réussie. En cas d’échec de Chrome ou de PDF invalide, tous les diagnostics sont affichés. Ce filtrage ne concerne pas les diagnostics React ou Next.js.

## 🧰 Stack technique

<p>
  <a href="./package.json"><img src="https://img.shields.io/badge/Next.js-16-111827?style=flat&amp;logo=nextdotjs&amp;logoColor=white&amp;labelColor=1f2937" alt="Next.js 16"></a>
  <a href="./package.json"><img src="https://img.shields.io/badge/React-19-087ea4?style=flat&amp;logo=react&amp;logoColor=61dafb&amp;labelColor=1f2937" alt="React 19"></a>
  <a href="./package.json"><img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=flat&amp;logo=typescript&amp;logoColor=white&amp;labelColor=1f2937" alt="TypeScript 5"></a>
  <a href="./package.json"><img src="https://img.shields.io/badge/Tailwind_CSS-4-0e7490?style=flat&amp;logo=tailwindcss&amp;logoColor=67e8f9&amp;labelColor=1f2937" alt="Tailwind CSS 4"></a>
</p>
<p>
  <a href="./docs/DOCKER.md"><img src="https://img.shields.io/badge/Docker-standalone-2563eb?style=flat&amp;logo=docker&amp;logoColor=white&amp;labelColor=1f2937" alt="Image Docker avec sortie Next.js standalone"></a>
  <a href="./docs/TRAEFIK.md"><img src="https://img.shields.io/badge/Traefik-HTTPS-0e7490?style=flat&amp;logo=traefikproxy&amp;logoColor=white&amp;labelColor=1f2937" alt="Traefik pour le routage HTTPS du VPS"></a>
  <a href="./infra/ansible/"><img src="https://img.shields.io/badge/Ansible-infrastructure-991b1b?style=flat&amp;logo=ansible&amp;logoColor=white&amp;labelColor=1f2937" alt="Playbooks Ansible pour l'infrastructure"></a>
  <a href="./release.config.mjs"><img src="https://img.shields.io/badge/semantic--release-Gitmoji-7c3aed?style=flat&amp;logo=semanticrelease&amp;logoColor=white&amp;labelColor=1f2937" alt="Semantic Release avec la configuration Gitmoji partagée"></a>
</p>

| Usage | Outils |
| --- | --- |
| Application | Next.js App Router, React, TypeScript et Tailwind CSS |
| Environnement local | Node.js **24.18.0** et npm **12.2.0**, épinglés dans [`mise.toml`](./mise.toml) |
| Qualité et versions | ESLint, GitHub Actions, Dependabot, Semantic Release et [configuration Gitmoji partagée](https://github.com/teopartesi/semantic-release-gitmoji-config) |
| Conteneurisation | Image Docker multi-stage, sortie Next.js `standalone`, utilisateur non-root et registre GHCR |
| Infrastructure | Docker Compose, Traefik / Let's Encrypt, playbooks Ansible et Azure Container Apps |

## ☁️ Hébergement

| Cible | Rôle | Déploiement |
| --- | --- | --- |
| **VPS OVH** | Production : [teopartesi.fr](https://teopartesi.fr/) | Environnement GitHub `portfolio-prod`, runner auto-hébergé, Docker Compose et Traefik |
| **Azure Container Apps** | Lab cloud | Environnement GitHub `azure-lab`, authentification OIDC et mise à jour de l'image de la Container App |
| **Kubernetes / k3s** | Cible d'apprentissage prévue | Manifests dans [`k8s/`](./k8s/), hors du pipeline actif |

La production et le lab reçoivent la **même image GHCR versionnée**. Les deux
déploiements peuvent s'exécuter en parallèle ; Azure n'est pas une étape de
préproduction qui conditionne le déploiement du VPS.

## 🔄 CI, releases et déploiement

La [CI](./.github/workflows/ci.yml) s'exécute sur les pull requests et est appelée
par la release sur `main` : lint, tests de la configuration et de la reprise de release, build Next.js, puis
construction et [scan Trivy de l'image Docker](./.github/workflows/ci.yml),
puis smoke test HTTP du conteneur. Le scan filtre les gravités `HIGH`
et `CRITICAL`, ignore les vulnérabilités sans correctif connu et bloque la CI
si des résultats restent. Le rapport SARIF est disponible dans les artifacts
du run et dans l'onglet **Security and quality → Code scanning** du dépôt public.

Le [guide des scans](./docs/SECURITY.md) décrit la configuration Trivy et
l'ajout d'Aikido, SonarQube et Semgrep. Leur activation côté services doit être
vérifiée séparément ; aucun job dédié à ces trois outils n'est déclaré dans la CI.

[Dependabot](./.github/dependabot.yml) vérifie chaque semaine les dépendances
npm, les actions GitHub et l'image de base Node du Dockerfile. Ses pull requests
passent par les mêmes contrôles CI avant toute fusion ; elles ne déclenchent pas
directement de publication ni de déploiement.

Le workflow [Release](https://github.com/teopartesi/portfolio/actions/workflows/release.yml)
démarre à chaque push sur `main`. Il peut aussi être lancé manuellement depuis
**Actions → Release → Run workflow**, sur `main` :

1. Le workflow rejoue les contrôles CI.
2. `scripts/release.mjs` reprend d'abord une éventuelle release interrompue après création du dernier tag stable. Sinon, Semantic Release analyse les commits Gitmoji / Conventional Commits, puis crée le changelog, le tag `v<version>` et la GitHub Release si une nouvelle version est nécessaire.
3. Le [workflow de déploiement](./.github/workflows/deploy.yml) publie `ghcr.io/teopartesi/portfolio:<version>` et `latest`.
4. Le VPS et Azure déploient le tag **`<version>` sans le préfixe `v`**. Sur Azure, le changement d'image crée une révision.

Sans nouvelle release ni reprise, la publication de l'image et le déploiement sont ignorés.
La reprise conserve le tag et son commit, retente les notes Git trois fois et
publie les notes du changelog versionné. Elle est prioritaire sur les nouveaux
commits ; une exécution suivante les analysera. Voir le [guide de reprise](./docs/DEPLOYMENT.md#reprise-dune-release-interrompue).
Le tag `latest` est une commodité pour les essais manuels ; les déploiements du
pipeline utilisent le tag de version. Un changement de `latest` ne redéploie pas
automatiquement la Container App.

Le rollback reste **manuel et indépendant pour chaque cible**. Les prérequis
OIDC, les vérifications et le retour vers une image ou une révision stable sont
détaillés dans le [guide de déploiement](./docs/DEPLOYMENT.md#rollback).

## 🚀 Démarrer en local

Prérequis : Git et [mise](https://mise.jdx.dev/getting-started.html).

```bash
git clone https://github.com/teopartesi/portfolio.git
cd portfolio
mise install
mise exec -- npm ci
mise exec -- npm run dev
```

Le site est ensuite accessible sur [localhost:3000](http://localhost:3000).
`mise exec --` utilise les versions de Node.js et npm déclarées dans le dépôt.

**Vérifier le projet**

```bash
mise exec -- npm run lint
mise exec -- npm run test:release-config
mise exec -- npm run build
```

**Tester le conteneur en local** — avec Docker et Docker Compose installés :

```bash
docker compose up --build
```

Le fichier [`compose.yaml`](./compose.yaml) construit l'image et expose le site
sur le port local `3000`. Arrêter le serveur de développement avant de lancer
ce conteneur pour libérer le port. Le fichier
[`compose.prod.yaml`](./compose.prod.yaml) est réservé au VPS derrière Traefik.

## 🗂️ Repères dans le dépôt

| Chemin | Contenu |
| --- | --- |
| [`app/`](./app/) | Pages, layout, métadonnées et routes API Next.js |
| [`components/`](./components/) | Navigation, sections du portfolio et composants d'interface |
| [`lib/data.ts`](./lib/data.ts) | Contenu du portfolio : profil, projets, parcours et liens |
| [`public/`](./public/) | Images et ressources statiques |
| [`.github/workflows/`](./.github/workflows/) | CI, release, déploiement et contrôle OIDC du lab Azure |
| [`infra/ansible/`](./infra/ansible/) | Inventaires et playbooks de préparation, d'audit et de déploiement |
| [`k8s/`](./k8s/) | Manifests Kubernetes pour la cible prévue |
| [`Dockerfile`](./Dockerfile) | Construction de l'image de production |
| [`docs/`](./docs/) | Guides d'exploitation et roadmap |

## Design system du portfolio

Les maquettes Figma et le package React partagent les mêmes thèmes, boutons et badges. La bibliothèque se développe dans `design-system/` avec Bun et Storybook. Le site installe une archive locale versionnée avec `npm ci` et garde son environnement Next.js habituel. Le [guide de contribution au design system](./docs/DESIGN_SYSTEM.md) explique quand modifier Figma, comment vérifier un composant et comment le livrer au portfolio.

La page du portfolio utilise les six styles typographiques Figma comme base, communs au mobile et au desktop : titres Ubuntu, textes et liens Rokkitt. Pour améliorer la lisibilité, les descriptions, les textes détaillés et les listes utilisent Rokkitt en 18/28 px. Le rôle d’accueil est en Ubuntu 18/28 px, et les libellés des quatre sections en Ubuntu 16/24 px. Les utilitaires `type-*` dans `app/globals.css` portent les styles partagés ; les deux CV conservent leur mise en page et leur typographie propres.

## 📚 Documentation

| Guide | Pour retrouver… |
| --- | --- |
| [Déploiement](./docs/DEPLOYMENT.md) | Pipeline, environnements, OIDC, révisions Azure, vérifications et rollback |
| [Infrastructure](./docs/INFRASTRUCTURE.md) | Architecture OVH / Azure, réseau et cible k3s |
| [Sécurité et scans](./docs/SECURITY.md) | Trivy, ajout d’Aikido, SonarQube et Semgrep, secrets et contrôles bloquants |
| [Docker](./docs/DOCKER.md) | Image, conteneurs et commandes utiles |
| [Traefik](./docs/TRAEFIK.md) | Reverse proxy, routage et HTTPS |
| [Ansible](./infra/ansible/README.md) | Organisation et utilisation des playbooks |
| [Design system Figma](./docs/DESIGN_SYSTEM.md) | Maquettes, thèmes et contrat du premier composant React |
| [Roadmap](./docs/ROADMAP.md) | Évolutions envisagées |
| [Changelog](./CHANGELOG.md) | Historique des versions généré par Semantic Release |

## 👤 Auteur

**Téo Partesi** — DevOps & Développeur Web

[🌐 Portfolio](https://teopartesi.fr/) · [💻 GitHub](https://github.com/teopartesi) · [👔 LinkedIn](https://www.linkedin.com/in/t%C3%A9o-partesi/) · [📷 Instagram](https://www.instagram.com/teo_partesi/)
