import { Card, CardHeader, CardTitle } from "@sensegrid/ui";
import type { SubmissionItem } from "./types.js";

/** Recent submissions — the latest response ids flowing in from the field. */
export function SubmissionsPanel({ submissions }: { submissions: SubmissionItem[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent submissions</CardTitle>
      </CardHeader>
      <div className="px-5 pb-2.5 pt-1">
        {submissions.map((submission) => (
          <div
            key={submission.id}
            className="flex items-center gap-2.5 border-b border-divider py-2.5 last:border-b-0"
          >
            <span className="font-mono text-xs text-primary">{submission.id}</span>
            <span className="truncate text-xs text-body">{submission.point}</span>
            <span className="ml-auto shrink-0 font-mono text-xs text-faint">{submission.time}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
