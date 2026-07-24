import {
  Badge,
  Card,
  CardHeader,
  CardTitle,
  StatCard,
  StatCardGroup,
  StatusDot,
} from "@sensegrid/ui";
import type { Tone } from "@sensegrid/ui";
import type { QaData, QaIssue } from "./workspace-data.js";

/**
 * QA tab — validation health for the project's responses. UI only: validation
 * summary, auto-validation status, flag breakdown, and the issue/review queues.
 */
export function QaTab({ qa }: { qa: QaData }) {
  return (
    <div className="space-y-5">
      <StatCardGroup columns={4}>
        {qa.summary.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            hint={stat.hint}
            hintTone={stat.hintTone}
          />
        ))}
      </StatCardGroup>

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Auto-validation status</CardTitle>
          </CardHeader>
          <div className="px-5 pb-3 pt-1.5">
            {qa.autoValidation.map((check) => (
              <div
                key={check.label}
                className="flex items-center gap-2.5 border-b border-divider py-2.5 last:border-b-0"
              >
                <StatusDot tone={check.status} pulse={check.status === "done"} />
                <span className="text-sm text-body">{check.label}</span>
                <span className="ml-auto font-mono text-xs text-faint">{check.detail}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Flag summary</CardTitle>
          </CardHeader>
          <div className="px-5 pb-3 pt-1.5">
            {qa.flags.map((flag) => (
              <div
                key={flag.label}
                className="flex items-center gap-2.5 border-b border-divider py-2.5 last:border-b-0"
              >
                <StatusDot tone={flag.tone} />
                <span className="text-sm text-body">{flag.label}</span>
                <Badge tone={flag.tone} className="ml-auto">
                  {flag.count}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <IssuePanel title="Review queue" tone="active" issues={qa.reviewQueue} />
        <IssuePanel title="GPS issues" tone="warning" issues={qa.gpsIssues} />
        <IssuePanel title="Missing photos" tone="warning" issues={qa.missingPhotos} />
        <IssuePanel title="Duplicate responses" tone="critical" issues={qa.duplicates} />
      </div>
    </div>
  );
}

function IssuePanel({ title, tone, issues }: { title: string; tone: Tone; issues: QaIssue[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <span className="ml-auto font-mono text-xs text-subtle-foreground">{issues.length}</span>
      </CardHeader>
      <div className="px-5 pb-3 pt-1.5">
        {issues.length === 0 ? (
          <div className="py-4 text-sm text-subtle-foreground">No issues.</div>
        ) : (
          issues.map((issue) => (
            <div
              key={issue.id}
              className="flex items-start gap-2.5 border-b border-divider py-2.5 last:border-b-0"
            >
              <StatusDot tone={tone} className="mt-[5px]" />
              <div className="min-w-0">
                <div className="font-mono text-xs text-primary">{issue.id}</div>
                <div className="mt-0.5 text-xs text-subtle-foreground">{issue.detail}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
