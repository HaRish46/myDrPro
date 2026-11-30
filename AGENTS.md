<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project notes

- Verify: `npm run lint && npx tsc --noEmit && npm run build`
- Local Node is 20.9; `tailwindcss`/`@tailwindcss/postcss` are pinned to 4.3.3 because 4.3.5+ pulls ESM-only `magic-string` that needs Node >= 20.19. Unpin after upgrading Node.
- After `npm install`, `package-lock.json` gets internal `npm.devsnc.com` URLs; rewrite them to `https://registry.npmjs.org/` before committing so Vercel can install.
