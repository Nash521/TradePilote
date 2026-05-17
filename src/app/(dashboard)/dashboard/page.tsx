"use client";

import { Activity, Bot, CheckCircle2 } from "lucide-react";
import {
  Area,
  AreaChart,
  Cell,
  CartesianGrid,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import {
  activeAccount,
  dashboardMetrics,
  economicCalendar,
  equityCurve,
  journalTrades
} from "@/lib/mock-data";
import { formatCurrency, formatPercent, formatSignedCurrency } from "@/lib/format";

export default function DashboardPage() {
  const latestTrades = journalTrades.slice(0, 5);
  const resultDistribution = [
    { name: "Gagnants", value: journalTrades.filter((trade) => trade.result === "WIN").length },
    { name: "Perdants", value: journalTrades.filter((trade) => trade.result === "LOSS").length },
    { name: "Break-even", value: journalTrades.filter((trade) => trade.result === "BREAKEVEN").length }
  ];
  const chartColors = ["#23e6a8", "#ff4d7d", "#8b3dff"];

  return (
    <div className="space-y-4 text-white">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {dashboardMetrics.map((metric) => (
          <article className="tradepilot-card rounded-md p-4" key={metric.label}>
            <div className="mb-4 flex items-center justify-between">
              <p className="muted-label">{metric.label}</p>
              <Activity className={metric.tone === "warning" ? "text-warning" : "text-brandSoft"} size={22} />
            </div>
            <p className="text-2xl font-bold">{metric.value}</p>
            <div className="mt-4 h-10">
              <ResponsiveContainer height="100%" width="100%">
                <AreaChart data={equityCurve.slice(-12)}>
                  <Area dataKey="equity" fill="#8b3dff55" stroke="#b95cff" strokeWidth={2} type="monotone" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-3 text-xs text-violet-100/70">
              {metric.detail} <span className="ml-2 text-gain">{metric.trend}</span>
            </p>
          </article>
        ))}
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-[1.35fr_0.95fr]">
        <article className="tradepilot-card self-start rounded-md p-5">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-lg font-bold">Évolution du capital</p>
              <p className="mt-3 text-2xl font-black text-brandSoft">
                {formatCurrency(activeAccount.currentCapital)}
                <span className="ml-3 text-sm font-semibold text-gain">+8.77%</span>
              </p>
            </div>
            <div className="flex rounded-md bg-white/5 p-1 text-xs">
              {["7J", "30J", "90J", "1Y", "Tout"].map((range) => (
                <span className={range === "30J" ? "rounded bg-brand px-3 py-2" : "px-3 py-2"} key={range}>
                  {range}
                </span>
              ))}
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer height="100%" width="100%">
              <AreaChart data={equityCurve} margin={{ top: 10, right: 8, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="equityFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#b95cff" stopOpacity={0.75} />
                    <stop offset="95%" stopColor="#8b3dff" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#ffffff12" vertical={false} />
                <XAxis dataKey="label" height={24} stroke="#c9bfff" tickLine={false} tickMargin={6} />
                <YAxis
                  orientation="right"
                  stroke="#c9bfff"
                  tickFormatter={(value) => `$${Number(value) / 1000}K`}
                  width={52}
                />
                <Tooltip contentStyle={{ background: "#11122b", border: "1px solid #ffffff22" }} />
                <Area dataKey="equity" fill="url(#equityFill)" stroke="#d86bff" strokeWidth={3} type="monotone" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <div className="space-y-4">
          <StatusPanel />
          <article className="tradepilot-card rounded-md p-5">
            <div className="flex items-center gap-3">
              <Bot className="text-brandSoft" />
              <p className="font-bold">AI weekly insight</p>
              <span className="rounded bg-brand/30 px-2 py-1 text-xs text-brandSoft">BETA</span>
            </div>
            <p className="mt-4 text-sm leading-6 text-violet-100/80">
              Excellente semaine : votre gestion du risque est solide et votre winrate progresse. Restez sélectif sur
              les entrées en fin de journée.
            </p>
          </article>
          <article className="tradepilot-card rounded-md p-5">
            <p className="mb-3 font-bold">Calendrier économique</p>
            <div className="space-y-3">
              {economicCalendar.map((item) => (
                <div className="grid grid-cols-[3rem_1fr_auto] gap-3 text-sm" key={`${item.time}-${item.event}`}>
                  <span className="text-violet-100/70">{item.time}</span>
                  <span>
                    {item.currency} · {item.event}
                  </span>
                  <span className="text-violet-100/60">{item.eta}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-3">
        <article className="tradepilot-card rounded-md p-5">
          <p className="mb-4 font-bold">Répartition win/loss</p>
          <div className="h-40">
            <ResponsiveContainer height="100%" width="100%">
              <PieChart>
                <Pie
                  cx="50%"
                  cy="48%"
                  data={resultDistribution}
                  dataKey="value"
                  innerRadius={46}
                  outerRadius={68}
                  paddingAngle={3}
                >
                  {resultDistribution.map((entry, index) => (
                    <Cell fill={chartColors[index]} key={entry.name} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "#11122b", border: "1px solid #ffffff22" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 grid gap-2 text-sm">
            {resultDistribution.map((entry, index) => (
              <div className="flex items-center justify-between" key={entry.name}>
                <span className="text-violet-100/70">{entry.name}</span>
                <span style={{ color: chartColors[index] }}>{entry.value}</span>
              </div>
            ))}
          </div>
        </article>
      </div>

      <article className="tradepilot-card overflow-hidden rounded-md">
        <div className="flex items-center justify-between border-b border-white/10 p-5">
          <p className="text-lg font-bold">Derniers trades</p>
          <p className="text-sm font-semibold text-brandSoft">Voir tout</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-xs uppercase text-violet-100/60">
              <tr>
                {["Date", "Symbole", "Type", "Lot", "Risque", "PNL", "Stratégie", "Session"].map((head) => (
                  <th className="px-5 py-3 font-medium" key={head}>
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {latestTrades.map((trade) => (
                <tr className="border-t border-white/10" key={trade.id}>
                  <td className="px-5 py-4">
                    {new Date(trade.date).toLocaleString("fr-FR", {
                      day: "2-digit",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </td>
                  <td className="px-5 py-4 font-medium">{trade.symbol}</td>
                  <td className={trade.direction === "BUY" ? "px-5 py-4 text-gain" : "px-5 py-4 text-loss"}>
                    {trade.direction}
                  </td>
                  <td className="px-5 py-4">{trade.lot}</td>
                  <td className="px-5 py-4">{formatPercent(trade.riskPercent)}</td>
                  <td className={trade.pnl >= 0 ? "px-5 py-4 text-gain" : "px-5 py-4 text-loss"}>
                    {formatSignedCurrency(trade.pnl)}
                  </td>
                  <td className="px-5 py-4">{trade.strategy}</td>
                  <td className="px-5 py-4">{trade.session}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </div>
  );
}

function StatusPanel() {
  return (
    <article className="tradepilot-card rounded-md p-5">
      <div className="mb-5 flex items-center justify-between">
        <p className="font-bold">Prop firm rules</p>
        <p className="font-black tracking-widest">FTMO</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <RuleStat label="Daily Loss restant" value={activeAccount.remainingDailyLoss} limit={activeAccount.dailyLossLimit} />
        <RuleStat label="Max Loss restant" value={activeAccount.remainingMaxLoss} limit={activeAccount.maxLossLimit} />
      </div>
      <div className="mt-5 border-t border-white/10 pt-5">
        <p className="text-sm text-violet-100/70">Objectif de profit</p>
        <p className="mt-2 text-xl font-bold">
          {formatCurrency(activeAccount.targetProfit - activeAccount.remainingProfit)}
          <span className="text-violet-100/60"> / {formatCurrency(activeAccount.targetProfit)}</span>
          <span className="ml-2 text-sm text-gain">{activeAccount.targetProgress.toFixed(2)}%</span>
        </p>
        <Progress value={activeAccount.targetProgress} />
      </div>
      <div className="mt-5 flex items-center gap-3 rounded-md border border-gain/20 bg-gain/10 p-4">
        <CheckCircle2 className="text-gain" />
        <div>
          <p className="font-semibold">Discipline mode</p>
          <p className="text-sm text-violet-100/70">Aucun blocage détecté. Respectez votre plan.</p>
        </div>
      </div>
    </article>
  );
}

function RuleStat({ label, value, limit }: { label: string; value: number; limit: number }) {
  const percent = (value / limit) * 100;

  return (
    <div>
      <p className="text-sm text-violet-100/70">{label}</p>
      <p className="mt-2 text-xl font-bold">
        {formatCurrency(value)} <span className="text-sm text-gain">{percent.toFixed(2)}%</span>
      </p>
      <Progress value={percent} />
      <p className="mt-2 text-xs text-violet-100/60">Limite: {formatCurrency(limit)}</p>
    </div>
  );
}

function Progress({ value }: { value: number }) {
  return (
    <div className="mt-3 h-2 rounded-full bg-white/10">
      <div className="h-full rounded-full bg-brand" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}
