"use client";

import * as React from "react";
import { Check, Upload } from "lucide-react";
import { Button, Card, Switch, cn } from "@sensegrid/ui";

/**
 * Template Upload tab — the UI for turning an uploaded Excel template into a
 * survey definition. UI ONLY: the "detected" results below are mock; the parser
 * that produces them arrives in the next sprint. Built from the export's import
 * wizard visual language (stepper, dropzone, detection cards, validation rows).
 */
const STEPS = ["Upload", "Preview", "Detected", "Review", "Create"] as const;

/** Mock detection output — replaced by real parser output next sprint. */
const MOCK = {
  file: { name: "od_interviews_day3_sriperumbudur.xlsx", meta: "2,426 rows · 14 columns · 3.8 MB" },
  validation: [
    { kind: "ok" as const, title: "Workbook readable", detail: "3 sheets · UTF-8 · no corrupt cells" },
    { kind: "ok" as const, title: "Header row detected", detail: "Row 1 · 14 named columns" },
    { kind: "warn" as const, title: "1 column unmapped", detail: "‘Remarks’ has no matching field" },
  ],
  sheets: [
    { name: "Responses", detail: "2,426 rows · 14 cols · data from row 2" },
    { name: "Categories", detail: "3 category tables · vehicle, commodity, purpose" },
    { name: "Time slots", detail: "8 slots · 15-min duration" },
  ],
  surveyType: { label: "O-D Interview", confidence: "96% confidence" },
  categories: [
    { name: "Vehicle class", detail: "7 values · IRC 64" },
    { name: "Commodity", detail: "12 values" },
    { name: "Trip purpose", detail: "5 values" },
  ],
  timeSlots: { count: 8, duration: "15 min", window: "06:00 – 22:00" },
};

const NEXT_LABEL: Record<number, string> = {
  1: "Continue",
  2: "Review detection",
  3: "Approve & create",
  4: "Start over",
};

