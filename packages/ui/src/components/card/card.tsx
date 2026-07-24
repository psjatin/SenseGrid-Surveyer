import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils.js";

/**
 * Card — the console's universal container.
 *
 * Almost every surface in the design is one of these: KPI strips, tables,
 * activity feeds, map panels, settings forms. Two structural rules come from
 * the design and are encoded here rather than left to call sites:
 *
 * 1. A card's own edge uses `border` (#E7E9EE). Rules *inside* it use
 *    `border-soft` (#EEF0F4) for section splits and `divider` (#F3F5F8) for
 *    row separators. Using the outer weight inside a card is the single most
 *    common way these layouts start to look heavy.
 * 2. Header padding (20px/14px) is tighter than content padding. `CardHeader`
 *    owns that, so panels line up across pages without anyone measuring.
 *
 * Cards that are pure containers for a table or map set `overflow="hidden"`
 * so the child's square corners are clipped to the card radius.
 */
const cardVariants = cva("bg-card font-sans text-card-foreground", {
  variants: {
    /**
     * `flat` is the default: the console layers cards on a tinted canvas and
     * relies on the hairline border, not elevation. `raised` is reserved for
     * genuinely floating things.
     */
    elevation: {
      flat: "border border-border shadow-card",
      raised: "border border-border shadow-raised",
      /** Interactive cards that lift on hover — project/point tiles. */
      interactive:
        "border border-border shadow-card transition-shadow hover:border-border-strong hover:shadow-raised",
    },
    radius: {
      card: "rounded-card",
      panel: "rounded-panel",
    },
    overflow: {
      hidden: "overflow-hidden",
      visible: "",
    },
  },
  defaultVariants: { elevation: "flat", radius: "card", overflow: "visible" },
});

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, elevation, radius, overflow, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ elevation, radius, overflow }), className)}
      {...props}
    />
  ),
);
Card.displayName = "Card";

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Draw the rule beneath the header. True for panels with distinct content
   * below (tables, feeds); false for forms where the header is just a caption.
   */
  divided?: boolean;
}

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, divided = true, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex items-center gap-3 px-5 py-3.5",
        divided && "border-b border-border-soft",
        className,
      )}
      {...props}
    />
  ),
);
CardHeader.displayName = "CardHeader";

/**
 * Panel title. Renders a `<h3>` by default — headings inside cards are real
 * headings so screen-reader users can navigate the page structure.
 */
export const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3 ref={ref} className={cn("text-sm font-semibold text-foreground", className)} {...props} />
));
CardTitle.displayName = "CardTitle";

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-xs text-subtle-foreground", className)} {...props} />
));
CardDescription.displayName = "CardDescription";

/**
 * Right-aligned slot in a `CardHeader` — the count, the "Live" chip, the
 * overflow action. Pushes itself to the far edge so headers don't need
 * bespoke flex plumbing.
 */
export const CardAction = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("ml-auto flex items-center gap-2 text-xs text-subtle-foreground", className)}
      {...props}
    />
  ),
);
CardAction.displayName = "CardAction";

export const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("p-5", className)} {...props} />,
);
CardContent.displayName = "CardContent";

export const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center gap-3 border-t border-border-soft px-5 py-3.5", className)}
      {...props}
    />
  ),
);
CardFooter.displayName = "CardFooter";
