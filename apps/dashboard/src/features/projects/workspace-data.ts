import type { Tone } from "@sensegrid/ui";
import type { MapPoint } from "../dashboard/types.js";
import type { FileItem } from "../../components/file-list.js";
import { projectFixtures } from "./fixtures.js";

export interface OverviewStat {
  label: string;
  value: string;
  sub: string;
}

export interface DailyResponse {
  day: string;
  value: number;
}

export interface OnSiteSurveyor {
  name: string;
  initials: string;
  point: string;
  online: boolean;
}

export interface ProjectOverview {
  stats: OverviewStat[];
  dailyResponses: DailyResponse[];
  onSiteSurveyors: OnSiteSurveyor[];
}

export interface Assignment {
  surveyor: string;
  initials: string;
  role: string;
  point: string;
  type: string;
  shift: string;
  status: Tone;
  statusLabel?: string;
}

export interface ResponseRow {
  id: string;
  point: string;
  surveyor: string;
  status: Tone;
  statusLabel?: string;
  time: string;
}

export interface QAItem {
  q: string;
  a: string;
}

export interface ValidationCheck {
  ok: boolean;
  label: string;
  detail: string;
}

export interface AuditEntry {
  text: string;
  time: string;
}

/** The single response "case file" opened from the Responses list. */
export interface ResponseCase {
  id: string;
  statusLabel: string;
  flags: number;
  answers: QAItem[];
  validation: ValidationCheck[];
  audit: AuditEntry[];
  capture: MapPoint[];
  captureCenter: [number, number];
  coords: string;
  accuracy: string;
}

export interface SurveyDefinition {
  id: string;
  name: string;
  surveyType: string;
  categories: string[];
  fields: string[];
  status: Tone;
  statusLabel: string;
  version: string;
}

export type GpsState = "ok" | "weak" | "off";

export interface SurveyorDevice {
  name: string;
  initials: string;
  device: string;
  /** Battery percentage, 0–100. */
  battery: number;
  gps: GpsState;
  lastSync: string;
  shift: string;
  status: Tone;
  statusLabel: string;
}

export interface QaStat {
  label: string;
  value: string;
  hint: string;
  hintTone?: Tone;
}

export interface QaIssue {
  id: string;
  detail: string;
}

export interface QaCheck {
  label: string;
  status: Tone;
  detail: string;
}

export interface QaFlag {
  label: string;
  count: number;
  tone: Tone;
}

export interface QaData {
  summary: QaStat[];
  gpsIssues: QaIssue[];
  missingPhotos: QaIssue[];
  duplicates: QaIssue[];
  reviewQueue: QaIssue[];
  autoValidation: QaCheck[];
  flags: QaFlag[];
}

export interface ProjectDetail {
  id: string;
  name: string;
  client: string;
  status: Tone;
  statusLabel?: string;
  dateRange: string;
  overview: ProjectOverview;
  assignments: Assignment[];
  responses: ResponseRow[];
  responseCase: ResponseCase;
  reports: FileItem[];
  files: FileItem[];
  surveyDefinitions: SurveyDefinition[];
  surveyors: SurveyorDevice[];
  qa: QaData;
}

/** DEV FIXTURE — per-project data arrives from the API in Phase 7. */
const overview: ProjectOverview = {
  stats: [
    { label: "Completion", value: "68%", sub: "target 22 days" },
    { label: "Survey points", value: "6", sub: "4 active · 1 done" },
    { label: "Sessions", value: "12", sub: "5 completed" },
    { label: "Surveyors", value: "24", sub: "14 on site now" },
    { label: "Responses", value: "8,412", sub: "27 pending review" },
  ],
  dailyResponses: [
    { day: "12", value: 612 }, { day: "13", value: 688 }, { day: "14", value: 590 },
    { day: "15", value: 742 }, { day: "16", value: 810 }, { day: "17", value: 764 },
    { day: "18", value: 655 }, { day: "19", value: 828 }, { day: "20", value: 902 },
    { day: "21", value: 861 }, { day: "22", value: 1284 },
  ],
  onSiteSurveyors: [
    { name: "Sanjay Kumar", initials: "SK", point: "SP-03 Sriperumbudur", online: true },
    { name: "Kavya Nair", initials: "KN", point: "SP-03 Sriperumbudur", online: true },
    { name: "Imran Sheikh", initials: "IS", point: "SP-01 Ennore Port Jn", online: true },
    { name: "Lakshmi Venkat", initials: "LV", point: "SP-02 Periyapalayam", online: true },
    { name: "Arun Prasad", initials: "AP", point: "SP-04 Vandalur", online: false },
  ],
};

