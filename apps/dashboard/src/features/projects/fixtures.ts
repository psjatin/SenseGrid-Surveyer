import type { ProjectRow } from "./types.js";

/**
 * DEV FIXTURES — not production data.
 *
 * Isolated behind {@link getProjects} in `data.ts`; deleted (not edited) when
 * the API lands. Nothing outside the data layer imports this file.
 */
export const projectFixtures: ProjectRow[] = [
  { id: "cprr", name: "Chennai Peripheral Ring Road — O-D Study", client: "CMDA / L&T Infra", type: "O-D Interview", points: 6, pct: 68, status: "active", updated: "2m ago", href: "/projects/cprr" },
  { id: "pune-l3", name: "Pune Metro Line 3 — Station Pedestrian Survey", client: "Maha-Metro", type: "Pedestrian Count", points: 4, pct: 42, status: "active", updated: "18m ago", href: "/projects/pune-l3" },
  { id: "nh48", name: "NH-48 Vadodara–Mumbai Corridor O-D", client: "NHAI · RITES", type: "O-D Interview", points: 3, pct: 87, status: "active", updated: "1h ago", href: "/projects/nh48" },
  { id: "kochi-wm", name: "Kochi Water Metro — Access Mode Survey", client: "KMRL", type: "O-D Interview", points: 2, pct: 100, status: "warning", statusLabel: "In review", updated: "Yesterday", href: "/projects/kochi-wm" },
  { id: "blr-orr", name: "Bengaluru ORR Junction Pedestrian Counts", client: "BBMP", type: "Pedestrian Count", points: 8, pct: 0, status: "pending", statusLabel: "Draft", updated: "3d ago", href: "/projects/blr-orr" },
  { id: "hyd-rrr", name: "Hyderabad RRR Toll Plaza O-D", client: "HMDA", type: "O-D Interview", points: 5, pct: 100, status: "done", updated: "2w ago", href: "/projects/hyd-rrr" },
];
