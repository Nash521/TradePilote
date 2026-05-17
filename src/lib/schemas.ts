import { z } from "zod";

export const accountStatusSchema = z.enum(["SAFE", "ATTENTION", "DANGER"]);
export const tradeDirectionSchema = z.enum(["BUY", "SELL"]);
export const tradeResultSchema = z.enum(["WIN", "LOSS", "BREAKEVEN"]);

export const tradingAccountSchema = z.object({
  accountName: z.string().min(2),
  propFirmName: z.string().min(2),
  accountType: z.enum(["CHALLENGE", "FUNDED", "EVALUATION", "PERSONAL"]),
  initialCapital: z.coerce.number().positive(),
  currentCapital: z.coerce.number().positive(),
  profitTarget: z.coerce.number().positive(),
  dailyLossLimit: z.coerce.number().positive(),
  maxLossLimit: z.coerce.number().positive(),
  status: accountStatusSchema.default("SAFE")
});

export const tradeSchema = z.object({
  tradingAccountId: z.string().min(1),
  strategyId: z.string().optional(),
  symbol: z.string().min(2),
  direction: tradeDirectionSchema,
  entryPrice: z.coerce.number().positive(),
  stopLoss: z.coerce.number().positive(),
  takeProfit: z.coerce.number().positive().optional(),
  exitPrice: z.coerce.number().positive().optional(),
  lotSize: z.coerce.number().positive(),
  riskPercent: z.coerce.number().min(0).max(100),
  pnl: z.coerce.number(),
  result: tradeResultSchema,
  session: z.string().min(2),
  emotion: z.string().optional(),
  note: z.string().optional(),
  openedAt: z.coerce.date(),
  closedAt: z.coerce.date().optional()
});

export const tradingPlanSchema = z.object({
  name: z.string().min(2),
  maxRiskPerTrade: z.coerce.number().positive(),
  maxDailyRisk: z.coerce.number().positive(),
  maxWeeklyLoss: z.coerce.number().positive(),
  stopAfterLosses: z.coerce.number().int().positive(),
  allowedSessions: z.array(z.string().min(2)).min(1),
  allowedSymbols: z.array(z.string().min(2)).min(1),
  minimumRR: z.coerce.number().positive(),
  isActive: z.boolean().default(true)
});

export type TradingAccountInput = z.infer<typeof tradingAccountSchema>;
export type TradeInput = z.infer<typeof tradeSchema>;
export type TradingPlanInput = z.infer<typeof tradingPlanSchema>;
