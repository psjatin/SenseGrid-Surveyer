import {
  Card,
  CardAction,
  CardHeader,
  CardTitle,
  PageContainer,
  StatusDot,
} from "@sensegrid/ui";
import { KpiStrip } from "./kpi-strip.js";
import { FieldMap } from "./field-map.js";
import { LiveActivity } from "./live-activity.js";
import { ProjectProgress } from "./project-progress.js";
import { AlertsPanel } from "./alerts-panel.js";
import { SubmissionsPanel } from "./submissions-panel.js";
import type { DashboardData } from "./types.js";

/** Time-of-day greeting from the server's current hour. */
function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

/**
 * Dashboard home — the composition.
 *
 * A Server Component: it receives already-resolved data and renders. The only
 * client islands are the map and the live feed, which mark themselves. The
 * layout is a two-column grid on `lg` and up (map/progress on the left, the
 * live rail on the right); it stacks on narrow viewports.
 */
export function DashboardView({ data, name }: { data: DashboardData; name: string }) {
  const today = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  return (
    <PageContainer className="space-y-5">
      <header className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
        <h1 className="text-3xl font-semibold tracking-tightest text-foreground">
          {greeting()}, {name}
        </h1>
        <span className="text-sm text-subtle-foreground">{today}</span>
        <span className="ml-auto flex items-center gap-2 text-xs font-medium text-status-done">
          <StatusDot tone="done" pulse />
          Live
        </span>
      </header>

      <KpiStrip kpis={data.kpis} />

      <div className="grid items-start gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card overflow="hidden">
            <CardHeader>
              <CardTitle>Field network — active survey points</CardTitle>
              <CardAction>{data.mapPoints.length} points</CardAction>
            </CardHeader>
            <FieldMap points={data.mapPoints} fit className="h-[21.25rem]" />
          </Card>

          <ProjectProgress projects={data.projects} />
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <LiveActivity base={data.activity} stream={data.liveActivity} />
          <AlertsPanel alerts={data.alerts} />
          <SubmissionsPanel submissions={data.submissions} />
        </div>
      </div>
    </PageContainer>
  );
}
