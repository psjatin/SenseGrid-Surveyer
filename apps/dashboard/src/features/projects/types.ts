import type { Route } from "next";
import type { Tone } from "@sensegrid/ui";

/** Survey type — the kinds of study a project runs. */
export type SurveyType = "O-D Interview" | "Pedestrian Count";

/**
 * A row in the Projects table (a view model, not a persisted entity). `status`
 * is a design-system {@link Tone}; the API layer maps a real project status
 * onto it when the backend lands.
 */
export interface ProjectRow {
  id: string;
  name: string;
  client: string;
  type: SurveyType;
  points: number;
  /** Completion, 0–100. */
  pct: number;
  status: Tone;
  statusLabel?: string;
  updated: string;
  href: Route;
}
