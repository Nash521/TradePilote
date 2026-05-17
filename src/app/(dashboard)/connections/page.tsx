import { CloudUpload, MoreHorizontal, ShieldCheck } from "lucide-react";

const platforms = [
  ["MetaTrader 5", "Connecté", "Synchronisé", "Compte: 928345 - FTMO"],
  ["cTrader", "Non connecté", "À connecter", "Connectez votre compte cTrader"],
  ["TradeLocker", "Connecté", "Synchronisé", "Compte: 8721 - TopStep"],
  ["NinjaTrader", "Non connecté", "À connecter", "Connectez votre compte NinjaTrader"],
  ["TradingView", "Connecté", "Synchronisé", "Compte: maxime.p@tradepilot.com"]
];

export default function ConnectionsPage() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Connexions</h1>
          <p className="text-violet-100/65">Connectez vos plateformes et préparez vos imports sans automatisation active.</p>
        </div>
        <button className="btn btn-primary border-0 bg-primary text-white">Ajouter une connexion</button>
      </div>
      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <main className="space-y-4">
          <section className="tradepilot-card rounded-lg p-5">
            <h2 className="font-semibold">Plateformes connectées</h2>
            <div className="mt-4 space-y-3">
              {platforms.map(([name, status, sync, detail]) => (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-white/10 bg-ink/45 p-4" key={name}>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 font-bold text-primary">
                      {name.slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-semibold">{name}</p>
                      <p className="text-sm text-violet-100/60">{detail}</p>
                    </div>
                  </div>
                  <span className={`badge ${status === "Connecté" ? "badge-success" : "badge-ghost"}`}>{status}</span>
                  <span className="text-sm text-violet-100/70">{sync}</span>
                  <button className="btn btn-sm border-primary/40 bg-primary/10 text-primary">
                    {status === "Connecté" ? "Synchroniser" : "Connecter"}
                  </button>
                  <button className="btn btn-square btn-sm border-white/10 bg-ink/70">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>
          <section className="tradepilot-card grid gap-5 rounded-lg border-dashed p-6 md:grid-cols-2">
            <div className="flex min-h-44 flex-col items-center justify-center rounded-lg border border-dashed border-primary/50 bg-primary/5 text-center">
              <CloudUpload className="mb-3 h-10 w-10 text-primary" />
              <p className="font-semibold">Importer un fichier d’historique</p>
              <p className="text-sm text-violet-100/60">CSV, XLSX, XLS, JSON</p>
              <button className="btn btn-primary btn-sm mt-4">Parcourir les fichiers</button>
            </div>
            <div>
              <h3 className="font-semibold">Formats acceptés</h3>
              <div className="mt-3 flex gap-2">
                {["CSV", "XLSX", "XLS", "JSON"].map((format) => (
                  <span className="badge border-white/10 bg-ink/70" key={format}>{format}</span>
                ))}
              </div>
              <p className="mt-4 text-sm text-violet-100/65">
                Cette zone prépare le futur import. Aucun import automatique n’est activé dans la V1.
              </p>
            </div>
          </section>
        </main>
        <aside className="space-y-4">
          <div className="tradepilot-card rounded-lg p-5">
            <h2 className="font-semibold">Statut des connexions</h2>
            <div className="mx-auto my-6 flex h-32 w-32 items-center justify-center rounded-full border-[18px] border-success text-3xl font-bold">3</div>
            <p className="text-center text-violet-100/60">Connectées</p>
          </div>
          <div className="tradepilot-card rounded-lg p-5">
            <ShieldCheck className="mb-3 h-6 w-6 text-primary" />
            <h2 className="font-semibold">Vos données sont sécurisées</h2>
            <p className="mt-2 text-sm text-violet-100/60">
              La V1 affiche les connexions en mode mock. Aucune clé externe n’est utilisée.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
