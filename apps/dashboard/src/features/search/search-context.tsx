"use client";

import * as React from "react";
import { navSearchSource, type SearchSource } from "./search-source.js";

interface SearchContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  setOpen: (open: boolean) => void;
  /** The active data source — the palette reads results through this. */
  source: SearchSource;
}

const SearchContext = React.createContext<SearchContextValue | null>(null);

/**
 * Access the command palette's open state and data source. Throws outside a
 * {@link SearchProvider} so a missing provider is a loud error, not a silent
 * no-op button.
 */
export function useSearch(): SearchContextValue {
  const context = React.useContext(SearchContext);
  if (!context) {
    throw new Error("useSearch must be used within a <SearchProvider>.");
  }
  return context;
}

export interface SearchProviderProps {
  /** Swap this for an API-backed source later; defaults to app navigation. */
  source?: SearchSource;
  children: React.ReactNode;
}

/**
 * Owns command-palette open state and the global ⌘K / Ctrl+K shortcut. The
 * palette itself is rendered separately (by the shell) so this file stays free
 * of view concerns and the two can be tested in isolation.
 */
export function SearchProvider({ source = navSearchSource, children }: SearchProviderProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const open = React.useCallback(() => setIsOpen(true), []);
  const close = React.useCallback(() => setIsOpen(false), []);

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      // ⌘K (mac) / Ctrl+K (win/linux) toggles the palette from anywhere.
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((previous) => !previous);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const value = React.useMemo<SearchContextValue>(
    () => ({ isOpen, open, close, setOpen: setIsOpen, source }),
    [isOpen, open, close, source],
  );

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}