const assignments: Assignment[] = [
  { surveyor: "Sanjay Kumar", initials: "SK", role: "Senior enumerator", point: "SP-03 Sriperumbudur", type: "O-D Interview", shift: "Morning · 06–14", status: "active", statusLabel: "On shift" },
  { surveyor: "Kavya Nair", initials: "KN", role: "Enumerator", point: "SP-03 Sriperumbudur", type: "O-D Interview", shift: "Morning · 06–14", status: "warning", statusLabel: "Sync issue" },
  { surveyor: "Imran Sheikh", initials: "IS", role: "Enumerator", point: "SP-01 Ennore Port Jn", type: "O-D Interview", shift: "Morning · 06–14", status: "active", statusLabel: "On shift" },
  { surveyor: "Lakshmi Venkat", initials: "LV", role: "Enumerator", point: "SP-02 Periyapalayam", type: "O-D Interview", shift: "Morning · 06–14", status: "active", statusLabel: "On shift" },
  { surveyor: "Arun Prasad", initials: "AP", role: "Team lead", point: "SP-04 Vandalur GST Rd", type: "O-D Interview", shift: "Evening · 14–22", status: "pending", statusLabel: "Scheduled" },
  { surveyor: "Divya Raman", initials: "DR", role: "Enumerator", point: "SP-04 Vandalur GST Rd", type: "O-D Interview", shift: "Evening · 14–22", status: "pending", statusLabel: "Scheduled" },
  { surveyor: "Mohammed Rafi", initials: "MR", role: "Enumerator", point: "SP-05 Kelambakkam OMR", type: "O-D Interview", shift: "Morning · 06–14", status: "done", statusLabel: "Done today" },
  { surveyor: "Priya Subramani", initials: "PS", role: "Enumerator", point: "SP-05 Kelambakkam OMR", type: "O-D Interview", shift: "Morning · 06–14", status: "done", statusLabel: "Done today" },
];

const responses: ResponseRow[] = [
  { id: "OD-2026-08412", point: "SP-03 Sriperumbudur", surveyor: "Sanjay Kumar", status: "warning", statusLabel: "Pending", time: "10:42" },
  { id: "OD-2026-08411", point: "SP-01 Ennore Port Jn", surveyor: "Imran Sheikh", status: "done", statusLabel: "Validated", time: "10:39" },
  { id: "OD-2026-08410", point: "SP-02 Periyapalayam", surveyor: "Lakshmi Venkat", status: "done", statusLabel: "Validated", time: "10:37" },
  { id: "OD-2026-08409", point: "SP-03 Sriperumbudur", surveyor: "Kavya Nair", status: "critical", statusLabel: "Flagged", time: "10:31" },
  { id: "OD-2026-08408", point: "SP-04 Vandalur GST Rd", surveyor: "Divya Raman", status: "done", statusLabel: "Validated", time: "10:28" },
  { id: "OD-2026-08407", point: "SP-01 Ennore Port Jn", surveyor: "Imran Sheikh", status: "done", statusLabel: "Validated", time: "10:24" },
  { id: "OD-2026-08406", point: "SP-02 Periyapalayam", surveyor: "Lakshmi Venkat", status: "warning", statusLabel: "Pending", time: "10:19" },
  { id: "OD-2026-08405", point: "SP-05 Kelambakkam OMR", surveyor: "Mohammed Rafi", status: "done", statusLabel: "Validated", time: "10:15" },
];

