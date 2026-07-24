"use client";

import * as React from "react";
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardAction,
  CardHeader,
  CardTitle,
  Input,
  Label,
  PageContainer,
  cn,
} from "@sensegrid/ui";
import type {
  ApiKeyRow,
  Organization,
  SettingsData,
  VehicleClass,
  WorkspaceUser,
} from "./data.js";

const SECTIONS = [
  "Organization",
  "Users & Roles",
  "Vehicle Classification",
  "Commodity Classification",
  "Location Master",
  "Import Profiles",
  "Export Profiles",
  "Integrations",
  "API Keys",
] as const;

/** The section rendered by a dedicated component; the rest fall back to Generic. */
const IMPLEMENTED = ["Organization", "Users & Roles", "Vehicle Classification", "API Keys"];

export function SettingsView({ data }: { data: SettingsData }) {
  const [section, setSection] = React.useState<string>("Organization");

  return (
    <PageContainer className="max-w-[67.5rem]">
      <h1 className="mb-5 text-3xl font-semibold tracking-tightest text-foreground">Settings</h1>

      <div className="grid items-start gap-7 lg:grid-cols-[13.75rem_1fr]">
        <nav className="flex flex-col gap-0.5">
          {SECTIONS.map((item) => (
            <button
              key={item}
              type="button"
              aria-current={section === item ? "page" : undefined}
              onClick={() => setSection(item)}
              className={cn(
                "rounded-lg px-3 py-[7px] text-left text-sm font-medium transition-colors",
                section === item ? "bg-primary-soft text-primary" : "text-body hover:bg-accent",
              )}
            >
              {item}
            </button>
          ))}
        </nav>

        <div>
          {section === "Organization" && <OrganizationSection org={data.organization} />}
          {section === "Users & Roles" && <UsersSection users={data.users} />}
          {section === "Vehicle Classification" && <VehicleSection vehicles={data.vehicleClasses} />}
          {section === "API Keys" && <ApiKeysSection keys={data.apiKeys} />}
          {!IMPLEMENTED.includes(section) && <GenericSection title={section} />}
        </div>
      </div>
    </PageContainer>
  );
}

function Field({ id, label, defaultValue }: { id: string; label: string; defaultValue: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} defaultValue={defaultValue} />
    </div>
  );
}

function OrganizationSection({ org }: { org: Organization }) {
  return (
    <Card className="flex max-w-[35rem] flex-col gap-4 px-7 py-6">
      <div className="text-sm font-semibold text-foreground">Organization</div>
      <Field id="org-name" label="Organization name" defaultValue={org.name} />
      <div className="grid grid-cols-2 gap-3.5">
        <Field id="org-tz" label="Time zone" defaultValue={org.timezone} />
        <Field id="org-units" label="Units" defaultValue={org.units} />
      </div>
      <div className="border-t border-divider pt-3.5 text-xs text-subtle-foreground">{org.usage}</div>
      <Button className="self-start">Save</Button>
    </Card>
  );
}

function UsersSection({ users }: { users: WorkspaceUser[] }) {
  return (
    <Card overflow="hidden">
      <CardHeader>
        <CardTitle>Users &amp; roles</CardTitle>
        <CardAction>
          <Button size="xs">Invite</Button>
        </CardAction>
      </CardHeader>
      {users.map((user) => (
        <div
          key={user.email}
          className="flex items-center gap-3 border-b border-divider px-5 py-3 transition-colors last:border-b-0 hover:bg-subtle"
        >
          <Avatar>
            <AvatarFallback>{user.initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-foreground">{user.name}</div>
            <div className="text-xs text-subtle-foreground">{user.email}</div>
          </div>
          <Badge tone={user.badgeTone} emphasis={user.badgeSolid ? "solid" : "soft"}>
            {user.role}
          </Badge>
        </div>
      ))}
    </Card>
  );
}

function VehicleSection({ vehicles }: { vehicles: VehicleClass[] }) {
  const cols = "grid-cols-[5.625rem_1fr_6.25rem]";
  return (
    <Card overflow="hidden">
      <CardHeader>
        <CardTitle>Vehicle classification</CardTitle>
        <CardAction>IRC 64 standard</CardAction>
      </CardHeader>
      <div
        className={cn(
          "grid gap-4 border-b border-border-soft px-5 py-2.5 text-2xs font-medium uppercase tracking-label text-subtle-foreground",
          cols,
        )}
      >
        <span>Code</span>
        <span>Class</span>
        <span className="text-right">PCU factor</span>
      </div>
      {vehicles.map((vehicle) => (
        <div
          key={vehicle.code}
          className={cn(
            "grid gap-4 border-b border-divider px-5 py-3 text-xs transition-colors last:border-b-0 hover:bg-subtle",
            cols,
          )}
        >
          <span className="font-mono text-primary">{vehicle.code}</span>
          <span className="font-medium text-foreground">{vehicle.name}</span>
          <span className="text-right font-mono text-muted-foreground">{vehicle.pcu}</span>
        </div>
      ))}
    </Card>
  );
}

function ApiKeysSection({ keys }: { keys: ApiKeyRow[] }) {
  return (
    <Card overflow="hidden" className="max-w-[40rem]">
      <CardHeader>
        <CardTitle>API keys</CardTitle>
        <CardAction>
          <Button size="xs">Create key</Button>
        </CardAction>
      </CardHeader>
      {keys.map((key) => (
        <div
          key={key.name}
          className="flex items-center gap-3.5 border-b border-divider px-5 py-3.5 last:border-b-0"
        >
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-foreground">{key.name}</div>
            <div className="mt-0.5 font-mono text-xs text-subtle-foreground">{key.key}</div>
          </div>
          <span className="text-xs text-faint">{key.used}</span>
          <Button variant="outline" size="xs">
            Revoke
          </Button>
        </div>
      ))}
    </Card>
  );
}

function GenericSection({ title }: { title: string }) {
  return (
    <Card className="flex max-w-[35rem] flex-col items-center gap-2 p-11 text-center">
      <div className="text-base font-semibold text-foreground">{title}</div>
      <p className="max-w-[21.25rem] text-xs leading-normal text-subtle-foreground">
        Master data for {title} is managed here. Configuration UI mirrors the classification pattern
        shown under Vehicle Classification.
      </p>
    </Card>
  );
}
