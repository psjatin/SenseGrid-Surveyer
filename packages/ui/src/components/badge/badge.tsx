import * as React from "react";
import { cn } from "../../lib/utils.js";
import { toneSoftClass, type Tone } from "../../lib/tone.js";

/**
 * Badge — the console's status pill.
 *
 * Fully rounded, soft-filled, 11–12px. Used for project status, review state,
 * user roles, and point progress. Color always comes from a {@link Tone}; there
 * is no `className` path to a bespoke color, because "one team's custom orange"
 * is how a status vocabulary stops meaning anything.
 *
 * ## Accessibility
 *
 * Color alone never carries the meaning — the badge always has a text label.
 * That is enforced structurally: there is no icon-only variant.
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Semantic status color. Defaults to `neutral`. */
  tone?: Tone;
  /**
   * Solid dark pill instead of a soft fill — used for the "Owner" role and
   * other single-instance emphases where a soft pill would under-read.
   */
  emphasis?: "soft" | "solid";
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, tone = "neutral", emphasis = "soft", ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5",
        "font-sans text-2xs font-medium",
        emphasis === "solid" ? "bg-foreground text-background" : toneSoftClass[tone],
        className,
      )}
      {...props}
    />
  ),
);
Badge.displayName = "Badge";
