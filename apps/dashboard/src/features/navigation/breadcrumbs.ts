import type { Route } from "next";
import { navItems } from "../../components/layout/nav-items.js";

/**
 * A single crumb in the topbar trail. The leaf (current page) omits `href`;
 * everything before it links back up the hierarchy.
 */
export interface Breadcrumb {
  label: string;
  /** Absent on the current page — the leaf is not a link. */
  href?: Route;
}

/**
 * Top-level route → label, derived from the single navigation registry so a
 * page rename happens in exactly one place ([nav-items.ts]) and can never drift
 * between the sidebar and the breadcrumb.
 */
const ROUTE_TITLES: Record<string, string> = Object.fromEntries(
  navItems.map((item) => [item.href, item.label]),
);

/**
 * Labels for known *deeper* segments where a humanized slug would read wrong
 * (e.g. "points" → "Survey Points"). This is the only place page titles live;
 * components never hardcode them. Extend as sub-routes land — anything not
 * listed falls back to {@link humanize}, and dynamic entity names (a project's
 * title) are supplied at call time via `overrides`.
 */
const SEGMENT_TITLES: Record<string, string> = {
  points: "Survey Points",
  sessions: "Sessions",
  assignments: "Assignments",
  responses: "Responses",
};

/** Turn a URL slug into a readable label: "survey-points" → "Survey Points". */
function humanize(segment: string): string {
  return segment.replace(/[-_]+/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Build the breadcrumb trail for a pathname.
 *
 * Purely a function of the URL plus an optional `overrides` map, keyed by the
 * accumulated path — that is the seam through which a page injects a resolved
 * entity name it fetched (e.g. `{ "/projects/cprr": "Chennai Peripheral Ring
 * Road" }`) without this module, or any component, knowing what a project is.
 *
 * @example
 * buildBreadcrumbs("/projects/cprr/points", { "/projects/cprr": "Chennai PRR" })
 * // → [Projects → /projects] [Chennai PRR → /projects/cprr] [Survey Points]
 */
export function buildBreadcrumbs(
  pathname: string,
  overrides: Record<string, string> = {},
): Breadcrumb[] {
  const segments = pathname.split("/").filter(Boolean);

  // Root ("/") is the dashboard — a single, current crumb.
  if (segments.length === 0) {
    return [{ label: overrides["/"] ?? ROUTE_TITLES["/"] ?? "Dashboard" }];
  }

  const crumbs: Breadcrumb[] = [];
  let path = "";
  segments.forEach((segment, index) => {
    path += `/${segment}`;
    const isLast = index === segments.length - 1;
    const label =
      overrides[path] ?? ROUTE_TITLES[path] ?? SEGMENT_TITLES[segment] ?? humanize(segment);
    // `path` is assembled from real route segments; typedRoutes can't infer that
    // statically, so this is the one place the cast is warranted.
    crumbs.push({ label, href: isLast ? undefined : (path as Route) });
  });
  return crumbs;
}
