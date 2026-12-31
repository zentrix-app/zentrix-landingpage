# Zentrix Landing Page

Official Next.js landing page for Zentrix. Its waitlist form calls the local `/api/subscribers/register` route, which validates and forwards registration requests to `zentrix-noti` using `NOTI_API_BASE`.

## Flows

### Waitlist registration

```mermaid
sequenceDiagram
    autonumber
    actor Visitor as Visitor (Browser)
    participant UI as LandingPageClient / Modal
    participant ClientAPI as lib/api/notiApi.ts
    participant Route as Next.js Route (/api/subscribers/register)
    participant Noti as zentrix-noti (NOTI_API_BASE)

    Visitor->>UI: Submit email address
    UI->>ClientAPI: registerSubscriber(email)
    ClientAPI->>Route: POST /api/subscribers/register
    Route->>Route: Trim, lowercase & regex validate email
    alt Missing NOTI_API_BASE / invalid email
        Route-->>ClientAPI: 400 / 500 JSON error
    else Valid request
        Route->>Noti: POST {NOTI_API_BASE}/subscribers/register
        Noti-->>Route: 201 Created or 409 Conflict
        Route-->>ClientAPI: Proxy status & JSON payload
    end
    ClientAPI-->>UI: Display confirmation or error message
```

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

Open [http://localhost:3000](http://localhost:3000). Set `NOTI_API_BASE` to the notification service base URL (including `/api`) to enable waitlist registration.

## Cloudflare Workers

Deployment uses OpenNext and Wrangler. Available commands are defined in [`package.json`](package.json):

```bash
pnpm run cf-typegen
pnpm run preview
pnpm run deploy
```

Use `preview:staging` and `deploy:staging` for staging; `deploy:prod` targets production. CI deployment is defined in [`.github/workflows/deploy-cloudflare.yml`](.github/workflows/deploy-cloudflare.yml).

## Related service

The subscriber API and its local setup are documented in the [`zentrix-noti` repository](https://github.com/zentrix-app/zentrix-noti/blob/dev/README.md).
