import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import type { Breakdown } from "@/lib/visitor-metrics";

export function VisitorMap({ countries }: { countries: Breakdown[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let disposed = false;
    let dispose: (() => void) | undefined;
    void import("leaflet").then((L) => {
      if (disposed || !ref.current) return;
      const map = L.map(ref.current, { scrollWheelZoom: false }).setView([15, 20], 2);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>', maxZoom: 18 }).addTo(map);
      const bounds: [number, number][] = [];
      for (const country of countries) {
        if (country.latitude == null || country.longitude == null) continue;
        const position: [number, number] = [country.latitude, country.longitude];
        bounds.push(position);
        const label = document.createElement("span");
        label.textContent = `${country.label || "Pays inconnu"} · ${country.count} consultations`;
        const color = getComputedStyle(ref.current).color;
        L.circleMarker(position, { radius: Math.min(24, 5 + Math.sqrt(country.count)), color, fillColor: color, fillOpacity: 0.6, weight: 2 }).bindPopup(label).addTo(map);
      }
      if (bounds.length) map.fitBounds(bounds, { padding: [30, 30], maxZoom: 4 });
      const observer = new ResizeObserver(() => map.invalidateSize());
      observer.observe(ref.current);
      dispose = () => { observer.disconnect(); map.remove(); };
    });
    return () => { disposed = true; dispose?.(); };
  }, [countries]);
  return <div ref={ref} className="h-80 w-full text-primary relative z-0" aria-label="Carte de provenance approximative des visiteurs" />;
}