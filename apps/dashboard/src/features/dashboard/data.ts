import type { DashboardData } from "./types.js";
import { dashboardFixture } from "./fixtures.js";

/**
 * The dashboard's single data-access boundary.
 *
 * Components depend on this function, never on where the data comes from. Today
 * it resolves dev fixtures; in Phase 7 the body becomes a fetch against
 * `@sensegrid/contracts` (or a React Query hook) and `fixtures.ts` is deleted —
 * no component changes. It is already `async` so that swap is invisible to callers.
 */
export async function getDashboardData(): Promise<DashboardData> {
  return dashboardFixture;
}
