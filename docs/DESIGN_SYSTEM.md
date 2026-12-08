# Du fichier Figma au portfolio

Référence de conception pour [l’issue #86](https://github.com/teopartesi/portfolio/issues/86) : [fondations](https://www.figma.com/design/1nFsFkY9RcNSbzMw44paE4/Portfolio?node-id=0-1), [composants](https://www.figma.com/design/1nFsFkY9RcNSbzMw44paE4/Portfolio?node-id=1-2), [desktop](https://www.figma.com/design/1nFsFkY9RcNSbzMw44paE4/Portfolio?node-id=46-12) et [mobile](https://www.figma.com/design/1nFsFkY9RcNSbzMw44paE4/Portfolio?node-id=46-31). La page Test MCP est un bac à sable.

## Pourquoi séparer Figma, la bibliothèque et le portfolio ?

Figma fixe le rendu et les variantes. Le package React porte le comportement HTML, les états clavier et les mêmes couleurs. Le portfolio fournit le contenu, les ancres et la navigation. Ainsi, modifier le contour de focus dans la bibliothèque corrige tous ses boutons sans retoucher chaque section. Storybook permet de vérifier ce changement isolément avant de le livrer au site.

Cette première version est locale : les sources autonomes sont dans `design-system/` et le portfolio installe leur archive versionnée dans `vendor/`. Le package ne dépend ni de Next.js ni de Tailwind. Aucune publication npm, synchronisation automatique avec Figma ou dépendance à un compte Figma au démarrage. React et React DOM sont fournis par l’application.

## Thèmes

Valeurs RVB de la collection « Couleur du portfolio ». Conserver l’opacité propre aux peintures et aux tracés lors du transfert. La variable Figma `accent` devient par exemple `--ds-accent` dans le package. Le portfolio adapte ses couleurs Tailwind à ces variables dans `app/globals.css`. Le sélecteur de thème existant conserve son fonctionnement et son stockage local. Le texte d’accent utilise `accent-secondary` pour rester lisible sur le fond crème.

| Variable | Clair | Sombre |
| --- | --- | --- |
| background | #FAF7F2 | #0D0106 |
| surface | #FFFDFA | #1C171B |
| foreground | #171412 | #F5F0E8 |
| muted | #75675C | #B8AFB5 |
| accent | #FDBA74 | #7F7EFF |
| on-accent | #0D0D0D | #0D0106 |
| accent-hover | #F5AA63 | #9291FF |
| accent-secondary | #8A4B25 | #A9FBC3 |
| border | #E6DCD0 | #A9FBC3 |

## Contrat des composants

Button/Primary et Button/Secondary : Default, Hover, Focus, Disabled. Correspondances CSS : état de repos, :hover, :focus-visible, :disabled pour un bouton natif. Le contour de focus extérieur fait 2 px ; l’opacité de l’état désactivé est de 45 %. Ne pas compter sur l’opacité seule pour désactiver une action. Les deux appels à l’action de l’accueil sont des liens vers #projects et #experience. Conserver les ancres HTML et la navigation clavier.

Styles de texte de référence (taille/interligne en px), identiques sur mobile et desktop : Heading/Hero 48/56 et Heading/Card 20/26 en Ubuntu Bold 700 ; Body/Intro 20/28 en Rokkitt Medium 500, Body/Default 16/24 en Rokkitt Regular 400 et Label/Button 16/20 en Rokkitt SemiBold 600 ; Label/Badge 12/16 en Ubuntu Medium 500. Les utilitaires `type-*` de `app/globals.css` appliquent ces styles aux composants du portfolio. Les titres des petites cartes « Approche », « Qualité » et « Ops mindset » utilisent Label/Button, conformément aux maquettes. Les CV gardent les styles dédiés de `app/cv/cv.css`. Badge/Tech s’adapte à son libellé et hérite du thème parent.

Après retour de lecture, le portfolio ajoute `type-body-reading` en Rokkitt Regular 400, 18/28 px, pour les descriptions de sections, les textes des cartes À propos et Projets, les preuves de release et les résumés, listes et paragraphes IA du parcours. Les liens d’action restent en 16/20 px. Dans les expériences, l’entreprise figure sur une ligne séparée en Ubuntu Medium 500, 16/24 px, au-dessus du poste en Ubuntu Bold 700, 20/26 px. Ces adaptations améliorent la lecture sans modifier les couleurs ni les CV.

Le rôle au-dessus du grand titre d’accueil utilise Ubuntu Medium 500 en 18/28 px. Les libellés de section « À propos », « Compétences », « Projets » et « Parcours » utilisent Ubuntu Medium 500 en 16/24 px. Ils conservent leurs capitales et leur couleur d’accent ; les badges restent en 12/16 px.

## Utilisation

Depuis la racine du portfolio, `npm ci` installe l’archive verrouillée sans Bun. `npm run dev` lance le site. Les polices sont servies localement. Importer la feuille de style du package une fois, comme dans `app/globals.css`. Le thème suit la classe `dark` sur la racine ; un conteneur peut aussi définir `data-ds-theme="light"` ou `"dark"`.

```tsx
import { Badge, Button, ButtonLink } from "@teopartesi/source-design-system";

<ButtonLink href="#projects">Voir mes projets</ButtonLink>
<ButtonLink href="#experience" variant="secondary">Voir mon parcours</ButtonLink>
<Button type="submit" disabled>Envoyer</Button>
<Badge>Next.js</Badge>
```

Utiliser un lien pour une destination, un bouton pour une action et un badge pour une technologie. Les liens ne proposent pas d’état désactivé ; ne pas simuler un bouton avec un lien vide. Le portfolio conserve son portrait dans À propos et ses preuves de déploiement dans `lib/data.ts`.

## Modifier et valider la bibliothèque

Depuis `design-system/`, avec Bun 1.4.5 :

```sh
bun install --frozen-lockfile
bun run storybook
# Dans un autre terminal, toujours depuis design-system/
bun run test
bun run build-storybook
```

Comparer les deux stories en clair et sombre, survoler les boutons et naviguer avec Tab. Les tests de rendu serveur vérifient les ancres et le comportement HTML natif. Le build Vite externalise React ; TypeScript produit les déclarations importées par le portfolio.

Pour livrer une modification **localement**, incrémenter la version dans `design-system/package.json` (par exemple 0.1.1), puis reconstruire l’archive. Un nouveau numéro évite de réutiliser l’intégrité ou le cache de la version précédente.

```sh
# Depuis design-system/
bun run build
npm pack --pack-destination ../vendor
cd ..
npm install ./vendor/teopartesi-source-design-system-0.1.1.tgz
npm run lint
npm run build
```

Versionner ensemble les sources, l’archive, le manifeste et les lockfiles modifiés. Pour revenir en arrière, restaurer l’archive et les manifestes de la version précédente, puis relancer `npm ci`. Le dossier `design-system/` pourra être déplacé dans son dépôt indépendant ; après publication, la dépendance `file:vendor/…` pourra être remplacée par une version npm, sans changer les imports applicatifs.

Le formulaire (#9), les évolutions des visuels de projets (#57), la publication npm et sa CI de release restent des lots distincts.
