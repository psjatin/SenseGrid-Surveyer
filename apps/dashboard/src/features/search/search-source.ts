import type { Route } from "next";
import { navItems } from "../../components/layout/nav-items.js";

/**
 * The category of a command-palette result. The console's design gives each a
 * distinct colored tag; the {@link SearchResultKind} → tone mapping lives in the
 * palette. New categories are added here as the backend gains searchable
 * entities — the view is already built for all of them.
 */
export type SearchResultKind = "Page" | "Project" | "Point" | "Person" | "Report" | "Response";

/** A single hit shown in the palette. Purely a view model — not a domain entity. */
export interface SearchResult {
  id: string;
  kind: SearchResultKind;
  label: string;
  /** Secondary line: client, assignment, location, etc. */
  sub?: string;
  href: Route;
}

/**
 * The palette's data dependency, expressed as an interface so the UI is
 * decoupled from where results come from. Wiring the backend later is a
 * one-file change: implement `search` against the API (it may return a promise)
 * and pass the new source to `<SearchProvider source={…}>`. No palette code
 * changes.
 */
export interface SearchSource {
  search(query: string): SearchResult[] | Promise<SearchResult[]>;
}

/**
 * Default source: the app's own navigation destinations.
 *
 * These are real routes from the single nav registry — not mock business data —
 * so ⌘K is useful from day one (jump to any page) and gains project/point/
 * person results the moment an API-backed source replaces this one.
 */
const pages: SearchResult[] = navItems.map((item) => ({
  id: `page:${item.href}`,
  kind: "Page",
  label: item.label,
  sub: "Go to page",
  href: item.href,
}));

export const navSearchSource = {
  search(query: string): SearchResult[] {
    const q = query.trim().toLowerCase();
    if (!q) return pages;
    return pages.filter((page) => `${page.label} ${page.sub ?? ""}`.toLowerCase().includes(q));
  },
} satisfies SearchSource;
