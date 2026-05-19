"use client";

import { Scale, Shield, Star, Target, TrendingDown, TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Brush,
  Cell,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import {
  activeAccount,
  dashboardMetrics,
  economicCalendar,
  equityCurve
} from "@/lib/mock-data";
import { formatCurrency, formatSignedCurrency } from "@/lib/format";
import { getDashboardMetricVisual, type DashboardMetricIcon } from "@/lib/dashboard-metric-visuals";

const metricIcons: Record<DashboardMetricIcon, typeof Target> = {
  target: Target,
  scale: Scale,
  "trending-down": TrendingDown,
  "trending-up": TrendingUp,
  shield: Shield
};

const closedTradeFeed = [
  {
    symbol: "EURNZD",
    direction: "SELL",
    setup: "Breakout",
    period: "Thursday, 25th Aug 2022 - Friday, 26th Aug 2022",
    rr: -1.01,
    change: -1.04,
    pnl: -188.21
  },
  {
    symbol: "MSFT",
    direction: "BUY",
    setup: "Pattern Play",
    period: "Wednesday, 10th Aug 2022 - Friday, 12th Aug 2022",
    rr: 2.54,
    change: 2.69,
    pnl: 472.15
  },
  {
    symbol: "AAPL",
    direction: "SELL",
    setup: "Power Move",
    period: "Friday, 5th Aug 2022 - Sunday, 7th Aug 2022",
    rr: -1,
    change: -1.03,
    pnl: -182.64
  },
  {
    symbol: "GBPUSD",
    direction: "BUY",
    setup: "Breakout",
    period: "Tuesday, 26th Jul 2022 - Thursday, 21st Jul 2022",
    rr: 4.11,
    change: 3.99,
    pnl: 714.43
  }
];

const monthlyStats = [
  {
    year: "2022",
    months: {
      Jan: { rr: -0.94, profit: -150.54, strikeRate: 25 },
      Feb: { rr: 7.51, profit: 1175.1, strikeRate: 83.33 },
      Mar: { rr: 3.72, profit: 580.14, strikeRate: 50 },
      Apr: { rr: -0.36, profit: -79.23, strikeRate: 25 },
      May: { rr: 3.46, profit: 581.32, strikeRate: 75 },
      Jun: { rr: 3.1, profit: 548.99, strikeRate: 80 },
      Jul: { rr: 0.08, profit: -20.41, strikeRate: 20 },
      Aug: { rr: 0.52, profit: 101.3, strikeRate: 33.33 },
      Total: { rr: 17.1, profit: 2736.67, strikeRate: 51.28 }
    }
  },
  {
    year: "2021",
    months: {
      Jan: { rr: 0.66, profit: 62.62, strikeRate: 50 },
      Feb: { rr: 4.73, profit: 458.25, strikeRate: 33.33 },
      Mar: { rr: 1.12, profit: 116.38, strikeRate: 50 },
      Apr: { rr: 4.2, profit: 452.83, strikeRate: 75 },
      May: { rr: 2.42, profit: 270.4, strikeRate: 50 },
      Jun: { rr: 8.82, profit: 985.35, strikeRate: 100 },
      Jul: { rr: -2.42, profit: -301.29, strikeRate: 25 },
      Aug: { rr: 6.86, profit: 856.26, strikeRate: 75 },
      Sep: { rr: 0.47, profit: 65.95, strikeRate: 33.33 },
      Oct: { rr: 11.33, profit: 1569.94, strikeRate: 100 },
      Nov: { rr: 1.34, profit: 186.04, strikeRate: 50 },
      Dec: { rr: 2.6, profit: 373.55, strikeRate: 50 },
      Total: { rr: 42.12, profit: 5096.28, strikeRate: 59.18 }
    }
  }
];

const monthlyColumns = ["Year", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Total"];

const rewardRiskSeries = [
  { label: "Jul 21", value: 6.8, symbol: "EURUSD", pnl: 612.45 },
  { label: "Aug 21", value: 0.35, symbol: "NAS100", pnl: 94.2 },
  { label: "Sep 21", value: 11.25, symbol: "XAUUSD", pnl: 1240.8 },
  { label: "Oct 21", value: 1.22, symbol: "GBPUSD", pnl: 356.8 },
  { label: "Nov 21", value: 2.55, symbol: "US30", pnl: 284.15 },
  { label: "Dec 21", value: -1.05, symbol: "AAPL", pnl: -182.64 },
  { label: "Jan 22", value: 7.45, symbol: "MSFT", pnl: 714.43 },
  { label: "Feb 22", value: 3.62, symbol: "EURNZD", pnl: 472.15 },
  { label: "Mar 22", value: -0.42, symbol: "USDCAD", pnl: -75.8 },
  { label: "Apr 22", value: 3.35, symbol: "EURUSD", pnl: 318.3 },
  { label: "May 22", value: 2.98, symbol: "GBPUSD", pnl: 286.7 },
  { label: "Jun 22", value: 0.08, symbol: "NAS100", pnl: 12.4 },
  { label: "Jul 22", value: 0.52, symbol: "XAUUSD", pnl: 58.9 }
];

export default function DashboardPage() {
  const rewardRiskData = rewardRiskSeries;

  return (
    <div className="space-y-4 text-white">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {dashboardMetrics.map((metric) => {
          const visual = getDashboardMetricVisual(metric.label);
          const Icon = metricIcons[visual.icon];

          return (
            <article className="tradepilot-card rounded-md p-4" key={metric.label}>
              <div className="mb-4 flex items-start gap-3">
                <div className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-white/5 shadow-[0_0_20px_rgba(139,61,255,0.25)]">
                  <Icon className={visual.iconClassName} size={22} />
                </div>
                <div className="min-w-0">
                  <p className="muted-label">{metric.label}</p>
                  <p className="mt-2 text-2xl font-bold">{metric.value}</p>
                </div>
              </div>
              <div className="mt-4 h-10">
                <ResponsiveContainer height="100%" width="100%">
                  <AreaChart data={equityCurve.slice(-12)}>
                    <Area dataKey="equity" fill={visual.fill} stroke={visual.stroke} strokeWidth={2} type="monotone" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-3 text-xs text-violet-100/70">
                {metric.detail} <span className="ml-2 text-gain">{metric.trend}</span>
              </p>
            </article>
          );
        })}
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-[1.35fr_0.95fr]">
        <div className="space-y-4">
        <article className="tradepilot-card self-start rounded-md bg-[#101418] p-5">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-lg font-bold">Evolution du capital</p>
              <p className="mt-2 text-2xl font-black text-sky-300">
                {formatCurrency(activeAccount.currentCapital)}
                <span className="ml-3 text-sm font-semibold text-gain">+8.77%</span>
              </p>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer height="100%" width="100%">
              <AreaChart data={equityCurve} margin={{ top: 8, right: 12, bottom: 48, left: 4 }}>
                <defs>
                  <linearGradient id="capitalBlueFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#1d8cff" stopOpacity={0.72} />
                    <stop offset="95%" stopColor="#0b1a2f" stopOpacity={0.08} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#ffffff14" vertical={false} />
                <XAxis dataKey="label" height={28} stroke="#ffffff66" tickLine={false} tickMargin={8} />
                <YAxis
                  domain={["dataMin - 1000", "dataMax + 1000"]}
                  stroke="#ffffff66"
                  tickFormatter={(value) => formatCurrency(Number(value))}
                  tickLine={false}
                  width={82}
                />
                <Tooltip
                  contentStyle={{ background: "#111820", border: "1px solid #2c3d56", color: "#fff" }}
                  formatter={(value) => [formatCurrency(Number(value)), "Capital"]}
                />
                <Area dataKey="equity" fill="url(#capitalBlueFill)" stroke="#4aa3ff" strokeWidth={3} type="monotone" />
                <Brush
                  dataKey="label"
                  endIndex={equityCurve.length - 1}
                  fill="#101923"
                  height={34}
                  startIndex={8}
                  stroke="#8fbfff"
                  travellerWidth={6}
                  y={246}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>
        <RewardRiskChart data={rewardRiskData} />
        </div>

        <div className="space-y-4">
          <TradeActivityPanel />
          <EconomicCalendarPanel />
        </div>
      </div>

      <MonthlyStatsTable />
    </div>
  );
}

function RewardRiskChart({
  data
}: {
  data: Array<{
    label: string;
    value: number;
    symbol: string;
    pnl: number;
  }>;
}) {
  return (
    <article className="tradepilot-card rounded-md bg-[#101418] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-lg font-bold">Reward:Risk</p>
      </div>
      <div className="h-80">
        <ResponsiveContainer height="100%" width="100%">
          <BarChart barCategoryGap="18%" data={data} margin={{ top: 8, right: 12, bottom: 58, left: 4 }}>
            <defs>
              <linearGradient id="rewardPositiveFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#2fffc0" stopOpacity={0.98} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.86} />
              </linearGradient>
              <linearGradient id="rewardNegativeFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#ff6bc8" stopOpacity={0.98} />
                <stop offset="95%" stopColor="#db2777" stopOpacity={0.86} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#ffffff14" vertical={false} />
            <XAxis dataKey="label" stroke="#ffffff66" tickLine={false} tickMargin={8} />
            <YAxis
              stroke="#ffffff66"
              tickLine={false}
              tickFormatter={(value) => `${Number(value).toFixed(0)} R:R`}
              width={48}
            />
            <ReferenceLine stroke="#ffffff50" y={0} />
            <Tooltip
              contentStyle={{ background: "#111820", border: "1px solid #2c3d56", color: "#fff" }}
              formatter={(value, _name, item) => [
                `${Number(value).toFixed(2)} R:R (${formatSignedCurrency(item.payload.pnl)})`,
                item.payload.symbol
              ]}
            />
            <Bar barSize={14} dataKey="value" radius={[2, 2, 0, 0]}>
              {data.map((entry) => (
                <Cell
                  fill={entry.value >= 0 ? "url(#rewardPositiveFill)" : "url(#rewardNegativeFill)"}
                  key={`${entry.symbol}-${entry.label}`}
                />
              ))}
            </Bar>
            <Brush
              dataKey="label"
              endIndex={data.length - 1}
              fill="#101923"
              height={34}
              startIndex={0}
              stroke="#8fbfff"
              travellerWidth={6}
              y={246}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex items-center justify-center gap-5 text-sm text-violet-100/80">
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-6 rounded bg-[#2fffc0]" />
          RR
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-6 bg-white/70" />
          Total RR
        </span>
      </div>
    </article>
  );
}

function MonthlyStatsTable() {
  return (
    <article className="tradepilot-card overflow-hidden rounded-md">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <p className="font-semibold">Monthly Stats</p>
        <div className="flex overflow-hidden rounded border border-white/10 text-xs font-bold uppercase">
          {["R:R", "Net %", "Profit", "Strike Rate"].map((tab) => (
            <span
              className={tab === "R:R" ? "bg-sky-500/20 px-3 py-2 text-sky-300" : "bg-black/10 px-3 py-2 text-sky-400"}
              key={tab}
            >
              {tab}
            </span>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1180px] table-fixed border-collapse text-center text-sm">
          <thead>
            <tr className="bg-black/20 text-violet-100/70">
              {monthlyColumns.map((column) => (
                <th className="px-3 py-2 font-semibold" key={column}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {monthlyStats.map((row) => (
              <tr className="border-t border-white/5" key={row.year}>
                <th className="bg-black/20 px-3 py-4 text-left text-base font-bold">{row.year}</th>
                {monthlyColumns.slice(1).map((month) => {
                  const stat = row.months[month as keyof typeof row.months];

                  return (
                    <td className="border-l border-white/[0.03] px-3 py-3 align-middle" key={`${row.year}-${month}`}>
                      {stat ? <MonthlyStatCell stat={stat} /> : <span className="text-violet-100/20">-</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}

function MonthlyStatCell({ stat }: { stat: { rr: number; profit: number; strikeRate: number } }) {
  const tone = stat.rr >= 0 ? "text-gain" : "text-loss";

  return (
    <div className="space-y-1">
      <p className={tone}>
        {formatSignedNumber(stat.rr)} <span className="text-[10px] text-violet-100/60">R:R</span>
      </p>
      <p className={stat.profit >= 0 ? "text-gain" : "text-loss"}>{formatSignedCurrency(stat.profit)}</p>
      <p className="text-white">{stat.strikeRate.toFixed(2)}%</p>
    </div>
  );
}

function EconomicCalendarPanel() {
  return (
    <article className="tradepilot-card min-h-[220px] rounded-md p-6">
      <p className="mb-5 text-sm font-bold uppercase text-white">Calendrier economique</p>
      <div className="space-y-3">
        {economicCalendar.map((item) => (
          <div
            className="grid grid-cols-[3.5rem_2.25rem_3.5rem_5rem_minmax(0,1fr)_4.5rem] items-center gap-3 text-sm"
            key={`${item.time}-${item.event}`}
          >
            <span className="whitespace-nowrap text-violet-100/70">{item.time}</span>
            <span className="whitespace-nowrap text-center text-xs font-bold text-white">{getCurrencyFlag(item.currency)}</span>
            <span className="whitespace-nowrap text-violet-100/85">{item.currency}</span>
            <ImpactStars impact={item.impact} />
            <span className="truncate text-violet-100/90">{item.event}</span>
            <span className="justify-self-end whitespace-nowrap text-violet-100/60">{item.eta}</span>
          </div>
        ))}
      </div>
      <button className="mt-5 rounded bg-brand/45 px-4 py-3 text-sm font-bold text-white transition hover:bg-brand/60">
        Voir le calendrier complet
      </button>
    </article>
  );
}

function getCurrencyFlag(currency: string) {
  const flags: Record<string, string> = {
    USD: "US",
    EUR: "EU",
    GBP: "GB",
    JPY: "JP"
  };

  return flags[currency] ?? "--";
}

function ImpactStars({ impact }: { impact: number }) {
  const displayedImpact = Math.min(3, Math.max(0, impact));

  return (
    <span aria-label={`Impact ${displayedImpact} sur 3`} className="flex items-center gap-0.5">
      {Array.from({ length: 3 }, (_, index) => (
        <Star
          className={index < displayedImpact ? "text-pink-400" : "text-violet-100/25"}
          fill="currentColor"
          key={index}
          size={16}
        />
      ))}
    </span>
  );
}

function TradeActivityPanel() {
  return (
    <article className="tradepilot-card overflow-hidden rounded-md">
      <div className="flex border-b border-white/10 bg-black/10 px-5 pt-4">
        <button className="mr-8 border-b-2 border-transparent pb-3 text-sm font-bold uppercase tracking-widest text-violet-100/55">
          Open
        </button>
        <button className="border-b-2 border-sky-400 pb-3 text-sm font-bold uppercase tracking-widest text-sky-400">
          Closed
        </button>
      </div>
      <div className="divide-y divide-white/10">
        {closedTradeFeed.map((trade) => (
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 px-5 py-3" key={`${trade.symbol}-${trade.period}`}>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="truncate text-lg font-semibold leading-tight">{trade.symbol}</p>
                <span
                  className={
                    trade.direction === "BUY"
                      ? "rounded-full bg-gain/15 px-2 py-0.5 text-[10px] font-bold text-gain"
                      : "rounded-full bg-loss/15 px-2 py-0.5 text-[10px] font-bold text-loss"
                  }
                >
                  {trade.direction === "BUY" ? "LONG" : "SHORT"}
                </span>
              </div>
              <p className="mt-1 truncate text-sm text-violet-100/75">{trade.setup}</p>
              <p className="mt-1 truncate text-[11px] italic text-violet-100/65">{trade.period}</p>
            </div>
            <div className={trade.pnl >= 0 ? "text-right text-gain" : "text-right text-loss"}>
              <p className="text-lg leading-tight">
                {formatSignedNumber(trade.rr)} <span className="text-xs text-violet-100/65">R:R</span>
              </p>
              <p className="mt-1 text-sm">
                {formatSignedNumber(trade.change)} <span className="text-xs text-violet-100/65">%</span>
              </p>
              <p className="mt-1 text-sm">{formatSignedCurrency(trade.pnl)}</p>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

function formatSignedNumber(value: number) {
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}`;
}

