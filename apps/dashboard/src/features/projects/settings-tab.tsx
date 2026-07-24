import { Button, Card, Input, Label, Switch } from "@sensegrid/ui";
import type { ProjectDetail } from "./workspace-data.js";

/** Project Settings tab — project-scoped configuration. */
export function SettingsTab({ project }: { project: ProjectDetail }) {
  return (
    <Card className="flex max-w-[40rem] flex-col gap-4 px-7 py-6">
      <div className="text-sm font-semibold text-foreground">Project settings</div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="p-name">Project name</Label>
        <Input id="p-name" defaultValue={project.name} />
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="p-client">Client</Label>
          <Input id="p-client" defaultValue={project.client} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="p-geofence">Geofence radius</Label>
          <Input id="p-geofence" defaultValue="250 m" />
        </div>
      </div>

      <ToggleRow
        title="Require photo evidence"
        detail="Commercial vehicle interviews must attach a vehicle photo"
      />
      <ToggleRow
        title="Auto-flag GPS drift"
        detail="Flag responses captured outside the point geofence"
      />

      <Button className="self-start">Save changes</Button>
    </Card>
  );
}

function ToggleRow({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-divider py-3">
      <div>
        <div className="text-sm font-medium text-foreground">{title}</div>
        <div className="mt-0.5 text-xs text-subtle-foreground">{detail}</div>
      </div>
      <Switch aria-label={title} defaultChecked />
    </div>
  );
}
