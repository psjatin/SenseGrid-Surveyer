"use client";

import * as React from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Tone } from "@sensegrid/ui";
import type { FieldMapProps } from "./field-map.js";

/**
 * Marker fill per status. These literals mirror the status token values in
 * `packages/ui/src/styles/tokens.css` — Leaflet paints markers to SVG/canvas
 * and needs concrete color values, which Tailwind classes / CSS variables can't
 * provide at this layer. If a status color changes, change it in both places.
 */
const markerColor: Record<Tone, string> = {
  active: "#1E5EFF",
  done: "#16A34A",
  warning: "#EA580C",
  critical: "#DC2626",
  pending: "#9AA3B2",
  neutral: "#C9CFD9",
};

export default function FieldMapInner({
  points,
  center = [15.5, 78.0],
  zoom = 5,
  fit = false,
}: FieldMapProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const mapRef = React.useRef<L.Map | null>(null);

  React.useEffect(() => {
    if (!ref.current || mapRef.current) return;

    const map = L.map(ref.current, {
      center,
      zoom,
      scrollWheelZoom: false,
      attributionControl: false,
      zoomControl: true,
    });

    L.control
      .attribution({ prefix: false })
      .addAttribution(
        '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> © <a href="https://carto.com/attributions">CARTO</a>',
      )
      .addTo(map);

    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      maxZoom: 19,
    }).addTo(map);

    const markers = points.map((point) =>
      L.circleMarker([point.lat, point.lng], {
        radius: 7,
        color: "#fff",
        weight: 2,
        fillColor: markerColor[point.status],
        fillOpacity: 1,
      })
        .bindTooltip(
          `<strong>${point.name}</strong><br/><span style="color:#5A6472">${point.meta}</span>`,
          { direction: "top", offset: [0, -8] },
        )
        .addTo(map),
    );

    if (fit && markers.length > 1) {
      map.fitBounds(L.featureGroup(markers).getBounds().pad(0.18));
    }

    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
    // Markers are built once from the initial points; a realtime layer update
    // belongs in a later phase, not a full teardown on every prop change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={ref} className="size-full" />;
}
