"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../lib/utils.js";

/**
 * Sidebar — the console's primary navigation rail.
 *
 * ## What lives here vs. in the app
 *
 * This file owns the *chrome*: the 224px rail, its surface and border, the
 * three vertical regions, and the active/hover treatment of a nav item. It does
 * NOT know that SenseGrid has a "Projects" page. Route lists, icons, and the
 * signed-in user are app concerns and live in
 * `apps/dashboard/src/components/layout`.
 *
 * That split is what lets the surveyor-facing web views (or a second product)
 * reuse the rail without inheriting a supervisor's menu.
 *
 * ## Responsive behaviour
 *
 * The design is specified desktop-only at a fixed 224px. Shipping that as-is
 * gives an unusable console on a tablet in the field, so below `lg` the rail
 * becomes an off-canvas drawer built on Radix Dialog — which brings focus
 * trapping, scroll locking, `Escape`, and restore-focus-on-close for free.
 * Above `lg` the drawer is not rendered at all and the static rail takes over;
 * there is only ever one nav in the accessibility tree.
 */

/* -------------------------------------------------------------------------- *
 * Shared inner content
 * -------------------------------------------------------------------------- */

const sidebarSurface = "flex h-full w-sidebar shrink-0 flex-col gap-4 bg-card px-3 py-4";

/**
 * The static rail. Rendered from `lg` up; hidden below, where
 * {@link SidebarDrawer} presents the same children instead.
 */
export const Sidebar = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <nav
      ref={ref}
      aria-label="Main"
      className={cn(sidebarSurface, "hidden border-r border-border lg:flex", className)}
      {...props}
    />
  ),
);
Sidebar.displayName = "Sidebar";

/* -------------------------------------------------------------------------- *
 * Regions
 * -------------------------------------------------------------------------- */

/** Brand lockup at the top of the rail. */
export const SidebarHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center gap-2.5 px-2.5 pb-2", className)} {...props} />
  ),
);
SidebarHeader.displayName = "SidebarHeader";

/** The scrollable list of destinations. */
export const SidebarNav = React.forwardRef<
  HTMLUListElement,
  React.HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    className={cn("flex min-h-0 flex-col gap-0.5 overflow-y-auto", className)}
    {...props}
  />
));
SidebarNav.displayName = "SidebarNav";

/**
 * Pinned to the bottom of the rail — network status and the account row.
 * `mt-auto` rather than absolute positioning, so it never overlaps a long nav.
 */
export const SidebarFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("mt-auto flex flex-col gap-2.5", className)} {...props} />
  ),
);
SidebarFooter.displayName = "SidebarFooter";

/* -------------------------------------------------------------------------- *
 * Nav item
 * -------------------------------------------------------------------------- */

export interface SidebarNavItemProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /**
   * Render the child element instead of an `<a>`. Callers pass a Next.js
   * `<Link>` here so navigation stays client-side and prefetched.
   */
  asChild?: boolean;
  /**
   * Marks the current destination. Drives both the visual treatment and
   * `aria-current="page"` — the two cannot be set independently, which is how
   * a highlighted-but-not-announced nav item usually happens.
   */
  active?: boolean;
}

export const SidebarNavItem = React.forwardRef<HTMLElement, SidebarNavItemProps>(
  ({ className, asChild = false, active = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "a";
    return (
      <li>
        <Comp
          // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Slot forwards to whatever the child is (usually next/link).
          ref={ref as any}
          aria-current={active ? "page" : undefined}
          className={cn(
            "flex items-center gap-2.5 rounded-lg px-2.5 py-1.5",
            "font-sans text-sm font-medium transition-colors",
            "outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
            "[&_svg]:size-[15px] [&_svg]:shrink-0",
            active
              ? "bg-primary-soft text-primary"
              : "text-body hover:bg-accent hover:text-accent-foreground",
            className,
          )}
          {...props}
        />
      </li>
    );
  },
);
SidebarNavItem.displayName = "SidebarNavItem";

/* -------------------------------------------------------------------------- *
 * Mobile drawer
 * -------------------------------------------------------------------------- */

export interface SidebarDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

/**
 * Off-canvas rail for viewports below `lg`.
 *
 * `lg:hidden` on both the overlay and the panel means that if the viewport is
 * widened while the drawer is open, it visually disappears and the static rail
 * takes over — Radix keeps the dialog state, so the next close is still clean.
 */
export function SidebarDrawer({ open, onOpenChange, children }: SidebarDrawerProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-40 bg-foreground/30 backdrop-blur-[2px] lg:hidden" />
        <DialogPrimitive.Content
          aria-label="Main navigation"
          className={cn(
            "fixed inset-y-0 left-0 z-50 border-r border-border shadow-overlay lg:hidden",
            sidebarSurface,
            "data-[state=open]:animate-fade-up",
          )}
        >
          {/* Radix requires a title for an accessible name; the rail's brand
              lockup is visual, so the title is provided visually-hidden. */}
          <DialogPrimitive.Title className="sr-only">Main navigation</DialogPrimitive.Title>
          {children}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
