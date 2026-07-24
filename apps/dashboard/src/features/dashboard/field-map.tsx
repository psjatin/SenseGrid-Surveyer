"use client";

import dynamic from "next/dynamic";
import type { MapPoint } from "./types.js";

/**
 * Field map — live survey-point map (Leaflet over CARTO/OpenStreetMap tiles).
 *
 * Leaflet needs `window`, so the actual map is a separate module loaded with
 * `ssr: false`. This wrapper is a Client Component (a requirement for
 * `dynamic(..., { ssr: false })`) and provides the sized, positioned container;
 * the loading state is a plain tinted panel so there is no layout shift.
 */
const FieldMapInner = dynamic(() => import("./field-map-inner.js"), {
  ssr: false,
  loading: () => <div className="size-full bg-muted" />,
});

export interface FieldMapProps {
  points: MapPoint[];
  center?: [number, number];
  zoom?: number;
  /** Fit the viewport to the markers instead of using center/zoom. */
  fit?: boolean;
  className?: string;
}

export function FieldMap(props: FieldMapProps) {
  return (
    <div className={props.className} style={{ position: "relative", zIndex: 0 }}>
      <FieldMapInner {...props} />
    </div>
  );
}
