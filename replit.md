# Dating Calculator

A professional, SEO-optimized dating calculator web app with romantic UI, love compatibility tools, zodiac matching, and anniversary tracking — built to rank on Google.

## Run & Operate

- `pnpm --filter @workspace/dating-calculator run dev` — run the frontend (port assigned via PORT env)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite + Tailwind CSS v4
- Routing: wouter
- Animations: framer-motion
- Forms: react-hook-form + zod
- Date utilities: date-fns
- Icons: lucide-react
- Theming: next-themes (dark mode)
- API: Express 5 (currently unused by frontend — all logic is client-side)

## Where things live

- `artifacts/dating-calculator/` — main frontend app
- `artifacts/dating-calculator/src/pages/` — all page components
- `artifacts/dating-calculator/src/components/` — shared components (Navigation, Footer, HeartParticles)
- `artifacts/dating-calculator/index.html` — HTML shell with full SEO meta tags + JSON-LD
- `artifacts/dating-calculator/public/robots.txt` — robots file
- `artifacts/dating-calculator/public/sitemap.xml` — sitemap for all 5 pages
- `artifacts/api-server/` — shared Express API server (health check only)

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Love Compatibility Calculator (name-based, deterministic algorithm) |
| `/birthday-compatibility` | Birthday + zodiac + numerology compatibility |
| `/anniversary-tracker` | Days together, milestones, love age |
| `/zodiac-compatibility` | Full 12-sign compatibility matrix |
| `/love-language-quiz` | 15-question quiz to find your love language |

## Architecture decisions

- All calculator logic is pure client-side (no backend calls needed) — fast, private, works offline
- Deterministic love score: same names always produce the same score (hash-based)
- Full SEO implementation: unique titles per page via document.title, JSON-LD structured data, sitemap, robots.txt, canonical URLs, Open Graph + Twitter Card tags
- Romantic color palette: rose pinks, deep reds, champagne golds — defined as CSS custom properties for full theme consistency
- Playfair Display + Lato Google Fonts loaded via index.html preconnect for performance

## Product

A fun, shareable dating calculator with 5 tools: love compatibility by name, birthday compatibility with zodiac/numerology, relationship anniversary tracker, zodiac sign compatibility guide, and a love language quiz. Designed to rank on Google for keywords like "dating calculator", "love compatibility test", "zodiac compatibility".

## User preferences

- Romantic dating vibes: rose pinks, deep reds, champagne gold palette
- SEO is a priority — designed to rank on Google
- Easy to use, very attractive UI
- No emojis in the UI (uses icons instead)

## Gotchas

- Google Fonts @import must be the VERY FIRST line in index.css (before tailwind imports)
- CSS custom properties use space-separated HSL values without the hsl() wrapper
- All React hooks imported from "react" — do not import from wouter or other libs
- Do not add explicit React imports — JSX transformer handles it automatically
