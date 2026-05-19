import { evaluateAccountSafety, calculateProfitTargetProgress } from "@/lib/domain/account";
import { evaluateTradingPermission } from "@/lib/domain/plan";
import { calculateRealizedRiskReward, getTradeResult } from "@/lib/domain/trade";
import type { AccountSafetyStatus, TradeDirection, TradeResult } from "@/types/trading";

export interface EquityPoint {
  date: string;
  label: string;
  equity: number;
  pnl: number;
}

export interface JournalTrade {
  id: string;
  date: string;
  symbol: string;
  direction: TradeDirection;
  lot: number;
  entryPrice: number;
  stopLoss: number;
  exitPrice: number;
  riskPercent: number;
  pnl: number;
  strategy: string;
  session: string;
  note: string;
  result: TradeResult;
  rMultiple: number;
}

export interface PropFirmAccount {
  id: string;
  firm: string;
  accountName: string;
  phase: string;
  currentCapital: number;
  initialCapital: number;
  targetProfit: number;
  dailyLossLimit: number;
  maxLossLimit: number;
  realizedPnlToday: number;
  realizedPnlTotal: number;
  leverage: string;
  region: string;
  platform: string;
  startedAt: string;
  status: AccountSafetyStatus;
  statusLabel: string;
  targetProgress: number;
  remainingProfit: number;
  remainingDailyLoss: number;
  remainingMaxLoss: number;
}

export interface MetricCard {
  label: string;
  value: string;
  detail: string;
  trend: string;
  tone: "gain" | "loss" | "neutral" | "warning";
}

const rawTrades = [
  {
    id: "trd-001",
    date: "2025-05-28T09:41:00",
    symbol: "EURUSD",
    direction: "BUY" as const,
    lot: 0.75,
    entryPrice: 1.08125,
    stopLoss: 1.07794,
    exitPrice: 1.08876,
    riskPercent: 0.75,
    pnl: 612.45,
    strategy: "Breakout London",
    session: "London",
    note: "Cassure propre apres consolidation."
  },
  {
    id: "trd-002",
    date: "2025-05-28T08:22:00",
    symbol: "NAS100",
    direction: "SELL" as const,
    lot: 0.5,
    entryPrice: 18730.4,
    stopLoss: 18804.1,
    exitPrice: 18543.6,
    riskPercent: 0.6,
    pnl: -245.1,
    strategy: "Smart Money",
    session: "New York",
    note: "Entree un peu tardive sur impulsion."
  },
  {
    id: "trd-003",
    date: "2025-05-27T15:33:00",
    symbol: "XAUUSD",
    direction: "BUY" as const,
    lot: 0.3,
    entryPrice: 2328.11,
    stopLoss: 2320.6,
    exitPrice: 2336.45,
    riskPercent: 0.5,
    pnl: 189.3,
    strategy: "Reversal",
    session: "New York",
    note: "Rejet net sur zone hebdo."
  },
  {
    id: "trd-004",
    date: "2025-05-27T11:05:00",
    symbol: "GBPUSD",
    direction: "SELL" as const,
    lot: 0.4,
    entryPrice: 1.27455,
    stopLoss: 1.28135,
    exitPrice: 1.26568,
    riskPercent: 0.7,
    pnl: 356.8,
    strategy: "Breakout London",
    session: "London",
    note: "Gestion partielle conforme au plan."
  },
  {
    id: "trd-005",
    date: "2025-05-27T10:12:00",
    symbol: "US30",
    direction: "BUY" as const,
    lot: 0.2,
    entryPrice: 39512.2,
    stopLoss: 39310.8,
    exitPrice: 39261,
    riskPercent: 0.4,
    pnl: -102.35,
    strategy: "Order Blocks",
    session: "New York",
    note: "Sortie selon invalidation."
  }
];

export const journalTrades: JournalTrade[] = rawTrades.map((trade) => ({
  ...trade,
  result: getTradeResult(trade.pnl),
  rMultiple: calculateRealizedRiskReward(trade)
}));

