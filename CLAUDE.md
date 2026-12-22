# Gerse-Tailwind: GameVerse Landing Page

## What this is
Internship test for **Funtasya World (PT Digital Leap Technologies)**, role **Web Developer** (full-time).
- Applicant: **Rio Rasyha Syadzily**
- Course material: **"TailwindCSS, dasar dan implementasi UI"** (Wahidev Academy, 13 videos)
- Repo: `iori-28/Gerse-Tailwind`, hosted on Netlify once deployed

All three repos form one cohesive product, **GameVerse**:

| Repo                           | Role                                 | Where                            |
| ------------------------------ | ------------------------------------ | -------------------------------- |
| Gerse-Laravel                  | Admin back office (CRUD) + JSON API  | Public GitHub repo               |
| Gerse-React                    | Customer storefront (Vercel)         | Live Vercel URL + repo           |
| **Gerse-Tailwind (this repo)** | Marketing landing page               | Public GitHub repo + Netlify URL |

## Working rules
- Videos use **Tailwind v3**; this repo uses **Tailwind v4**. Translate via the table below instead of downgrading.
- Commands are for **Windows PowerShell/cmd** in `C:\laragon\www\gerse\gerse-tailwind`.
- Quality bar: no neon gradients, no emojis for icons, no lorem ipsum, inline SVG icons (Lucide/Heroicons style), family-friendly copy, crisp typography & spacing rhythm, responsive at `375 / 768 / 1280 / 1440 px`.

## Stack (verified)
- Plain HTML + **Tailwind CSS v4.3** via `@tailwindcss/cli` (no bundler, no config file)
- `src/input.css` → `@import "tailwindcss";`, `@theme`, `@custom-variant dark`, `@layer components`
- `src/output.css` → compiled, **committed on purpose** (static host serves it directly)
- `src/index.html` links `./output.css` (preview with VS Code Live Server)
- Tiny vanilla JS (`src/main.js`, <60 lines) strictly for mobile menu toggle, dark/light mode persistence, and newsletter demo feedback

## Commands
```powershell
npm run dev     # watch mode: rebuilds src/output.css on save
npm run build   # minified src/output.css (MUST run before final commit/deploy)
```

## Translating Tailwind v3 (Videos) to v4 (Here)
| Video (v3)                                                   | Here (v4)                                                                              |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| `npx tailwindcss init`, `tailwind.config.js`                 | not needed (auto-detects sources)                                                      |
| `@tailwind base; @tailwind components; @tailwind utilities;` | `@import "tailwindcss";`                                                               |
| `theme.extend.colors`                                        | `@theme { --color-primary: #06b6d4; }` → `bg-primary`                                  |
| `theme.extend.fontFamily` + Google Fonts                     | `<link>` in `<head>` + `@theme { --font-display: ...; }`                               |
| `darkMode: 'class'`                                          | `@custom-variant dark (&:where(.dark, .dark *));`                                      |
| `@layer components { .btn { @apply … } }`                    | works for utilities; one component class cannot `@apply` another, so group selectors   |
| `shadow-sm` / `shadow`                                       | `shadow-xs` / `shadow-sm`                                                              |
| `rounded-sm` / `rounded`                                     | `rounded-xs` / `rounded-sm`                                                            |
| `blur-sm` / `blur`                                           | `blur-xs` / `blur-sm`                                                                  |
| `bg-opacity-50` / `text-opacity-*`                           | `bg-black/50` / `text-white/70`                                                        |
| `outline-none`                                               | `outline-hidden`                                                                       |
| `flex-shrink-0` / `flex-grow`                                | `shrink-0` / `grow`                                                                    |
| default border color `gray-200`                              | default is `currentColor` — write `border-slate-200` / `dark:border-raised` explicitly |

## Brand & Design Tokens (identical to `gerse-react`)
Dark-first gaming aesthetic matching `gerse-react`, paired with a crisp **Light Mode** toggle (`@custom-variant dark`) to showcase full Tailwind v4 theming:
```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-canvas:  #0d1d2d;   /* dark background */
  --color-surface: #132638;   /* dark cards & nav */
  --color-raised:  #1b3247;   /* dark borders & hover */
  --color-primary: #06b6d4;   /* cyan CTA & accents */
  --color-primary-hover: #0891b2;
  --color-promo:   #ea580c;   /* coral-orange discount badge */
  --color-ink:     #0f172a;   /* light mode ink */
  --font-display:  "Oxanium", "Poppins", sans-serif;
  --font-sans:     "Poppins", system-ui, sans-serif;
}
```
*(Load `Oxanium` and `Poppins` via Google Fonts in `<head>`. Default to `<html class="dark">` or respect saved `localStorage` preference + OS preference.)*

## Page Sections & Course Topic Coverage
Every course topic maps to a real section of the landing page. The README lists the 13 videos and where each one is used.

