import type { ReactNode } from "react";
import { clsx } from "clsx";
import type { StatusTone } from "./status-badge";
import { StatusBadge } from "./status-badge";

type StatCardProps = {
  label: string;
  value: string;
  detail?: string;
  trend?: string;
  trendTone?: StatusTone;
  icon?: ReactNode;
  className?: string;
};

export function StatCard({
  label,
  value,
  detail,
  trend,
  trendTone = "neutral",
  icon,
  className
}: StatCardProps) {
  return (
    <section className={clsx("tradepilot-card rounded-lg p-4", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="muted-label">{label}</p>
          <p className="mt-2 truncate text-2xl font-semibold text-white">{value}</p>
        </div>
        {icon ? (
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-violet-100">
            {icon}
          </div>
        ) : null}
      </div>
      <div className="mt-4 flex min-h-7 items-center justify-between gap-3">
        {detail ? <p className="truncate text-sm text-violet-100/65">{detail}</p> : <span />}
        {trend ? <StatusBadge label={trend} tone={trendTone} /> : null}
      </div>
    </section>
  );
}
