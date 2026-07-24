import { Avatar, AvatarFallback, Card } from "@sensegrid/ui";
import { StatusPill } from "../../components/status-pill.js";
import type { Assignment } from "./workspace-data.js";

/** Assignments tab — one card per surveyor assignment. */
export function AssignmentsTab({ assignments }: { assignments: Assignment[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(16.875rem,1fr))] gap-4">
      {assignments.map((assignment) => (
        <Card key={assignment.surveyor} elevation="interactive" className="p-[1.125rem]">
          <div className="flex items-center gap-2.5">
            <Avatar size="lg" tone="brand">
              <AvatarFallback>{assignment.initials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-foreground">{assignment.surveyor}</div>
              <div className="text-xs text-subtle-foreground">{assignment.role}</div>
            </div>
            <span className="ml-auto">
              <StatusPill tone={assignment.status} label={assignment.statusLabel} />
            </span>
          </div>
          <div className="my-3.5 h-px bg-divider" />
          <dl className="flex flex-col gap-2 text-xs">
            <Detail label="Point" value={assignment.point} />
            <Detail label="Survey" value={assignment.type} />
            <Detail label="Shift" value={assignment.shift} mono />
          </dl>
        </Card>
      ))}
    </div>
  );
}

function Detail({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex">
      <dt className="w-[5.5rem] shrink-0 text-subtle-foreground">{label}</dt>
      <dd className={mono ? "font-mono font-medium text-foreground" : "font-medium text-foreground"}>
        {value}
      </dd>
    </div>
  );
}
