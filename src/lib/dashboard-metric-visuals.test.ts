import { describe, expect, it } from "vitest";
import { getDashboardMetricVisual } from "./dashboard-metric-visuals";

describe("getDashboardMetricVisual", () => {
  it("matches dashboard metric icons and sparkline colors from the mockup", () => {
    expect(getDashboardMetricVisual("Winrate")).toMatchObject({
      icon: "target",
      stroke: "#b95cff",
      fill: "#8b3dff55"
    });

    expect(getDashboardMetricVisual("Profit factor")).toMatchObject({
      icon: "scale",
      stroke: "#b95cff",
      fill: "#8b3dff55"
    });

    expect(getDashboardMetricVisual("Drawdown max")).toMatchObject({
      icon: "trending-down",
      stroke: "#ff4da6",
      fill: "#ff4da633"
    });

    expect(getDashboardMetricVisual("PNL du mois")).toMatchObject({
      icon: "trending-up",
      stroke: "#b95cff",
      fill: "#8b3dff55"
    });

    expect(getDashboardMetricVisual("Risque moyen")).toMatchObject({
      icon: "shield",
      stroke: "#b95cff",
      fill: "#8b3dff55"
    });
  });
});
