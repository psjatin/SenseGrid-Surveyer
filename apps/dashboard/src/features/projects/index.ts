/**
 * Projects module.
 *
 * The route (`app/(console)/projects/page.tsx`) fetches rows via `getProjects`
 * and renders the `ProjectsTable`. Data flows through the boundary, so the API
 * swap in Phase 7 touches only `data.ts`.
 */
export { getProjects } from "./data.js";
export { ProjectsTable } from "./projects-table.js";
export type { ProjectRow, SurveyType } from "./types.js";
export { getProject } from "./workspace-data.js";
export { ProjectWorkspace } from "./workspace.js";
export type { ProjectDetail } from "./workspace-data.js";
