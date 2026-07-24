import { requireUser } from "../../lib/auth.js";
import { ConsoleShell } from "../../components/layout/console-shell.js";

/**
 * Layout for every authenticated console route.
 *
 * `(console)` is a route group — the parentheses mean it adds no URL segment,
 * so the dashboard still lives at `/`. It exists to give the authenticated
 * pages a shared layout that `/login` does not get.
 *
 * The user is resolved here, on the server, and passed down. That means the
 * rail renders with the real identity in the first HTML response — no
 * client-side fetch, no avatar popping in after hydration.
 */
export default async function ConsoleLayout({ children }: { children: React.ReactNode }) {
  // Middleware already gates this, but the check is repeated where the data is
  // read — see lib/auth.ts for why belt-and-braces is the right call here.
  const user = await requireUser();

  // Display name comes from Supabase user metadata, falling back to the local
  // part of the email so the rail never renders an empty name.
  const metadata = user.user_metadata as { full_name?: string; role?: string } | null;
  const userName = metadata?.full_name ?? user.email?.split("@")[0] ?? "Account";
  const userRole = metadata?.role ?? "Supervisor";

  return (
    <ConsoleShell userName={userName} userRole={userRole}>
      {children}
    </ConsoleShell>
  );
}
