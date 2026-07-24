/**
 * Shared Tailwind preset for the SenseGrid design system.
 *
 * Every value here resolves to a CSS variable defined in
 * `packages/ui/src/styles/tokens.css`. That file is the single source of truth
 * for the palette; this file is the single source of truth for how the palette
 * is *named* in markup. Both `packages/ui` and every app extend this preset and
 * never redefine tokens locally.
 *
 * ## Type scale — a deliberate normalization
 *
 * The Claude Design export uses half-pixel sizes (12.5px, 13.5px, 14.5px)
 * alongside whole ones, giving ~14 distinct sizes across the console. Those
 * half-steps are artifacts of a design tool, not decisions anyone would defend
 * in review: at these sizes a 0.5px delta is invisible, but it doubles the
 * number of choices a developer has to make and guarantees drift.
 *
 * The scale below normalizes them to 9 steps on whole pixels. `text-sm` (13px)
 * absorbs the 12.5/13/13.5 cluster and is the workhorse — nav items, table
 * cells, card titles, buttons. Visual diffing against the design happens at the
 * page level, where this reads as identical.
 *
 * @type {import("tailwindcss").Config}
 */
const preset = {
  darkMode: ["class"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        /* Surfaces */
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        subtle: "hsl(var(--subtle))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },

        /* Brand */
        primary: {
          DEFAULT: "hsl(var(--primary))",
          hover: "hsl(var(--primary-hover))",
          foreground: "hsl(var(--primary-foreground))",
          soft: "hsl(var(--primary-soft))",
        },

        /* Neutral text ramp — see tokens.css for when to use which */
        body: "hsl(var(--body))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        "subtle-foreground": "hsl(var(--subtle-foreground))",
        faint: "hsl(var(--faint))",
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },

        /* Lines */
        border: {
          DEFAULT: "hsl(var(--border))",
          soft: "hsl(var(--border-soft))",
          strong: "hsl(var(--border-strong))",
        },
        divider: "hsl(var(--divider))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",

        /* Status — solid value plus its soft pill fill */
        status: {
          active: {
            DEFAULT: "hsl(var(--status-active))",
            soft: "hsl(var(--status-active-soft))",
          },
          done: {
            DEFAULT: "hsl(var(--status-done))",
            hover: "hsl(var(--status-done-hover))",
            soft: "hsl(var(--status-done-soft))",
          },
          warning: {
            DEFAULT: "hsl(var(--status-warning))",
            soft: "hsl(var(--status-warning-soft))",
          },
          critical: {
            DEFAULT: "hsl(var(--status-critical))",
            soft: "hsl(var(--status-critical-soft))",
          },
          pending: {
            DEFAULT: "hsl(var(--status-pending))",
            soft: "hsl(var(--status-pending-soft))",
          },
        },

        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
      },

      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }] /* 11px — uppercase column headers */,
        xs: ["0.75rem", { lineHeight: "1.0625rem" }] /* 12px — captions, timestamps */,
        sm: ["0.8125rem", { lineHeight: "1.125rem" }] /* 13px — WORKHORSE: nav, cells, buttons */,
        base: ["0.875rem", { lineHeight: "1.25rem" }] /* 14px — card titles, emphasis */,
        lg: ["1rem", { lineHeight: "1.375rem" }] /* 16px — section headings */,
        xl: ["1.125rem", { lineHeight: "1.5rem" }] /* 18px — subsection headings */,
        "2xl": ["1.25rem", { lineHeight: "1.5rem" }] /* 20px — entity titles */,
        "3xl": ["1.375rem", { lineHeight: "1.625rem" }] /* 22px — page h1 */,
        "4xl": ["1.625rem", { lineHeight: "1.75rem" }] /* 26px — stat card values */,
      },

      letterSpacing: {
        /* Headings and stat values are optically tightened in the design. */
        tightest: "-0.02em",
        /* Uppercase micro-labels are opened up so they stay legible at 11px. */
        label: "0.05em",
      },

      borderRadius: {
        sm: "calc(var(--radius) - 4px)",
        md: "calc(var(--radius) - 2px)",
        lg: "var(--radius)" /* 8px  — controls */,
        card: "var(--radius-card)" /* 12px — panels, tables */,
        panel: "var(--radius-panel)" /* 14px — modals, auth card */,
      },

      boxShadow: {
        card: "var(--shadow-card)",
        raised: "var(--shadow-raised)",
        popover: "var(--shadow-popover)",
        overlay: "var(--shadow-overlay)",
        brand: "var(--shadow-brand)",
      },

      spacing: {
        sidebar: "var(--sidebar-width)" /* 224px */,
        topbar: "var(--topbar-height)" /* 54px */,
      },

      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },

      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        /* Live-status dot in the sidebar and "Live" chip. */
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        /* Page/panel entrance — 4px rise, matches the console's fadeUp. */
        "fade-up": {
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "pulse-dot": "pulse-dot 2.4s ease-in-out infinite",
        "fade-up": "fade-up 0.25s ease",
      },
    },
  },
  plugins: [],
};

export default preset;
