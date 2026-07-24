import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils.js";

/**
 * Button.
 *
 * New visual styles are added here as `variant`/`size` options — never as
 * one-off `className` overrides at call sites. This is the pattern every
 * primitive in the design system follows, and it is what keeps "no page
 * contains duplicated UI" true as the surface area grows.
 *
 * ## Variants, and which one the design actually calls for
 *
 * - `primary`     — the single affirmative action on a screen (Sign in, Save
 *                   changes, New project). At most one per view.
 * - `outline`     — the default for everything else. White fill, hairline
 *                   border. This is the console's workhorse (Back, Reject,
 *                   Resolve, Generate Excel), not a rare "secondary" case.
 * - `outline-primary` — an outline button that resolves toward the brand on
 *                   hover (border and text go primary). Used where an outline
 *                   action is also the *suggested* next step, e.g. "Open
 *                   workspace" on a project row.
 * - `secondary`   — muted grey fill, no border. For dense toolbars where a
 *                   border would add too much line noise.
 * - `success`     — approve/confirm on review surfaces. Deliberately narrow: a
 *                   green button elsewhere dilutes the review affordance.
 * - `destructive` — irreversible actions only (Revoke key, Delete). Not
 *                   "Reject", which is reversible and uses `outline`.
 * - `ghost`       — affordances that live inside a surface, e.g. nav items.
 * - `link`        — inline text actions inside prose.
 */
export const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap",
    "font-sans font-semibold transition-colors",
    // Focus is a ring on the control itself, offset from the surface behind it.
    "outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-50",
    // Icons passed as children are sized here so call sites never set size-4.
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground shadow-card hover:bg-primary-hover",
        outline:
          "border border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground",
        "outline-primary":
          "border border-border bg-card text-foreground hover:border-primary hover:text-primary",
        secondary: "bg-secondary text-secondary-foreground hover:bg-border",
        success: "bg-status-done text-primary-foreground hover:bg-status-done-hover",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        ghost: "text-body hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:text-primary-hover hover:underline",
      },
      size: {
        /** 28px — inline row actions (Resolve, Revoke). */
        xs: "h-7 rounded-md px-2.5 text-xs",
        /** 32px — panel headers, card actions, filters. */
        sm: "h-8 rounded-lg px-3 text-xs",
        /** 36px — page-level actions. The default. */
        md: "h-9 rounded-lg px-4 text-sm",
        /** 40px — auth and other full-width single-action forms. */
        lg: "h-10 rounded-lg px-4 text-sm",
        icon: "size-9 rounded-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /**
   * Render the child element instead of a `<button>` (Radix Slot pattern).
   * Use this for navigation — `<Button asChild><Link href="…">…</Link></Button>`
   * — so the result is a real anchor and keeps middle-click, copy-link, and
   * Next's prefetching.
   */
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, type, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        // A bare <button> inside a <form> defaults to type="submit" and will
        // silently submit it. Default to "button" unless the caller opts in.
        // Skipped when asChild, where the rendered element may not take `type`.
        {...(asChild ? {} : { type: type ?? "button" })}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
