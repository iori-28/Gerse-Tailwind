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

From the [Tutorial Tailwind CSS](https://www.youtube.com/playlist?list=PLIan8aHxsPj3zancAGiQ9xFMRv8JNs86n) playlist by Wahidev Academy.

| # | Video | Where it is used |
| --- | --- | --- |
| 1 | Introduction to Tailwind CSS | Utility classes on the whole page |
| 2 | Installing Tailwind CSS | `@tailwindcss/cli`, the scripts in `package.json`, `src/input.css` |
| 3 | Navbar: custom fonts | Oxanium and Poppins, set as `--font-display` and `--font-sans` in `@theme` |
| 4 | Navbar: changing and adding colors | `--color-canvas`, `--color-primary`, `--color-promo` and others in `@theme` |
| 5 | Navbar: typography, border and background | Logo, menu links and header border |
| 6 | Top nav: sizing, spacing and flexbox | Header row, 44px buttons |
| 7 | Top nav: responsive design | Phone menu, full navigation from `md:` up |
| 8 | Hero: grid | Hero headline and text on a 12-column grid |
| 9 | Categories: grid | "Why GameVerse" panels, store highlights |
| 10 | Top product list | Featured games cards |
| 11 | Subscribe form: input form | Newsletter form |
| 12 | FAQ: accordion | FAQ with `<details>` and `group-open` |
| 13 | Footer | Footer link columns |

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
- Dark and light mode, plus shared classes such as `.btn-primary` and `.game-card` in `@layer components`.
- Star ratings are one element with a CSS mask, so 4.6 fills 4.6 stars.
- The menu, theme toggle, FAQ and form all work with a keyboard, and a skip link comes first.
- Text contrast is at least 4.5:1 in both themes. That is why the cyan buttons and coral badges use dark text.
- Movement (page-load animation, hover lift, smooth scroll) is off when the system asks for reduced motion.

## Deploy on Netlify

1. Add new site, then import `iori-28/Gerse-Tailwind`.
2. Leave the build command empty and set the publish directory to `src`.
3. After the first deploy, add `og:url` and `og:image` to `src/index.html`: both need absolute URLs.
