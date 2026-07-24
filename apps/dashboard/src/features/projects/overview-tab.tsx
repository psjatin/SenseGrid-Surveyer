import {
  Avatar,
  AvatarFallback,
  Card,
  CardAction,
  CardHeader,
  CardTitle,
  StatCard,
  StatCardGroup,
  StatusDot,
  cn,
} from "@sensegrid/ui";
import type { ProjectOverview } from "./workspace-data.js";

/** Project Overview tab — stats strip, timeline, daily-response chart, presence. */
export function OverviewTab({ overview }: { overview: ProjectOverview }) {
  const max = Math.max(...overview.dailyResponses.map((day) => day.value));

  return (
    <div className="flex flex-col gap-5">
      <StatCardGroup columns={5}>
        {overview.stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} hint={stat.sub} />
        ))}
      </StatCardGroup>

      <Card className="px-6 py-[1.125rem]">
        <div className="mb-3.5 flex items-baseline">
          <div className="text-sm font-semibold text-foreground">Timeline</div>
          <div className="ml-auto text-xs text-subtle-foreground">Day 11 of 22 · on schedule</div>
        </div>
        <div className="relative h-2 rounded-full bg-border-soft">
          <div className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-primary" />
          <div className="absolute left-1/2 top-[-4px] h-4 w-0.5 rounded-[1px] bg-foreground" />
        </div>
        <div className="mt-2 flex font-mono text-xs text-subtle-foreground">
          <span>12 Jul</span>
          <span className="ml-auto">02 Aug</span>
        </div>
      </Card>

      <div className="grid items-start gap-5 lg:grid-cols-[1.55fr_1fr]">
        <Card className="px-6 py-[1.125rem]">
          <div className="mb-[1.125rem] flex items-baseline">
            <div className="text-sm font-semibold text-foreground">Daily responses</div>
            <div className="ml-auto text-xs text-subtle-foreground">last 11 days</div>
          </div>
          <div className="flex h-[9.375rem] items-end gap-[9px]">
            {overview.dailyResponses.map((day, index) => (
              <div
                key={day.day}
                className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                title={`${day.value} responses`}
              >
                <div
                  className={cn(
                    "w-full rounded-t-[5px] rounded-b-sm transition-colors",
                    index === overview.dailyResponses.length - 1
                      ? "bg-primary"
                      : "bg-primary/30 hover:bg-primary/50",
                  )}
                  style={{ height: `${Math.round((day.value / max) * 100)}%` }}
                />
                <span className="font-mono text-2xs text-faint">{day.day}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Surveyors on site</CardTitle>
            <CardAction className="font-medium text-status-done">14 online</CardAction>
          </CardHeader>
          <div className="px-5 pb-3 pt-1.5">
            {overview.onSiteSurveyors.map((surveyor) => (
              <div
                key={surveyor.name}
                className="flex items-center gap-2.5 border-b border-divider py-2.5 last:border-b-0"
              >
                <Avatar size="sm">
                  <AvatarFallback>{surveyor.initials}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-foreground">{surveyor.name}</div>
                  <div className="text-xs text-subtle-foreground">{surveyor.point}</div>
                </div>
                <StatusDot tone={surveyor.online ? "done" : "pending"} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
