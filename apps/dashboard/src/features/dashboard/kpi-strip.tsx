import { StatCard, StatCardGroup } from "@sensegrid/ui";
import type { Kpi } from "./types.js";

/**
 * The dashboard KPI strip — a joined row of stat cells.
 *
 * Reuses the design system's `StatCardGroup`/`StatCard` (which own the joined
 * border, the mono tabular value, and the "value is never tinted" rule). This
 * component only maps the KPI view models onto them.
 */
export function KpiStrip({ kpis }: { kpis: Kpi[] }) {
  return (
    <StatCardGroup columns={7}>
      {kpis.map((kpi) => (
        <StatCard
          key={kpi.label}
          label={kpi.label}
          value={kpi.value}
          hint={kpi.hint}
          hintTone={kpi.hintTone}
        />
      ))}
    </StatCardGroup>
  );
}
