import type { Tone } from "@sensegrid/ui";

export interface Organization {
  name: string;
  timezone: string;
  units: string;
  usage: string;
}

export interface WorkspaceUser {
  name: string;
  initials: string;
  email: string;
  role: string;
  badgeTone: Tone;
  /** Solid dark pill (used for the Owner role). */
  badgeSolid?: boolean;
}

export interface VehicleClass {
  code: string;
  name: string;
  pcu: string;
}

export interface ApiKeyRow {
  name: string;
  key: string;
  used: string;
}

export interface SettingsData {
  organization: Organization;
  users: WorkspaceUser[];
  vehicleClasses: VehicleClass[];
  apiKeys: ApiKeyRow[];
}

/** DEV FIXTURE — replaced by an API call in Phase 7; nothing else changes. */
const settings: SettingsData = {
  organization: {
    name: "SenseGrid Technologies Pvt Ltd",
    timezone: "Asia/Kolkata (IST)",
    units: "Metric",
    usage: "Workspace usage — 6 projects · 1.2M responses · 52 seats",
  },
  users: [
    { name: "Arjun Mehta", initials: "AM", email: "arjun.mehta@sensegrid.io", role: "Supervisor", badgeTone: "active" },
    { name: "Nisha Reddy", initials: "NR", email: "nisha.reddy@sensegrid.io", role: "Owner", badgeTone: "neutral", badgeSolid: true },
    { name: "Karthik Rao", initials: "KR", email: "karthik.rao@sensegrid.io", role: "Admin", badgeTone: "neutral" },
    { name: "Fatima Khan", initials: "FK", email: "fatima.khan@sensegrid.io", role: "Reviewer", badgeTone: "done" },
    { name: "CMDA Liaison", initials: "CL", email: "liaison@cmda.gov.in", role: "Client (soon)", badgeTone: "neutral" },
  ],
  vehicleClasses: [
    { code: "VC-01", name: "Two wheeler", pcu: "0.5" },
    { code: "VC-02", name: "Auto rickshaw", pcu: "1.0" },
    { code: "VC-03", name: "Car / Jeep / Van", pcu: "1.0" },
    { code: "VC-04", name: "LCV", pcu: "1.5" },
    { code: "VC-05", name: "Bus", pcu: "3.0" },
    { code: "VC-06", name: "Truck 2-axle", pcu: "3.0" },
    { code: "VC-07", name: "Multi-axle truck", pcu: "4.5" },
  ],
  apiKeys: [
    { name: "GIS pipeline (production)", key: "sg_live_••••••••••••4F2A", used: "Used 3m ago" },
    { name: "CMDA data share (read-only)", key: "sg_live_••••••••••••9C11", used: "Used yesterday" },
  ],
};

/** Settings data-access boundary. */
export async function getSettingsData(): Promise<SettingsData> {
  return settings;
}
