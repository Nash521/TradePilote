import type {
  TradingPermission,
  TradingPermissionInput,
  TradingPermissionReason
} from "@/types/trading";

export function evaluateTradingPermission(input: TradingPermissionInput): TradingPermission {
  const reasons: TradingPermissionReason[] = [];

  if (input.dailyRiskUsedPercent >= input.maxDailyRiskPercent) {
    reasons.push("Daily risk limit reached.");
  }

  if (input.weeklyPnl <= -input.maxWeeklyLoss) {
    reasons.push("Weekly loss limit reached.");
  }

  if (input.consecutiveLosses >= input.maxConsecutiveLosses) {
    reasons.push("Consecutive loss limit reached.");
  }

  if (input.plannedRiskReward < input.minRiskReward) {
    reasons.push("Planned risk/reward is below minimum.");
  }

  if (input.allowedSessions.length > 0 && !input.allowedSessions.includes(input.session)) {
    reasons.push("Session is not allowed by the plan.");
  }

  if (input.allowedSymbols.length > 0 && !input.allowedSymbols.includes(input.symbol)) {
    reasons.push("Symbol is not allowed by the plan.");
  }

  return {
    allowed: reasons.length === 0,
    reasons
  };
}
