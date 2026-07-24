import { Badge } from "@sensegrid/ui";
import type { Tone } from "@sensegrid/ui";

/**
 * StatusPill — a status badge with the console's survey vocabulary.
 *
 * Thin wrapper over the design system's `Badge`: the design system owns the
 * *color* (a tone), and the app owns the *words* (a survey's default label per
 * status). That mapping is domain knowledge, so it lives here in the app, not
 * in the domain-free `@sensegrid/ui`.
 */
const defaultLabel: Record<Tone, string> = {
  active: "Active",
  done: "Completed",
  warning: "Attention",
  critical: "Flagged",
  pending: "Draft",
  neutral: "—",
};

export function StatusPill({ tone, label }: { tone: Tone; label?: string }) {
  return <Badge tone={tone}>{label ?? defaultLabel[tone]}</Badge>;
}
