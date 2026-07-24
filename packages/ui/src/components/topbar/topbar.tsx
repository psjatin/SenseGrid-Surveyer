import * as React from "react";
import { cn } from "../../lib/utils.js";

/**
 * Topbar — the 54px bar above the scrolling content area.
 *
 * Like {@link Sidebar}, this owns chrome only: height, surface, bottom rule,
 * and horizontal rhythm. What goes *in* it — the breadcrumb, the search
 * launcher, the page actions — is composed by the app.
 *
 * It renders a `<header>` and stays outside the scroll container, so it is
 * always visible without `position: sticky` and its z-index games.
 */
export const Topbar = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <header
      ref={ref}
      className={cn(
        "flex h-topbar shrink-0 items-center gap-4 border-b border-border bg-card px-4 lg:px-7",
        className,
      )}
      {...props}
    />
  ),
);
Topbar.displayName = "Topbar";

/**
 * Pushes everything after it to the right edge. A named component rather than
 * a bare `ml-auto` div so topbar composition reads the same on every page.
 */
export const TopbarSpacer = () => <div className="ml-auto" />;
