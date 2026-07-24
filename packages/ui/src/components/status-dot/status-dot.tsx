import * as React from "react";
import { cn } from "../../lib/utils.js";
import { toneSolidClass, type Tone } from "../../lib/tone.js";

/**
 * StatusDot — a 7px semantic dot.
 *
 * Appears throughout the console: activity feed entries, alert rows, survey
 * point lists, surveyor presence, session shifts, and the "Live"/"Field
 * network" indicators.
 *
 * ## Accessibility
 *
 * A bare colored dot is invisible to a screen reader and ambiguous to anyone
 * with a color vision deficiency. So the dot is `aria-hidden` by default and
 * assumes an adjacent text label carries the meaning — which matches every use
 * in the design. When a dot genuinely stands alone, pass `label`, and it
 * renders visually-hidden text instead of being hidden.
 */
export interface StatusDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
  /** Pulse — reserved for genuinely live state (streaming feed, running shift). */
  pulse?: boolean;
  /**
   * Accessible name. Provide this only when no adjacent visible text already
   * states the status; otherwise the label is announced twice.
   */
  label?: string;
}

export const StatusDot = React.forwardRef<HTMLSpanElement, StatusDotProps>(
  ({ className, tone = "neutral", pulse = false, label, ...props }, ref) => (
    <span
      ref={ref}
      // Presentational unless it is the only carrier of the status.
      {...(label ? { role: "status" } : { "aria-hidden": true })}
      className={cn(
        "inline-block size-[7px] shrink-0 rounded-full",
        toneSolidClass[tone],
        pulse && "animate-pulse-dot",
        className,
      )}
      {...props}
    >
      {label ? <span className="sr-only">{label}</span> : null}
    </span>
  ),
);
StatusDot.displayName = "StatusDot";
