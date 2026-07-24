import type { ProjectRow } from "./types.js";
import { projectFixtures } from "./fixtures.js";

/**
 * The projects data-access boundary. Components depend on this, not on where
 * the rows come from. In Phase 7 the body becomes a fetch against
 * `@sensegrid/contracts`; `fixtures.ts` is deleted and nothing else changes.
 */
export async function getProjects(): Promise<ProjectRow[]> {
  return projectFixtures;
}
