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
- **Edge-First Performance**: Built for Cloudflare Workers using OpenNext for near-zero TTFB globally.
- **Internationalization (i18n)**: Multi-locale support configured for English and Vietnamese.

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

| Command                    | Description                                                  |
| -------------------------- | ------------------------------------------------------------ |
| `pnpm run dev`             | Starts local Next.js dev server at `localhost:3000`          |
| `pnpm run build`           | Builds standard Next.js production bundle                    |
| `pnpm run preview`         | Builds and previews worker locally using OpenNext + Wrangler |
| `pnpm run deploy`          | Builds and deploys bundle directly to Cloudflare             |
| `pnpm run lint`            | Runs ESLint analysis across codebase                         |
| `pnpm run storybook`       | Starts Storybook component dev server on port `6006`         |
| `pnpm run build-storybook` | Exports static Storybook documentation build                 |

---

## 🌿 Contribution & Workflow

1. Create a dedicated feature branch from `master`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. Commit your changes adhering to conventional commits.
3. Pre-commit hooks (`husky` + `lint-staged`) automatically format staged files via Prettier.
4. Ensure all linters pass before opening a Pull Request.
