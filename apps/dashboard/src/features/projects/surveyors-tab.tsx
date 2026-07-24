import { Avatar, AvatarFallback, Card, Progress, StatusDot, cn } from "@sensegrid/ui";
import type { Tone } from "@sensegrid/ui";
import { StatusPill } from "../../components/status-pill.js";
import type { GpsState, SurveyorDevice } from "./workspace-data.js";

const cols = "grid-cols-[1.4fr_1.3fr_7rem_6.5rem_7rem_1fr_7.5rem]";

const gpsMeta: Record<GpsState, { label: string; tone: Tone }> = {
  ok: { label: "Strong", tone: "done" },
  weak: { label: "Weak", tone: "warning" },
  off: { label: "Off", tone: "neutral" },
};

function batteryTone(pct: number): Tone {
  if (pct < 15) return "critical";
  if (pct < 35) return "warning";
  return "done";
}

/**
 * Surveyors tab — assigned surveyors with live device telemetry. UI only.
 * Wide table, so it scrolls horizontally on narrow viewports rather than
 * crushing the columns.
 */
export function SurveyorsTab({ surveyors }: { surveyors: SurveyorDevice[] }) {
  return (
    <Card overflow="hidden">
      <div className="overflow-x-auto">
        <div className="min-w-[56rem]">
          <div
            className={cn(
              "grid gap-4 border-b border-border-soft px-5 py-2.5 text-2xs font-medium uppercase tracking-label text-subtle-foreground",
              cols,
            )}
          >
            <span>Surveyor</span>
            <span>Device</span>
            <span>Battery</span>
            <span>GPS</span>
            <span>Last sync</span>
            <span>Shift</span>
            <span>Status</span>
          </div>

          {surveyors.map((surveyor) => {
            const gps = gpsMeta[surveyor.gps];
            return (
              <div
                key={surveyor.name}
                className={cn(
                  "grid items-center gap-4 border-b border-divider px-5 py-3 transition-colors last:border-b-0 hover:bg-subtle",
                  cols,
                )}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <Avatar size="sm">
                    <AvatarFallback>{surveyor.initials}</AvatarFallback>
                  </Avatar>
                  <span className="truncate text-sm font-medium text-foreground">
                    {surveyor.name}
                  </span>
                </div>
                <span className="truncate text-xs text-subtle-foreground">{surveyor.device}</span>
                <div className="flex items-center gap-2">
                  <Progress value={surveyor.battery} tone={batteryTone(surveyor.battery)} className="w-10" />
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {surveyor.battery}%
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <StatusDot tone={gps.tone} />
                  <span className="text-xs text-body">{gps.label}</span>
                </div>
                <span className="font-mono text-xs text-subtle-foreground">{surveyor.lastSync}</span>
                <span className="truncate text-xs text-body">{surveyor.shift}</span>
                <span>
                  <StatusPill tone={surveyor.status} label={surveyor.statusLabel} />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
