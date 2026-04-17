# Axis Mundala

Site de [Céline Jentzsch](https://axismundala.com) — photographe. Version Next.js 16, rebuild statique depuis le WordPress original.

## Stack

- Next.js 16 (App Router, static export)
- Tailwind CSS v4
- Hébergement Cloudflare Pages
- Content source: `src/content/pages.json` (scrapé depuis l'ancien site WP)

## Développement

```bash
bun install
bun run dev      # dev server http://localhost:3000
bun run build    # build static -> ./out
```

## Re-scraper le contenu

Depuis `repo/`, avec le scrape raw dans `../scrape/raw/` :

```bash
bun scripts/scrape.ts
```

## Déploiement Cloudflare Pages

Paramètres du projet Cloudflare Pages :
- **Build command** : `bun run build`
- **Build output directory** : `out`
- **Environment variable** : `NODE_VERSION=20`

Domaine cible : `axismundala.majeconcept.com`.

## Structure

```
src/
├── app/
│   ├── layout.tsx              # Nav + footer global
│   ├── page.tsx                # Home
│   ├── a-propos/               # Bio + expositions + galerie
│   ├── cinq-elements/          # Série principale (alternance image/texte)
│   └── contact/
├── components/
│   ├── AlternatingSection.tsx  # Layout responsive (fix du bug mobile)
│   └── Hero.tsx
├── content/pages.json          # Contenu scrapé
└── lib/content.ts
```

## Notes

- Images dans `public/images/` (~6 MB).
- Fonts : Cormorant Garamond (serif) + Inter (sans).
- Pas de CMS : modifs = edit `pages.json` ou les pages, commit, push.