export const equityCurve: EquityPoint[] = [
  { date: "2025-04-28", label: "28 Avr", equity: 65080, pnl: -40 },
  { date: "2025-04-29", label: "29 Avr", equity: 64120, pnl: -320 },
  { date: "2025-04-30", label: "30 Avr", equity: 63280, pnl: -280 },
  { date: "2025-05-01", label: "1 Mai", equity: 66250, pnl: 310 },
  { date: "2025-05-02", label: "2 Mai", equity: 69100, pnl: 520 },
  { date: "2025-05-03", label: "3 Mai", equity: 70340, pnl: 180 },
  { date: "2025-05-04", label: "4 Mai", equity: 74120, pnl: 640 },
  { date: "2025-05-05", label: "5 Mai", equity: 75880, pnl: 220 },
  { date: "2025-05-06", label: "6 Mai", equity: 74980, pnl: -140 },
  { date: "2025-05-07", label: "7 Mai", equity: 76320, pnl: 260 },
  { date: "2025-05-08", label: "8 Mai", equity: 74220, pnl: -380 },
  { date: "2025-05-09", label: "9 Mai", equity: 70540, pnl: -620 },
  { date: "2025-05-10", label: "10 Mai", equity: 71880, pnl: 110 },
  { date: "2025-05-11", label: "11 Mai", equity: 72410, pnl: 90 },
  { date: "2025-05-12", label: "12 Mai", equity: 72190, pnl: -60 },
  { date: "2025-05-13", label: "13 Mai", equity: 75420, pnl: 540 },
  { date: "2025-05-14", label: "14 Mai", equity: 74880, pnl: -120 },
  { date: "2025-05-15", label: "15 Mai", equity: 78120, pnl: 470 },
  { date: "2025-05-16", label: "16 Mai", equity: 81940, pnl: 680 },
  { date: "2025-05-17", label: "17 Mai", equity: 80380, pnl: -250 },
  { date: "2025-05-18", label: "18 Mai", equity: 80420, pnl: 20 },
  { date: "2025-05-19", label: "19 Mai", equity: 82890, pnl: 390 },
  { date: "2025-05-20", label: "20 Mai", equity: 81240, pnl: -310 },
  { date: "2025-05-21", label: "21 Mai", equity: 83380, pnl: 420 },
  { date: "2025-05-22", label: "22 Mai", equity: 85120, pnl: 560 },
  { date: "2025-05-23", label: "23 Mai", equity: 85870, pnl: 180 },
  { date: "2025-05-24", label: "24 Mai", equity: 83100, pnl: -410 },
  { date: "2025-05-25", label: "25 Mai", equity: 83960, pnl: 160 },
  { date: "2025-05-26", label: "26 Mai", equity: 82170, pnl: -220 },
  { date: "2025-05-27", label: "27 Mai", equity: 83790, pnl: 360 },
  { date: "2025-05-28", label: "28 Mai", equity: 78432.21, pnl: 542.63 }
];

const accountRisk = evaluateAccountSafety({
  capital: 78432.21,
  dailyLossLimit: 5000,
  maxLossLimit: 20000,
  realizedPnlToday: 542.63,
  realizedPnlTotal: 3432.21
});

const accountTarget = calculateProfitTargetProgress({
  initialCapital: 75000,
  currentCapital: 78432.21,
  profitTarget: 10000
});

export const propFirmAccounts: PropFirmAccount[] = [
  {
    id: "ftmo-928345",
    firm: "FTMO",
    accountName: "FTMO Account 928345",
    phase: "Challenge - Phase de verification",
    currentCapital: 78432.21,
    initialCapital: 75000,
    targetProfit: 10000,
    dailyLossLimit: 5000,
    maxLossLimit: 20000,
    realizedPnlToday: 542.63,
    realizedPnlTotal: 3432.21,
    leverage: "1:100",
    region: "Europe",
    platform: "MT5",
    startedAt: "15 Mai 2025",
    status: accountRisk.status,
    statusLabel: accountRisk.status === "SAFE" ? "SAFE" : accountRisk.status,
    targetProgress: accountTarget.progressPercent,
    remainingProfit: accountTarget.remainingProfit,
    remainingDailyLoss: accountRisk.remainingDailyLoss,
    remainingMaxLoss: accountRisk.remainingMaxLoss
  },
  {
    id: "topstep-combine",
    firm: "TopStep",
    accountName: "TopStep Combine",
    phase: "Evaluation",
    currentCapital: 24317.5,
    initialCapital: 25000,
    targetProfit: 6000,
    dailyLossLimit: 2500,
    maxLossLimit: 4000,
    realizedPnlToday: -1820,
    realizedPnlTotal: -2490,
    leverage: "Futures",
    region: "US",
    platform: "Tradovate",
    startedAt: "11 Mai 2025",
    status: "ATTENTION",
    statusLabel: "ATTENTION",
    targetProgress: 0,
    remainingProfit: 6682.5,
    remainingDailyLoss: 680,
    remainingMaxLoss: 1510
  },
  {
    id: "the5ers-high-stakes",
    firm: "The5ers",
    accountName: "The5ers High Stakes",
    phase: "Instant Funding",
    currentCapital: 15890.3,
    initialCapital: 12710.3,
    targetProfit: 5000,
    dailyLossLimit: 1250,
    maxLossLimit: 2500,
    realizedPnlToday: 240,
    realizedPnlTotal: 3180,
    leverage: "1:30",
    region: "Europe",
    platform: "MT5",
    startedAt: "03 Mai 2025",
    status: "SAFE",
    statusLabel: "SAFE",
    targetProgress: 63.56,
    remainingProfit: 1820,
    remainingDailyLoss: 1490,
    remainingMaxLoss: 5680
  },
  {
    id: "fundednext-eval",
    firm: "FundedNext",
    accountName: "FundedNext Evaluation",
    phase: "Evaluation",
    currentCapital: 0,
    initialCapital: 0,
    targetProfit: 8000,
    dailyLossLimit: 5000,
    maxLossLimit: 10000,
    realizedPnlToday: -5000,
    realizedPnlTotal: -10000,
    leverage: "1:100",
    region: "Global",
    platform: "MT5",
    startedAt: "02 Mai 2025",
    status: "DANGER",
    statusLabel: "DANGER",
    targetProgress: 0,
    remainingProfit: 8000,
    remainingDailyLoss: 0,
    remainingMaxLoss: 0
  }
];

