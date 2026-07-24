"use client";

import * as React from "react";
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  PageContainer,
  Progress,
  cn,
  toneSoftClass,
} from "@sensegrid/ui";
import type { Tone } from "@sensegrid/ui";
import { FileList, type FileItem } from "../../components/file-list.js";

const EXPORT_TYPES: {
  ext: string;
  tone: Tone;
  title: string;
  desc: string;
  cta: string;
  job: string;
}[] = [
  { ext: "XLS", tone: "done", title: "Excel workbook", desc: "Full response data with pivot-ready sheets per survey point.", cta: "Generate Excel", job: "All projects — response workbook" },
  { ext: "PDF", tone: "critical", title: "PDF summary", desc: "Client-ready report with charts, maps and methodology notes.", cta: "Generate PDF", job: "CPRR — client summary report" },
  { ext: "GIS", tone: "active", title: "GIS package", desc: "GeoJSON + Shapefile layers of points, geofences and flows.", cta: "Generate GIS", job: "Active projects — GIS package" },
];

interface Job {
  id: number;
  ext: string;
  name: string;
  pct: number;
}

export function ReportsView({ recentReports }: { recentReports: FileItem[] }) {
  const [jobs, setJobs] = React.useState<Job[]>([]);
  const timer = React.useRef<ReturnType<typeof setInterval> | null>(null);

  // Simulated generation queue — swap for real job polling in a later phase.
  const startJob = (ext: string, name: string) => {
    setJobs((prev) => [...prev, { id: Date.now(), ext, name, pct: 0 }]);
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => {
      setJobs((prev) => {
        const next = prev.map((job) => ({
          ...job,
          pct: Math.min(100, job.pct + 9 + Math.random() * 8),
        }));
        if (next.every((job) => job.pct >= 100) && timer.current) clearInterval(timer.current);
        return next;
      });
    }, 600);
  };

  React.useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    [],
  );

  return (
    <PageContainer className="max-w-[62.5rem] space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tightest text-foreground">Reports</h1>
        <p className="text-sm text-subtle-foreground">
          Exports run in the background — you&apos;ll be notified when ready.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {EXPORT_TYPES.map((type) => (
          <Card key={type.ext} elevation="interactive" className="flex flex-col gap-2 p-5">
            <span
              className={cn(
                "flex size-[38px] items-center justify-center rounded-[0.625rem] font-mono text-2xs font-semibold",
                toneSoftClass[type.tone],
              )}
            >
              {type.ext}
            </span>
            <div className="mt-1.5 text-base font-semibold text-foreground">{type.title}</div>
            <div className="text-xs leading-normal text-subtle-foreground">{type.desc}</div>
            <Button
              variant="outline-primary"
              size="sm"
              className="mt-2"
              onClick={() => startJob(type.ext, type.job)}
            >
              {type.cta}
            </Button>
          </Card>
        ))}
      </div>

      {jobs.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Generation queue</CardTitle>
          </CardHeader>
          <div className="px-5 pb-3.5 pt-1.5">
            {jobs.map((job) => {
              const done = job.pct >= 100;
              return (
                <div
                  key={job.id}
                  className="flex items-center gap-3.5 border-b border-divider py-3 last:border-b-0"
                >
                  <span className="w-[34px] font-mono text-2xs font-semibold text-muted-foreground">
                    {job.ext}
                  </span>
                  <div className="flex-1">
                    <div className="text-xs font-medium text-foreground">{job.name}</div>
                    <Progress value={job.pct} tone="active" size="xs" className="mt-1.5" />
                  </div>
                  <span
                    className={cn(
                      "w-16 text-right text-xs font-medium",
                      done ? "text-status-done" : "text-muted-foreground",
                    )}
                  >
                    {done ? "Ready" : `${Math.round(job.pct)}%`}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>
      ) : null}

      <FileList title="Recent reports" files={recentReports} />
    </PageContainer>
  );
}
