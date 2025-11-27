# CashKaro Pro (Advanced React Project)

An advanced React + TypeScript app simulating a cashback platform: offers discovery, affiliate link builder, wallet and order tracking, referral leaderboard, and admin analytics — tailored to showcase product thinking and engineering skills for a CashKaro internship.

## Highlights
- React 18 + Vite + TypeScript
- UI: MUI, Charts: Recharts
- Data: React Query
- State: Local (Query) + lightweight store (future: Redux Toolkit/Zustand)
- Mock API: MirageJS (zero backend required)
- Routing: React Router
- Testing: Vitest + RTL (scaffolded)
- PWA-ready via Vite (can be added)

## Features
- Offers Explorer with filters and cashback %
- Wallet with pending/confirmed/withdrawn and order list
- Affiliate Link Builder with UTM + aff_id generator
- Referral Leaderboard with earnings
- Admin Analytics (clicks vs conversions line charts)

## Quick Start

```bash
# From project root
cd cashkaro-pro
npm install
npm run dev
```
Open http://localhost:5173

## Scripts
- `npm run dev` – start Vite dev server
- `npm run build` – typecheck + build
- `npm run preview` – preview build
- `npm run test` – run unit tests
- `npm run lint` – eslint
- `npm run format` – prettier

## Structure
```
src/
  App.tsx           # routes + layout
  main.tsx          # app bootstrap + QueryClient + Router
  mock/server.ts    # MirageJS API
  pages/
    HomePage.tsx
    OffersPage.tsx
    WalletPage.tsx
    LinkBuilderPage.tsx
    ReferralPage.tsx
    AdminPage.tsx
```

## Roadmap (Extensions)
- Auth (Firebase or Clerk) and profile
- Offer detail with deep links and click tracking
- Admin: A/B tests for titles/creative CTR
- Wallet: withdraw flow and payment methods
- Browser extension POC for affiliate auto-tagging
- PWA + offline caching of offers

## Why This Project
- Mirrors core CashKaro surfaces (offers, cashback wallet, referrals, analytics)
- Demonstrates end-to-end product thinking, DX, and code quality
- No backend dependency — interviewers can run instantly

---
Made with ❤️ in React.
