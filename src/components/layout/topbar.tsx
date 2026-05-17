import { CalendarDays, ChevronDown, CircleDollarSign, ShieldCheck, WalletCards } from "lucide-react";
import { StatusBadge } from "../ui/status-badge";

type TopbarProps = {
  accountName?: string;
  phase?: string;
  capital?: string;
  variation?: string;
  status?: string;
  period?: string;
};

export function Topbar({
  accountName = "FTMO Account 928345",
  phase = "Verification",
  capital = "$78,432.21",
  variation = "+ $542.63 (0.70%)",
  status = "SAFE",
  period = "30 derniers jours"
}: TopbarProps) {
  return (
    <header className="fixed left-0 right-0 top-0 z-30 h-20 border-b border-white/10 bg-ink/85 px-4 backdrop-blur-xl sm:px-6 lg:left-64">
      <div className="flex h-full items-center justify-between gap-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-brand/30 bg-brand/15 text-violet-100">
            <WalletCards className="size-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="muted-label">Compte actif</p>
            <button className="mt-1 flex max-w-full items-center gap-2 text-left text-sm font-semibold text-white">
              <span className="truncate">{accountName}</span>
              <ChevronDown className="size-4 shrink-0 text-violet-100/60" aria-hidden="true" />
            </button>
          </div>
          <StatusBadge label={phase} tone="purple" className="hidden xl:inline-flex" />
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 md:flex">
            <CircleDollarSign className="size-4 text-gain" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-medium uppercase text-violet-100/55">Capital</p>
              <p className="text-sm font-semibold text-white">{capital}</p>
            </div>
            <StatusBadge label={variation} tone="green" />
          </div>
          <StatusBadge label={status} tone="green" className="hidden sm:inline-flex" />
          <div className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm font-semibold text-violet-50 sm:flex">
            <CalendarDays className="size-4 text-violet-100/70" aria-hidden="true" />
            <span>{period}</span>
          </div>
          <button className="btn btn-primary btn-sm hidden min-h-9 rounded-md px-3 xl:inline-flex">
            <ShieldCheck className="size-4" aria-hidden="true" />
            Check rules
          </button>
        </div>
      </div>
    </header>
  );
}
