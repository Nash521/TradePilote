import type {
  AccountRisk,
  AccountRiskInput,
  AccountSafety,
  ProfitTargetInput,
  ProfitTargetProgress
} from "@/types/trading";

const ATTENTION_THRESHOLD = 0.2;

export function calculateAccountRisk(input: AccountRiskInput): AccountRisk {
  return {
    remainingDailyLoss: Math.max(0, input.dailyLossLimit + input.realizedPnlToday),
    remainingMaxLoss: Math.max(0, input.maxLossLimit + input.realizedPnlTotal)
  };
}

export function evaluateAccountSafety(input: AccountRiskInput): AccountSafety {
  const risk = calculateAccountRisk(input);
  const dailyRatio = ratioRemaining(risk.remainingDailyLoss, input.dailyLossLimit);
  const maxRatio = ratioRemaining(risk.remainingMaxLoss, input.maxLossLimit);

  if (dailyRatio <= 0) {
    return { ...risk, status: "DANGER", reason: "Daily loss limit reached." };
  }

  if (maxRatio <= 0) {
    return { ...risk, status: "DANGER", reason: "Max loss limit reached." };
  }

  const closestLimit = dailyRatio <= maxRatio ? "Daily" : "Max";
  const closestRatio = Math.min(dailyRatio, maxRatio);

  if (closestRatio <= ATTENTION_THRESHOLD) {
    return {
      ...risk,
      status: "ATTENTION",
      reason: `${closestLimit} loss budget is below 20%.`
    };
  }

  return { ...risk, status: "SAFE", reason: "Loss budgets are healthy." };
}

export function calculateProfitTargetProgress(input: ProfitTargetInput): ProfitTargetProgress {
  const currentProfit = input.currentCapital - input.initialCapital;
  const progressPercent =
    input.profitTarget <= 0 ? 100 : clamp((currentProfit / input.profitTarget) * 100, 0, 100);

  return {
    ...input,
    currentProfit,
    progressPercent,
    remainingProfit: Math.max(0, input.profitTarget - currentProfit)
  };
}

function ratioRemaining(remaining: number, limit: number): number {
  if (limit <= 0) {
    return remaining <= 0 ? 0 : 1;
  }

  return remaining / limit;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
