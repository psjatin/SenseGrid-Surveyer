/**
 * Design tokens for React Native.
 *
 * ## Known duplication — scheduled for removal
 *
 * These values are the same palette as `packages/ui/src/styles/tokens.css`,
 * restated as plain objects because React Native has no CSS custom properties.
 * Two hand-maintained copies of a palette will drift; that is not a risk, it is
 * a certainty.
 *
 * The fix is a `packages/tokens` package holding the palette once as TypeScript,
 * with a build step that *generates* `tokens.css` from it and which this file
 * imports directly. It is deliberately deferred out of Sprint 1 — it is worth
 * doing when the first real screen exists to validate it against, not before —
 * and is tracked as the first item of the Sprint 2 architecture backlog.
 *
 * Until then: if you change a color here, change it in `tokens.css` too.
 */
export const colors = {
  background: "#F7F8FA",
  foreground: "#0E1116",
  card: "#FFFFFF",
  subtle: "#FAFBFC",

  primary: "#1E5EFF",
  primaryHover: "#164BD6",
  primaryForeground: "#FFFFFF",
  primarySoft: "#EEF3FF",

  body: "#3A414C",
  muted: "#F1F3F6",
  mutedForeground: "#5A6472",
  subtleForeground: "#8B94A3",
  faint: "#9AA3B2",

  border: "#E7E9EE",
  borderSoft: "#EEF0F4",
  divider: "#F3F5F8",
  borderStrong: "#C9CFD9",
  input: "#DDE1E8",

  statusActive: "#1E5EFF",
  statusDone: "#16A34A",
  statusWarning: "#EA580C",
  statusCritical: "#DC2626",
  statusPending: "#94A3B8",
} as const;

/**
 * Type scale, matching the normalized web scale (whole pixels, 9 steps).
 * See the Tailwind preset for why the design's half-pixel sizes were merged.
 */
export const fontSize = {
  "2xs": 11,
  xs: 12,
  sm: 13,
  base: 14,
  lg: 16,
  xl: 18,
  "2xl": 20,
  "3xl": 22,
  "4xl": 26,
} as const;

/**
 * 4px base spacing scale. Field use means larger touch targets than the web
 * console — `tap` is the minimum comfortable hit area, not a spacing value.
 */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  "2xl": 32,
} as const;

export const radius = {
  control: 8,
  card: 12,
  panel: 14,
  pill: 999,
} as const;

/**
 * Minimum interactive target. 48dp rather than the platform-minimum 44pt:
 * surveyors use this one-handed, outdoors, often wearing gloves.
 */
export const TAP_TARGET = 48;
