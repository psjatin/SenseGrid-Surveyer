import { Button, PageContainer } from "@sensegrid/ui";
import { ProjectsTable, getProjects } from "../../../features/projects/index.js";

/** Authenticated, request-dependent — render dynamically, never prerender. */
export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await getProjects();
  const activeCount = projects.filter((project) => project.status === "active").length;

  return (
    <PageContainer className="space-y-5">
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tightest text-foreground">Projects</h1>
          <p className="mt-0.5 text-sm text-subtle-foreground">
            {projects.length} projects · {activeCount} active
          </p>
        </div>
        {/* Create flow arrives with the project-creation feature; the action is
            present per the design but not yet wired. */}
        <Button size="sm" className="ml-auto">
          New project
        </Button>
      </div>

      <ProjectsTable projects={projects} />
    </PageContainer>
  );
}
