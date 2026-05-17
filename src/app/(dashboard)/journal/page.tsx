"use client";

import { FormEvent, ReactNode, useMemo, useState } from "react";
import { Edit2, FileText, Plus, Trash2, X } from "lucide-react";
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { equityCurve, journalTrades, strategyBreakdown, type JournalTrade } from "@/lib/mock-data";
import { formatNumber, formatPercent, formatSignedCurrency } from "@/lib/format";

const colors = ["#8b3dff", "#b95cff", "#6f4dff", "#5135b8", "#2f235f"];
const emptyTradeForm = {
  date: "",
  symbol: "",
  direction: "BUY",
  lot: "",
  entryPrice: "",
  exitPrice: "",
  stopLoss: "",
  riskPercent: "",
  pnl: "",
  strategy: "",
  session: "",
  note: ""
};

type TradeForm = typeof emptyTradeForm;

export default function JournalPage() {
  const [trades, setTrades] = useState<JournalTrade[]>(journalTrades);
  const [filters, setFilters] = useState({
    period: "all",
    symbol: "all",
    strategy: "all",
    search: ""
  });
  const [tradeForm, setTradeForm] = useState<TradeForm>(emptyTradeForm);
  const [editingTradeId, setEditingTradeId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const symbols = useMemo(() => Array.from(new Set(trades.map((trade) => trade.symbol))), [trades]);
  const strategies = useMemo(() => Array.from(new Set(trades.map((trade) => trade.strategy))), [trades]);
  const filteredTrades = useMemo(() => {
    const latestTradeTime = Math.max(...trades.map((trade) => new Date(trade.date).getTime()));
    const days = filters.period === "7" ? 7 : filters.period === "30" ? 30 : null;

    return trades.filter((trade) => {
      const matchesPeriod = !days || latestTradeTime - new Date(trade.date).getTime() <= days * 24 * 60 * 60 * 1000;
      const matchesSymbol = filters.symbol === "all" || trade.symbol === filters.symbol;
      const matchesStrategy = filters.strategy === "all" || trade.strategy === filters.strategy;
      const search = filters.search.trim().toLowerCase();
      const matchesSearch =
        search.length === 0 ||
        trade.symbol.toLowerCase().includes(search) ||
        trade.session.toLowerCase().includes(search) ||
        trade.note.toLowerCase().includes(search);

      return matchesPeriod && matchesSymbol && matchesStrategy && matchesSearch;
    });
  }, [filters, trades]);

  const metrics = useMemo(() => {
    const total = filteredTrades.length;
    const wins = filteredTrades.filter((trade) => trade.pnl > 0);
    const losses = filteredTrades.filter((trade) => trade.pnl < 0);
    const pnl = filteredTrades.reduce((sum, trade) => sum + trade.pnl, 0);
    const grossProfit = wins.reduce((sum, trade) => sum + trade.pnl, 0);
    const grossLoss = Math.abs(losses.reduce((sum, trade) => sum + trade.pnl, 0));
    const averageGain = total > 0 ? pnl / total : 0;

    return [
      { label: "Nombre de trades", value: String(total), detail: `${wins.length} gagnants` },
      { label: "Winrate", value: formatPercent(total > 0 ? (wins.length / total) * 100 : 0), detail: `${losses.length} perdants` },
      { label: "Profit factor", value: grossLoss > 0 ? (grossProfit / grossLoss).toFixed(2) : grossProfit > 0 ? "∞" : "0.00", detail: "mock local" },
      { label: "PNL net", value: formatSignedCurrency(pnl), detail: "filtré" },
      { label: "Gain moyen", value: formatSignedCurrency(averageGain), detail: "par trade" }
    ];
  }, [filteredTrades]);

  function openAddModal() {
    setEditingTradeId(null);
    setTradeForm({ ...emptyTradeForm, date: new Date().toISOString().slice(0, 16) });
    setIsModalOpen(true);
  }

  function openEditModal(trade: JournalTrade) {
    setEditingTradeId(trade.id);
    setTradeForm({
      date: trade.date.slice(0, 16),
      symbol: trade.symbol,
      direction: trade.direction,
      lot: String(trade.lot),
      entryPrice: String(trade.entryPrice),
      exitPrice: String(trade.exitPrice),
      stopLoss: String(trade.stopLoss),
      riskPercent: String(trade.riskPercent),
      pnl: String(trade.pnl),
      strategy: trade.strategy,
      session: trade.session,
      note: trade.note
    });
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingTradeId(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const pnl = Number(tradeForm.pnl);
    const entryPrice = Number(tradeForm.entryPrice);
    const stopLoss = Number(tradeForm.stopLoss);
    const riskPerLot = Math.abs(entryPrice - stopLoss) || 1;
    const newTrade: JournalTrade = {
      id: editingTradeId ?? `trd-${Date.now()}`,
      date: new Date(tradeForm.date).toISOString(),
      symbol: tradeForm.symbol.trim().toUpperCase(),
      direction: tradeForm.direction as JournalTrade["direction"],
      lot: Number(tradeForm.lot),
      entryPrice,
      stopLoss,
      exitPrice: Number(tradeForm.exitPrice),
      riskPercent: Number(tradeForm.riskPercent),
      pnl,
      strategy: tradeForm.strategy.trim(),
      session: tradeForm.session.trim(),
      note: tradeForm.note.trim(),
      result: pnl > 0 ? "WIN" : pnl < 0 ? "LOSS" : "BREAKEVEN",
      rMultiple: pnl / (riskPerLot * Math.max(Number(tradeForm.lot), 1))
    };

    setTrades((current) =>
      editingTradeId ? current.map((trade) => (trade.id === editingTradeId ? newTrade : trade)) : [newTrade, ...current]
    );
    closeModal();
  }

  function deleteTrade(tradeId: string) {
    setTrades((current) => current.filter((trade) => trade.id !== tradeId));
  }

  return (
    <div className="space-y-4 text-white">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="text-sm text-violet-100/70">FTMO Account 928345 · Phase: <span className="text-brandSoft">Vérification</span></p>
          <h1 className="mt-5 text-2xl font-bold">Journal de trading</h1>
          <p className="mt-1 text-violet-100/70">Analysez chaque trade. Progressez à chaque décision.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-3 text-sm font-semibold" onClick={openAddModal} type="button">
          <Plus size={18} /> Ajouter un trade
        </button>
      </header>

      <section className="tradepilot-card mb-4 grid gap-3 rounded-md p-4 md:grid-cols-4">
        <select
          className="rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
          onChange={(event) => setFilters((current) => ({ ...current, period: event.target.value }))}
          value={filters.period}
        >
          <option className="bg-[#11122b]" value="all">Toutes les périodes</option>
          <option className="bg-[#11122b]" value="30">30 derniers jours</option>
          <option className="bg-[#11122b]" value="7">7 derniers jours</option>
        </select>
        <select
          className="rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
          onChange={(event) => setFilters((current) => ({ ...current, symbol: event.target.value }))}
          value={filters.symbol}
        >
          <option className="bg-[#11122b]" value="all">Tous les symboles</option>
          {symbols.map((symbol) => <option className="bg-[#11122b]" key={symbol} value={symbol}>{symbol}</option>)}
        </select>
        <select
          className="rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
          onChange={(event) => setFilters((current) => ({ ...current, strategy: event.target.value }))}
          value={filters.strategy}
        >
          <option className="bg-[#11122b]" value="all">Toutes les stratégies</option>
          {strategies.map((strategy) => <option className="bg-[#11122b]" key={strategy} value={strategy}>{strategy}</option>)}
        </select>
        <input
          className="rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-violet-100/45"
          onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))}
          placeholder="Rechercher note, session..."
          value={filters.search}
        />
      </section>

      <section className="mb-4 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {metrics.map((metric) => <Metric detail={metric.detail} key={metric.label} label={metric.label} value={metric.value} />)}
      </section>

      <section className="tradepilot-card overflow-hidden rounded-md">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1180px] text-left text-sm">
            <thead className="border-b border-white/10 text-xs uppercase text-violet-100/60">
              <tr>
                {["Date", "Symbole", "Type", "Lot", "Prix d'entrée", "Prix de sortie", "Risque %", "PNL", "R-Multiple", "Stratégie", "Session", "Notes", "Actions"].map((head) => (
                  <th className="px-5 py-4 font-medium" key={head}>{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredTrades.map((trade) => (
                <tr className="border-b border-white/10" key={trade.id}>
                  <td className="px-5 py-4">{new Date(trade.date).toLocaleString("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</td>
                  <td className="px-5 py-4 font-semibold">{trade.symbol}</td>
                  <td className={trade.direction === "BUY" ? "px-5 py-4 text-gain" : "px-5 py-4 text-loss"}>{trade.direction}</td>
                  <td className="px-5 py-4">{trade.lot}</td>
                  <td className="px-5 py-4">{formatNumber(trade.entryPrice)}</td>
                  <td className="px-5 py-4">{formatNumber(trade.exitPrice)}</td>
                  <td className="px-5 py-4">{formatPercent(trade.riskPercent)}</td>
                  <td className={trade.pnl >= 0 ? "px-5 py-4 text-gain" : "px-5 py-4 text-loss"}>{formatSignedCurrency(trade.pnl)}</td>
                  <td className={trade.rMultiple >= 0 ? "px-5 py-4 text-gain" : "px-5 py-4 text-loss"}>{trade.rMultiple.toFixed(2)}R</td>
                  <td className="px-5 py-4">{trade.strategy}</td>
                  <td className="px-5 py-4">{trade.session}</td>
                  <td className="px-5 py-4" title={trade.note}><FileText size={16} /></td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button className="rounded-md border border-white/10 bg-white/5 p-2 text-violet-100/80 hover:text-white" onClick={() => openEditModal(trade)} type="button">
                        <Edit2 size={15} />
                      </button>
                      <button className="rounded-md border border-white/10 bg-white/5 p-2 text-loss hover:bg-loss/10" onClick={() => deleteTrade(trade.id)} type="button">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 text-center text-sm font-semibold text-brandSoft">{filteredTrades.length} trade(s) affiché(s)</div>
      </section>

      <section className="mt-4 grid gap-4 xl:grid-cols-[0.8fr_1.1fr_1fr]">
        <article className="tradepilot-card rounded-md p-5">
          <p className="mb-4 font-bold">Répartition des trades</p>
          <div className="h-56">
            <ResponsiveContainer height="100%" width="100%">
              <PieChart>
                <Pie data={strategyBreakdown} dataKey="value" innerRadius={62} outerRadius={88} paddingAngle={2}>
                  {strategyBreakdown.map((entry, index) => <Cell fill={colors[index % colors.length]} key={entry.name} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "#11122b", border: "1px solid #ffffff22" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </article>
        <article className="tradepilot-card rounded-md p-5">
          <p className="mb-4 font-bold">Performance par jour</p>
          <div className="h-56">
            <ResponsiveContainer height="100%" width="100%">
              <BarChart data={equityCurve.slice(-20)}>
                <XAxis dataKey="label" stroke="#c9bfff" tickLine={false} />
                <YAxis stroke="#c9bfff" tickFormatter={(value) => `$${value}`} />
                <Tooltip contentStyle={{ background: "#11122b", border: "1px solid #ffffff22" }} />
                <Bar dataKey="pnl" radius={[4, 4, 0, 0]}>
                  {equityCurve.slice(-20).map((entry) => <Cell fill={entry.pnl >= 0 ? "#8b3dff" : "#ff4d7d"} key={entry.date} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
        <article className="tradepilot-card rounded-md p-5">
          <p className="mb-4 font-bold">Heatmap des performances</p>
          <div className="grid grid-cols-12 gap-1">
            {Array.from({ length: 96 }).map((_, index) => (
              <div
                className={`aspect-square rounded-sm ${index % 7 === 0 ? "bg-loss/70" : index % 5 === 0 ? "bg-brand" : "bg-brand/25"}`}
                key={index}
              />
            ))}
          </div>
          <div className="mt-4 flex justify-between text-xs text-violet-100/60">
            <span>Perte</span><span>Neutre</span><span>Gain</span>
          </div>
        </article>
      </section>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 px-4">
          <form className="tradepilot-card max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-md p-5" onSubmit={handleSubmit}>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold">{editingTradeId ? "Modifier le trade" : "Ajouter un trade"}</h2>
              <button className="rounded-md border border-white/10 bg-white/5 p-2" onClick={closeModal} type="button"><X size={18} /></button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Date"><input className={fieldClassName} onChange={(event) => setTradeForm((current) => ({ ...current, date: event.target.value }))} required type="datetime-local" value={tradeForm.date} /></Field>
              <Field label="Symbole"><input className={fieldClassName} onChange={(event) => setTradeForm((current) => ({ ...current, symbol: event.target.value }))} required value={tradeForm.symbol} /></Field>
              <Field label="Type">
                <select className={fieldClassName} onChange={(event) => setTradeForm((current) => ({ ...current, direction: event.target.value }))} value={tradeForm.direction}>
                  <option className="bg-[#11122b]" value="BUY">BUY</option>
                  <option className="bg-[#11122b]" value="SELL">SELL</option>
                </select>
              </Field>
              <Field label="Lot"><input className={fieldClassName} min="0" onChange={(event) => setTradeForm((current) => ({ ...current, lot: event.target.value }))} required step="0.01" type="number" value={tradeForm.lot} /></Field>
              <Field label="Prix d'entrée"><input className={fieldClassName} onChange={(event) => setTradeForm((current) => ({ ...current, entryPrice: event.target.value }))} required step="0.00001" type="number" value={tradeForm.entryPrice} /></Field>
              <Field label="Stop loss"><input className={fieldClassName} onChange={(event) => setTradeForm((current) => ({ ...current, stopLoss: event.target.value }))} required step="0.00001" type="number" value={tradeForm.stopLoss} /></Field>
              <Field label="Prix de sortie"><input className={fieldClassName} onChange={(event) => setTradeForm((current) => ({ ...current, exitPrice: event.target.value }))} required step="0.00001" type="number" value={tradeForm.exitPrice} /></Field>
              <Field label="Risque %"><input className={fieldClassName} min="0" onChange={(event) => setTradeForm((current) => ({ ...current, riskPercent: event.target.value }))} required step="0.01" type="number" value={tradeForm.riskPercent} /></Field>
              <Field label="PNL"><input className={fieldClassName} onChange={(event) => setTradeForm((current) => ({ ...current, pnl: event.target.value }))} required step="0.01" type="number" value={tradeForm.pnl} /></Field>
              <Field label="Stratégie"><input className={fieldClassName} onChange={(event) => setTradeForm((current) => ({ ...current, strategy: event.target.value }))} required value={tradeForm.strategy} /></Field>
              <Field label="Session"><input className={fieldClassName} onChange={(event) => setTradeForm((current) => ({ ...current, session: event.target.value }))} required value={tradeForm.session} /></Field>
              <Field label="Notes"><input className={fieldClassName} onChange={(event) => setTradeForm((current) => ({ ...current, note: event.target.value }))} value={tradeForm.note} /></Field>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button className="rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold" onClick={closeModal} type="button">Annuler</button>
              <button className="rounded-md bg-brand px-4 py-3 text-sm font-semibold" type="submit">{editingTradeId ? "Enregistrer" : "Ajouter"}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function Metric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <article className="tradepilot-card rounded-md p-5">
      <p className="muted-label">{label}</p>
      <p className="mt-3 text-2xl font-bold">{value}</p>
      <p className="mt-7 text-sm text-violet-100/70"><span className="text-gain">{detail}</span></p>
    </article>
  );
}

const fieldClassName = "w-full rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-violet-100/45";

function Field({ children, label }: { children: ReactNode; label: string }) {
  return (
    <label className="text-sm text-violet-100/70">
      <span className="mb-2 block">{label}</span>
      {children}
    </label>
  );
}
