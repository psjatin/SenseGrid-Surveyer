"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@sensegrid/ui";
import { StatusPill } from "../../components/status-pill.js";
import { OverviewTab } from "./overview-tab.js";
import { SurveyDefinitionsTab } from "./survey-definitions-tab.js";
import { TemplateUploadTab } from "./template-upload-tab.js";
import { SurveyorsTab } from "./surveyors-tab.js";
import { AssignmentsTab } from "./assignments-tab.js";
import { ResponsesTab } from "./responses-tab.js";
import { QaTab } from "./qa-tab.js";
import { ReportsTab } from "./reports-tab.js";
import { FilesTab } from "./files-tab.js";
import { SettingsTab } from "./settings-tab.js";
import type { ProjectDetail } from "./workspace-data.js";

/**
 * The project workspace tab structure.
 *
 * Overview is migrated from the export; the rest are placeholders for now — the
 * point of this pass is establishing the workspace. Export-backed tabs
 * (Assignments, Responses, Reports, Files, Settings) get their real content in a
 * follow-up; the Import wizard lands under "Template Upload".
 */
const TABS = [
  { slug: "overview", label: "Overview" },
  { slug: "survey-definitions", label: "Survey Definitions" },
  { slug: "template-upload", label: "Template Upload" },
  { slug: "surveyors", label: "Surveyors" },
  { slug: "assignments", label: "Assignments" },
  { slug: "responses", label: "Responses" },
  { slug: "qa", label: "QA" },
  { slug: "reports", label: "Reports" },
  { slug: "files", label: "Files" },
  { slug: "settings", label: "Settings" },
] as const;

type TabSlug = (typeof TABS)[number]["slug"];

function isTabSlug(value: string): value is TabSlug {
  return TABS.some((tab) => tab.slug === value);
}

/**
 * Project workspace shell.
 *
 * Tab state lives in the URL (`?tab=`) so a tab is deep-linkable and a refresh
 * keeps its place. The tab bar sits in the project header; the panel renders
 * below — both inside one `Tabs` root so they never drift.
 */
export function ProjectWorkspace({ project }: { project: ProjectDetail }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const requested = searchParams.get("tab") ?? "overview";
  const active: TabSlug = isTabSlug(requested) ? requested : "overview";

  const onValueChange = (value: string) => {
    router.replace(`${pathname}?tab=${value}`, { scroll: false });
  };

  return (
    <div className="animate-fade-up">
      <Tabs value={active} onValueChange={onValueChange}>
        <div className="border-b border-border bg-card px-4 pt-5 lg:px-9">
          <div className="mx-auto max-w-[77.5rem]">
            <Link
              href="/projects"
              className="mb-2.5 inline-flex items-center gap-1.5 text-xs text-subtle-foreground transition-colors hover:text-primary"
            >
              ← Projects
            </Link>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-semibold tracking-tightest text-foreground">
                {project.name}
              </h1>
              <StatusPill tone={project.status} label={project.statusLabel} />
              <div className="ml-auto text-xs text-subtle-foreground">
                {project.client} · {project.dateRange}
              </div>
            </div>
            <TabsList className="mt-4">
              {TABS.map((tab) => (
                <TabsTrigger key={tab.slug} value={tab.slug}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
        </div>

        <div className="mx-auto max-w-[77.5rem] px-4 pb-11 pt-6 lg:px-9">
          <TabsContent value="overview">
            <OverviewTab overview={project.overview} />
          </TabsContent>
          <TabsContent value="survey-definitions">
            <SurveyDefinitionsTab definitions={project.surveyDefinitions} />
          </TabsContent>
          <TabsContent value="template-upload">
            <TemplateUploadTab />
          </TabsContent>
          <TabsContent value="surveyors">
            <SurveyorsTab surveyors={project.surveyors} />
          </TabsContent>
          <TabsContent value="assignments">
            <AssignmentsTab assignments={project.assignments} />
          </TabsContent>
          <TabsContent value="responses">
            <ResponsesTab responses={project.responses} responseCase={project.responseCase} />
          </TabsContent>
          <TabsContent value="qa">
            <QaTab qa={project.qa} />
          </TabsContent>
          <TabsContent value="reports">
            <ReportsTab reports={project.reports} />
          </TabsContent>
          <TabsContent value="files">
            <FilesTab files={project.files} />
          </TabsContent>
          <TabsContent value="settings">
            <SettingsTab project={project} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
