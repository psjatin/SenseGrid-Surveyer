"use client";

import * as React from "react";
import Link from "next/link";
import { Card, cn } from "@sensegrid/ui";
import type { Tone } from "@sensegrid/ui";
import { ProgressMeter } from "../../components/progress-meter.js";
import { StatusPill } from "../../components/status-pill.js";
import type { ProjectRow } from "./types.js";

/** Shared column template — header and rows must line up, so it lives once. */
const gridCols = "grid-cols-[1fr_9.375rem_5.625rem_11.875rem_6.875rem_5.625rem]";

/**
 * The filter chips. `undefined` tone means "All"; otherwise the row's status
 * must match. These mirror the design's chips and now actually filter.
 */
const FILTERS: { label: string; tone?: Tone }[] = [
  { label: "All" },
  { label: "Active", tone: "active" },
  { label: "In review", tone: "warning" },
  { label: "Completed", tone: "done" },
];

/**
 * The projects table with working status filters.
 *
 * A Client Component only because the filter is interactive; the rows are plain
 * `<Link>`s, so each is a real navigation (prefetch, middle-click) into the
 * project workspace.
 */
export function ProjectsTable({ projects }: { projects: ProjectRow[] }) {
  const [activeFilter, setActiveFilter] = React.useState(0);
  const tone = FILTERS[activeFilter]?.tone;
  const rows = tone ? projects.filter((project) => project.status === tone) : projects;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((filter, index) => (
          <button
            key={filter.label}
            type="button"
            aria-pressed={index === activeFilter}
            onClick={() => setActiveFilter(index)}
            className={cn(
              "rounded-full px-3 py-[5px] text-xs font-medium transition-colors",
              index === activeFilter
                ? "bg-foreground text-background"
                : "border border-border bg-card text-muted-foreground hover:border-border-strong",
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <Card overflow="hidden">
        <div
          className={cn(
            "grid gap-4 border-b border-border-soft px-5 py-2.5 text-2xs font-medium uppercase tracking-label text-subtle-foreground",
            gridCols,
          )}
        >
          <span>Project</span>
          <span>Survey type</span>
          <span>Points</span>
          <span>Progress</span>
          <span>Status</span>
          <span className="text-right">Updated</span>
        </div>

        {rows.map((project) => (
          <Link
            key={project.id}
            href={project.href}
            className={cn(
              "grid items-center gap-4 border-b border-divider px-5 py-4 transition-colors last:border-b-0 hover:bg-subtle",
              gridCols,
            )}
          >
            <div className="min-w-0">
              <div className="truncate text-sm font-medium text-foreground">{project.name}</div>
              <div className="mt-0.5 text-xs text-subtle-foreground">{project.client}</div>
            </div>
            <span className="text-xs text-muted-foreground">{project.type}</span>
            <span className="font-mono text-xs text-muted-foreground">{project.points}</span>
            <ProgressMeter value={project.pct} tone={project.status} />
            <span className="justify-self-start">
              <StatusPill tone={project.status} label={project.statusLabel} />
            </span>
            <span className="text-right text-xs text-faint">{project.updated}</span>
          </Link>
        ))}

        {rows.length === 0 ? (
          <div className="px-5 py-10 text-center text-sm text-subtle-foreground">
            No projects match this filter.
          </div>
        ) : null}
      </Card>
    </div>
  );
}
