# HTechify website

Static company website built with Vite, React, and TypeScript. Vercel's GitHub integration builds and deploys the site on every push.

## Update the website

Edit the content in `src/config.ts` and the UI in `src/`. Then push your changes:

```bash
git add . && git commit -m "message" && git push
```

Vercel automatically redeploys after the push, usually in about a minute.

## Add a review/project

Edit `src/config.ts`. Add only real client reviews with the client's permission and only delivered project work. Placeholder reviews are for development preview and are excluded from production.

## Run and check locally

```bash
npm ci
npm run dev
npm run typecheck
npm run build
```

The production build is written to `dist/`.
