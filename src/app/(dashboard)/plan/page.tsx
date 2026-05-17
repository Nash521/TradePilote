"use client";

import { AlertTriangle, Bell, CalendarDays, Check, CheckCircle2, Shield, Target, TrendingUp } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { activeAccount, equityCurve, planPermission, tradingPlan } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/format";

export default function PlanPage() {
  return (
    <div className="space-y-4 text-white">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="text-sm text-violet-100/70">{activeAccount.accountName} · Phase: <span className="text-brandSoft">Vérification</span></p>
          <h1 className="mt-5 text-2xl font-bold">Plan de trading</h1>
          <p className="mt-1 text-violet-100/70">Votre cadre, vos règles, votre avantage.</p>
        </div>
        <div className="grid gap-4 text-sm sm:grid-cols-3">
          <Top label="Capital actuel" value={formatCurrency(activeAccount.currentCapital)} />
          <Top label="P&L Total" value="+$3,248.75 (4.32%)" tone="text-gain" />
          <Top label="Statut du compte" value="SAFE" tone="text-gain" />
        </div>
      </header>

      <nav className="mb-5 flex gap-3 overflow-x-auto rounded-md bg-white/[0.03] p-2 text-sm text-violet-100/80">
        {["Vue d'ensemble", "Stratégie", "Règles de risque", "Gestion des trades", "Exécution", "Revues"].map((tab) => (
          <span className={tab === "Vue d'ensemble" ? "border-b-2 border-brand px-3 py-2 text-brandSoft" : "px-3 py-2"} key={tab}>{tab}</span>
        ))}
      </nav>

      <section className="grid gap-4 xl:grid-cols-[1.45fr_0.6fr]">
        <div className="space-y-4">
          <article className="tradepilot-card rounded-md p-5">
            <p className="mb-4 font-bold">Discipline du jour - Décision</p>
            <div className="grid gap-3 md:grid-cols-[2fr_repeat(4,1fr)]">
              <div className="rounded-md border border-gain/30 bg-gain/10 p-6">
                <CheckCircle2 className="mb-4 text-gain" size={54} />
                <p className="text-sm font-semibold uppercase text-gain">Trading autorisé aujourd&apos;hui</p>
                <p className="text-5xl font-black text-gain">{planPermission.allowed ? "OUI" : "NON"}</p>
                <p className="mt-2 text-sm text-violet-100/70">Vous respectez toutes vos règles.</p>
              </div>
              <SmallStatus label="Risque max restant aujourd’hui" value="0.75%" detail="$588.24 / $784.32" />
              <SmallStatus label="Trades restants aujourd’hui" value="2" detail="sur 3" />
              <SmallStatus label="Dernière perte" value="-$256.80" detail="Il y a 2 jours" tone="text-loss" />
              <SmallStatus label="Série actuelle" value="3G" detail="Meilleure série: 5G" tone="text-gain" />
            </div>
          </article>

          <section className="grid gap-4 lg:grid-cols-3">
            <article className="tradepilot-card rounded-md p-5">
              <h2 className="mb-5 flex items-center gap-2 font-bold"><Target className="text-brandSoft" size={18} /> Cadre stratégique</h2>
              <div className="space-y-4">
                {tradingPlan.profile.map(([label, value]) => (
                  <div className="flex justify-between gap-4 text-sm" key={label}>
                    <span className="text-violet-100/60">{label}</span>
                    <span className="text-right font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </article>
            <article className="tradepilot-card rounded-md p-5">
              <h2 className="mb-5 flex items-center gap-2 font-bold"><Shield className="text-brandSoft" size={18} /> Règles de risque</h2>
              <div className="space-y-3">
                {tradingPlan.riskRules.map((rule) => (
                  <div className={`rounded-md border p-4 ${rule.tone === "critical" ? "border-loss/30 bg-loss/10" : "border-warning/30 bg-warning/10"}`} key={rule.label}>
                    <p className={rule.tone === "critical" ? "text-sm font-bold uppercase text-loss" : "text-sm font-bold uppercase text-warning"}>{rule.label}</p>
                    <p className="mt-1 font-semibold">{rule.value}</p>
                  </div>
                ))}
              </div>
            </article>
            <article className="tradepilot-card rounded-md p-5">
              <h2 className="mb-5 flex items-center gap-2 font-bold"><TrendingUp className="text-brandSoft" size={18} /> Routine d&apos;exécution</h2>
              <div className="space-y-3">
                {tradingPlan.routine.map((step, index) => (
                  <div className="flex items-center gap-3 text-sm" key={step}>
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand font-bold">{index + 1}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <article className="tradepilot-card rounded-md p-5">
            <div className="grid gap-5 lg:grid-cols-[1fr_18rem]">
              <div>
                <p className="mb-6 font-bold">Résumé de performance <span className="text-sm font-normal text-violet-100/60">(30 derniers jours)</span></p>
                <div className="grid gap-4 sm:grid-cols-5">
                  <Kpi label="P&L Net" value="+$3,248.75" detail="+4.32%" />
                  <Kpi label="Winrate" value="62.48%" detail="+6.21%" />
                  <Kpi label="Profit Factor" value="2.18" detail="Bon" />
                  <Kpi label="Trades" value="142" detail="-8.00%" tone="text-loss" />
                  <Kpi label="Risque moyen" value="0.82%" detail="Optimal" />
                </div>
              </div>
              <div className="h-28">
                <ResponsiveContainer height="100%" width="100%">
                  <AreaChart data={equityCurve.slice(-18)}>
                    <Area dataKey="equity" fill="#8b3dff44" stroke="#b95cff" strokeWidth={2} type="monotone" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </article>
        </div>

        <aside className="space-y-4">
          <article className="tradepilot-card rounded-md p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-bold">Checklist - Avant le trade</p>
              <span className="rounded bg-gain/10 px-2 py-1 text-xs font-bold text-gain">10 / 10</span>
            </div>
            <div className="space-y-3">
              {tradingPlan.checklist.map((item) => (
                <div className="flex items-start gap-3 border-b border-white/10 pb-3 text-sm" key={item}>
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded bg-gain text-ink"><Check size={14} /></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <button className="mt-4 w-full rounded-md bg-brand px-4 py-3 font-semibold">Tout est OK, je peux trader</button>
          </article>

          <article className="tradepilot-card rounded-md p-5">
            <p className="mb-4 font-bold">Focus discipline & amélioration</p>
            <div className="space-y-3">
              {tradingPlan.alerts.map((alert, index) => (
                <div className="flex items-center gap-3 rounded-md border border-white/10 bg-white/5 p-4 text-sm" key={alert}>
                  {index === 0 ? <AlertTriangle className="text-loss" /> : index === 2 ? <Bell className="text-loss" /> : <CalendarDays className="text-warning" />}
                  <span>{alert}</span>
                </div>
              ))}
            </div>
          </article>
        </aside>
      </section>
    </div>
  );
}

function Top({ label, value, tone = "text-white" }: { label: string; value: string; tone?: string }) {
  return <div className="border-white/10 sm:border-l sm:pl-5"><p className="text-xs text-violet-100/60">{label}</p><p className={`mt-1 font-bold ${tone}`}>{value}</p></div>;
}

function SmallStatus({ label, value, detail, tone = "text-white" }: { label: string; value: string; detail: string; tone?: string }) {
  return <div className="rounded-md border border-white/10 bg-white/5 p-4"><p className="text-xs text-violet-100/60">{label}</p><p className={`mt-2 text-2xl font-bold ${tone}`}>{value}</p><p className="mt-2 text-xs text-violet-100/70">{detail}</p></div>;
}

function Kpi({ label, value, detail, tone = "text-gain" }: { label: string; value: string; detail: string; tone?: string }) {
  return <div className="border-white/10 sm:border-r"><p className="text-sm text-violet-100/60">{label}</p><p className="mt-2 text-xl font-bold">{value}</p><p className={`mt-1 text-sm ${tone}`}>{detail}</p></div>;
}
