# Gawa Solutions — Portfolio Site

Marketing and lead-generation site for Gawa Solutions. Two pages: a landing page (`/`)
and a project-inquiry form (`/contact`).

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · pnpm

## Local development

```bash
pnpm install
cp .env.example .env.local   # fill in the SMTP values
pnpm dev
```

Open http://localhost:3000.

| Command | Purpose |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm build` | Production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | ESLint |

## Environment variables

All are set in Vercel under **Settings → Environment Variables** (Production +
Preview), and locally in `.env.local`. See `.env.example`.

| Variable | Required | Notes |
|---|---|---|
| `SMTP_HOST` | yes | e.g. `smtp.gmail.com` |
| `SMTP_PORT` | no | Defaults to `587` (STARTTLS) |
| `SMTP_USER` | yes | Also used as the `From` address |
| `SMTP_PASS` | yes | Gmail requires an App Password |
| `SMTP_TO` | yes | Where new inquiries are delivered |
| `NEXT_PUBLIC_SITE_URL` | no | Only to override the auto-detected host |

Without the required SMTP values, `/api/contact` returns a 500 and logs which
variables are missing — the rest of the site still renders.

## Deploying to Vercel

1. **New Project → import** `Gawa-Developers/gawa-developer-portfolio`.
2. Framework preset **Next.js**; build command, output dir, and install command
   are all auto-detected from `pnpm-lock.yaml`. Leave them alone.
3. Add the environment variables above before the first deploy, so the contact
   form works on day one.
4. Deploy. `main` becomes the production branch; every other branch gets a
   preview URL.

### Site URL and metadata

`app/layout.tsx` derives `siteUrl` at build time:

1. `NEXT_PUBLIC_SITE_URL`, if set
2. otherwise `https://$VERCEL_PROJECT_PRODUCTION_URL` (Vercel provides this)
3. otherwise `http://localhost:3000`

This drives `metadataBase`, the canonical URL, OpenGraph tags, and the
`ProfessionalService` JSON-LD. Because Vercel repoints
`VERCEL_PROJECT_PRODUCTION_URL` at your custom domain once one is attached,
**no code change is needed when the domain goes live** — just redeploy.

### Attaching a custom domain

In Vercel: **Settings → Domains → Add**. Then, in Namecheap under
**Advanced DNS → Host Records**:

| Host | Type | Value |
|---|---|---|
| `@` | A Record | `76.76.21.21` |
| `www` | CNAME | `cname.vercel-dns.com` |

Delete Namecheap's default parking records (`CNAME www` and the `URL Redirect @`)
first, or they'll conflict. Vercel issues the TLS certificate automatically once
the records resolve. Redeploy afterwards so the metadata picks up the new host.

### Social preview image

The OG/Twitter card is generated at request time by `app/opengraph-image.tsx`
(1200×630) rather than served as a static file, so it always matches the current
brand. It fetches EB Garamond from Google Fonts and falls back to a system sans
if that fetch fails.
