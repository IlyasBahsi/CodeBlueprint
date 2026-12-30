# CodeBlueprint

CodeBlueprint est un guide pédagogique en français consacré aux Design
Patterns. Il explique les problèmes de conception auxquels répond chaque
pattern, ses compromis et ses cas d'usage, avec des exemples concrets en
TypeScript.

## Fonctionnalités

- Catalogue consultable avec recherche et filtres par catégorie.
- Fiches détaillées avec problème, solution, avantages, limites, cas d'usage
  et exemple TypeScript copiable.
- Pages dédiées aux catégories Création, Structure et Comportement.
- Formulaire de contact avec validation native côté client. L'envoi n'est pas
  encore relié à un service et aucune donnée n'est transmise.
- Interface responsive avec prise en compte de la préférence de réduction des
  mouvements.

## Design Patterns présentés

| Catégorie | Patterns |
| --- | --- |
| Création (`creational`) | Singleton, Factory Method |
| Structure (`structural`) | Adapter, Decorator |
| Comportement (`behavioral`) | Observer, Strategy |

Les fiches et leurs exemples sont centralisés dans `src/data/patterns.ts`. Le
type partagé est défini dans `src/types/pattern.ts`.

## Technologies

- Next.js 16 avec App Router et React Server Components.
- React 19 et TypeScript.
- Tailwind CSS 4.
- Framer Motion pour les animations d'apparition.
- Lucide React pour les icônes.

## Architecture

```text
src/
├── app/
│   ├── page.tsx                     # Accueil
│   ├── layout.tsx                   # Layout racine, polices, SEO, navigation
│   ├── globals.css                  # Thème Tailwind et styles globaux
│   ├── patterns/
│   │   ├── page.tsx                 # Catalogue avec recherche et filtres
│   │   └── [slug]/page.tsx          # Fiche dynamique d'un pattern
│   ├── categories/
│   │   └── [category]/page.tsx      # Fiches filtrées par catégorie
│   ├── about/page.tsx               # À propos
│   ├── contact/page.tsx             # Contact
│   ├── sitemap.ts                   # Génération de sitemap.xml
│   └── robots.ts                    # Génération de robots.txt
├── components/
│   ├── contact/                     # Formulaire interactif
│   ├── layout/                      # Navbar et Footer
│   ├── motion/                      # FadeIn, SlideUp, StaggerContainer
│   ├── patterns/                    # Cartes, catalogue, bloc de code
│   └── ui/                          # Button, Card, Badge, Input
├── data/
│   ├── categories.ts                # Métadonnées des catégories
│   └── patterns.ts                  # Données éditoriales et exemples
├── lib/
│   └── site.ts                      # Origine canonique et URLs absolues
└── types/
    └── pattern.ts                   # Types des Design Patterns
```

Les pages sont des Server Components par défaut. La recherche et les filtres,
le formulaire, la copie du code et les animations sont isolés dans de petits
Client Components. Les routes de patterns et de catégories utilisent
`generateStaticParams` pour générer leurs chemins connus.

## Installation et lancement

Prérequis : Node.js **20.9.0 ou supérieur** et npm.

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

Pour compiler et démarrer la version de production :

```bash
npm run build
npm run start
```

Vérifications disponibles :

```bash
npx tsc --noEmit
npm run lint
```

## SEO et métadonnées

L'origine publique canonique est `https://codeblueprint.vercel.app`, configurée
dans `src/lib/site.ts` et utilisée comme `metadataBase`. Les pages définissent
des URL canoniques et des métadonnées Open Graph propres à leur contenu.

- `src/app/sitemap.ts` énumère les pages statiques, les trois catégories et
  tous les patterns.
- `src/app/robots.ts` autorise l'indexation et référence le sitemap.
- Les fiches de pattern utilisent `generateMetadata` pour leur titre,
  description, URL canonique et Open Graph.
- Elles ajoutent des données structurées JSON-LD `TechArticle` et
  `BreadcrumbList`.
- `generateStaticParams` rend les routes connues disponibles au pré-rendu.

## Animations et accessibilité

Le layout racine configure Framer Motion avec
`<MotionConfig reducedMotion="user">`. Les wrappers `FadeIn`, `SlideUp` et
`StaggerContainer` animent principalement l'opacité et de légers déplacements,
avec `viewport={{ once: true, amount: "some" }}` pour éviter de rejouer les
animations à chaque défilement. Le contenu des pages reste rendu côté serveur.

Les pages utilisent un seul `h1`, des repères de navigation nommés, des champs
de formulaire associés à leurs libellés et des états de focus visibles. Les
contrastes des textes et contrôles ont été vérifiés avec Lighthouse.

## Résultats Lighthouse

Mesure du **30 décembre 2026** avec Lighthouse 13.9.1, profil mobile par défaut,
sur le build de production lancé en local. L'audit porte sur la page d'accueil ;
les scores peuvent varier selon la machine et ne représentent pas une mesure
sur le déploiement public.

| Catégorie | Score |
| --- | ---: |
| Performance | 100 |
| Accessibilité | 100 |
| Bonnes pratiques | 100 |
| SEO | 100 |

Métriques relevées : FCP **0,8 s**, LCP **0,8 s**, TBT **50 ms**, CLS **0** et
Speed Index **0,8 s**. Pour reproduire la mesure après le build :

```bash
npm run start
npx lighthouse http://localhost:3000/ --only-categories=performance,accessibility,best-practices,seo
```
