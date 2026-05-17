import { AlertTriangle, CheckCircle2, Circle, TrendingDown, TrendingUp } from "lucide-react";
import { clsx } from "clsx";

export type StatusTone = "purple" | "green" | "red" | "orange" | "neutral";

type StatusBadgeProps = {
  label: string;
  tone?: StatusTone;
  withIcon?: boolean;
  className?: string;
};

const toneClasses: Record<StatusTone, string> = {
  purple: "border-brand/35 bg-brand/15 text-violet-100",
  green: "border-gain/35 bg-gain/10 text-gain",
  red: "border-loss/35 bg-loss/10 text-loss",
  orange: "border-warning/35 bg-warning/10 text-warning",
  neutral: "border-white/15 bg-white/5 text-violet-100/75"
};

const toneIcons: Record<StatusTone, React.ComponentType<{ className?: string }>> = {
  purple: Circle,
  green: CheckCircle2,
  red: TrendingDown,
  orange: AlertTriangle,
  neutral: Circle
};

export function StatusBadge({
  label,
  tone = "neutral",
  withIcon = true,
  className
}: StatusBadgeProps) {
  const Icon = tone === "purple" ? TrendingUp : toneIcons[tone];

  return (
    <span
      className={clsx(
        "inline-flex min-h-7 items-center gap-1.5 rounded-md border px-2.5 text-xs font-semibold",
        toneClasses[tone],
        className
      )}
    >
      {withIcon ? <Icon className="size-3.5" aria-hidden="true" /> : null}
      {label}
    </span>
  );
}
