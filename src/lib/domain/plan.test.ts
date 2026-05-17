import { describe, expect, it } from "vitest";

import { evaluateTradingPermission } from "./plan";

describe("plan domain", () => {
  it("allows trading when all plan rules are respected", () => {
    expect(
      evaluateTradingPermission({
        dailyRiskUsedPercent: 30,
        maxDailyRiskPercent: 80,
        weeklyPnl: -200,
        maxWeeklyLoss: 1_000,
        consecutiveLosses: 1,
        maxConsecutiveLosses: 3,
        plannedRiskReward: 2.1,
        minRiskReward: 2,
        session: "London",
        allowedSessions: ["London", "New York"],
        symbol: "EURUSD",
        allowedSymbols: ["EURUSD", "GBPUSD"]
      })
    ).toEqual({ allowed: true, reasons: [] });
  });

  it("blocks trading and explains every violated risk, quality, and market rule", () => {
    expect(
      evaluateTradingPermission({
        dailyRiskUsedPercent: 85,
        maxDailyRiskPercent: 80,
        weeklyPnl: -1_250,
        maxWeeklyLoss: 1_000,
        consecutiveLosses: 3,
        maxConsecutiveLosses: 3,
        plannedRiskReward: 1.4,
        minRiskReward: 2,
        session: "Asia",
        allowedSessions: ["London", "New York"],
        symbol: "USDJPY",
        allowedSymbols: ["EURUSD", "GBPUSD"]
      })
    ).toEqual({
      allowed: false,
      reasons: [
        "Daily risk limit reached.",
        "Weekly loss limit reached.",
        "Consecutive loss limit reached.",
        "Planned risk/reward is below minimum.",
        "Session is not allowed by the plan.",
        "Symbol is not allowed by the plan."
      ]
    });
  });
});
