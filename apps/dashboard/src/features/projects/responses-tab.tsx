"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import {
  Badge,
  Button,
  Card,
  CardHeader,
  CardTitle,
  StatusDot,
  cn,
} from "@sensegrid/ui";
import { StatusPill } from "../../components/status-pill.js";
import { FieldMap } from "../dashboard/field-map.js";
import type { ResponseCase, ResponseRow } from "./workspace-data.js";

/**
 * Responses tab — a list of captured responses that opens into a "case file"
 * detail. The open response is seeded from the URL (`?response=`) so a search
 * result can deep-link straight to a case.
 */
export function ResponsesTab({
  responses,
  responseCase,
}: {
  responses: ResponseRow[];
  responseCase: ResponseCase;
}) {
  const searchParams = useSearchParams();
  const [openId, setOpenId] = React.useState<string | null>(searchParams.get("response"));

  return openId ? (
    <ResponseDetail detail={responseCase} onBack={() => setOpenId(null)} />
  ) : (
    <ResponseList responses={responses} onOpen={setOpenId} />
  );
}

function ResponseList({
  responses,
  onOpen,
}: {
  responses: ResponseRow[];
  onOpen: (id: string) => void;
}) {
  const filters = ["All · 8,412", "Pending review · 27", "Flagged · 3"];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {filters.map((filter, index) => (
          <span
            key={filter}
            className={cn(
              "rounded-full px-3 py-[5px] text-xs font-medium",
              index === 0
                ? "bg-foreground text-background"
                : "border border-border bg-card text-muted-foreground",
            )}
          >
            {filter}
          </span>
        ))}
      </div>

      <Card overflow="hidden">
        {responses.map((response) => (
          <button
            key={response.id}
            type="button"
            onClick={() => onOpen(response.id)}
            className="flex w-full items-center gap-4 border-b border-divider px-5 py-3.5 text-left transition-colors last:border-b-0 hover:bg-subtle"
          >
            <span className="w-[6.875rem] shrink-0 font-mono text-xs text-primary">
              {response.id}
            </span>
            <span className="w-[13.125rem] shrink-0 truncate text-sm font-medium text-foreground">
              {response.point}
            </span>
            <span className="truncate text-xs text-muted-foreground">{response.surveyor}</span>
            <span className="ml-auto shrink-0">
              <StatusPill tone={response.status} label={response.statusLabel} />
            </span>
            <span className="w-16 shrink-0 text-right font-mono text-xs text-faint">
              {response.time}
            </span>
            <span className="shrink-0 text-faint" aria-hidden>
              ›
            </span>
          </button>
        ))}
      </Card>
    </div>
  );
}

function ResponseDetail({ detail, onBack }: { detail: ResponseCase; onBack: () => void }) {
  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="mb-3.5 inline-flex items-center gap-1.5 text-xs text-subtle-foreground transition-colors hover:text-primary"
      >
        ← All responses
      </button>

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <span className="font-mono text-lg font-semibold text-foreground">{detail.id}</span>
        <Badge tone="warning">{detail.statusLabel}</Badge>
        <Badge tone="critical">
          {detail.flags} flag{detail.flags === 1 ? "" : "s"}
        </Badge>
        <div className="ml-auto flex gap-2">
          <Button variant="outline" size="sm">
            Reject
          </Button>
          <Button variant="success" size="sm">
            Approve
          </Button>
        </div>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[1.45fr_1fr]">
        <div className="flex flex-col gap-5">
          <Card>
            <CardHeader>
              <CardTitle>Interview answers</CardTitle>
            </CardHeader>
            <div className="px-5 pb-3 pt-1.5">
              {detail.answers.map((answer) => (
                <div
                  key={answer.q}
                  className="grid grid-cols-[12.5rem_1fr] gap-4 border-b border-divider py-2.5 last:border-b-0"
                >
                  <span className="text-xs text-subtle-foreground">{answer.q}</span>
                  <span className="text-sm font-medium text-foreground">{answer.a}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Validation</CardTitle>
            </CardHeader>
            <div className="px-5 pb-3 pt-1.5">
              {detail.validation.map((check) => (
                <div
                  key={check.label}
                  className="flex items-center gap-2.5 border-b border-divider py-2.5 last:border-b-0"
                >
                  <span
                    className={cn(
                      "flex size-[18px] shrink-0 items-center justify-center rounded-full text-2xs",
                      check.ok
                        ? "bg-status-done-soft text-status-done"
                        : "bg-status-warning-soft text-status-warning",
                    )}
                  >
                    {check.ok ? "✓" : "!"}
                  </span>
                  <span className="text-xs text-body">{check.label}</span>
                  <span className="ml-auto font-mono text-2xs text-faint">{check.detail}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Flags</CardTitle>
            </CardHeader>
            <div className="flex items-start gap-3 px-5 py-4">
              <StatusDot tone="critical" className="mt-[5px]" />
              <div className="flex-1">
                <div className="text-xs font-medium text-foreground">Photo evidence incomplete</div>
                <div className="mt-0.5 text-xs leading-normal text-subtle-foreground">
                  Vehicle photo missing for a commercial vehicle interview. Auto-flagged by
                  validation rule PR-04.
                </div>
              </div>
              <Button variant="outline" size="xs" className="shrink-0">
                Resolve
              </Button>
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-5">
          <Card overflow="hidden">
            <CardHeader>
              <CardTitle>Capture location</CardTitle>
            </CardHeader>
            <FieldMap points={detail.capture} center={detail.captureCenter} zoom={13} className="h-[11.875rem]" />
            <div className="flex flex-col gap-[5px] px-5 py-3 font-mono text-2xs text-muted-foreground">
              <span>{detail.coords}</span>
              <span className="text-status-done">{detail.accuracy}</span>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Photos</CardTitle>
            </CardHeader>
            <div className="grid grid-cols-2 gap-2.5 px-5 py-4">
              <div className="flex h-[5.5rem] items-center justify-center rounded-lg bg-muted font-mono text-2xs text-subtle-foreground">
                driver photo
              </div>
              <div className="flex h-[5.5rem] items-center justify-center rounded-lg border-[1.5px] border-dashed border-status-warning/50 bg-status-warning-soft font-mono text-2xs text-status-warning">
                vehicle — missing
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Audit trail</CardTitle>
            </CardHeader>
            <div className="px-5 pb-3.5 pt-2">
              {detail.audit.map((entry, index) => (
                <div key={`${entry.time}-${index}`} className="flex gap-3 py-2">
                  <div className="flex flex-col items-center">
                    <span className="mt-[5px] size-[7px] rounded-full bg-border-strong" />
                    {index < detail.audit.length - 1 ? (
                      <span className="mt-[3px] w-px flex-1 bg-border-soft" />
                    ) : null}
                  </div>
                  <div className="pb-1">
                    <div className="text-xs text-body">{entry.text}</div>
                    <div className="mt-0.5 font-mono text-2xs text-faint">{entry.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
