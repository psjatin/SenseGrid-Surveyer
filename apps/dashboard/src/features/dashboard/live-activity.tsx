"use client";

import * as React from "react";
import { Card, CardAction, CardHeader, CardTitle, StatusDot } from "@sensegrid/ui";
import type { ActivityItem } from "./types.js";

/**
 * Live activity feed.
 *
 * Prepends a simulated event every 7 seconds to convey "live" while there is no
 * backend. The seed feed (`base`) and the rotating messages (`stream`) both
 * arrive as props from the data layer — this component imports no data. Replace
 * the interval with a realtime subscription (Supabase Realtime / SSE) later;
 * the props stay the same.
 */
export function LiveActivity({ base, stream }: { base: ActivityItem[]; stream: ActivityItem[] }) {
  const [extra, setExtra] = React.useState<ActivityItem[]>([]);

  React.useEffect(() => {
    if (stream.length === 0) return;
    let i = 0;
    const timer = setInterval(() => {
      const message = stream[i % stream.length];
      i += 1;
      if (!message) return;
      setExtra((prev) => [message, ...prev].slice(0, 4));
    }, 7000);
    return () => clearInterval(timer);
  }, [stream]);

  const feed = [...extra, ...base].slice(0, 8);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Live activity</CardTitle>
        <CardAction>
          <StatusDot tone="active" pulse />
        </CardAction>
      </CardHeader>
      <div className="max-h-[18.5rem] overflow-auto px-5 pb-2.5 pt-1.5">
        {feed.map((item, index) => (
          <div
            key={`${item.text}-${index}`}
            className="flex gap-2.5 border-b border-divider py-2.5 last:border-b-0"
          >
            <StatusDot tone={item.tone} className="mt-[5px]" />
            <div className="min-w-0">
              <div className="text-sm leading-snug text-body">{item.text}</div>
              <div className="mt-0.5 font-mono text-xs text-faint">{item.time}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
