import { Badge, Button, Card } from "@sensegrid/ui";
import { StatusPill } from "../../components/status-pill.js";
import type { SurveyDefinition } from "./workspace-data.js";

/**
 * Survey Definitions tab — the schemas surveyors capture against. UI only.
 * Shows each definition's survey type, categories, a preview of its fields,
 * status, and version, with a create action.
 */
export function SurveyDefinitionsTab({ definitions }: { definitions: SurveyDefinition[] }) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-4">
        <div>
          <h2 className="text-base font-semibold text-foreground">Survey definitions</h2>
          <p className="mt-0.5 text-sm text-subtle-foreground">
            {definitions.length} definitions · the schema responses are captured against
          </p>
        </div>
        <Button size="sm" className="ml-auto">
          Create definition
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {definitions.map((definition) => (
          <Card key={definition.id} elevation="interactive" className="flex flex-col gap-3.5 p-5">
            <div className="flex items-start gap-3">
              <div className="min-w-0">
                <div className="text-sm font-semibold text-foreground">{definition.name}</div>
                <div className="mt-0.5 text-xs text-subtle-foreground">{definition.surveyType}</div>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <span className="font-mono text-xs text-faint">{definition.version}</span>
                <StatusPill tone={definition.status} label={definition.statusLabel} />
              </div>
            </div>

            <FieldGroup label="Categories">
              {definition.categories.map((category) => (
                <Badge key={category} tone="neutral">
                  {category}
                </Badge>
              ))}
            </FieldGroup>

            <FieldGroup label="Fields preview">
              {definition.fields.map((field) => (
                <span
                  key={field}
                  className="rounded-md bg-muted px-2 py-0.5 font-mono text-2xs text-muted-foreground"
                >
                  {field}
                </span>
              ))}
            </FieldGroup>
          </Card>
        ))}
      </div>
    </div>
  );
}

function FieldGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1.5 text-2xs font-medium uppercase tracking-label text-subtle-foreground">
        {label}
      </div>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}
