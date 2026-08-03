# Lukholo Mabuto — Portfolio

React + Tailwind CSS v4 + Vite. Built as a "systems stack" — Business /
Application / Hardware layers connected by an animated trace line.

## Before you deploy

Edit `src/components/Contact.jsx` and replace the placeholder email,
LinkedIn, and GitHub links at the top of the file with your real ones.

## Local development

```bash
npm install
npm run dev
```

## Deploy to Cloudflare Pages

**Option A — Git integration (recommended)**
1. Push this project to a GitHub repo.
2. In the Cloudflare dashboard: Workers & Pages → Create → Pages → Connect to Git.
3. Select the repo. Build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Deploy. Every push to `main` redeploys automatically.

**Option B — Direct upload (no Git)**
```bash
npm install
npm run build
npx wrangler pages deploy dist
```
(Requires `npm install -g wrangler` and `wrangler login` first.)

## Custom domain

You already own `lukholo.online` — in the Pages project, go to
Custom domains → Set up a custom domain, and point it there.
