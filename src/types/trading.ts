export type AccountSafetyStatus = "SAFE" | "ATTENTION" | "DANGER";

export type TradeDirection = "BUY" | "SELL";

export type TradeResult = "WIN" | "LOSS" | "BREAKEVEN";

export type TradingPermissionReason =
  | "Daily risk limit reached."
  | "Weekly loss limit reached."
  | "Consecutive loss limit reached."
  | "Planned risk/reward is below minimum."
  | "Session is not allowed by the plan."
  | "Symbol is not allowed by the plan.";

export interface AccountRiskInput {
  capital: number;
  dailyLossLimit: number;
  maxLossLimit: number;
  realizedPnlToday: number;
  realizedPnlTotal: number;
}

export interface AccountRisk {
  remainingDailyLoss: number;
  remainingMaxLoss: number;
}

export interface AccountSafety extends AccountRisk {
  status: AccountSafetyStatus;
  reason: string;
}

export interface ProfitTargetInput {
  initialCapital: number;
  currentCapital: number;
  profitTarget: number;
}

export interface ProfitTargetProgress {
  initialCapital: number;
  currentCapital: number;
  profitTarget: number;
  currentProfit: number;
  progressPercent: number;
  remainingProfit: number;
}

export interface RiskAmountInput {
  capital: number;
  riskPercent: number;
}

export interface PlannedTradeInput {
  direction: TradeDirection;
  entryPrice: number;
  stopLoss: number;
  takeProfit: number;
}

export interface RealizedTradeInput {
  direction: TradeDirection;
  entryPrice: number;
  stopLoss: number;
  exitPrice: number;
}

export interface TradingPermissionInput {
  dailyRiskUsedPercent: number;
  maxDailyRiskPercent: number;
  weeklyPnl: number;
  maxWeeklyLoss: number;
  consecutiveLosses: number;
  maxConsecutiveLosses: number;
  plannedRiskReward: number;
  minRiskReward: number;
  session: string;
  allowedSessions: string[];
  symbol: string;
  allowedSymbols: string[];
}

export interface TradingPermission {
  allowed: boolean;
  reasons: TradingPermissionReason[];
}
