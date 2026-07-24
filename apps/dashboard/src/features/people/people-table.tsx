import { Avatar, AvatarFallback, Card, StatusDot, cn, toneTextClass } from "@sensegrid/ui";
import type { PersonRow } from "./data.js";

const cols = "grid-cols-[1.3fr_1.4fr_1fr_8.125rem_6.875rem]";

/** People roster — surveyors with their assignment, device, and sync status. */
export function PeopleTable({ people }: { people: PersonRow[] }) {
  return (
    <Card overflow="hidden">
      <div
        className={cn(
          "grid gap-4 border-b border-border-soft px-5 py-2.5 text-2xs font-medium uppercase tracking-label text-subtle-foreground",
          cols,
        )}
      >
        <span>Surveyor</span>
        <span>Assignment</span>
        <span>Device</span>
        <span>Last sync</span>
        <span>Status</span>
      </div>
      {people.map((person) => (
        <div
          key={person.name}
          className={cn(
            "grid items-center gap-4 border-b border-divider px-5 py-3 transition-colors last:border-b-0 hover:bg-subtle",
            cols,
          )}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <Avatar>
              <AvatarFallback>{person.initials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium text-foreground">{person.name}</div>
              <div className="truncate text-xs text-subtle-foreground">{person.role}</div>
            </div>
          </div>
          <div className="text-xs text-body">{person.assignment}</div>
          <div className="text-xs text-subtle-foreground">{person.device}</div>
          <div className={cn("font-mono text-xs", toneTextClass[person.syncTone])}>{person.sync}</div>
          <div className={cn("flex items-center gap-[7px] text-xs font-medium", toneTextClass[person.statusTone])}>
            <StatusDot tone={person.statusTone} />
            {person.status}
          </div>
        </div>
      ))}
    </Card>
  );
}
