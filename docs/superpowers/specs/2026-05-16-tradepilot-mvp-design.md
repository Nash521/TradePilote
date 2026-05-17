# TradePilot Journal MVP Design

## Goal

Build the first functional version of TradePilot Journal: a dark fintech cockpit for prop firm traders to manage accounts, record trades, inspect performance, and check whether trading is allowed today.

## Scope

The MVP includes:

- Authentication-ready app structure with Auth.js.
- Prisma schema prepared for Supabase PostgreSQL.
- Prop firm account management UI and domain calculations.
- Trading journal UI and domain calculations.
- Dashboard with financial metrics and responsive charts.
- Trading plan page with risk rules, checklist, and discipline status.
- Secondary MVP pages for Calendar, Reports, and Connections, matching the navigation and visual language without external integrations.

The MVP does not include TradingView webhooks, MT5 automation, CSV import workflow, payments, AI recommendations, mobile apps, or automated order execution.

## Recommended Architecture

Use Next.js with the App Router, TypeScript, Tailwind CSS, DaisyUI, Prisma, Auth.js, lucide-react, Recharts, and Zod. Next.js keeps React pages, Node-compatible API routes, authentication, and Vercel deployment in one structure. Data access is centralized through Prisma-ready modules, while the first visual pass uses seeded mock data so the dashboard is useful before Supabase credentials are connected.

The app uses a protected dashboard shell:

- `app/(auth)` for sign-in and sign-up screens.
- `app/(dashboard)` for the main cockpit pages.
- `components/layout` for sidebar, top header, and page shell.
- `components/ui` for reusable cards, badges, tables, modals, empty states, and chart containers.
- `lib/domain` for risk, account, trade, and dashboard calculations.
- `lib/mock-data` for seed data used by the UI during MVP development.
- `prisma/schema.prisma` for the production data model.

## Visual Direction

The visual system follows the provided mockups:

- Dark navy and near-black app background.
- Purple as brand and primary action color.
- Green for safe/profit states.
- Red for danger/loss states.
- Orange for attention states.
- Dense dashboard layout with fixed left sidebar and global account header.
- Compact cards, tables, badges, tabs, buttons, charts, and forms.

The sidebar includes Dashboard, Journal, Prop Firms, Calendar, Plan de trading, Rapports, and Connexions. The top header shows the selected account, phase, current capital, 24h variation or PnL, account status, and selected period.

## Core Data Model

Prisma models:

- `User`
- `TradingAccount`
- `Trade`
- `TradingPlan`
- `ChecklistItem`
- `Strategy`
- `WeeklyReport`

Each business record belongs to a user. Trades belong to a trading account and may belong to a strategy. Checklist items belong to a trading plan.

## Domain Rules

Account calculations:

- Current capital can be entered manually in the MVP.
- Profit target progress is based on current capital minus initial capital.
- Daily loss remaining and max loss remaining are derived from configured limits.
- Status is `SAFE`, `ATTENTION`, or `DANGER` based on proximity to loss limits.

Trade calculations:

- Planned RR is based on entry, stop loss, and take profit.
- Real RR is based on entry, stop loss, and exit price.
- Result is `WIN`, `LOSS`, or `BREAKEVEN` from PnL.
- Risk amount is based on account capital and risk percent.

Trading plan calculations:

- Trading is allowed when daily risk, weekly loss, consecutive loss limits, minimum RR, allowed session, and allowed symbol rules are respected.
- The UI must show the reason when trading is blocked.

## Pages

Dashboard:

- Metric cards for capital, PnL, winrate, profit factor, drawdown, and average risk.
- Equity curve, strategy performance, session performance, win/loss donut, and latest trades.

Journal:

- Trade table with filters.
- Add/edit/delete trade flows can be UI-first with local mock state for the MVP.
- Summary cards and charts mirror the mockup.

Prop Firms:

- Account cards, account detail, rules panel, account status, and recent trades.
- Create/edit/delete account flows can be UI-first with local mock state for the MVP.

Plan de trading:

- Discipline decision block.
- Strategy summary, risk rules, execution routine, checklist, and improvement alerts.

Auth:

- Sign-in and sign-up pages styled after the provided authentication mockup.
- Auth.js credentials configuration is scaffolded for MVP development.

Calendar, Reports, Connexions:

- Present in navigation and visually consistent.
- Reports can show mock analytics.
- Calendar and Connexions remain non-automated for V1.

## Validation And Testing

Use Vitest for pure domain functions. Tests should cover account status, account progress, trade RR/result calculations, and trading permission rules before implementing the functions.

Use Zod schemas for account, trade, and trading plan form/API validation. UI smoke verification should run through the local dev server after implementation.

## Environment

Create `.env.example` with:

- `DATABASE_URL`
- `DIRECT_URL`
- `AUTH_SECRET`
- `AUTH_URL`
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` documented as empty optional values for future OAuth setup.

The app must run locally with mock data even when Supabase credentials are not configured.

## Success Criteria

The V1 is successful when a user can run the app locally and see a complete TradePilot cockpit where they can:

- Navigate through the main modules.
- View and understand prop firm account safety.
- Inspect trades and performance metrics.
- Review their trading plan and discipline status.
- See realistic dark premium UI matching the supplied mockups.
