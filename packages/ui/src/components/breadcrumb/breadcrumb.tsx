import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../lib/utils.js";

/**
 * Breadcrumb — the trail of the current location, shown in the topbar.
 *
 * Compositional, in the manner of {@link Card} and the sidebar: the app builds
 * the trail from the URL and composes these parts, so the design system never
 * learns what a "project" route is. That is also why `BreadcrumbLink` uses the
 * `asChild` slot pattern — `packages/ui` must not import `next/link`, so the
 * app passes its own `<Link>` in and keeps client-side navigation + prefetch.
 *
 * Structure and accessibility follow the WAI-ARIA breadcrumb pattern:
 *
 *   <nav aria-label="Breadcrumb">
 *     <ol>
 *       <li> <a>Projects</a> </li>
 *       <li aria-hidden> / </li>
 *       <li> <span aria-current="page">Chennai Peripheral Ring Road</span> </li>
 *     </ol>
 *   </nav>
 *
 * The leaf is a `BreadcrumbPage` (not a link) carrying `aria-current="page"`;
 * separators are decorative and hidden from assistive tech.
 */
export const Breadcrumb = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<"nav"> & { separator?: React.ReactNode }
>(({ ...props }, ref) => <nav ref={ref} aria-label="Breadcrumb" {...props} />);
Breadcrumb.displayName = "Breadcrumb";

export const BreadcrumbList = React.forwardRef<
  HTMLOListElement,
  React.ComponentPropsWithoutRef<"ol">
>(({ className, ...props }, ref) => (
  <ol
    ref={ref}
    className={cn(
      "flex flex-wrap items-center gap-1.5 font-sans text-sm font-medium text-muted-foreground",
      className,
    )}
    {...props}
  />
));
BreadcrumbList.displayName = "BreadcrumbList";

export const BreadcrumbItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentPropsWithoutRef<"li">
>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn("inline-flex items-center gap-1.5", className)} {...props} />
));
BreadcrumbItem.displayName = "BreadcrumbItem";

export interface BreadcrumbLinkProps extends React.ComponentPropsWithoutRef<"a"> {
  /** Render the child (e.g. a Next.js `<Link>`) instead of a bare `<a>`. */
  asChild?: boolean;
}

export const BreadcrumbLink = React.forwardRef<HTMLAnchorElement, BreadcrumbLinkProps>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "a";
    return (
      <Comp
        ref={ref}
        className={cn(
          "truncate rounded-sm transition-colors hover:text-foreground",
          "outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
          className,
        )}
        {...props}
      />
    );
  },
);
BreadcrumbLink.displayName = "BreadcrumbLink";

/** The current page — the non-clickable leaf of the trail. */
export const BreadcrumbPage = React.forwardRef<
  HTMLSpanElement,
  React.ComponentPropsWithoutRef<"span">
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    aria-current="page"
    className={cn("truncate text-foreground", className)}
    {...props}
  />
));
BreadcrumbPage.displayName = "BreadcrumbPage";

/**
 * Decorative separator between crumbs. Defaults to a slash to match the
 * console's topbar; pass children to override. Hidden from assistive tech —
 * the `<ol>`/`<li>` structure already conveys sequence.
 */
export const BreadcrumbSeparator = ({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"li">) => (
  <li
    role="presentation"
    aria-hidden="true"
    className={cn("select-none text-subtle-foreground", className)}
    {...props}
  >
    {children ?? "/"}
  </li>
);
BreadcrumbSeparator.displayName = "BreadcrumbSeparator";
