# TradePilot Journal MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a local Next.js MVP of TradePilot Journal with dark fintech UI, mock data, domain calculations, Prisma schema, Auth.js scaffold, and the main V1 modules.

**Architecture:** Use a Next.js App Router project at the repository root. Keep business calculations in `src/lib/domain`, seed data in `src/lib/mock-data.ts`, dashboard pages in `src/app/(dashboard)`, auth pages in `src/app/(auth)`, and shared UI/layout in `src/components`.

**Tech Stack:** Next.js, TypeScript, Tailwind CSS, DaisyUI, lucide-react, Recharts, Prisma, Auth.js, Zod, Vitest.

---

## File Structure

- Create `package.json`, `tsconfig.json`, `next.config.mjs`, `postcss.config.mjs`, `tailwind.config.ts`, `vitest.config.ts`, `.env.example`, `.gitignore`.
- Create `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`.
- Create `src/app/(auth)/sign-in/page.tsx` and `src/app/(auth)/sign-up/page.tsx`.
- Create `src/app/(dashboard)/layout.tsx` plus `dashboard`, `journal`, `prop-firms`, `plan`, `reports`, `calendar`, `connections` pages.
- Create `src/components/layout/app-shell.tsx`, `src/components/layout/sidebar.tsx`, `src/components/layout/topbar.tsx`.
- Create shared components in `src/components/ui`.
- Create domain files and tests in `src/lib/domain`.
- Create `src/lib/mock-data.ts`, `src/lib/format.ts`, `src/lib/schemas.ts`, `src/lib/auth.ts`, `src/lib/prisma.ts`.
- Create `src/types/trading.ts`.
- Create `prisma/schema.prisma`.

## Task 1: Project Foundation

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.mjs`
- Create: `postcss.config.mjs`
- Create: `tailwind.config.ts`
- Create: `vitest.config.ts`
- Create: `.env.example`
- Create: `.gitignore`
- Create: `src/app/layout.tsx`
- Create: `src/app/globals.css`
- Create: `src/app/page.tsx`

- [ ] Create the Next.js TypeScript project files manually because the folder already contains project notes and maquettes.
- [ ] Install dependencies with `npm install`.
- [ ] Run `npm run typecheck` and expect TypeScript to compile.

## Task 2: Domain Types And Tests

**Files:**
- Create: `src/types/trading.ts`
- Create: `src/lib/domain/account.test.ts`
- Create: `src/lib/domain/trade.test.ts`
- Create: `src/lib/domain/plan.test.ts`

- [ ] Write failing tests for account safety, target progress, remaining loss limits, RR calculations, trade result, risk amount, and trading permission reasons.
- [ ] Run `npm test -- --run` and verify the tests fail because the domain functions are missing.

## Task 3: Domain Implementation

**Files:**
- Create: `src/lib/domain/account.ts`
- Create: `src/lib/domain/trade.ts`
- Create: `src/lib/domain/plan.ts`

- [ ] Implement the minimum domain functions needed by the tests.
- [ ] Run `npm test -- --run` and expect all domain tests to pass.

## Task 4: Data, Validation, Prisma, And Auth Scaffold

**Files:**
- Create: `src/lib/mock-data.ts`
- Create: `src/lib/format.ts`
- Create: `src/lib/schemas.ts`
- Create: `src/lib/prisma.ts`
- Create: `src/lib/auth.ts`
- Create: `prisma/schema.prisma`

- [ ] Add mock accounts, trades, strategies, equity curve, calendar events, report data, and trading plan data.
- [ ] Add Zod schemas for account, trade, and trading plan inputs.
- [ ] Add Prisma schema models: `User`, `TradingAccount`, `Trade`, `TradingPlan`, `ChecklistItem`, `Strategy`, `WeeklyReport`.
- [ ] Add Auth.js credentials scaffold with a development-only demo user path.
- [ ] Run `npm run typecheck`.

## Task 5: Layout And Shared UI

**Files:**
- Create: `src/components/layout/app-shell.tsx`
- Create: `src/components/layout/sidebar.tsx`
- Create: `src/components/layout/topbar.tsx`
- Create: `src/components/ui/stat-card.tsx`
- Create: `src/components/ui/status-badge.tsx`
- Create: `src/components/ui/chart-card.tsx`
- Create: `src/components/ui/data-table.tsx`
- Create: `src/components/ui/page-title.tsx`
- Modify: `src/app/(dashboard)/layout.tsx`

- [ ] Build the fixed sidebar, topbar, reusable cards, chart wrapper, status badge, and table styles.
- [ ] Match the dark premium mockups with Tailwind and DaisyUI theme tokens.
- [ ] Run `npm run typecheck`.

## Task 6: Core Pages

**Files:**
- Create: `src/app/(dashboard)/dashboard/page.tsx`
- Create: `src/app/(dashboard)/journal/page.tsx`
- Create: `src/app/(dashboard)/prop-firms/page.tsx`
- Create: `src/app/(dashboard)/plan/page.tsx`

- [ ] Build the Dashboard with metrics, equity chart, strategy/session charts, win/loss donut, rules panel, discipline panel, calendar mini-list, and latest trades.
- [ ] Build the Journal with filters, metric cards, trade table, distribution chart, daily performance chart, and heatmap-style panel.
- [ ] Build Prop Firms with account cards, account detail, account rules, status, information panel, capital chart, and latest trades.
- [ ] Build Plan de trading with discipline decision, rule cards, routine, checklist, improvement alerts, and summary strip.
- [ ] Run `npm run typecheck`.

## Task 7: Secondary Pages And Auth Pages

**Files:**
- Create: `src/app/(dashboard)/reports/page.tsx`
- Create: `src/app/(dashboard)/calendar/page.tsx`
- Create: `src/app/(dashboard)/connections/page.tsx`
- Create: `src/app/(auth)/sign-in/page.tsx`
- Create: `src/app/(auth)/sign-up/page.tsx`

- [ ] Build Reports with mock analytics and chart panels.
- [ ] Build Calendar with mock economic events and filters.
- [ ] Build Connections as non-automated UI showing integrations as visual cards only.
- [ ] Build Sign in and Sign up screens matching the auth maquette.
- [ ] Run `npm run typecheck`.

## Task 8: Verification

**Files:**
- Modify only files needed to fix verification issues.

- [ ] Run `npm test -- --run`.
- [ ] Run `npm run typecheck`.
- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
- [ ] Start the dev server with `npm run dev`.
- [ ] Open the local app in the browser and visually verify dashboard, journal, prop firms, plan, reports, calendar, connections, sign-in, and sign-up routes.
