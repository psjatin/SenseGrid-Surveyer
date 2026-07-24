/**
 * Tone — the design system's semantic status vocabulary.
 *
 * The console encodes state in five colors that recur as pills, dots, progress
 * bars, and map markers. Defining them once here means a "warning" reads
 * identically in a badge, a feed dot, and a chart, and adding a sixth state is
 * one edit rather than a hunt.
 *
 * ## Why this is not called `SurveyStatus`
 *
 * `packages/ui` is deliberately domain-free — that is what makes it reusable
 * and what stops a design-system change from requiring a domain review. So the
 * design system owns the *visual* vocabulary (a tone), and the app owns the
 * mapping from its domain to it:
 *
 *   projectStatus === "in_review"  →  tone "warning"
 *
 * That indirection is one small function in the dashboard, and it is what lets
 * the domain gain states without the design system learning about surveys.
 */
export const TONES = ["active", "done", "warning", "critical", "pending", "neutral"] as const;

export type Tone = (typeof TONES)[number];

/**
 * Solid tone color — dots, progress bar fills, map markers, chart series.
 * Applied as a background.
 */
export const toneSolidClass: Record<Tone, string> = {
  active: "bg-status-active",
  done: "bg-status-done",
  warning: "bg-status-warning",
  critical: "bg-status-critical",
  pending: "bg-status-pending",
  neutral: "bg-border-strong",
};

/**
 * Soft tone fill plus its matching foreground — badges and pills.
 *
 * The pairs are fixed together on purpose: a soft background is only legible
 * with its own foreground, and letting call sites mix them is how contrast
 * regressions get shipped.
 */
export const toneSoftClass: Record<Tone, string> = {
  active: "bg-status-active-soft text-status-active",
  done: "bg-status-done-soft text-status-done",
  warning: "bg-status-warning-soft text-status-warning",
  critical: "bg-status-critical-soft text-status-critical",
  pending: "bg-status-pending-soft text-muted-foreground",
  neutral: "bg-muted text-muted-foreground",
};

/** Tone as a text color only — inline emphasis in metadata rows. */
export const toneTextClass: Record<Tone, string> = {
  active: "text-status-active",
  done: "text-status-done",
  warning: "text-status-warning",
  critical: "text-status-critical",
  pending: "text-status-pending",
  neutral: "text-muted-foreground",
};
