import { describe, expect, it } from "vitest";

import {
  calculatePlannedRiskReward,
  calculateRealizedRiskReward,
  calculateRiskAmount,
  getTradeResult
} from "./trade";

describe("trade domain", () => {
  it("calculates account risk amount from capital and risk percent", () => {
    expect(calculateRiskAmount({ capital: 25_000, riskPercent: 0.75 })).toBe(187.5);
  });

  it("calculates planned RR for BUY and SELL setups", () => {
    expect(
      calculatePlannedRiskReward({
        direction: "BUY",
        entryPrice: 100,
        stopLoss: 95,
        takeProfit: 112.5
      })
    ).toBe(2.5);

    expect(
      calculatePlannedRiskReward({
        direction: "SELL",
        entryPrice: 100,
        stopLoss: 104,
        takeProfit: 90
      })
    ).toBe(2.5);
  });

  it("calculates realized RR for BUY and SELL trades", () => {
    expect(
      calculateRealizedRiskReward({
        direction: "BUY",
        entryPrice: 100,
        stopLoss: 96,
        exitPrice: 110
      })
    ).toBe(2.5);

    expect(
      calculateRealizedRiskReward({
        direction: "SELL",
        entryPrice: 100,
        stopLoss: 105,
        exitPrice: 92.5
      })
    ).toBe(1.5);
  });

  it("classifies trade result from pnl", () => {
    expect(getTradeResult(125)).toBe("WIN");
    expect(getTradeResult(-25)).toBe("LOSS");
    expect(getTradeResult(0)).toBe("BREAKEVEN");
  });
});
