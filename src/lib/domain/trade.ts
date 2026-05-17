import type {
  PlannedTradeInput,
  RealizedTradeInput,
  RiskAmountInput,
  TradeResult
} from "@/types/trading";

export function calculateRiskAmount(input: RiskAmountInput): number {
  return input.capital * (input.riskPercent / 100);
}

export function calculatePlannedRiskReward(input: PlannedTradeInput): number {
  const risk = calculatePriceRisk(input.direction, input.entryPrice, input.stopLoss);
  const reward =
    input.direction === "BUY"
      ? input.takeProfit - input.entryPrice
      : input.entryPrice - input.takeProfit;

  return reward / risk;
}

export function calculateRealizedRiskReward(input: RealizedTradeInput): number {
  const risk = calculatePriceRisk(input.direction, input.entryPrice, input.stopLoss);
  const result =
    input.direction === "BUY"
      ? input.exitPrice - input.entryPrice
      : input.entryPrice - input.exitPrice;

  return result / risk;
}

export function getTradeResult(pnl: number): TradeResult {
  if (pnl > 0) {
    return "WIN";
  }

  if (pnl < 0) {
    return "LOSS";
  }

  return "BREAKEVEN";
}

function calculatePriceRisk(direction: PlannedTradeInput["direction"], entry: number, stop: number): number {
  const risk = direction === "BUY" ? entry - stop : stop - entry;

  if (risk <= 0) {
    throw new Error("Stop loss must define a positive risk distance.");
  }

  return risk;
}