1. **Sticky Top Navbar (`header` / `nav`)**: brand logo + **GameVerse**, links (`Games`, `Features`, `Reviews`, `FAQ`), Dark/Light toggle, `Open Store` CTA, responsive mobile hamburger drawer → *covers: navbar, topnav, custom fonts, custom colors, flex, positioning, borders, responsive breakpoints*.
2. **Hero Section**: bold display `h1` with tight typographic hierarchy, crisp subtext, dual CTAs (`Explore Store` linking to live **Gerse-React Vercel URL**, secondary `Browse Promotions` anchor), subtle patterned/textured background (no rainbow gradients), showcase framed game card visual → *covers: typography, backgrounds, sizing, shadows, rounded corners, CTA buttons*.
3. **Trust / Store Highlights Strip**: compact 4-item metrics strip (`20+ Curated Titles`, `Family-Safe Ratings`, `Instant Web Access`, `Up to 70% Promo`).
4. **Featured Games Grid (`#games`)**: 4–6 static cards using the **exact same family-friendly games & visual card design as `gerse-react`** (artwork, genre/age pill, stars, coral-orange `-XX%` discount pill, strikethrough original IDR price, final IDR price / `Free`, hover lift) + `View All in Store →` button → *covers: CSS Grid, cards, badges, aspect ratios, hover transitions, images*.
5. **Why GameVerse (`#features`)**: 3–4 icon + text feature cards (`Curated & Safe`, `Fair IDR Pricing`, `Instant Library & Bag`, `Modern Admin Back Office`) → *covers: spacing rhythm, icons, borders, alignment*.
6. **Player Testimonials (`#reviews`)**: 3 grounded, realistic player/parent cards (ordinary Indonesian/international names, no buzzword fluff or AI clichés) → *covers: quotes, avatars, card hierarchy*.
7. **FAQ Accordion (`#faq`)**: native `<details>`/`<summary>` with animated chevron icon and crisp dividers (zero JS needed) → *covers: divide utilities, group-open states, interactive states*.
8. **Newsletter Signup Banner**: styled email input + submit button with inline JS validation and clear "Demo only — no email stored" feedback → *covers: forms, focus rings, input styling, states*.
9. **Footer**: GameVerse blurb, grouped navigation columns, links to GitHub / `Gerse-React` live store, copyright.

## Conventions
- Mobile-first: base styles for `375px`, then `sm:`, `md:`, `lg:`, `xl:`.
- Semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`), single `h1`, proper heading order, `alt` text on every image, `loading="lazy"` below the fold, visible focus rings, skip-friendly contrast in both dark and light mode.
- Extract repeated button/card patterns into `@layer components` with `@apply` (e.g. `.btn-primary`, `.btn-ghost`, `.game-card`, `.badge-promo`) to show clean architecture matching the course.
- Store game artwork locally in `src/assets/` (SVG, same files as `gerse-react`). Include proper `<title>`, `<meta name="description">`, favicon, and Open Graph tags.
- Store links point to the live `Gerse-React` site (https://gameverse-react-alpha.vercel.app/). If that address changes, replace it in `src/index.html`.
- **UI copy in English**, consistent with the other two repos.

## Git
- Small commits in Rio's prefix style: `gerseT: <what changed>`.
- `.gitignore` ignores `node_modules/`. **Always commit `src/output.css`** after `npm run build`.
- Run `git status` before every commit.

## Roadmap
**Done**
- [x] Tailwind v4 CLI setup, test page working, repo pushed

- [x] `src/input.css`: fonts, `@theme` tokens, `@custom-variant dark`, `@layer components`
- [x] Local artwork in `src/assets/` and the SVG favicon
- [x] Responsive `src/index.html` (all 9 sections) and `src/main.js`
- [x] Dark and light mode saved in `localStorage`
- [x] Responsive and contrast check at `375 / 768 / 1280 / 1440 px`
- [x] Hover lift, focus outlines and transitions that respect `prefers-reduced-motion`
- [x] Screenshots (dark, light, mobile) in `docs/`
- [x] Store links open the live Gerse-React site

**Open**
- [ ] Deploy to Netlify, put the live link in the README, add `og:url` and `og:image`

## Deploy (Netlify — easiest)
1. Netlify → Add new site → Import `iori-28/Gerse-Tailwind`.
2. Build command: *(leave empty)* | Publish directory: `src`.
3. Commit a fresh minified `npm run build` first so `src/output.css` is up to date.
4. *(Alternative — GitHub Pages: move static files to `docs/`, update CLI paths in `package.json`, enable Pages from `main` / `docs`.)*

## Release checks
- `npm run build` ran cleanly and the minified `src/output.css` is committed.
- No broken images, console errors or placeholder links.
- The live URL opens in incognito and on a phone.
