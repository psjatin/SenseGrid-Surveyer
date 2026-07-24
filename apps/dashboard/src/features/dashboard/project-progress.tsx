import Link from "next/link";
import { Card, CardHeader, CardTitle } from "@sensegrid/ui";
import { ProgressMeter } from "../../components/progress-meter.js";
import { StatusPill } from "../../components/status-pill.js";
import type { ProjectSummary } from "./types.js";

/**
 * "Project progress" panel — a compact list linking to each project workspace.
 * Rows are real links (Next `<Link>`), so they prefetch and support
 * middle-click/open-in-new-tab.
 */
export function ProjectProgress({ projects }: { projects: ProjectSummary[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Project progress</CardTitle>
      </CardHeader>
      <div className="px-5 pb-3.5 pt-2">
        {projects.map((project) => (
          <Link
            key={project.id}
            href={project.href}
            className="grid grid-cols-[1fr_11.25rem_5.75rem] items-center gap-4 border-b border-divider py-3 transition-colors last:border-b-0 hover:bg-subtle"
          >
            <div className="min-w-0">
              <div className="truncate text-sm font-medium text-foreground">{project.name}</div>
              <div className="text-xs text-subtle-foreground">{project.client}</div>
            </div>
            <ProgressMeter value={project.pct} tone={project.status} />
            <span className="justify-self-end">
              <StatusPill tone={project.status} label={project.statusLabel} />
            </span>
          </Link>
        ))}
      </div>
    </Card>
  );
}
