# GMU VSA Culture Show 2023 — *Grown UP: Ký Ức Vĩnh Cửu*

A retrospective archive site for the George Mason Vietnamese Student Association's 2023 Culture Show, performed April 1, 2023 at W.T. Woodson High School. The site catalogs the show's scenes and performances, deep-linking each one into timestamps of the full-show YouTube recording so visitors can jump straight to any moment.

**Live:** [gmuvsa-cc-2023.vercel.app](https://gmuvsa-cc-2023.vercel.app)

## Stack

- **Next.js 16 (App Router)** + **React 19** + **TypeScript**
- **Tailwind v4** for styling
- **Framer Motion** for transitions, **Lucide** for icons
- **Vercel Analytics** + **Speed Insights**
- Deployed on **Vercel**

Content lives in [src/lib/show-config.ts](src/lib/show-config.ts) — scenes, performances, credits, schedule, sponsors. Edit there and the site updates.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run start` — run the production build
- `npm run lint` — ESLint

## Deployment

Pushes to `main` auto-deploy to production via Vercel. Other branches get ephemeral preview URLs.