export function TemplateUploadTab() {
  const [step, setStep] = React.useState(0);
  const atUpload = step === 0;
  const atDone = step === STEPS.length - 1;

  const advance = () => setStep((current) => (atDone ? 0 : Math.min(STEPS.length - 1, current + 1)));
  const back = () => setStep((current) => Math.max(0, current - 1));

  return (
    <div className="mx-auto max-w-[55rem]">
      <div className="mb-1 text-2xl font-semibold tracking-tightest text-foreground">
        Upload template
      </div>
      <p className="mb-6 text-sm text-subtle-foreground">
        Turn an existing Excel survey template into a survey definition — guided, validated,
        reversible.
      </p>

      <Stepper current={step} />

      <Card radius="panel" className="min-h-[18.75rem] p-7">
        {step === 0 ? <UploadStep onPick={advance} /> : null}
        {step === 1 ? <PreviewStep /> : null}
        {step === 2 ? <DetectedStep /> : null}
        {step === 3 ? <ReviewStep /> : null}
        {step === 4 ? <CreatedStep /> : null}
      </Card>

      <div className="mt-[1.125rem] flex">
        {step > 0 && !atDone ? (
          <Button variant="outline" onClick={back}>
            Back
          </Button>
        ) : null}
        {!atUpload ? (
          <Button className="ml-auto" onClick={advance}>
            {NEXT_LABEL[step] ?? "Continue"}
          </Button>
        ) : null}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- steps --- */

function UploadStep({ onPick }: { onPick: () => void }) {
  return (
    <>
      <button
        type="button"
        onClick={onPick}
        className="flex w-full flex-col items-center gap-2.5 rounded-card border-[1.5px] border-dashed border-border-strong px-6 py-14 transition-colors hover:border-primary hover:bg-primary-soft/50"
      >
        <span className="flex size-11 items-center justify-center rounded-card bg-primary-soft text-primary">
          <Upload size={18} strokeWidth={1.5} aria-hidden />
        </span>
        <span className="text-base font-semibold text-foreground">Drop your Excel template here</span>
        <span className="text-xs text-subtle-foreground">
          .xlsx or .csv up to 200 MB — or <span className="font-medium text-primary">browse</span>
        </span>
      </button>
      <div className="mt-3.5 text-center text-xs text-faint">
        Templates from NHAI, CMDA, DMRC and RITES are auto-detected.
      </div>
    </>
  );
}

function PreviewStep() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex items-center gap-3 rounded-[0.625rem] border border-border px-4 py-3.5">
        <span className="flex size-[34px] items-center justify-center rounded-lg bg-status-done-soft font-mono text-2xs font-semibold text-status-done">
          XLS
        </span>
        <div className="min-w-0">
          <div className="truncate text-sm font-medium text-foreground">{MOCK.file.name}</div>
          <div className="mt-0.5 text-xs text-subtle-foreground">{MOCK.file.meta}</div>
        </div>
        <span className="ml-auto text-xs font-medium text-status-done">Uploaded</span>
      </div>

      <div className="flex flex-col gap-2">
        <div className="text-2xs font-medium uppercase tracking-label text-subtle-foreground">
          Validation
        </div>
        {MOCK.validation.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-3 rounded-[0.625rem] border border-border-soft px-4 py-3"
          >
            <ValidationIcon kind={item.kind} />
            <div>
              <div className="text-sm font-medium text-foreground">{item.title}</div>
              <div className="mt-0.5 text-xs text-subtle-foreground">{item.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DetectedStep() {
  return (
    <div className="flex flex-col gap-5">
      <Detected label="Detected survey type">
        <div className="flex items-center gap-2.5 rounded-[0.625rem] border border-primary/30 bg-primary-soft/60 px-4 py-3">
          <span className="flex size-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Check size={10} strokeWidth={3} aria-hidden />
          </span>
          <span className="text-sm font-semibold text-primary">{MOCK.surveyType.label}</span>
          <span className="ml-auto text-xs text-muted-foreground">{MOCK.surveyType.confidence}</span>
        </div>
      </Detected>

      <Detected label="Detected sheets">
        <DetailList items={MOCK.sheets} />
      </Detected>

      <Detected label="Detected categories">
        <DetailList items={MOCK.categories} />
      </Detected>

      <Detected label="Detected time slots">
        <div className="grid grid-cols-3 gap-3">
          <Stat value={String(MOCK.timeSlots.count)} label="slots" />
          <Stat value={MOCK.timeSlots.duration} label="slot duration" />
          <Stat value={MOCK.timeSlots.window} label="survey window" />
        </div>
      </Detected>
    </div>
  );
}

function ReviewStep() {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-sm font-semibold text-foreground">Review — survey definition to create</div>
      <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
        <ReviewRow label="Survey type" value={MOCK.surveyType.label} />
        <ReviewRow label="Source file" value={MOCK.file.name} mono />
        <ReviewRow label="Sheets" value={`${MOCK.sheets.length} detected`} />
        <ReviewRow label="Categories" value={MOCK.categories.map((c) => c.name).join(", ")} />
        <ReviewRow label="Time slots" value={`${MOCK.timeSlots.count} · ${MOCK.timeSlots.duration}`} />
        <ReviewRow label="Survey window" value={MOCK.timeSlots.window} mono />
      </dl>
      <label className="mt-1.5 flex items-center gap-2.5 text-sm text-muted-foreground">
        <Switch defaultChecked aria-label="Publish definition immediately" />
        Publish this definition immediately for assignment
      </label>
    </div>
  );
}

function CreatedStep() {
  return (
    <div className="flex flex-col items-center gap-1.5 py-8 text-center">
      <span className="flex size-11 items-center justify-center rounded-full bg-status-done-soft text-lg text-status-done">
        ✓
      </span>
      <div className="mt-2 text-base font-semibold text-foreground">Survey definition created</div>
      <div className="text-xs text-subtle-foreground">
        {MOCK.surveyType.label} · from {MOCK.file.name}
      </div>
      <p className="mt-1 max-w-[24rem] text-xs text-faint">
        The definition is now available under Survey Definitions and can be assigned to surveyors.
      </p>
    </div>
  );
}

/* ---------------------------------------------------------- small parts --- */

function Stepper({ current }: { current: number }) {
  return (
    <div className="mb-6 flex items-center">
      {STEPS.map((label, index) => {
        const done = index < current;
        const on = index === current;
        return (
          <div key={label} className="flex min-w-0 flex-1 items-center">
            <div className="flex shrink-0 flex-col items-center gap-1.5">
              <span
                className={cn(
                  "flex size-[26px] items-center justify-center rounded-full border-[1.5px] text-xs font-semibold",
                  done && "border-primary bg-primary text-primary-foreground",
                  on && "border-primary bg-primary-soft text-primary",
                  !done && !on && "border-border bg-card text-faint",
                )}
              >
                {done ? "✓" : index + 1}
              </span>
              <span
                className={cn(
                  "whitespace-nowrap text-2xs font-medium",
                  on ? "text-primary" : done ? "text-body" : "text-faint",
                )}
              >
                {label}
              </span>
            </div>
            {index < STEPS.length - 1 ? (
              <div className={cn("mx-2 mb-[18px] h-[1.5px] flex-1", done ? "bg-primary" : "bg-border")} />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

function ValidationIcon({ kind }: { kind: "ok" | "warn" | "error" }) {
  const map = {
    ok: "bg-status-done text-primary-foreground",
    warn: "bg-status-warning text-primary-foreground",
    error: "bg-status-critical text-primary-foreground",
  };
  return (
    <span
      className={cn(
        "mt-px flex size-[18px] shrink-0 items-center justify-center rounded-full text-2xs",
        map[kind],
      )}
      aria-hidden
    >
      {kind === "ok" ? "✓" : kind === "warn" ? "!" : "✕"}
    </span>
  );
}

function Detected({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 text-2xs font-medium uppercase tracking-label text-subtle-foreground">
        {label}
      </div>
      {children}
    </div>
  );
}

function DetailList({ items }: { items: { name: string; detail: string }[] }) {
  return (
    <div className="overflow-hidden rounded-[0.625rem] border border-border-soft">
      {items.map((item) => (
        <div
          key={item.name}
          className="flex items-center gap-3 border-b border-divider px-4 py-2.5 last:border-b-0"
        >
          <span className="text-sm font-medium text-foreground">{item.name}</span>
          <span className="ml-auto font-mono text-xs text-subtle-foreground">{item.detail}</span>
        </div>
      ))}
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[0.625rem] border border-border-soft px-4 py-3">
      <div className="font-mono text-base font-semibold tracking-tightest text-foreground">
        {value}
      </div>
      <div className="mt-0.5 text-2xs text-subtle-foreground">{label}</div>
    </div>
  );
}

function ReviewRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-divider pb-2.5">
      <dt className="text-2xs font-medium uppercase tracking-label text-subtle-foreground">
        {label}
      </dt>
      <dd className={cn("text-sm text-foreground", mono && "font-mono text-xs")}>{value}</dd>
    </div>
  );
}
