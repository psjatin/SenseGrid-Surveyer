import type { Route } from "next";
import type { Tone } from "@sensegrid/ui";

/**
 * Dashboard **view models**.
 *
 * These describe what the dashboard renders, not how it is persisted. The
 * `status`/`tone` fields are typed as the design system's {@link Tone} because
 * that is what the presentational primitives (StatusDot, Progress, Badge)
 * consume. When real survey entities land in `@sensegrid/domain`, the API layer
 * maps a domain status onto a tone here — the components never change.
 */

/** A single cell in the KPI strip. `hint` is the small line under the value. */
export interface Kpi {
  label: string;
  value: string;
  hint: string;
  hintTone?: Tone;
}

/** A marker on the field map. */
export interface MapPoint {
  lat: number;
  lng: number;
  name: string;
  status: Tone;
  meta: string;
}

/** One entry in the live activity feed. */
export interface ActivityItem {
  tone: Tone;
  text: string;
  time: string;
}

/** An alert row in the alerts panel. */
export interface AlertItem {
  tone: Tone;
  title: string;
  detail: string;
}

/** A recent-submission row. */
export interface SubmissionItem {
  id: string;
  point: string;
  time: string;
}

/** A project row in the "Project progress" panel. */
export interface ProjectSummary {
  id: string;
  name: string;
  client: string;
  pct: number;
  status: Tone;
  statusLabel?: string;
  href: Route;
}

/** Everything the dashboard page needs, in one typed payload. */
export interface DashboardData {
  kpis: Kpi[];
  mapPoints: MapPoint[];
  projects: ProjectSummary[];
  alerts: AlertItem[];
  submissions: SubmissionItem[];
  /** Seed feed shown on load. */
  activity: ActivityItem[];
  /** Messages the live feed rotates in to simulate a realtime stream. */
  liveActivity: ActivityItem[];
}