const responseCase: ResponseCase = {
  id: "OD-2026-08412",
  statusLabel: "Pending review",
  flags: 1,
  answers: [
    { q: "Trip origin", a: "Kanchipuram — Ekambaranathar Temple area" },
    { q: "Trip destination", a: "Chennai Port — Container Terminal 2" },
    { q: "Trip purpose", a: "Goods delivery (commercial)" },
    { q: "Vehicle type", a: "LCV — Light Commercial Vehicle" },
    { q: "Occupancy", a: "2 (driver + helper)" },
    { q: "Trip frequency", a: "Daily" },
    { q: "Commodity carried", a: "Auto components · ~1.2 t" },
    { q: "Preferred route reason", a: "Avoids city congestion via bypass" },
  ],
  validation: [
    { ok: true, label: "GPS inside survey point geofence", detail: "38 m from centre" },
    { ok: true, label: "Interview duration plausible", detail: "6m 42s" },
    { ok: true, label: "No duplicate respondent detected", detail: "checked 8,412" },
    { ok: false, label: "Photo evidence incomplete", detail: "1 of 2 photos" },
  ],
  audit: [
    { text: "Submitted by Sanjay Kumar from device SG-1108", time: "Today 10:42:18 IST" },
    { text: "Auto-validation ran — 3 passed, 1 warning", time: "Today 10:42:21 IST" },
    { text: "Flag PR-04 raised: missing vehicle photo", time: "Today 10:42:21 IST" },
    { text: "Queued for supervisor review", time: "Today 10:42:22 IST" },
  ],
  capture: [
    { lat: 12.96812, lng: 79.94706, name: "OD-2026-08412 capture", status: "warning", meta: "SP-03 Sriperumbudur · ±4 m" },
  ],
  captureCenter: [12.968, 79.947],
  coords: "12.96812° N, 79.94706° E",
  accuracy: "± 4 m accuracy · inside geofence",
};

const reports: FileItem[] = [
  { ext: "XLS", name: "CPRR O-D — Day 1-2 responses", meta: "Generated 21 Jul · 4.1 MB · Arjun Mehta" },
  { ext: "PDF", name: "CPRR O-D — Interim summary for CMDA", meta: "Generated 20 Jul · 1.8 MB · Arjun Mehta" },
  { ext: "GIS", name: "CPRR survey points + geofences", meta: "Generated 18 Jul · 640 KB · system" },
];

const files: FileItem[] = [
  { ext: "PDF", name: "Survey methodology — CMDA approved.pdf", meta: "2.4 MB · uploaded 10 Jul" },
  { ext: "XLS", name: "Surveyor roster & shift plan.xlsx", meta: "186 KB · uploaded 11 Jul" },
  { ext: "PDF", name: "Traffic police NOC — all 6 points.pdf", meta: "1.1 MB · uploaded 12 Jul" },
  { ext: "IMG", name: "Site photos — point recce (34 files)", meta: "112 MB · uploaded 09 Jul" },
  { ext: "PDF", name: "Questionnaire v3 — Tamil + English.pdf", meta: "420 KB · uploaded 12 Jul" },
];

const surveyDefinitions: SurveyDefinition[] = [
  { id: "sd-od", name: "O-D Roadside Interview", surveyType: "O-D Interview", categories: ["Vehicle class", "Commodity", "Trip purpose"], fields: ["Time", "Origin", "Destination", "Vehicle type", "Occupancy", "Commodity", "Frequency"], status: "active", statusLabel: "Published", version: "v2.3" },
  { id: "sd-ped", name: "Station Pedestrian Count", surveyType: "Pedestrian Count", categories: ["Direction", "Gender", "Age band"], fields: ["Time slot", "Direction", "Count", "Gender", "Age band"], status: "warning", statusLabel: "Draft", version: "v1.0" },
  { id: "sd-mode", name: "Access Mode Survey", surveyType: "O-D Interview", categories: ["Access mode", "Egress mode"], fields: ["Time", "Access mode", "Egress mode", "Fare", "Wait time"], status: "pending", statusLabel: "Unpublished", version: "v0.9" },
];

