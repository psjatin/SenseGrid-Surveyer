/**
 * Dashboard home feature.
 *
 * The route (`app/(console)/page.tsx`) composes `getDashboardData` +
 * `DashboardView`. Everything the page renders flows through the data layer, so
 * swapping fixtures for the API touches only `data.ts`.
 */
export { getDashboardData } from "./data.js";
export { DashboardView } from "./dashboard-view.js";
export type { DashboardData } from "./types.js";
