import { getUser } from "../../lib/auth.js";
import { DashboardView, getDashboardData } from "../../features/dashboard/index.js";

/**
 * Dashboard home — the console index (`/`).
 *
 * Authenticated and request-dependent (it reads the signed-in user), so it must
 * render dynamically rather than being prerendered at build time.
 */
export const dynamic = "force-dynamic";

export default async function DashboardHomePage() {
  const [data, user] = await Promise.all([getDashboardData(), getUser()]);

  const metadata = user?.user_metadata as { full_name?: string } | null;
  const name = metadata?.full_name?.split(" ")[0] ?? user?.email?.split("@")[0] ?? "there";

  return <DashboardView data={data} name={name} />;
}
