import { describe, expect, it } from "vitest";

import {
  calculateAccountRisk,
  calculateProfitTargetProgress,
  evaluateAccountSafety
} from "./account";

describe("account domain", () => {
  it("calculates remaining daily and max loss budgets", () => {
    expect(
      calculateAccountRisk({
        capital: 10_000,
        dailyLossLimit: 300,
        maxLossLimit: 1_000,
        realizedPnlToday: -120,
        realizedPnlTotal: -450
      })
    ).toEqual({
      remainingDailyLoss: 180,
      remainingMaxLoss: 550
    });
  });

  it("moves safety from SAFE to ATTENTION to DANGER as loss limits approach", () => {
    expect(
      evaluateAccountSafety({
        capital: 10_000,
        dailyLossLimit: 500,
        maxLossLimit: 1_500,
        realizedPnlToday: -200,
        realizedPnlTotal: -600
      }).status
    ).toBe("SAFE");

    expect(
      evaluateAccountSafety({
        capital: 10_000,
        dailyLossLimit: 500,
        maxLossLimit: 1_500,
        realizedPnlToday: -425,
        realizedPnlTotal: -600
      }).status
    ).toBe("ATTENTION");

    expect(
      evaluateAccountSafety({
        capital: 10_000,
        dailyLossLimit: 500,
        maxLossLimit: 1_500,
        realizedPnlToday: -520,
        realizedPnlTotal: -600
      }).status
    ).toBe("DANGER");
  });

  it("uses the closest breached or near-breached loss limit as the safety reason", () => {
    expect(
      evaluateAccountSafety({
        capital: 10_000,
        dailyLossLimit: 500,
        maxLossLimit: 1_000,
        realizedPnlToday: -250,
        realizedPnlTotal: -900
      })
    ).toEqual({
      status: "ATTENTION",
      reason: "Max loss budget is below 20%.",
      remainingDailyLoss: 250,
      remainingMaxLoss: 100
    });
  });

  it("calculates profit target progress from current capital minus initial capital", () => {
    expect(
      calculateProfitTargetProgress({
        initialCapital: 10_000,
        currentCapital: 10_500,
        profitTarget: 2_000
      })
    ).toEqual({
      initialCapital: 10_000,
      currentCapital: 10_500,
      profitTarget: 2_000,
      currentProfit: 500,
      progressPercent: 25,
      remainingProfit: 1_500
    });

    expect(
      calculateProfitTargetProgress({
        initialCapital: 10_000,
        currentCapital: 12_500,
        profitTarget: 2_000
      })
    ).toEqual({
      initialCapital: 10_000,
      currentCapital: 12_500,
      profitTarget: 2_000,
      currentProfit: 2_500,
      progressPercent: 100,
      remainingProfit: 0
    });
  });
});
