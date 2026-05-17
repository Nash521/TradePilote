import type { ReactNode } from "react";
import { clsx } from "clsx";

type ChartCardProps = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function ChartCard({ title, subtitle, action, children, className }: ChartCardProps) {
  return (
    <section className={clsx("tradepilot-card rounded-lg p-4", className)}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold text-white">{title}</h2>
          {subtitle ? <p className="mt-1 text-xs text-violet-100/60">{subtitle}</p> : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      <div className="min-h-56">{children}</div>
    </section>
  );
}
