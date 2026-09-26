# Zentrix

**The Transparent Rebate Trading Platform.** Standardizes the rebate flow directly from broker to wallet. Fully on-chain, no hidden intermediaries.

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![pnpm](https://img.shields.io/badge/pnpm-9-orange?logo=pnpm)](https://pnpm.io/)

## 🚀 Core Features

- **On-chain Transparency**: Public smart contract claims.
- **Multi-Broker Hub**: Unified dashboard for MT4/MT5 accounts.
- **Instant Withdrawals**: Direct-to-wallet BEP20 flow with low fees.

## 🛠 Tech Stack

- **Framework**: Next.js 16.2 (App Router), React 19
- **Styling**: Tailwind CSS v4, shadcn/ui
- **Tooling**: pnpm, TypeScript 5, ESLint 9
  _(Note: Storybook and Framer Motion have been cleaned up/removed to optimize bundle)._

## 💻 Quick Start

```bash
pnpm install
pnpm run dev      # http://localhost:3000
pnpm run build    # Production build
```

## 🔄 Workflow

- **Branches**: Develop in `feat/*` branches.
- **Automated Sync**: `master` automatically merges into active `feat/*` branches on push.
- **Validation**: Merges trigger `lint` and `tsc` CI checks.
