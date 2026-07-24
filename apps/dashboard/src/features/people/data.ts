import type { Tone } from "@sensegrid/ui";

/**
 * A surveyor row in the People roster (a view model). `syncTone` and
 * `statusTone` are design-system tones, pre-mapped from the domain status so the
 * table stays purely presentational.
 */
export interface PersonRow {
  name: string;
  initials: string;
  role: string;
  assignment: string;
  device: string;
  sync: string;
  syncTone: Tone;
  status: string;
  statusTone: Tone;
}

/** DEV FIXTURE — replaced by an API call in Phase 7; nothing else changes. */
const people: PersonRow[] = [
  { name: "Sanjay Kumar", initials: "SK", role: "Senior enumerator", assignment: "CPRR · SP-03 Sriperumbudur", device: "SG-1108 · Android 14", sync: "2m ago", syncTone: "done", status: "Online", statusTone: "done" },
  { name: "Kavya Nair", initials: "KN", role: "Enumerator", assignment: "CPRR · SP-03 Sriperumbudur", device: "SG-1142 · Android 13", sync: "38m ago", syncTone: "critical", status: "Sync failed", statusTone: "critical" },
  { name: "Imran Sheikh", initials: "IS", role: "Enumerator", assignment: "CPRR · SP-01 Ennore Port Jn", device: "SG-1121 · Android 14", sync: "4m ago", syncTone: "done", status: "Online", statusTone: "done" },
  { name: "Rohit Shinde", initials: "RS", role: "Team lead", assignment: "Pune L3 · Swargate Station", device: "SG-1096 · Android 14", sync: "1m ago", syncTone: "done", status: "Online", statusTone: "done" },
  { name: "Deepa Iyer", initials: "DI", role: "Enumerator", assignment: "Pune L3 · Civil Court", device: "SG-1187 · Android 14", sync: "6m ago", syncTone: "done", status: "Online", statusTone: "done" },
  { name: "Lakshmi Venkat", initials: "LV", role: "Enumerator", assignment: "CPRR · SP-02 Periyapalayam", device: "SG-1133 · Android 13", sync: "3m ago", syncTone: "done", status: "Online", statusTone: "done" },
  { name: "Meera Pillai", initials: "MP", role: "Enumerator", assignment: "Kochi WM · Vytilla Hub", device: "SG-1150 · Android 14", sync: "12m ago", syncTone: "done", status: "Online", statusTone: "done" },
  { name: "Arun Prasad", initials: "AP", role: "Team lead", assignment: "CPRR · SP-04 Vandalur (evening)", device: "SG-1102 · Android 14", sync: "2h ago", syncTone: "neutral", status: "Off shift", statusTone: "neutral" },
  { name: "Vikram Joshi", initials: "VJ", role: "Enumerator", assignment: "NH-48 · Karjan Toll Plaza", device: "SG-1077 · Android 13", sync: "5m ago", syncTone: "done", status: "Online", statusTone: "done" },
];

/** People roster data-access boundary. */
export async function getPeople(): Promise<PersonRow[]> {
  return people;
}
