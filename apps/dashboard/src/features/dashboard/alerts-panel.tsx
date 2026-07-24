import { Card, CardHeader, CardTitle, StatusDot } from "@sensegrid/ui";
import type { AlertItem } from "./types.js";

/** Alerts panel — supervisor-facing issues that need attention. */
export function AlertsPanel({ alerts }: { alerts: AlertItem[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Alerts</CardTitle>
      </CardHeader>
      <div className="px-5 pb-3 pt-1.5">
        {alerts.map((alert) => (
          <div
            key={alert.title}
            className="flex gap-2.5 border-b border-divider py-2.5 last:border-b-0"
          >
            <StatusDot tone={alert.tone} className="mt-[5px]" />
            <div>
              <div className="text-sm font-medium text-foreground">{alert.title}</div>
              <div className="mt-0.5 text-xs leading-snug text-subtle-foreground">
                {alert.detail}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
