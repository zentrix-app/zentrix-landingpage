# Zentrix Landing Page

Official Next.js landing page for Zentrix. Its "Get started" buttons link to the Zentrix app, where users sign up or sign in.

## Flows

### Build and deploy

```mermaid
flowchart LR
    Src["Next.js 16 App + messages/{en,vi}.json"] --> Build["opennextjs-cloudflare build"]
    Build --> Bundle["Edge Worker + Static Assets\n(wrangler.jsonc)"]
    Bundle --> Preview["preview / preview:staging"]
    Bundle --> Deploy["deploy:staging / deploy:prod\n(Cloudflare Workers)"]
```

## Development

Requires Node.js `>=22` and pnpm `>=9`.

```bash
pnpm install
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000).

"Get started" buttons link to `NEXT_PUBLIC_APP_URL`, which defaults to `https://app.zentrix.cash`. The value is fixed at build time, so the `*:staging` scripts set it to `https://staging-app.zentrix.cash`; changing `vars` in `wrangler.jsonc` has no effect on it.

## Cloudflare Workers

Deployment uses OpenNext and Wrangler. Available commands are defined in [`package.json`](package.json):

```bash
pnpm run cf-typegen
pnpm run preview
pnpm run deploy
```

Use `preview:staging` and `deploy:staging` for staging; `deploy:prod` targets production. CI deployment is defined in [`.github/workflows/deploy-cloudflare.yml`](.github/workflows/deploy-cloudflare.yml).
