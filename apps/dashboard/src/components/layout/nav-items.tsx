import { BarChart3, FolderOpen, LayoutDashboard, Settings, Upload, Users } from "lucide-react";
import type { Route } from "next";
import type { LucideIcon } from "lucide-react";

/**
 * The console's navigation.
 *
 * This is the *content* half of the sidebar; the chrome lives in
 * `@sensegrid/ui`. Adding a module is one entry here plus a route folder — no
 * design-system change, which is the whole point of that split.
 *
 * `href` is typed as `Route` so `typedRoutes` rejects a link to a page that
 * does not exist. A dead nav entry becomes a build failure rather than a 404
 * someone finds in production.
 */
export interface NavItem {
  href: Route;
  label: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderOpen },
  { href: "/people", label: "People", icon: Users },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/imports", label: "Imports", icon: Upload },
  { href: "/settings", label: "Settings", icon: Settings },
];

/**
 * Whether a nav entry is the active one.
 *
 * The dashboard lives at "/", so an exact match is required for it — a prefix
 * match would light it up on every page. Every other entry uses a prefix match
 * so nested routes (`/projects/cprr/points`) keep "Projects" highlighted.
 */
export function isNavItemActive(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
