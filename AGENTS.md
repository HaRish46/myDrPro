<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project notes

- Verify: `npm run lint && npx tsc --noEmit && npm run build`
- Local Node is 20.9; `tailwindcss`/`@tailwindcss/postcss` are pinned to 4.3.3 because 4.3.5+ pulls ESM-only `magic-string` that needs Node >= 20.19. Unpin after upgrading Node.
- `/login` (linked from the home navbar) looks like an official doctor portal; the correct `WISHES_PASSWORD` (env var: `.env.local` locally, Vercel project env vars in prod; unset = always rejected) redirects to `/portal`, the private birthday surprise. `/portal` redirects to `/login` without the cookie. Content lives in `lib/constants/wishes.ts`; auth in `lib/wishes/`.
- Portal sessions are one-time: sign-in sets a 60s cookie, `SessionGuard` deletes it on load via `DELETE /portal/session` (reload => login) and redirects to `/login?reason=timeout` after `PORTAL_IDLE_TIMEOUT_MS` (2 min) idle.
- SEO: `SITE_URL` comes from `NEXT_PUBLIC_SITE_URL` or Vercel's `VERCEL_PROJECT_PRODUCTION_URL`; `app/robots.ts`, `app/sitemap.ts`, JSON-LD in `components/home/structured-data.tsx`. Optional env vars `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` emit search console verification meta tags.
- `next.config.ts` allows the Devin browser preview origin (`DEV_PREVIEW_ORIGIN`, default `127.0.0.1:50660`) for dev only; without it Server Actions from the preview fail with "Invalid Server Actions request".
- After `npm install`, `package-lock.json` gets internal `npm.devsnc.com` URLs; rewrite them to `https://registry.npmjs.org/` before committing so Vercel can install.
