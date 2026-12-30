# Rigved Bansal

[Live portfolio](https://rigvedkbansal.com) · [1440px home page](screenshots/home-1440.png) · [390px home page](screenshots/home-390.png)

A static Next.js 15 App Router portfolio with TypeScript, Tailwind CSS, Framer Motion and a single Three.js scene. The home page and five case studies are generated at build time. There is no CMS and no runtime service or API key is needed.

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
npm run audit:mobile
```

The Playwright run captures both full-page PNGs in `screenshots/`, tests throwing the die, the six tile dialogs, the deck, experience cards, terminal, eclipse, relic, keyboard, touch, copy and reduced-motion paths, and checks each case study and social image. The layout check covers 360, 390, 430, 768, 1280 and 1440 CSS pixels. Lighthouse prints the four scores and the temporary report path. The lab numbers vary with the machine and network.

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

The Board view takes inspiration from [Rishabh Jalan’s board](https://rishabhjalan.me/). The hexagonal tray, miniatures and dunes are original. Pick any tile or throw the die by dragging, clicking or pressing Enter. A short, dismissible story links straight to that section. The die settles on a random chapter and skips its throw animation with reduced motion. The eyes in the sand have opinions.

The Blender source for the seven transparent layers in `public/table/` is [art/table.py](art/table.py). Run `python art/table.py` with the Blender environment described below. A CSS cube handles the throw, keeping WebGL reserved for the solar relic.

The default **Deck** view is an eight-card spiral. Scroll vertically, drag, swipe or use the arrow keys. Open a card to browse the stack. Escape returns to the spiral. The bottom hint links to the continuous page. Edit the reader in `data/deck.ts`. Run `python art/deck.py` to render the eight miniatures. Anek Latin is bundled with its OFL license. The chapter deck and experience cards draw on [Ayushya’s portfolio design guide](https://github.com/Ayushya16/Ayushya-Design-Repository). The six original board preview prints are mapped in `data/chapters.ts`. The diamond in the navigation opens three hints. Completing them unlocks eclipse mode. The terminal recognises a short local list of commands and never executes or sends input.

In About, select the solar relic to separate its halves and reveal one of the hidden desert jokes. Drag horizontally or press the left and right arrows to turn it. Home resets its rotation. The scene renders only when responding to input and settling. Reduced motion and browsers without WebGL use static closed and opened views.

The editable scene is [art/solar-relic.blend](art/solar-relic.blend). [art/relic.py](art/relic.py) rebuilds the six Blender collections and exports their triangle streams to `public/relic.bin`. To reproduce the mesh use Python 3.13 with `bpy==5.2.6` in a virtual environment, then run `python art/relic.py`. This regenerates both the Blender file and the mesh. Run `npm run renders` followed by `npm run social` to refresh the WebGL posters and share images. The [panorama, chapter artwork and prompts](art/README.md) are included. Normal builds use the checked-in assets and do not require Blender.

## Flight

Open [Fly](https://rigvedkbansal.com/#fly) or use the mode switch. Point at empty space to fly, select a planet for automatic landing, or steer with WASD and the arrow keys. Land to open that section or head to the next unvisited world. Reduced motion makes each hop instant. Run `node art/planets.mjs` to regenerate the original procedural spheres and `node scripts/flight.mjs` for desktop and mobile tests on port 3456.
