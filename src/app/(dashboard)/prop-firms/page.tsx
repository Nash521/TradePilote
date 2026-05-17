"use client";

import { FormEvent, ReactNode, useMemo, useState } from "react";
import { Edit2, MoreHorizontal, Plus, ShieldCheck, Trash2, TriangleAlert, X } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { equityCurve, journalTrades, propFirmAccounts, type PropFirmAccount } from "@/lib/mock-data";
import { formatCurrency, formatPercent, formatSignedCurrency } from "@/lib/format";

const primaryAccountId = propFirmAccounts[0]?.id;
const emptyAccountForm = {
  firm: "",
  accountName: "",
  phase: "",
  currentCapital: "",
  initialCapital: "",
  targetProfit: "",
  dailyLossLimit: "",
  maxLossLimit: "",
  leverage: "",
  region: "",
  platform: "",
  startedAt: ""
};

type AccountForm = typeof emptyAccountForm;

export default function PropFirmsPage() {
  const [accounts, setAccounts] = useState<PropFirmAccount[]>(propFirmAccounts);
  const [selectedAccountId, setSelectedAccountId] = useState(primaryAccountId ?? propFirmAccounts[0].id);
  const [accountForm, setAccountForm] = useState<AccountForm>(emptyAccountForm);
  const [editingAccountId, setEditingAccountId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const selectedAccount = accounts.find((account) => account.id === selectedAccountId) ?? accounts[0];
  const isPrimarySelected = selectedAccount.id === primaryAccountId;

  const recentTrades = useMemo(() => journalTrades.slice(0, 3), []);

  function openAddModal() {
    setEditingAccountId(null);
    setAccountForm({
      ...emptyAccountForm,
      startedAt: new Date().toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" })
    });
    setIsModalOpen(true);
  }

  function openEditModal(account: PropFirmAccount) {
    setEditingAccountId(account.id);
    setAccountForm({
      firm: account.firm,
      accountName: account.accountName,
      phase: account.phase,
      currentCapital: String(account.currentCapital),
      initialCapital: String(account.initialCapital),
      targetProfit: String(account.targetProfit),
      dailyLossLimit: String(account.dailyLossLimit),
      maxLossLimit: String(account.maxLossLimit),
      leverage: account.leverage,
      region: account.region,
      platform: account.platform,
      startedAt: account.startedAt
    });
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingAccountId(null);
  }

  function buildAccount(id: string): PropFirmAccount {
    const currentCapital = Number(accountForm.currentCapital);
    const initialCapital = Number(accountForm.initialCapital);
    const targetProfit = Number(accountForm.targetProfit);
    const dailyLossLimit = Number(accountForm.dailyLossLimit);
    const maxLossLimit = Number(accountForm.maxLossLimit);
    const realizedPnlTotal = currentCapital - initialCapital;
    const targetProgress = targetProfit > 0 ? Math.min(100, Math.max(0, (realizedPnlTotal / targetProfit) * 100)) : 0;
    const remainingProfit = Math.max(0, targetProfit - realizedPnlTotal);
    const remainingDailyLoss = Math.max(0, dailyLossLimit + Math.min(0, realizedPnlTotal));
    const remainingMaxLoss = Math.max(0, maxLossLimit + Math.min(0, realizedPnlTotal));
    const statusLabel = remainingDailyLoss === 0 || remainingMaxLoss === 0 ? "DANGER" : remainingDailyLoss < dailyLossLimit * 0.25 ? "ATTENTION" : "SAFE";

    return {
      id,
      firm: accountForm.firm.trim(),
      accountName: accountForm.accountName.trim(),
      phase: accountForm.phase.trim(),
      currentCapital,
      initialCapital,
      targetProfit,
      dailyLossLimit,
      maxLossLimit,
      realizedPnlToday: realizedPnlTotal,
      realizedPnlTotal,
      leverage: accountForm.leverage.trim(),
      region: accountForm.region.trim(),
      platform: accountForm.platform.trim(),
      startedAt: accountForm.startedAt.trim(),
      status: statusLabel as PropFirmAccount["status"],
      statusLabel,
      targetProgress,
      remainingProfit,
      remainingDailyLoss,
      remainingMaxLoss
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const id = editingAccountId ?? `prop-${Date.now()}`;
    const nextAccount = buildAccount(id);

    setAccounts((current) =>
      editingAccountId ? current.map((account) => (account.id === editingAccountId ? nextAccount : account)) : [...current, nextAccount]
    );
    setSelectedAccountId(id);
    closeModal();
  }

  function deleteAccount(accountId: string) {
    if (accountId === primaryAccountId) return;

    setAccounts((current) => {
      const nextAccounts = current.filter((account) => account.id !== accountId);
      if (selectedAccountId === accountId) {
        setSelectedAccountId(primaryAccountId ?? nextAccounts[0]?.id ?? "");
      }
      return nextAccounts;
    });
  }

  return (
    <div className="space-y-4 text-white">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="text-sm text-violet-100/70">FTMO Account 928345 · Phase: <span className="text-brandSoft">Vérification</span></p>
          <h1 className="mt-5 text-2xl font-bold">Prop Firms</h1>
          <p className="mt-1 text-violet-100/70">Gérez et suivez tous vos comptes de trading prop firm.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-3 text-sm font-semibold" onClick={openAddModal} type="button">
          <Plus size={18} /> Ajouter un compte
        </button>
      </header>

      <section className="mb-4 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {accounts.map((account) => (
          <article
            className={`tradepilot-card cursor-pointer rounded-md p-5 transition ${account.id === selectedAccount.id ? "border-brand" : "hover:border-white/30"}`}
            key={account.id}
            onClick={() => setSelectedAccountId(account.id)}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-lg font-bold">{account.firm}</p>
                <p className="mt-2 text-sm text-violet-100/80">{account.accountName}</p>
                <p className="text-sm text-violet-100/60">{account.phase}</p>
              </div>
              <StatusLabel status={account.statusLabel} />
            </div>
            <p className="mt-5 text-2xl font-bold">{formatCurrency(account.currentCapital)}</p>
            <p className="mt-3 text-sm text-brandSoft">Objectif: {formatCurrency(account.targetProfit)}</p>
            <Progress value={account.targetProgress} />
            <p className="mt-2 text-right text-xs text-violet-100/70">{account.targetProgress.toFixed(2)}%</p>
          </article>
        ))}
        <button
          className="grid min-h-48 place-items-center rounded-md border border-dashed border-white/15 bg-white/[0.03] text-violet-100/70 hover:border-brand hover:text-white"
          onClick={openAddModal}
          type="button"
        >
          <div className="text-center">
            <Plus className="mx-auto mb-3" />
            <p>Ajouter un compte</p>
          </div>
        </button>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.5fr_0.8fr]">
        <div className="space-y-4">
          <article className="tradepilot-card rounded-md p-5">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-2xl font-black tracking-widest">{selectedAccount.firm}</p>
                  <h2 className="text-lg font-bold">{selectedAccount.accountName}</h2>
                  {isPrimarySelected && <span className="rounded bg-brand/30 px-2 py-1 text-xs text-brandSoft">Principal</span>}
                </div>
                <p className="mt-1 text-sm text-violet-100/60">{selectedAccount.phase} · Démarré le {selectedAccount.startedAt}</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="rounded-md border border-white/10 bg-white/5 p-3" onClick={() => openEditModal(selectedAccount)} type="button"><Edit2 size={18} /></button>
                <button
                  className="rounded-md border border-white/10 bg-white/5 p-3 text-loss disabled:cursor-not-allowed disabled:opacity-40"
                  disabled={isPrimarySelected}
                  onClick={() => deleteAccount(selectedAccount.id)}
                  type="button"
                >
                  <Trash2 size={18} />
                </button>
                <button className="rounded-md border border-white/10 bg-white/5 p-3" type="button"><MoreHorizontal size={18} /></button>
              </div>
            </div>

            <div className="grid gap-4 border-y border-white/10 py-5 sm:grid-cols-3 lg:grid-cols-6">
              <Info label="Capital actuel" value={formatCurrency(selectedAccount.currentCapital)} />
              <Info label="Capital initial" value={formatCurrency(selectedAccount.initialCapital)} />
              <Info label="Objectif" value={formatCurrency(selectedAccount.targetProfit)} tone="text-gain" />
              <Info label="Drawdown Max" value={formatCurrency(selectedAccount.maxLossLimit)} />
              <Info label="Levier" value={selectedAccount.leverage} />
              <Info label="Région" value={selectedAccount.region} />
            </div>

            <div className="py-5">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-bold">Progression de l&apos;objectif</p>
                <p className="font-bold text-gain">{selectedAccount.targetProgress.toFixed(2)}%</p>
              </div>
              <Progress value={selectedAccount.targetProgress} />
              <div className="mt-3 flex justify-between text-sm text-violet-100/70">
                <span>{formatCurrency(selectedAccount.targetProfit - selectedAccount.remainingProfit)} profit actuel</span>
                <span>{formatCurrency(selectedAccount.targetProfit)} objectif</span>
              </div>
            </div>

            <div className="h-72">
              <ResponsiveContainer height="100%" width="100%">
                <AreaChart data={equityCurve}>
                  <defs>
                    <linearGradient id="firmEquity" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor="#b95cff" stopOpacity={0.7} />
                      <stop offset="95%" stopColor="#8b3dff" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#ffffff12" vertical={false} />
                  <XAxis dataKey="label" stroke="#c9bfff" tickLine={false} />
                  <YAxis stroke="#c9bfff" tickFormatter={(value) => `$${value / 1000}K`} />
                  <Tooltip contentStyle={{ background: "#11122b", border: "1px solid #ffffff22" }} />
                  <Area dataKey="equity" fill="url(#firmEquity)" stroke="#b95cff" strokeWidth={3} type="monotone" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </article>

          <article className="tradepilot-card overflow-hidden rounded-md">
            <div className="flex items-center justify-between p-5">
              <p className="font-bold">Derniers trades</p>
              <p className="text-sm text-brandSoft">Voir tous les trades</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="text-xs uppercase text-violet-100/60">
                  <tr>{["Date", "Symbole", "Type", "Lot", "Prix d'entrée", "Prix de sortie", "P&L", "Risque %"].map((head) => <th className="px-5 py-3" key={head}>{head}</th>)}</tr>
                </thead>
                <tbody>
                  {recentTrades.map((trade) => (
                    <tr className="border-t border-white/10" key={trade.id}>
                      <td className="px-5 py-4">{new Date(trade.date).toLocaleString("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</td>
                      <td className="px-5 py-4">{trade.symbol}</td>
                      <td className={trade.direction === "BUY" ? "px-5 py-4 text-gain" : "px-5 py-4 text-loss"}>{trade.direction}</td>
                      <td className="px-5 py-4">{trade.lot}</td>
                      <td className="px-5 py-4">{trade.entryPrice}</td>
                      <td className="px-5 py-4">{trade.exitPrice}</td>
                      <td className={trade.pnl >= 0 ? "px-5 py-4 text-gain" : "px-5 py-4 text-loss"}>{formatSignedCurrency(trade.pnl)}</td>
                      <td className="px-5 py-4">{formatPercent(trade.riskPercent)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        </div>

        <aside className="space-y-4">
          <article className="tradepilot-card rounded-md p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-bold">Règles du compte</p>
              <p className="font-black tracking-widest">{selectedAccount.firm}</p>
            </div>
            <Rule label="Daily Loss" remaining={selectedAccount.remainingDailyLoss} limit={selectedAccount.dailyLossLimit} />
            <Rule label="Max Loss" remaining={selectedAccount.remainingMaxLoss} limit={selectedAccount.maxLossLimit} />
            <Rule label="Objectif de profit" remaining={selectedAccount.remainingProfit} limit={selectedAccount.targetProfit} inverted />
            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 text-sm">
              <Info label="Règle de consistance" value="Respectée" tone="text-gain" />
              <Info label="Min requis" value="4 jours gagnants" />
              <Info label="Jours de trading" value="8 jours" tone="text-gain" />
              <Info label="Réussi" value="Minimum 5 jours" />
            </div>
          </article>
          <article className="tradepilot-card rounded-md p-5">
            <div className="flex items-center gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-gain/20"><ShieldCheck className="text-gain" /></div>
              <div>
                <p className={`text-xl font-bold ${selectedAccount.statusLabel === "DANGER" ? "text-loss" : selectedAccount.statusLabel === "ATTENTION" ? "text-warning" : "text-gain"}`}>
                  {selectedAccount.statusLabel}
                </p>
                <p className="text-sm text-violet-100/70">Statut calculé depuis les données mock locales.</p>
              </div>
            </div>
          </article>
          <article className="tradepilot-card rounded-md p-5">
            <p className="mb-4 font-bold">Informations</p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <Info label="Plateforme" value={selectedAccount.platform} />
              <Info label="Dernière mise à jour" value="Il y a 2 min" />
              <Info label="Devise" value="USD" />
              <Info label="Statut paiements" value="Non éligible" />
            </div>
          </article>
        </aside>
      </section>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 px-4">
          <form className="tradepilot-card max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-md p-5" onSubmit={handleSubmit}>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold">{editingAccountId ? "Modifier le compte" : "Ajouter un compte"}</h2>
              <button className="rounded-md border border-white/10 bg-white/5 p-2" onClick={closeModal} type="button"><X size={18} /></button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Prop firm"><input className={fieldClassName} onChange={(event) => setAccountForm((current) => ({ ...current, firm: event.target.value }))} required value={accountForm.firm} /></Field>
              <Field label="Nom du compte"><input className={fieldClassName} onChange={(event) => setAccountForm((current) => ({ ...current, accountName: event.target.value }))} required value={accountForm.accountName} /></Field>
              <Field label="Phase"><input className={fieldClassName} onChange={(event) => setAccountForm((current) => ({ ...current, phase: event.target.value }))} required value={accountForm.phase} /></Field>
              <Field label="Capital actuel"><input className={fieldClassName} min="0" onChange={(event) => setAccountForm((current) => ({ ...current, currentCapital: event.target.value }))} required step="0.01" type="number" value={accountForm.currentCapital} /></Field>
              <Field label="Capital initial"><input className={fieldClassName} min="0" onChange={(event) => setAccountForm((current) => ({ ...current, initialCapital: event.target.value }))} required step="0.01" type="number" value={accountForm.initialCapital} /></Field>
              <Field label="Objectif"><input className={fieldClassName} min="0" onChange={(event) => setAccountForm((current) => ({ ...current, targetProfit: event.target.value }))} required step="0.01" type="number" value={accountForm.targetProfit} /></Field>
              <Field label="Daily Loss"><input className={fieldClassName} min="0" onChange={(event) => setAccountForm((current) => ({ ...current, dailyLossLimit: event.target.value }))} required step="0.01" type="number" value={accountForm.dailyLossLimit} /></Field>
              <Field label="Max Loss"><input className={fieldClassName} min="0" onChange={(event) => setAccountForm((current) => ({ ...current, maxLossLimit: event.target.value }))} required step="0.01" type="number" value={accountForm.maxLossLimit} /></Field>
              <Field label="Levier"><input className={fieldClassName} onChange={(event) => setAccountForm((current) => ({ ...current, leverage: event.target.value }))} required value={accountForm.leverage} /></Field>
              <Field label="Région"><input className={fieldClassName} onChange={(event) => setAccountForm((current) => ({ ...current, region: event.target.value }))} required value={accountForm.region} /></Field>
              <Field label="Plateforme"><input className={fieldClassName} onChange={(event) => setAccountForm((current) => ({ ...current, platform: event.target.value }))} required value={accountForm.platform} /></Field>
              <Field label="Démarré le"><input className={fieldClassName} onChange={(event) => setAccountForm((current) => ({ ...current, startedAt: event.target.value }))} required value={accountForm.startedAt} /></Field>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button className="rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold" onClick={closeModal} type="button">Annuler</button>
              <button className="rounded-md bg-brand px-4 py-3 text-sm font-semibold" type="submit">{editingAccountId ? "Enregistrer" : "Ajouter"}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

const fieldClassName = "w-full rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-violet-100/45";

function StatusLabel({ status }: { status: string }) {
  const isSafe = status === "SAFE";
  const isDanger = status === "DANGER";
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-bold ${isSafe ? "text-gain" : isDanger ? "text-loss" : "text-warning"}`}>
      {isDanger ? <TriangleAlert size={14} /> : <ShieldCheck size={14} />} {status}
    </span>
  );
}

function Progress({ value }: { value: number }) {
  return <div className="mt-3 h-2 rounded-full bg-white/10"><div className="h-full rounded-full bg-brand" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div>;
}

function Info({ label, value, tone = "text-white" }: { label: string; value: string; tone?: string }) {
  return <div><p className="text-xs text-violet-100/60">{label}</p><p className={`mt-1 font-semibold ${tone}`}>{value}</p></div>;
}

function Rule({ label, remaining, limit, inverted = false }: { label: string; remaining: number; limit: number; inverted?: boolean }) {
  const value = limit > 0 ? (inverted ? ((limit - remaining) / limit) * 100 : (remaining / limit) * 100) : 0;
  return (
    <div className="border-b border-white/10 py-4">
      <div className="grid grid-cols-3 gap-3 text-sm">
        <span>{label}</span>
        <span className="text-gain">{formatCurrency(remaining)}</span>
        <span>{formatCurrency(limit)}</span>
      </div>
      <Progress value={value} />
    </div>
  );
}

function Field({ children, label }: { children: ReactNode; label: string }) {
  return (
    <label className="text-sm text-violet-100/70">
      <span className="mb-2 block">{label}</span>
      {children}
    </label>
  );
}
