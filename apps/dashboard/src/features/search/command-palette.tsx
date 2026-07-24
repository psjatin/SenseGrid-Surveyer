"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  cn,
  toneSoftClass,
  type Tone,
} from "@sensegrid/ui";
import { useSearch } from "./search-context.js";
import type { SearchResult, SearchResultKind } from "./search-source.js";

/**
 * Category → tone, so each result's tag uses the console's status palette
 * rather than a bespoke color. Reuses the design system's tone classes.
 */
const kindTone: Record<SearchResultKind, Tone> = {
  Page: "neutral",
  Project: "active",
  Point: "done",
  Person: "warning",
  Report: "neutral",
  Response: "critical",
};

/**
 * The ⌘K command palette.
 *
 * A combobox over a listbox, following the WAI-ARIA pattern: the input owns
 * `aria-activedescendant` pointing at the highlighted option, arrow keys move
 * the highlight, Enter navigates, and `Esc` closes (handled by the Dialog).
 * Results come entirely through the injected {@link SearchSource}, so this
 * component never imports data — swapping in the API touches only the source.
 */
export function CommandPalette() {
  const { isOpen, setOpen, source } = useSearch();
  const router = useRouter();

  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<SearchResult[]>([]);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const listId = React.useId();

  // Reset to a clean slate each time the palette opens.
  React.useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [isOpen]);

  // Resolve results for the current query. The source may be async (a future
  // API), so we await it and guard against a stale response overwriting a newer
  // one when queries change quickly.
  React.useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    void Promise.resolve(source.search(query)).then((next) => {
      if (cancelled) return;
      setResults(next);
      setActiveIndex(0);
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen, query, source]);

  const go = React.useCallback(
    (result: SearchResult | undefined) => {
      if (!result) return;
      setOpen(false);
      router.push(result.href);
    },
    [router, setOpen],
  );

  function onInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (results.length === 0) return;
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActiveIndex((index) => (index + 1) % results.length);
        break;
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex((index) => (index - 1 + results.length) % results.length);
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        event.preventDefault();
        setActiveIndex(results.length - 1);
        break;
      case "Enter":
        event.preventDefault();
        go(results[activeIndex]);
        break;
      default:
        break;
    }
  }

  const hasQuery = query.trim().length > 0;

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogContent showClose={false} aria-describedby={undefined} className="w-[36rem]">
        <DialogTitle className="sr-only">Search</DialogTitle>

        <div className="flex items-center gap-3 border-b border-border-soft px-5 py-4">
          <Search className="size-[15px] shrink-0 text-subtle-foreground" aria-hidden />
          {/* A search palette exists to receive typing immediately, so focusing
              the input on open is the expected behaviour, not a focus trap. */}
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onInputKeyDown}
            role="combobox"
            aria-expanded
            aria-controls={listId}
            aria-activedescendant={
              results.length > 0 ? `${listId}-option-${activeIndex}` : undefined
            }
            aria-label="Search projects, points, surveyors, reports"
            placeholder="Search projects, points, surveyors, reports…"
            className="flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-faint"
          />
          <kbd className="rounded-md border border-border px-1.5 py-0.5 font-mono text-2xs text-subtle-foreground">
            esc
          </kbd>
        </div>

        <ul id={listId} role="listbox" aria-label="Search results" className="max-h-80 overflow-auto p-2">
          {results.map((result, index) => (
            <li key={result.id} role="option" id={`${listId}-option-${index}`} aria-selected={index === activeIndex}>
              <button
                type="button"
                tabIndex={-1}
                onClick={() => go(result)}
                onMouseMove={() => setActiveIndex(index)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                  index === activeIndex ? "bg-accent" : "hover:bg-subtle",
                )}
              >
                <span
                  className={cn(
                    "w-16 shrink-0 rounded-md px-1.5 py-0.5 text-center text-2xs font-semibold uppercase tracking-label",
                    toneSoftClass[kindTone[result.kind]],
                  )}
                >
                  {result.kind}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-foreground">
                    {result.label}
                  </span>
                  {result.sub ? (
                    <span className="block truncate text-xs text-subtle-foreground">
                      {result.sub}
                    </span>
                  ) : null}
                </span>
                <span className="ml-auto font-mono text-xs text-faint" aria-hidden>
                  ↵
                </span>
              </button>
            </li>
          ))}

          {hasQuery && results.length === 0 ? (
            <li className="p-7 text-center text-sm text-subtle-foreground">
              No matches for “{query.trim()}”
            </li>
          ) : null}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
