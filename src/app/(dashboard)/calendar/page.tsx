const days = ["Lundi 26 Mai", "Mardi 27 Mai", "Mercredi 28 Mai", "Jeudi 29 Mai", "Vendredi 30 Mai", "Samedi 31 Mai", "Dimanche 1 Juin"];
const events = [
  ["02:00", "JPY", "Ventes détails M3 (YoY)", "Moyen"],
  ["08:30", "AUD", "IPC (YoY)", "Élevé"],
  ["10:00", "EUR", "Indice IFO du climat des affaires", "Moyen"],
  ["14:30", "USD", "Commandes de biens durables", "Élevé"],
  ["16:00", "USD", "Confiance des consommateurs", "Élevé"]
];

export default function CalendarPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Calendrier économique</h1>
        <p className="text-violet-100/65">Suivez les événements économiques qui peuvent impacter vos trades.</p>
      </div>
      <div className="flex flex-wrap gap-3 rounded-lg border border-white/10 bg-panel/50 p-3">
        <button className="btn btn-sm border-white/10 bg-ink/60">Aujourd’hui</button>
        <button className="btn btn-sm border-white/10 bg-ink/60">26 Mai - 1 Juin 2026</button>
        <button className="btn btn-sm border-white/10 bg-ink/60">Vue semaine</button>
        <button className="btn btn-sm border-white/10 bg-ink/60">Filtres</button>
      </div>
      <div className="grid gap-4 xl:grid-cols-[1fr_300px]">
        <div className="tradepilot-card overflow-hidden rounded-lg">
          <div className="grid grid-cols-[70px_repeat(7,1fr)] border-b border-white/10 text-sm">
            <div className="p-3 text-violet-100/60">Heure</div>
            {days.map((day, index) => (
              <div className={`p-3 text-center ${index === 1 ? "border border-primary bg-primary/10 text-primary" : "border-l border-white/10"}`} key={day}>
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-[70px_repeat(7,1fr)]">
            <div className="space-y-8 p-3 text-xs text-violet-100/55">
              {["00:00", "02:00", "04:00", "06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"].map((time) => (
                <div key={time}>{time}</div>
              ))}
            </div>
            {days.map((day, dayIndex) => (
              <div className={`min-h-[560px] border-l border-white/10 p-2 ${dayIndex === 1 ? "bg-primary/5" : ""}`} key={day}>
                {events
                  .filter((_, index) => index % 3 === dayIndex % 3)
                  .map(([time, currency, title, impact]) => (
                    <div className="mb-4 rounded-lg border border-white/10 bg-ink/70 p-3 text-xs" key={`${day}-${title}`}>
                      <p className="font-semibold">{currency} {title}</p>
                      <p className="mt-1 text-violet-100/60">{time}</p>
                      <p className={impact === "Élevé" ? "text-error" : "text-warning"}>{impact}</p>
                    </div>
                  ))}
              </div>
            ))}
          </div>
        </div>
        <aside className="space-y-4">
          <div className="tradepilot-card rounded-lg p-5">
            <h2 className="font-semibold">Événements à venir</h2>
            <div className="mt-4 space-y-3">
              {events.map(([time, currency, title, impact]) => (
                <div className="flex justify-between gap-3 border-b border-white/5 pb-3 text-sm" key={title}>
                  <span className="text-violet-100/60">{time} {currency}</span>
                  <span>{title}</span>
                  <span className={impact === "Élevé" ? "text-error" : "text-warning"}>{impact}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="tradepilot-card rounded-lg p-5">
            <h2 className="font-semibold">Filtres</h2>
            <div className="mt-4 space-y-3 text-sm text-violet-100/70">
              <p>Fuseau horaire : GMT+2</p>
              <p>Devises : Toutes les devises</p>
              <p>Impact : Faible, Moyen, Élevé</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
