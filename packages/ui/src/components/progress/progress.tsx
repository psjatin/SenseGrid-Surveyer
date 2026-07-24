import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils.js";
import { toneSolidClass, type Tone } from "../../lib/tone.js";

/**
 * Progress — a determinate completion bar.
 *
 * Used for project completion, per-point progress, report generation jobs, and
 * the import wizard. Hand-rolled rather than pulled from Radix: Radix's
 * Progress adds a context provider and an indeterminate state this design never
 * uses, for a component that is two divs and an ARIA contract.
 *
 * That ARIA contract is the part worth owning carefully. The bar is a real
 * `progressbar` with `aria-valuenow`, and it requires an accessible name —
 * either `aria-label`, or `aria-labelledby` pointing at the visible label
 * beside it (which is what the design always has). A progress bar announced as
 * just "68%" with no subject is useless.
 */
const progressVariants = cva("w-full overflow-hidden rounded-full bg-border-soft", {
  variants: {
    size: {
      /** 4px — inside a generation-queue row. */
      xs: "h-1",
      /** 5px — the default. Tables and point cards. */
      sm: "h-[5px]",
      /** 8px — project timeline and other standalone bars. */
      md: "h-2",
    },
  },
  defaultVariants: { size: "sm" },
});

export interface ProgressProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "role">,
    VariantProps<typeof progressVariants> {
  /** Completion, 0–100. Values outside the range are clamped. */
  value: number;
  /** Fill color. Callers map their domain status to a tone. */
  tone?: Tone;
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, tone = "active", size, ...props }, ref) => {
    // Guard the ARIA contract at the boundary: NaN or an out-of-range value
    // would otherwise reach assistive tech as a nonsense percentage.
    const pct = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn(progressVariants({ size }), className)}
        {...props}
      >
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-500",
            toneSolidClass[tone],
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    );
  },
);
Progress.displayName = "Progress";
