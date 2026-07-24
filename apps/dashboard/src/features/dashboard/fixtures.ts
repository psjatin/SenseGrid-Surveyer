import type { DashboardData } from "./types.js";

/**
 * DEV FIXTURES — not production data.
 *
 * These render the dashboard exactly as designed while there is no backend.
 * They are isolated here, behind {@link getDashboardData} in `data.ts`, so the
 * whole file is deleted (not edited) when the API lands. Nothing outside the
 * data layer imports this file.
 */
export const dashboardFixture: DashboardData = {
  kpis: [
    { label: "Active projects", value: "3", hint: "6 total" },
    { label: "Surveyors online", value: "38", hint: "of 52", hintTone: "done" },
    { label: "Completed today", value: "1,284", hint: "↑ 12% vs yesterday", hintTone: "done" },
    { label: "Pending reviews", value: "27", hint: "3 flagged", hintTone: "warning" },
    { label: "Failed syncs", value: "3", hint: "retrying", hintTone: "critical" },
    { label: "Pending imports", value: "2", hint: "validation queue" },
    { label: "Reports queued", value: "1", hint: "PDF · NH-48" },
  ],

  mapPoints: [
    { lat: 13.214, lng: 80.32, name: "SP-01 · Ennore Port Junction", status: "active", meta: "Chennai CPRR · 74%" },
    { lat: 13.3, lng: 80.03, name: "SP-02 · Periyapalayam NH-16", status: "active", meta: "Chennai CPRR · 66%" },
    { lat: 12.968, lng: 79.947, name: "SP-03 · Sriperumbudur NH-48", status: "warning", meta: "Chennai CPRR · 71%" },
    { lat: 12.892, lng: 80.081, name: "SP-04 · Vandalur GST Road", status: "active", meta: "Chennai CPRR · 62%" },
    { lat: 12.786, lng: 80.22, name: "SP-05 · Kelambakkam OMR", status: "done", meta: "Chennai CPRR · 100%" },
    { lat: 13.048, lng: 80.095, name: "SP-06 · Poonamallee Bypass", status: "pending", meta: "Chennai CPRR · 0%" },
    { lat: 18.5018, lng: 73.8636, name: "Swargate Station", status: "active", meta: "Pune Metro L3 · pedestrian count" },
    { lat: 18.5304, lng: 73.8474, name: "Civil Court Interchange", status: "active", meta: "Pune Metro L3 · pedestrian count" },
    { lat: 22.0797, lng: 73.0184, name: "Karjan Toll Plaza NH-48", status: "active", meta: "NH-48 corridor O-D" },
    { lat: 21.7645, lng: 72.9789, name: "Bharuch NH-48", status: "warning", meta: "NH-48 corridor O-D · 1 sync fail" },
    { lat: 9.9674, lng: 76.2454, name: "High Court Terminal", status: "done", meta: "Kochi Water Metro · in review" },
  ],

  projects: [
    { id: "cprr", name: "Chennai Peripheral Ring Road — O-D Study", client: "CMDA / L&T Infra", pct: 68, status: "active", href: "/projects/cprr" },
    { id: "pune-l3", name: "Pune Metro Line 3 — Station Pedestrian Survey", client: "Maha-Metro", pct: 42, status: "active", href: "/projects/pune-l3" },
    { id: "nh48", name: "NH-48 Vadodara–Mumbai Corridor O-D", client: "NHAI · RITES", pct: 87, status: "active", href: "/projects/nh48" },
    { id: "kochi-wm", name: "Kochi Water Metro — Access Mode Survey", client: "KMRL", pct: 100, status: "warning", statusLabel: "In review", href: "/projects/kochi-wm" },
  ],

  alerts: [
    { tone: "critical", title: "3 devices failing sync at SP-03", detail: "Weak network reported since 09:40 — data held on device" },
    { tone: "warning", title: "Kochi Water Metro review overdue", detail: "412 responses awaiting supervisor sign-off for 2 days" },
    { tone: "warning", title: "SP-06 starts tomorrow, 0 of 4 surveyors confirmed", detail: "Assignments pending for Poonamallee Bypass" },
  ],

  submissions: [
    { id: "OD-08412", point: "SP-03 Sriperumbudur", time: "10:42" },
    { id: "PC-03318", point: "Swargate Station", time: "10:41" },
    { id: "OD-08411", point: "SP-01 Ennore Port Jn", time: "10:39" },
    { id: "OD-08410", point: "Karjan Toll Plaza", time: "10:37" },
    { id: "PC-03317", point: "Civil Court Interchange", time: "10:35" },
  ],

  activity: [
    { tone: "active", text: "Sanjay Kumar submitted OD-2026-08412 at SP-03 Sriperumbudur", time: "2m ago" },
    { tone: "critical", text: "Device SG-1142 failed sync — 14 responses held locally", time: "9m ago" },
    { tone: "done", text: "Morning Shift completed at SP-05 Kelambakkam OMR", time: "26m ago" },
    { tone: "active", text: "Meera Pillai checked in at Vytilla Hub, Kochi Water Metro", time: "41m ago" },
    { tone: "warning", text: "OD-2026-08398 auto-flagged — GPS outside geofence", time: "1h ago" },
    { tone: "done", text: "GIS package generated for NH-48 Vadodara–Mumbai", time: "2h ago" },
  ],

  liveActivity: [
    { tone: "active", text: "Kavya Nair submitted OD-2026-08429 at SP-03 Sriperumbudur", time: "just now" },
    { tone: "done", text: "SP-05 Kelambakkam OMR reached 100% of daily target", time: "just now" },
    { tone: "active", text: "Rohit Shinde started Evening Shift check-in at Pune Metro L3", time: "just now" },
    { tone: "warning", text: "Sync retry queued for device SG-1142 (weak network)", time: "just now" },
    { tone: "active", text: "Deepa Iyer submitted PC-2026-03318 at Swargate Station", time: "just now" },
    { tone: "done", text: "Import of od_interviews_day2.xlsx completed — 2,180 rows", time: "just now" },
  ],
};
