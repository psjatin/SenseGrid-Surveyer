import type { Meta, StoryObj } from "@storybook/react";
import { TONES, toneSoftClass, toneSolidClass } from "./lib/tone.js";
import { Badge } from "./components/badge/badge.js";
import { StatusDot } from "./components/status-dot/status-dot.js";
import { Progress } from "./components/progress/progress.js";

/**
 * Living documentation for the token layer.
 *
 * These stories render *from the token maps themselves* rather than from a
 * hand-written list, so adding a tone or renaming a token updates this page
 * automatically. A swatch sheet that has to be maintained by hand is a swatch
 * sheet that goes stale.
 */
const meta = {
  title: "Foundations/Design tokens",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Swatch({ label, className, note }: { label: string; className: string; note?: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`size-10 shrink-0 rounded-lg border border-border ${className}`} />
      <div className="min-w-0">
        <div className="text-sm font-medium text-foreground">{label}</div>
        {note ? <div className="text-xs text-subtle-foreground">{note}</div> : null}
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold tracking-tightest text-foreground">{title}</h2>
      {children}
    </section>
  );
}

export const Surfaces: Story = {
  render: () => (
    <Section title="Surfaces & lines">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <Swatch label="background" className="bg-background" note="Page canvas" />
        <Swatch label="card" className="bg-card" note="Panels, tables, rail" />
        <Swatch label="subtle" className="bg-subtle" note="Row hover" />
        <Swatch label="muted" className="bg-muted" note="Neutral chip fill" />
        <Swatch label="border" className="bg-border" note="Card edge" />
        <Swatch label="border-soft" className="bg-border-soft" note="Rule inside a card" />
        <Swatch label="divider" className="bg-divider" note="List row separator" />
        <Swatch label="border-strong" className="bg-border-strong" note="Hover emphasis" />
        <Swatch label="primary" className="bg-primary" note="Brand" />
      </div>
    </Section>
  ),
};

/**
 * The neutral ramp, shown as text rather than swatches — the only thing that
 * matters about these five tokens is how they read against the page.
 */
export const TextRamp: Story = {
  render: () => (
    <Section title="Text ramp">
      <div className="space-y-2 rounded-card border border-border bg-card p-5">
        <p className="text-foreground">foreground — headings and primary values</p>
        <p className="text-body">body — running text inside dense lists</p>
        <p className="text-muted-foreground">muted-foreground — labels, secondary metadata</p>
        <p className="text-subtle-foreground">
          subtle-foreground — captions, timestamps, column headers
        </p>
        <p className="text-faint">faint — placeholders and disabled text</p>
      </div>
    </Section>
  ),
};

export const TypeScale: Story = {
  render: () => (
    <Section title="Type scale">
      <div className="space-y-3 rounded-card border border-border bg-card p-5">
        {/* Class names are written out in full, never interpolated — Tailwind
            scans source statically and would not generate `text-${token}`. */}
        {(
          [
            ["4xl", "text-4xl", "26px — stat card values"],
            ["3xl", "text-3xl", "22px — page heading"],
            ["2xl", "text-2xl", "20px — entity title"],
            ["xl", "text-xl", "18px — subsection heading"],
            ["lg", "text-lg", "16px — section heading"],
            ["base", "text-base", "14px — card titles, emphasis"],
            ["sm", "text-sm", "13px — WORKHORSE: nav, cells, buttons"],
            ["xs", "text-xs", "12px — captions, timestamps"],
            ["2xs", "text-2xs", "11px — uppercase column headers"],
          ] as const
        ).map(([token, cls, note]) => (
          <div key={token} className="flex items-baseline gap-4">
            <code className="w-14 shrink-0 font-mono text-xs text-primary">{token}</code>
            <span className={`${cls} tracking-tightest text-foreground`}>Sriperumbudur NH-48</span>
            <span className="ml-auto shrink-0 text-xs text-subtle-foreground">{note}</span>
          </div>
        ))}
      </div>
    </Section>
  ),
};

/**
 * Every tone, in every form it takes. Generated from `TONES`, so a new status
 * shows up here the moment it is added.
 */
export const Tones: Story = {
  render: () => (
    <Section title="Tones">
      <div className="overflow-hidden rounded-card border border-border bg-card">
        <div className="grid grid-cols-[7rem_5rem_1fr_10rem] gap-4 border-b border-border-soft px-5 py-2.5 text-2xs font-medium uppercase tracking-label text-subtle-foreground">
          <span>Tone</span>
          <span>Dot</span>
          <span>Badge</span>
          <span>Progress</span>
        </div>
        {TONES.map((tone) => (
          <div
            key={tone}
            className="grid grid-cols-[7rem_5rem_1fr_10rem] items-center gap-4 border-b border-divider px-5 py-3 last:border-b-0"
          >
            <code className="font-mono text-xs text-body">{tone}</code>
            <StatusDot tone={tone} label={tone} />
            <span>
              <Badge tone={tone}>{tone}</Badge>
            </span>
            <Progress value={62} tone={tone} aria-label={`${tone} example`} />
          </div>
        ))}
      </div>
      <p className="text-xs text-subtle-foreground">
        Rendered from <code className="font-mono">TONES</code>,{" "}
        <code className="font-mono">toneSolidClass</code> ({Object.keys(toneSolidClass).length}{" "}
        entries) and <code className="font-mono">toneSoftClass</code> (
        {Object.keys(toneSoftClass).length} entries) — never a hand-kept list.
      </p>
    </Section>
  ),
};

export const Elevation: Story = {
  render: () => (
    <Section title="Elevation">
      <div className="flex flex-wrap gap-6 rounded-card bg-background p-6">
        {(
          [
            ["shadow-card", "Resting panel"],
            ["shadow-raised", "Hovered / lifted"],
            ["shadow-popover", "Menus, tooltips"],
            ["shadow-overlay", "Modals, command palette"],
          ] as const
        ).map(([cls, note]) => (
          <div key={cls} className="space-y-2">
            <div
              className={`flex size-24 items-center justify-center rounded-card border border-border bg-card ${cls}`}
            >
              <code className="font-mono text-2xs text-subtle-foreground">{cls}</code>
            </div>
            <div className="text-xs text-subtle-foreground">{note}</div>
          </div>
        ))}
      </div>
    </Section>
  ),
};
