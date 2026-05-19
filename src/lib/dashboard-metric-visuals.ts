export type DashboardMetricIcon = "target" | "scale" | "trending-down" | "trending-up" | "shield";

export type DashboardMetricVisual = {
  icon: DashboardMetricIcon;
  stroke: string;
  fill: string;
  iconClassName: string;
};

const violetSparkline = {
  stroke: "#b95cff",
  fill: "#8b3dff55"
};

const metricVisuals: Record<string, DashboardMetricVisual> = {
  Winrate: {
    icon: "target",
    iconClassName: "text-brandSoft",
    ...violetSparkline
  },
  "Profit factor": {
    icon: "scale",
    iconClassName: "text-brandSoft",
    ...violetSparkline
  },
  "Drawdown max": {
    icon: "trending-down",
    iconClassName: "text-pink-400",
    stroke: "#ff4da6",
    fill: "#ff4da633"
  },
  "PNL du mois": {
    icon: "trending-up",
    iconClassName: "text-brandSoft",
    ...violetSparkline
  },
  "Risque moyen": {
    icon: "shield",
    iconClassName: "text-brandSoft",
    ...violetSparkline
  }
};

export function getDashboardMetricVisual(label: string): DashboardMetricVisual {
  return metricVisuals[label] ?? {
    icon: "trending-up",
    iconClassName: "text-brandSoft",
    ...violetSparkline
  };
}
