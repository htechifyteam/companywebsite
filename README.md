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

## Contact form email

The contact form sends submissions through the Vercel serverless function at `/api/contact` and Resend. It does not open an email application.

1. In Resend, verify a domain you control and create an API key.
2. In Vercel, open **Project Settings → Environment Variables** and set:
   - `RESEND_API_KEY` to the Resend API key.
   - `RESEND_FROM_EMAIL` to a sender address on the domain you verified in Resend, in the provider's accepted `Name <address@your-verified-domain>` format. Use your actual verified sender; no sender address is assumed by this project.
3. Apply the variables to the Production environment (and Preview if needed), then redeploy.

The recipient is configured as `htechifyteam@gmail.com`. Keep both values server-side: do not prefix them with `VITE_` or commit real values. `.env.example` lists the required names. For local serverless testing, put real values in a gitignored root `.env.local` file and run `npx vercel dev`; Vite's `npm run dev` alone does not run Vercel API functions.

The API validates and escapes submitted content, uses a honeypot, and applies a basic per-IP limit of five requests per 15 minutes per warm function instance. For a high-volume deployment, add a shared rate-limit store or Vercel Firewall rule to enforce limits across instances.

## Run and check locally

```bash
npm ci
npm run dev
npm run typecheck
npm run test:api
npm run build
```

The production build is written to `dist/`.
