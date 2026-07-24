"use client";

import { Search } from "lucide-react";
import { useSearch } from "./search-context.js";

/**
 * The topbar search launcher.
 *
 * Opens the ⌘K palette on click; the keyboard shortcut works globally via
 * {@link SearchProvider}. Responsive by design: a full labelled pill from `sm`
 * up, collapsing to an icon-only button on phones where the topbar is tight.
 * The accessible name is present in both states.
 */
export function SearchTrigger() {
  const { open } = useSearch();

  return (
    <button
      type="button"
      onClick={open}
      aria-label="Search anything"
      aria-keyshortcuts="Meta+K Control+K"
      className="flex h-8 w-8 items-center justify-center gap-2 rounded-lg border border-border bg-background px-0 text-sm text-subtle-foreground transition-colors hover:border-border-strong hover:bg-card sm:w-60 sm:justify-start sm:px-3"
    >
      <Search className="size-[15px] shrink-0" strokeWidth={1.5} aria-hidden />
      <span className="hidden sm:inline">Search anything…</span>
      <kbd className="ml-auto hidden rounded-md border border-border bg-card px-1.5 py-0.5 font-mono text-2xs sm:inline-block">
        ⌘K
      </kbd>
    </button>
  );
}
