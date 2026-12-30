# Rigved Bansal

[Live portfolio](https://rigvedkbansal.com) · [1440px home page](screenshots/home-1440.png) · [390px home page](screenshots/home-390.png)

A static Next.js 15 App Router portfolio with TypeScript, Tailwind CSS and Framer Motion. The home page and five case studies are generated at build time. There is no CMS and no runtime service or API key is needed.

## Run locally

Use Node.js 24 and npm. From the repository root run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To run the production build on the test port, stop the development server first.

```sh
npm run lint
npm run typecheck
npm run build
npm start -- --hostname 127.0.0.1 --port 3456
```

In a second terminal, run

```sh
npx playwright install chromium
npm test
node scripts/layout.mjs
node scripts/flight.mjs
npm run audit:mobile
```

The Playwright run captures both full-page PNGs in `screenshots/`, tests flight, throwing the die, switching views, experience cards, keyboard, touch, copy and reduced-motion paths, and checks each case study and social image. The layout check covers 360, 390, 430, 768, 1024, 1280 and 1440 CSS pixels. Lighthouse prints the four scores and the temporary report path. The lab numbers vary with the machine and network.

## Deploy

The production project on Vercel is `portfoliosite`, linked to the GitHub repository's main branch. Push reviewed changes to main to deploy. For a separate checkout, import the repo into Vercel, choose the repository root, the Next.js preset and Node 24, then deploy using the default build command. For a manual release to the existing project use

```sh
npx vercel link --project portfoliosite
npx vercel deploy --prod
```

The production domain is [rigvedkbansal.com](https://rigvedkbansal.com). Production redirects for www and Vercel aliases live in `next.config.ts`. Change these and `data/profile.ts` before deploying on a different domain. The sitemap, robots and canonical URLs use the profile URL.

## Edit content

- `data/profile.ts` contains the bio, contact details, roles, education and principles.
- `data/projects.ts` supplies the five routes. Each project distinguishes work delivered from work planned. Unknown quantitative outcomes are null with TODO comments. CampusKit external URLs are intentionally unset. Flicksy links directly to the live app.
- `components/Objects.tsx` contains the interactive illustrations. Filter the work list by Consulting or Products, or open each case study directly.
- Run `npm run social` after changing titles or artwork to regenerate all six social cards. Geist and Geist Mono are self-hosted. Social cards use Newsreader and Geist with their licenses in `app/fonts`.

## Artwork and interaction

Laptops open in Fly. Hold WASD or the arrow keys to steer, land on a planet and press Enter to read its chapter. Clicking a planet lands automatically. Reduced motion turns steering into discrete planet hops. Run `node art/planets.mjs` to regenerate the six procedural spheres.

Phones below 760 CSS pixels and coarse-pointer devices up to 1024 pixels open in Deck. Swipe through eight cards or choose Board to roll the die or tap a destination. Edit the cards in `data/deck.ts` and destinations in `data/chapters.ts`. The rest of the portfolio is always available by scrolling.

The deck draws on [Ayushya’s design guide](https://github.com/Ayushya16/Ayushya-Design-Repository) and the board on [Rishabh Jalan’s portfolio](https://rishabhjalan.me/). The original Blender scenes can be rendered with `python art/table.py` and `python art/deck.py` using Python 3.13 and `bpy==5.2.6`. Normal builds use checked-in assets. See the [artwork notes](art/README.md) for the panorama and chapter artwork. Anek Latin is bundled with its OFL license.
