import type { ReactNode } from "react";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { activeAccount } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/format";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-transparent">
      <Sidebar />
      <Topbar
        accountName={activeAccount.accountName}
        capital={formatCurrency(activeAccount.currentCapital)}
        phase={activeAccount.phase}
        period="30 derniers jours"
        status={activeAccount.statusLabel}
        variation="+ $542.63 (0.70%)"
      />
      <main className="min-h-screen px-4 pb-10 pt-24 sm:px-6 lg:ml-64">
        <div className="mx-auto max-w-[1500px]">{children}</div>
      </main>
    </div>
  );
}
