# samuelbender.com

The personal portfolio site of Samuel Bender, Senior Software Engineer. It's live at **[samuelbender.com](https://samuelbender.com)**.

The home page has an animated hero, an about section, a work-history timeline, skills, and contact links. [/music](https://samuelbender.com/music) covers professional music work.

## Features

- Earthy green theme, defined as Tailwind design tokens
- Canvas background of drifting code symbols or music notes that adapts to screen size and pixel density
- Scroll-triggered animations that respect `prefers-reduced-motion`
- Responsive layout with a full-screen mobile menu
- Navbar that highlights the current section
- Content kept in typed data files, separate from most of the components

## Tech stack

- [React 19](https://react.dev) and [TypeScript](https://www.typescriptlang.org) in strict mode
- [Vite](https://vite.dev) for development and builds
- [Tailwind CSS 4](https://tailwindcss.com) for styling
- [Framer Motion](https://motion.dev) for animation
- [React Router](https://reactrouter.com) with `BrowserRouter`
- ESLint and Prettier
- GitHub Actions and GitHub Pages for deployment

## Getting started

Requires Node.js 22.12 or newer.

```bash
git clone https://github.com/bender-sam/portfolio.git
cd portfolio
npm install
npm run dev
```

The dev server runs at <http://localhost:5173>.

| Command           | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Start the dev server                                |
| `npm run build`   | Type-check and build to `dist/`                     |
| `npm run preview` | Serve the production build locally                  |
| `npm run lint`    | Run ESLint                                          |
| `npm run deploy`  | Build and publish manually to the `gh-pages` branch |

## Project structure

```
src/
├── assets/        Images
├── components/
│   ├── layout/    Navbar, Footer, Layout
│   ├── sections/  Home page sections and the Music* sections
│   └── ui/        Reusable pieces such as Button, Card, and Badge
├── data/          Site content
├── hooks/         useScrollSpy, useReducedMotion, useInView
├── styles/        Global styles and theme tokens
├── types/         Shared TypeScript types
└── utils/         Helpers and animation variants
```

## Updating content

| To change                           | Edit                                |
| ----------------------------------- | ----------------------------------- |
| Work history                        | `src/data/experience.ts`            |
| Skills                              | `src/data/skills.ts`                |
| Navigation, social links, and email | `src/data/navigation.ts`            |
| Bio and stats                       | `src/components/sections/About.tsx` |
| Hero text                           | `src/components/sections/Hero.tsx`  |
| Colors and fonts                    | `src/styles/index.css`              |
| Music credits and experience        | `src/data/music.ts`                 |

Two features are built but currently turned off:

- **Contact form:** set `contactEmail` in `src/data/navigation.ts` to show it.
- **Projects section:** add entries to `src/data/projects.ts`, render `<Projects />` in `src/App.tsx`, and add a nav item in `src/data/navigation.ts`.

## Deployment

Every push to `main` runs [the deploy workflow](.github/workflows/deploy.yml), which builds the site and publishes it to the `gh-pages` branch. GitHub Pages serves that branch at samuelbender.com. The custom domain is set in `public/CNAME`.

GitHub Pages only serves files that exist, so the build writes `dist/music/index.html` for `/music` (see `vite.config.ts`). A new page needs the same treatment, plus an entry in `public/sitemap.xml`.
