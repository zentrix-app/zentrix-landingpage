# Zentrix Landing Page

The official landing page for **Zentrix** — the transparent, on-chain rebate trading platform standardizing broker-to-wallet cashbacks without intermediaries.

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Cloudflare](https://img.shields.io/badge/Deploy-Cloudflare_Workers-F38020?logo=cloudflare)](https://developers.cloudflare.com/workers/)
[![pnpm](https://img.shields.io/badge/pnpm-9-orange?logo=pnpm)](https://pnpm.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)](https://www.typescriptlang.org/)

---

## ⚡ Features

- **On-chain Transparency**: Verifiable smart contract rebate execution without hidden broker spreads or manual reconciliations.
- **Multi-Broker Hub**: Unified showcase and dashboard for major trading platforms (MT4/MT5).
- **Instant Settlement**: Direct-to-wallet BEP20 payout model with low latency and minimal gas costs.
- **Waitlist Registration**: Built-in BFF route (`/api/subscribers/register`) forwarding validated emails to `zentrix-noti`.
- **Edge-First Performance**: Built for Cloudflare Workers using OpenNext for near-zero TTFB globally.
- **Internationalization (i18n)**: Multi-locale support configured for English and Vietnamese.

---

## 🔄 Architecture & Operational Flows

### 1. Waitlist / Subscriber Registration Flow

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

### 2. OpenNext Cloudflare Build & Deploy Flow

```mermaid
flowchart LR
    Src["Next.js 16 App + messages/{en,vi}.json"] --> Build["opennextjs-cloudflare build"]
    Build --> Bundle["Edge Worker + Static Assets\n(wrangler.jsonc)"]
    Bundle --> Preview["preview / preview:staging"]
    Bundle --> Deploy["deploy:staging / deploy:prod\n(Cloudflare Workers)"]
```

---

## 🛠 Tech Stack

| Layer                 | Technology                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------- |
| **Framework**         | [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/)              |
| **Styling**           | [Tailwind CSS v4](https://tailwindcss.com/), `@base-ui/react`, `lucide-react`               |
| **Edge Deployment**   | [`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare), Cloudflare Workers / Assets |
| **Tooling & Quality** | `pnpm`, TypeScript 5, ESLint 9, Prettier, Husky, Storybook 8                                |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `>= 22.x`
- **Package Manager**: `pnpm >= 9.x`

### 1. Clone & Install

```bash
git clone https://github.com/zentrix-app/zentrix-landingpage.git
cd zentrix-landingpage
pnpm install
```

### 2. Local Development

Run the Next.js local development server:

```bash
pnpm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the application.

---

## ☁️ Cloudflare Deployment

The application compiles via **OpenNext for Cloudflare** to run as an edge worker with static asset bindings.

```bash
# Generate Cloudflare environment types
pnpm run cf-typegen

# Build and preview locally with Wrangler / Cloudflare runtime
pnpm run preview

# Build and deploy directly to Cloudflare Workers
pnpm run deploy
```

---

## 📜 Available Scripts

| Command                           | Description                                                  |
| --------------------------------- | ------------------------------------------------------------ |
| `pnpm run dev`                    | Starts local Next.js dev server at `localhost:3000`          |
| `pnpm run build`                  | Builds standard Next.js production bundle                    |
| `pnpm run start`                  | Starts standard Node production server                       |
| `pnpm run preview`                | Builds and previews worker locally using OpenNext + Wrangler |
| `pnpm run preview:staging`        | Builds and previews staging worker locally                   |
| `pnpm run deploy` / `deploy:prod` | Builds and deploys production bundle to Cloudflare Workers   |
| `pnpm run deploy:staging`         | Builds and deploys staging bundle to Cloudflare Workers      |
| `pnpm run upload`                 | Uploads OpenNext bundle via Wrangler                         |
| `pnpm run cf-typegen`             | Generates `cloudflare-env.d.ts` bindings                     |
| `pnpm run lint`                   | Runs ESLint analysis across codebase                         |
| `pnpm run storybook`              | Starts Storybook component dev server on port `6006`         |
| `pnpm run build-storybook`        | Exports static Storybook documentation build                 |

## ⚙️ Environment Variables

| Variable        | Description                                                                                     |
| --------------- | ----------------------------------------------------------------------------------------------- |
| `NOTI_API_BASE` | Base URL for `zentrix-noti` API (e.g. `https://<host>/api`) used by `/api/subscribers/register` |

## 🔁 CI/CD Workflows

- `.github/workflows/deploy-cloudflare.yml`: Automated Cloudflare Workers build & deploy pipeline.
- `.github/workflows/merge-forward-feat.yml`: Automated merge-forward workflow.

---

## 🌿 Contribution & Workflow

1. Create a dedicated feature branch from `master`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. Commit your changes adhering to conventional commits.
3. Pre-commit hooks (`husky` + `lint-staged`) automatically format staged files via Prettier.
4. Ensure all linters pass before opening a Pull Request.
