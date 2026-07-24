import { notFound } from "next/navigation";
import { getProject } from "../../../../features/projects/workspace-data.js";
import { ProjectWorkspace } from "../../../../features/projects/workspace.js";

/** Authenticated, request-dependent — render dynamically, never prerender. */
export const dynamic = "force-dynamic";

export default async function ProjectWorkspacePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProject(id);
  if (!project) notFound();

  return <ProjectWorkspace project={project} />;
}
