import type { FileItem } from "../../components/file-list.js";

/** DEV FIXTURE — replaced by an API call in Phase 7; nothing else changes. */
const recentReports: FileItem[] = [
  { ext: "PDF", name: "NH-48 Corridor — Weekly progress report", meta: "Generated today 08:10 · 2.2 MB" },
  { ext: "XLS", name: "Pune Metro L3 — Pedestrian counts Day 1-4", meta: "Generated yesterday · 6.4 MB" },
  { ext: "GIS", name: "All active projects — point layer", meta: "Generated 20 Jul · 1.1 MB" },
  { ext: "XLS", name: "Kochi Water Metro — Final O-D matrix", meta: "Generated 18 Jul · 3.9 MB" },
];

/** Reports data-access boundary. */
export async function getRecentReports(): Promise<FileItem[]> {
  return recentReports;
}
