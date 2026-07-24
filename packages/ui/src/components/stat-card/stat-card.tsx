import * as React from "react";
import { cn } from "../../lib/utils.js";
import { toneTextClass, type Tone } from "../../lib/tone.js";

/**
 * StatCard — a single KPI cell.
 *
 * The console renders these as a *joined strip* (seven across the dashboard,
 * five on a project overview) rather than as separate cards: one bordered
 * container, with hairline rules between cells. {@link StatCardGroup} owns that
 * container so the divider logic — including "no rule after the last cell" —
 * lives in one place instead of at every call site.
 *
 * The value is set in mono with tabular figures, so a strip of numbers stays
 * vertically aligned as values update in place.
 */
export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Uppercase micro-label, e.g. "Pending reviews". */
  label: string;
  /** The figure itself. Pre-formatted by the caller (locale, units, "—"). */
  value: React.ReactNode;
  /** Supporting line beneath: a delta, a denominator, or context. */
  hint?: React.ReactNode;
  /**
   * Tone for the hint line — `critical` for a failing metric, `done` for a
   * favourable delta. The *value* is intentionally never tinted: a wall of
   * colored numbers stops any single one from reading as urgent.
   */
  hintTone?: Tone;
}

export const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  ({ className, label, value, hint, hintTone = "neutral", ...props }, ref) => (
    <div ref={ref} className={cn("px-5 py-4", className)} {...props}>
      <div className="truncate text-2xs font-medium uppercase tracking-label text-subtle-foreground">
        {label}
      </div>
      <div className="mt-1.5 font-mono text-4xl font-semibold tracking-tightest text-foreground">
        {value}
      </div>
      {hint ? <div className={cn("mt-1 text-2xs", toneTextClass[hintTone])}>{hint}</div> : null}
    </div>
  ),
);
StatCard.displayName = "StatCard";

export interface StatCardGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Number of cells per row. The design uses 7 on the dashboard and 5 on a
   * project overview. Below `lg` the strip wraps to two columns — at 7 across,
   * a narrow viewport would otherwise crush each cell to unreadable width.
   */
  columns?: 3 | 4 | 5 | 6 | 7;
}

/**
 * Explicit class strings per column count. Tailwind scans source statically,
 * so an interpolated `lg:grid-cols-${n}` would never be generated.
 */
const columnClass: Record<NonNullable<StatCardGroupProps["columns"]>, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
  7: "lg:grid-cols-7",
};

export const StatCardGroup = React.forwardRef<HTMLDivElement, StatCardGroupProps>(
  ({ className, columns = 4, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "grid grid-cols-2 rounded-card border border-border bg-card shadow-card sm:grid-cols-3",
        columnClass[columns],
        // Hairline rules between cells, drawn as borders on the children so the
        // grid stays a single element. `:last-child` alone is not enough — the
        // rule must also be suppressed at the end of each wrapped row, which
        // only the explicit per-breakpoint nth-child rules below can express.
        "[&>*]:border-b [&>*]:border-r [&>*]:border-border-soft",
        "[&>*:nth-child(2n)]:border-r-0",
        "sm:[&>*:nth-child(2n)]:border-r sm:[&>*:nth-child(3n)]:border-r-0",
        "lg:[&>*]:border-b-0 lg:[&>*:nth-child(3n)]:border-r lg:[&>*:last-child]:border-r-0",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);
StatCardGroup.displayName = "StatCardGroup";