const surveyors: SurveyorDevice[] = [
  { name: "Sanjay Kumar", initials: "SK", device: "SG-1108 · Android 14", battery: 82, gps: "ok", lastSync: "2m ago", shift: "Morning · 06–14", status: "active", statusLabel: "On shift" },
  { name: "Kavya Nair", initials: "KN", device: "SG-1142 · Android 13", battery: 24, gps: "weak", lastSync: "38m ago", shift: "Morning · 06–14", status: "warning", statusLabel: "Sync issue" },
  { name: "Imran Sheikh", initials: "IS", device: "SG-1121 · Android 14", battery: 64, gps: "ok", lastSync: "4m ago", shift: "Morning · 06–14", status: "active", statusLabel: "On shift" },
  { name: "Lakshmi Venkat", initials: "LV", device: "SG-1133 · Android 13", battery: 47, gps: "ok", lastSync: "3m ago", shift: "Morning · 06–14", status: "active", statusLabel: "On shift" },
  { name: "Arun Prasad", initials: "AP", device: "SG-1102 · Android 14", battery: 12, gps: "off", lastSync: "2h ago", shift: "Evening · 14–22", status: "pending", statusLabel: "Off shift" },
  { name: "Mohammed Rafi", initials: "MR", device: "SG-1150 · Android 14", battery: 91, gps: "ok", lastSync: "9m ago", shift: "Morning · 06–14", status: "done", statusLabel: "Done today" },
];

const qa: QaData = {
  summary: [
    { label: "Auto-validated", value: "8,385", hint: "99.7% of responses" },
    { label: "Passed clean", value: "8,301", hint: "no issues", hintTone: "done" },
    { label: "Warnings", value: "84", hint: "review suggested", hintTone: "warning" },
    { label: "Flagged", value: "27", hint: "needs action", hintTone: "critical" },
  ],
  gpsIssues: [
    { id: "OD-2026-08398", detail: "Captured 142 m outside SP-03 geofence" },
    { id: "OD-2026-08361", detail: "GPS drift during interview · SP-01" },
    { id: "OD-2026-08344", detail: "Low accuracy fix (±38 m) · SP-02" },
  ],
  missingPhotos: [
    { id: "OD-2026-08412", detail: "Vehicle photo missing · commercial vehicle" },
    { id: "OD-2026-08355", detail: "Driver photo missing · SP-04" },
  ],
  duplicates: [
    { id: "OD-2026-08277", detail: "Possible duplicate of OD-2026-08276 · same plate, 40s apart" },
  ],
  reviewQueue: [
    { id: "OD-2026-08412", detail: "Pending supervisor review · Sanjay Kumar" },
    { id: "OD-2026-08406", detail: "Pending supervisor review · Lakshmi Venkat" },
    { id: "OD-2026-08409", detail: "Flagged — awaiting decision · Kavya Nair" },
  ],
  autoValidation: [
    { label: "Geofence check", status: "done", detail: "running" },
    { label: "Duplicate detection", status: "done", detail: "running" },
    { label: "Interview duration", status: "done", detail: "running" },
    { label: "Photo completeness", status: "warning", detail: "3 pending" },
  ],
  flags: [
    { label: "GPS drift", count: 14, tone: "warning" },
    { label: "Missing photo", count: 9, tone: "warning" },
    { label: "Duplicate response", count: 3, tone: "critical" },
    { label: "Interview too short", count: 1, tone: "critical" },
  ],
};

/**
 * Project workspace data-access boundary. Resolves the whole workspace payload
 * for a given id, or `null` if there is no such project (the route 404s). Reuses
 * the projects fixtures for the base row; the rest is shared demo data until the
 * API lands.
 */
export async function getProject(id: string): Promise<ProjectDetail | null> {
  const base = projectFixtures.find((project) => project.id === id);
  if (!base) return null;
  return {
    id: base.id,
    name: base.name,
    client: base.client,
    status: base.status,
    statusLabel: base.statusLabel,
    dateRange: "12 Jul – 02 Aug 2026",
    overview,
    assignments,
    responses,
    responseCase,
    reports,
    files,
    surveyDefinitions,
    surveyors,
    qa,
  };
}
