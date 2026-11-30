# MyDrPro

Sample [Next.js](https://nextjs.org) 16 app (App Router, React 19, Tailwind CSS v4) with a welcome page. Folder layout mirrors `myschoolops`.

## Getting Started

Requires Node.js >= 20.9.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Health check: [http://localhost:3000/api/health](http://localhost:3000/api/health).

## Production build

```bash
npm run build
npm start
```

## Deploy on Vercel

Option A — CLI:

```bash
npx vercel          # preview deployment
npx vercel --prod   # production deployment
```

Option B — Dashboard: push this folder to a Git repo, then import it at https://vercel.com/new. Vercel auto-detects Next.js; no extra config is required.

## Structure

```
app/            routes (page.tsx = welcome page, api/health = health check)
components/     ui/ (primitives), layout/, typography/, home/ (welcome page sections)
hooks/          client hooks
lib/            utils + constants
providers/      React context providers (theme)
types/          shared TypeScript types
public/         static assets
```
