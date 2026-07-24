import { Progress, cn } from "@sensegrid/ui";
import type { Tone } from "@sensegrid/ui";

/**
 * ProgressMeter — a completion bar with its percentage read out beside it.
 *
 * Composition, not a new primitive: the bar is the design system's `Progress`;
 * this only adds the mono, tabular percentage the console shows next to it in
 * tables and the project-progress panel.
 */
export function ProgressMeter({
  value,
  tone = "active",
  className,
}: {
  value: number;
  tone?: Tone;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <Progress value={value} tone={tone} className="flex-1" />
      <span className="w-9 shrink-0 text-right font-mono text-xs font-medium tabular-nums text-muted-foreground">
        {value}%
      </span>
    </div>
  );
}
