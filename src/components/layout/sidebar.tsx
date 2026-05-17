"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CalendarDays,
  ClipboardCheck,
  Home,
  Link2,
  NotebookText,
  PieChart,
  Target,
  UserCircle2
} from "lucide-react";
import { clsx } from "clsx";
import { StatusBadge } from "../ui/status-badge";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: Home },
  { label: "Journal", href: "/journal", icon: NotebookText },
  { label: "Prop Firms", href: "/prop-firms", icon: Target },
  { label: "Calendrier", href: "/calendar", icon: CalendarDays },
  { label: "Plan de trading", href: "/plan", icon: ClipboardCheck },
  { label: "Rapports", href: "/reports", icon: BarChart3 },
  { label: "Connexions", href: "/connections", icon: Link2 }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-white/10 bg-[#08091b]/95 px-4 py-5 backdrop-blur-xl lg:flex">
      <Link href="/dashboard" className="flex items-center gap-3 px-2">
        <div className="flex size-11 items-center justify-center rounded-lg bg-brand text-white shadow-glow">
          <PieChart className="size-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-base font-semibold text-white">TradePilot</p>
          <p className="text-xs text-violet-100/55">Journal cockpit</p>
        </div>
      </Link>

      <nav className="mt-8 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition",
                isActive
                  ? "border border-brand/30 bg-brand/20 text-white"
                  : "text-violet-100/65 hover:bg-white/[0.04] hover:text-white"
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-4">
        <div className="relative overflow-hidden rounded-lg border border-brand/25 bg-panel p-4">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(185,92,255,0.48),transparent_28%),linear-gradient(145deg,rgba(139,61,255,0.38),rgba(35,230,168,0.08)_52%,rgba(7,8,24,0.2))]" />
          <div className="absolute bottom-0 left-0 right-0 h-14 bg-[linear-gradient(135deg,rgba(12,10,36,0),rgba(12,10,36,0.88)),repeating-linear-gradient(135deg,rgba(255,255,255,0.08)_0_1px,transparent_1px_10px)]" />
          <div className="relative">
            <StatusBadge label="Prop firm" tone="purple" />
            <p className="mt-4 text-sm font-semibold text-white">Objectif mensuel</p>
            <p className="mt-1 text-xs leading-5 text-violet-100/70">Encore 5 180 $ avant le prochain payout.</p>
            <div className="mt-4 h-2 rounded-full bg-white/10">
              <div className="h-full w-[68%] rounded-full bg-gain" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3">
          <UserCircle2 className="size-10 shrink-0 text-violet-100/80" aria-hidden="true" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">Alex Martin</p>
            <p className="truncate text-xs text-violet-100/55">Trader discipline</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
