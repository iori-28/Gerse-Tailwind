# GameVerse landing page

Marketing page for **GameVerse**, a family-friendly game store built as a demo. Plain HTML, Tailwind CSS v4 and 54 lines of vanilla JavaScript. No framework, no bundler.

**Live link:** pending deployment

| Dark | Light | Mobile |
| --- | --- | --- |
| ![Desktop, dark mode](docs/desktop-dark.png) | ![Desktop, light mode](docs/desktop-light.png) | ![Mobile, dark mode](docs/mobile.png) |

GameVerse has three parts:

- **Gerse-Tailwind** (this repo): landing page
- [Gerse-React](https://github.com/iori-28/Gerse-React): the store
- [Gerse-Laravel](https://github.com/iori-28/Gerse-Laravel): admin dashboard and JSON API

The games are fictional, the reviews are samples (the page says so), and the newsletter form sends nothing.

## Run it

```powershell
npm install
npm run dev     # rebuilds src/output.css on every save
npm run build   # minified src/output.css, run before each commit
```

Open `src/index.html` with VS Code Live Server. `src/output.css` is committed on purpose: the static host serves it as it is.

## Connect the store

Every store link has a `data-store-path`, such as `/games/turbo-snail-rally`. Until the store is deployed, the links open the Gerse-React repository. Once it is live, set one line at the top of `src/main.js`:

```js
const STORE_URL = 'https://your-store-address'
```

## Course topics on the page

From "TailwindCSS, dasar dan implementasi UI" (Wahidev Academy).

| # | Topic | Where it is used |
| --- | --- | --- |
| 1 | Setup and build | `package.json` scripts, `src/input.css` |
| 2 | Custom colors and fonts | `@theme` in `src/input.css`, used everywhere |
| 3 | Typography | Hero headline, large review quote |
| 4 | Spacing and sizing | Section rhythm, hero boxes |
| 5 | Backgrounds | Hero pegboard, newsletter band |
| 6 | Borders, radius, dividers | Feature panels, FAQ |
| 7 | Shadows | Game cards, hero boxes |
| 8 | Flexbox and positioning | Sticky navbar, shelf labels |
| 9 | Grid and cards | Featured games, Why GameVerse |
| 10 | Responsive breakpoints | Mobile menu, shelf (3 to 6 boxes), all grids |
| 11 | States and transitions | Card lift, focus rings, `group-open` in the FAQ |
| 12 | Forms | Newsletter |
| 13 | Dark mode and `@layer components` | Theme toggle, `.btn-primary`, `.btn-ghost`, `.game-card`, `.badge-promo` |

## Modernized from the course (v3 to v4)

| Course (v3) | Here (v4) |
| --- | --- |
| `tailwind.config.js` | No config file: tokens live in `@theme` |
| `@tailwind base; ...` | `@import "tailwindcss";` |
| `darkMode: 'class'` | `@custom-variant dark (&:where(.dark, .dark *));` |
| `.btn-primary { @apply btn ... }` | `@apply` no longer accepts component classes, so `.btn`, `.btn-primary` and `.btn-ghost` share a grouped selector |
| `shadow-sm`, `outline-none` | `shadow-xs`, `outline-hidden` |
| Default border is gray | Default is `currentColor`, so border colors are always written out |

## Beyond the tutorial

- The theme is set before the first paint: saved choice first, then the OS setting.
- Star ratings are one element with a CSS mask, so 4.6 fills 4.6 stars.
- The menu, theme toggle, FAQ and form all work with a keyboard, and a skip link comes first.
- Text contrast is at least 4.5:1 in both themes. That is why the cyan buttons and coral badges use dark text.
- Movement (page-load animation, hover lift, smooth scroll) is off when the system asks for reduced motion.

## Deploy on Netlify

1. Add new site, then import `iori-28/Gerse-Tailwind`.
2. Leave the build command empty and set the publish directory to `src`.
3. After the first deploy, add `og:url` and `og:image` to `src/index.html`: both need absolute URLs.
