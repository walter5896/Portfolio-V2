# Walter Blundell | Developer Portfolio

**Engineering with intent.**

A React and TypeScript portfolio presenting my work in software engineering, Linux systems and infrastructure, web development, and applied AI research. I am a Utah Valley University student and freelance developer interested in building reliable systems that solve practical problems.

[Portfolio website](https://walterblundellsportfolio.netlify.app/) · [GitHub](https://github.com/walter5896) · [LinkedIn](https://www.linkedin.com/in/walter-blundell-82a0a81b9/)

![Walter Blundell developer portfolio — Engineering with intent](public/social-preview.png)

## Project case studies

The portfolio distinguishes delivered commercial work, completed academic and independent projects, partial development, and research proposals. Interactive case-study demonstrations illustrate concepts; they are not necessarily live production services.

| Project | Focus | Status |
| --- | --- | --- |
| Celestial Comics | Commercial comic publishing, voting, digital access, e-commerce and administration | Delivered |
| Verified Snapshot Recovery | Linux backup automation, historical snapshots and SHA-256 recovery verification | Completed |
| Club Ability | Collaborative bilingual UI/UX redesign and independently implemented React front end | Completed prototype |
| Infernal Arena | Modular Python RPG, combat, progression, inventory and JSON persistence | Completed |
| Whitestone Distribution | React and Supabase slab inventory and inquiry platform | Partially developed |
| Localized AI Infrastructure | Retrieval-augmented generation (RAG), source governance and evaluation | Research and planning |
| AI Academic Workspace | Persistent workspace context, structured conversation handoffs and evaluation | Research and planning |
| Weather App | OpenWeatherMap integration, responsive interface and local preference persistence | Completed |
| Earthmark Studios | Responsive architecture portfolio, art direction and multimedia accessibility | Completed |
| PivotPoint AI | AI coaching product feasibility, validation and business strategy | Completed analysis |

## Technology stack

| Technology | Role |
| --- | --- |
| React 19 | Component-based user interface |
| TypeScript 5.9 | Typed application and project data |
| Vite 8 | Development server and production bundling |
| React Router 7 | Client-side routing and nested case-study routes |
| Tailwind CSS 4 and CSS | Responsive styling, layout and visual identity |
| Lucide React | Consistent SVG iconography |
| ESLint | Static code analysis |
| Netlify | Static hosting and SPA route fallback |

The portfolio itself is a static front-end application. Technologies such as Python, Bash, Supabase, PostgreSQL and Stripe are represented in the individual project case studies, not required to run this repository.

## Application architecture

```text
src/
├── assets/                 Optimized project imagery
├── components/
│   ├── case-study/         Shared chapter layout, evidence and video components
│   ├── layout/             Global navigation and route loading state
│   ├── portfolio/          Reusable project cards and SVG artwork
│   ├── celestial-comics/   Nested commercial case-study chapters
│   ├── earthmark/          Earthmark case-study sections
│   ├── pivotpointai/       PivotPoint case-study sections
│   └── weatherapp/         Weather App case-study sections
├── data/projects.ts        Typed project registry
├── pages/                  Home, Projects, About and Contact
│   └── case-studies/       Ten project entry points
├── App.tsx                 Route configuration and loading boundaries
├── index.css               Shared styling and design tokens
└── main.tsx                React entry point
public/                     Favicon, crawler directives, social card and redirects
```

### Engineering decisions

- **Centralized project registry:** project descriptions, categories, status, paths and featured selections are maintained in one typed data source, reducing duplication between the homepage and project archive.
- **Reusable case-study infrastructure:** shared components provide chapter navigation, evidence imagery, code excerpts and demonstrations while allowing individual project identities. Older case studies retain their distinct section-based layouts.
- **Route-based code splitting:** the landing page remains eager-loaded; other pages and case studies use dynamic imports with `React.lazy()` and `Suspense`. Celestial Comics uses a nested loading boundary for its chapter routes.
- **Resource prioritization:** twenty image assets were converted to WebP. Secondary screenshots use native lazy loading and asynchronous decoding, with intrinsic dimensions where defined. Selected hero imagery is prioritized, and demonstration video iframes are created only on user request.
- **Production metadata:** descriptive document title, meta description, valid `robots.txt`, custom SVG favicon and Open Graph/X sharing metadata are provided through the static HTML and public assets.

## Performance engineering

### Build measurements

Measurements were taken from local Vite production build output during the December 15, 2026 optimization pass. Sizes are rounded; the main JavaScript chunk is not the entire initial network payload.

| Metric | Before | After | Reduction |
| --- | ---: | ---: | ---: |
| Combined size of 20 converted image assets | 19.72 MB | 8.44 MB | 57.2% |
| Main minified JavaScript chunk | 502.42 kB | 198.99 kB | 60.4% |
| Main JavaScript chunk, gzip | 138.48 kB | 62.90 kB | 54.6% |

The Vite oversized-chunk warning was eliminated through route-based splitting, without raising the warning threshold. The image comparison excludes existing WebP assets and the JavaScript comparison excludes separately emitted shared and route chunks.

### Lighthouse audit

Local production homepage (`http://localhost:4173/`), December 15, 2026, Lighthouse 13.6.0, Chromium 159.

| Category | Desktop | Mobile |
| --- | ---: | ---: |
| Performance | 100 | 91 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

| Lab metric | Desktop | Mobile |
| --- | ---: | ---: |
| First Contentful Paint | 0.3 s | 1.0 s |
| Largest Contentful Paint | 0.3 s | 1.0 s |
| Total Blocking Time | 0 ms | 380 ms |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 0.4 s | 1.2 s |

Desktop used custom throttling; mobile emulated a Moto G Power with Slow 4G throttling. These are individual local lab runs, not production field measurements or a guarantee of equivalent scores on every route. Mobile main-thread blocking time remains a potential area for investigation. Automated accessibility checks do not replace keyboard and assistive technology testing.

## Local development

Use a Node.js release supported by Vite 8 and npm. No environment variables or backend credentials are required for the portfolio itself.

```bash
git clone https://github.com/walter5896/Portfolio-V2.git
cd Portfolio-V2
git checkout portfolio-v3
npm install
npm run dev
```

Vite normally serves the development application at `http://localhost:5173/`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Serve the production build locally (normally port 4173) |
| `npm run lint` | Run ESLint |

On Windows PowerShell, use `npm.cmd` instead of `npm` if the PowerShell script execution policy prevents `npm.ps1` from running.

## Deployment

The application is configured for Netlify static hosting:

- Build command: `npm run build`
- Publish directory: `dist`
- SPA fallback: `public/_redirects` routes client-side URLs to `index.html`.
- Social preview: `public/social-preview.png`; absolute metadata URLs use the existing portfolio Netlify hostname.

The V3 development branch should be merged and deployed only after final review. Verify direct case-study URLs, social sharing previews, production security headers and live Lighthouse results after deployment. If the production hostname changes, update the social metadata and any future sitemap/canonical URLs accordingly.

## Engineering philosophy

**The Technological Alchemist** is the creative identity behind this portfolio: observe, deconstruct, refine, build. It reflects my interest in understanding how systems work, questioning assumptions, and improving implementations through deliberate experimentation and measurement.

My focus is on practical software development, reliable systems, maintainable architecture, and responsible exploration of applied AI.