export const activeAccount = propFirmAccounts[0];

export const dashboardMetrics: MetricCard[] = [
  { label: "Winrate", value: "63.64%", detail: "vs 30 derniers jours", trend: "+6.25%", tone: "gain" },
  { label: "Profit factor", value: "1.82", detail: "vs 30 derniers jours", trend: "+0.23", tone: "gain" },
  { label: "Drawdown max", value: "6.21%", detail: "vs 30 derniers jours", trend: "-2.13%", tone: "warning" },
  { label: "PNL du mois", value: "$4,275.64", detail: "vs mois precedent", trend: "+18.75%", tone: "gain" },
  { label: "Risque moyen", value: "0.85%", detail: "vs 30 derniers jours", trend: "-0.07%", tone: "gain" }
];

export const strategyBreakdown = [
  { name: "Breakout London", value: 14 },
  { name: "Smart Money", value: 11 },
  { name: "Reversal", value: 8 },
  { name: "Order Blocks", value: 5 },
  { name: "Autres", value: 4 }
];

export const planPermission = evaluateTradingPermission({
  dailyRiskUsedPercent: 0.75,
  maxDailyRiskPercent: 1.5,
  weeklyPnl: 3248.75,
  maxWeeklyLoss: 3000,
  consecutiveLosses: 0,
  maxConsecutiveLosses: 2,
  plannedRiskReward: 2.4,
  minRiskReward: 2,
  session: "London",
  allowedSessions: ["London", "New York"],
  symbol: "EURUSD",
  allowedSymbols: ["EURUSD", "GBPUSD", "NAS100", "XAUUSD", "US30"]
});

export const tradingPlan = {
  profile: [
    ["Style de trading", "Intraday"],
    ["Timeframe principal", "1H / 15m"],
    ["Marches trades", "Forex / Indices"],
    ["Sessions favorites", "London / New York"],
    ["Edge principal", "Momentum + Structure"],
    ["Conditions ideales", "Tendance claire, volatilite moderee"]
  ],
  riskRules: [
    { label: "Max daily loss", value: "1.5%", tone: "critical" },
    { label: "Stop apres 2 pertes", value: "Consecutives", tone: "critical" },
    { label: "Risque par trade", value: "0.5% - 1%", tone: "important" },
    { label: "Max 3 trades / jour", value: "Qualite > Quantite", tone: "important" }
  ],
  routine: [
    "Analyse du contexte marche (HTF)",
    "Identification des zones cles",
    "Attendre le setup selon criteres",
    "Confirmation sur TF inferieur",
    "Entree avec plan defini",
    "Gestion du trade (plan strict)",
    "Sortie selon plan",
    "Journaliser le trade"
  ],
  checklist: [
    "J'ai bien analyse le marche global",
    "Ma strategie est claire et valide",
    "Le setup respecte mes criteres",
    "Le ratio risque/recompense est >= 1:2",
    "Je connais mon niveau d'invalidation",
    "Je risque entre 0.5% et 1% max",
    "Je suis dans un bon etat mental",
    "Aucune news a fort impact imminente",
    "Je suis focus et sans distraction",
    "Je suis pret a accepter n'importe quel resultat"
  ],
  alerts: [
    "Erreur la plus frequente ce mois-ci: sorties prematurees",
    "Regle la plus souvent ignoree: attendre confirmation TF inferieur",
    "Derniere alerte discipline: risque depasse hier",
    "Recommendation IA du jour: le marche favorise les achats sur replis"
  ]
};

export const economicCalendar = [
  { time: "14:30", currency: "USD", event: "CPI m/m", impact: 3, eta: "2h 15m" },
  { time: "14:30", currency: "USD", event: "Core CPI m/m", impact: 3, eta: "2h 15m" },
  { time: "16:00", currency: "USD", event: "FOMC Meeting Minutes", impact: 3, eta: "3h 45m" },
  { time: "10:00", currency: "EUR", event: "German ZEW Sentiment", impact: 2, eta: "4h 20m" },
  { time: "11:00", currency: "EUR", event: "GDP q/q", impact: 2, eta: "5h 20m" },
  { time: "13:00", currency: "GBP", event: "BoE Gov Bailey Speaks", impact: 3, eta: "7h 20m" },
  { time: "23:50", currency: "JPY", event: "Trade Balance", impact: 1, eta: "17h 10m" },
  { time: "08:00", currency: "GBP", event: "Claimant Count Change", impact: 2, eta: "18h 30m" },
  { time: "09:30", currency: "EUR", event: "Manufacturing PMI", impact: 2, eta: "20h 00m" },
  { time: "18:00", currency: "USD", event: "Fed Chair Powell Speaks", impact: 3, eta: "1d 4h" }
];
