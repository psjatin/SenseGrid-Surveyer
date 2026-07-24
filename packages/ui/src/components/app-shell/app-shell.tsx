import * as React from "react";
import { cn } from "../../lib/utils.js";

/**
 * AppShell — the console frame.
 *
 * Layout contract, and the reason it is worth having as a component:
 *
 *   ┌────────────┬──────────────────────────────┐
 *   │            │  Topbar        (fixed 54px)  │
 *   │  Sidebar   ├──────────────────────────────┤
 *   │  (224px)   │  AppShellContent  (scrolls)  │
 *   └────────────┴──────────────────────────────┘
 *
 * The shell is `h-dvh` with `overflow-hidden`, and the *only* scroll container
 * is `AppShellContent`. That is deliberate: it keeps the sidebar and topbar
 * pinned without `position: fixed`, so they never overlap content, never need
 * a z-index, and never cause the double-scrollbar that appears when the body
 * scrolls behind a fixed rail.
 *
 * `h-dvh` rather than `h-screen` — on mobile browsers `100vh` is taller than
 * the visible viewport, which pushes the bottom of the sidebar (the account
 * row and sign-out) under the browser chrome.
 */
export const AppShell = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex h-dvh overflow-hidden bg-background", className)}
      {...props}
    />
  ),
);
AppShell.displayName = "AppShell";

/** The column to the right of the rail: topbar on top, scrolling content below. */
export const AppShellMain = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex min-w-0 flex-1 flex-col", className)} {...props} />
  ),
);
AppShellMain.displayName = "AppShellMain";

/**
 * The single scroll container.
 *
 * Renders a `<main>` with `tabIndex={-1}` so a skip link can move focus here,
 * and so keyboard users can scroll the region after activating that link.
 */
export const AppShellContent = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <main
      ref={ref}
      id="main-content"
      tabIndex={-1}
      className={cn("flex-1 overflow-y-auto outline-none", className)}
      {...props}
    />
  ),
);
AppShellContent.displayName = "AppShellContent";

/**
 * Standard page padding and max width, matching the design's 1240px content
 * column. Pages that need edge-to-edge content (the project workspace header,
 * a full-bleed map) simply don't use it.
 */
export const PageContainer = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("mx-auto max-w-[77.5rem] animate-fade-up px-4 py-6 lg:px-9 lg:py-7", className)}
      {...props}
    />
  ),
);
PageContainer.displayName = "PageContainer";
