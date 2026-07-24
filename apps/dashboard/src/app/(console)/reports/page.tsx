import { getRecentReports } from "../../../features/reports/data.js";
import { ReportsView } from "../../../features/reports/reports-view.js";

/** Authenticated, request-dependent — render dynamically, never prerender. */
export const dynamic = "force-dynamic";

export default async function ReportsPage() {
  const recentReports = await getRecentReports();
  return <ReportsView recentReports={recentReports} />;
}
