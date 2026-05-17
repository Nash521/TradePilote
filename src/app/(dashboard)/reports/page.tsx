import { BarChart3, Download, Filter, PieChart, TrendingUp } from "lucide-react";

const statCards = [
  ["P&L Net", "$3,248.75", "+4.32% vs période précédente"],
  ["Winrate", "62.48%", "+6.21% vs période précédente"],
  ["Profit Factor", "2.18", "+0.28 vs période précédente"],
  ["Nombre de trades", "142", "-8.00% vs période précédente"],
  ["Risque moyen", "0.82%", "-0.15% vs période précédente"],
  ["Expectancy", "$22.87", "+3.47% vs période précédente"]
];

export default function ReportsPage() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Rapports</h1>
          <p className="text-violet-100/65">Analysez vos performances avec des statistiques détaillées.</p>
        </div>
        <button className="btn btn-primary border-0 bg-primary text-white">
          <Download className="h-4 w-4" />
          Exporter le rapport
        </button>
      </div>
      <div className="tradepilot-card flex flex-wrap gap-2 rounded-lg p-2">
        {["Vue d’ensemble", "Performance", "Trades", "Stratégies", "Sessions", "Journée", "Mois"].map((tab, index) => (
          <button className={`btn btn-sm ${index === 0 ? "btn-primary" : "btn-ghost text-violet-100/70"}`} key={tab}>
            {tab}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
        {statCards.map(([label, value, delta]) => (
          <div className="tradepilot-card rounded-lg p-4" key={label}>
            <p className="muted-label">{label}</p>
            <p className="mt-3 text-2xl font-bold">{value}</p>
            <p className="mt-2 text-xs text-success">{delta}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr_1fr]">
        <Panel icon={TrendingUp} title="Courbe d’équité" />
        <Panel icon={PieChart} title="Répartition des trades" center="142" />
        <Panel icon={BarChart3} title="P&L par jour" bars />
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        <div className="tradepilot-card rounded-lg p-5">
          <h2 className="font-semibold">Statistiques détaillées</h2>
          <div className="mt-4 grid gap-3 text-sm">
            {["Total net $3,248.75", "Total gagnants $6,847.30", "Total perdants -$3,598.55", "Gain moyen $76.93", "Perte moyenne -$76.56"].map((item) => (
              <div className="flex justify-between border-b border-white/5 pb-2" key={item}>
                <span className="text-violet-100/60">{item.split(" ")[0]}</span>
                <span>{item.replace(item.split(" ")[0], "")}</span>
              </div>
            ))}
          </div>
        </div>
        <Panel icon={TrendingUp} title="Analyse du P&L" />
        <div className="tradepilot-card rounded-lg p-5">
          <h2 className="font-semibold">Filtres</h2>
          <div className="mt-5 space-y-3">
            {["Période", "Compte", "Symbole", "Stratégie"].map((label) => (
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-ink/50 px-3 py-2 text-sm" key={label}>
                <span className="text-violet-100/60">{label}</span>
                <span>Tous</span>
              </div>
            ))}
            <button className="btn btn-primary w-full">
              <Filter className="h-4 w-4" />
              Réinitialiser les filtres
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Panel({
  title,
  icon: Icon,
  center,
  bars
}: {
  title: string;
  icon: typeof TrendingUp;
  center?: string;
  bars?: boolean;
}) {
  return (
    <div className="tradepilot-card min-h-64 rounded-lg p-5">
      <div className="flex items-center gap-2">
        <Icon className="h-5 w-5 text-primary" />
        <h2 className="font-semibold">{title}</h2>
      </div>
      <div className="mt-6 flex h-44 items-end gap-2">
        {center ? (
          <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full border-[18px] border-primary text-center text-3xl font-bold">
            {center}
          </div>
        ) : (
          Array.from({ length: 24 }).map((_, index) => (
            <div
              className={`flex-1 rounded-t ${bars && index % 5 === 0 ? "bg-error" : "bg-primary"}`}
              key={index}
              style={{ height: `${30 + ((index * 17) % 110)}px`, opacity: 0.45 + (index % 4) * 0.12 }}
            />
          ))
        )}
      </div>
    </div>
  );
}
