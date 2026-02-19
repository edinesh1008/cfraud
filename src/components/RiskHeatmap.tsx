import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { RISK_ZONES } from "@/data/seedData";

interface RiskHeatmapProps {
  height?: string;
  showLabels?: boolean;
}

function getRiskColor(score: number): string {
  if (score >= 85) return "#ef4444";
  if (score >= 70) return "#f97316";
  if (score >= 55) return "#eab308";
  return "#22c55e";
}

export default function RiskHeatmap({ height = "400px", showLabels = true }: RiskHeatmapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [20.5937, 78.9629],
      zoom: 5,
      zoomControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);

    RISK_ZONES.forEach((zone) => {
      const color = getRiskColor(zone.score);
      const radius = 20000 + zone.incidents * 200;

      // Glow circle
      L.circle([zone.lat, zone.lng], {
        color: "transparent",
        fillColor: color,
        fillOpacity: 0.12,
        radius: radius * 1.6,
      }).addTo(map);

      // Core circle
      L.circle([zone.lat, zone.lng], {
        color: color,
        fillColor: color,
        fillOpacity: 0.35,
        radius: radius,
        weight: 2,
      })
        .bindPopup(
          `<div style="font-family:Inter,sans-serif;min-width:180px">
            <b style="color:${color};font-size:14px">${zone.city}</b>
            <br><span style="font-size:12px;color:#888">${zone.type}</span>
            <hr style="margin:6px 0;border-color:#333">
            <div style="display:flex;justify-content:space-between;font-size:12px">
              <span>AI Risk Score</span>
              <b style="color:${color}">${zone.score}/100</b>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:12px">
              <span>Incidents</span>
              <b>${zone.incidents}</b>
            </div>
          </div>`,
          { maxWidth: 220 }
        )
        .addTo(map);

      if (showLabels) {
        L.marker([zone.lat, zone.lng], {
          icon: L.divIcon({
            html: `<div style="
              background:${color}22;
              border:1px solid ${color};
              border-radius:6px;
              padding:2px 6px;
              color:${color};
              font-size:11px;
              font-weight:700;
              font-family:Inter,sans-serif;
              white-space:nowrap;
              backdrop-filter:blur(4px);
            ">${zone.city} <span style="font-family:monospace">${zone.score}</span></div>`,
            className: "",
            iconAnchor: [0, 0],
          }),
        }).addTo(map);
      }
    });

    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [showLabels]);

  return (
    <div className="relative rounded-xl overflow-hidden border border-border/50" style={{ height }}>
      <div ref={containerRef} style={{ height: "100%", width: "100%" }} />
      {/* Legend */}
      <div className="absolute bottom-3 right-3 bg-card/90 backdrop-blur border border-border/50 rounded-lg p-2.5 text-xs z-[1000]">
        <p className="font-semibold mb-1.5 text-foreground">Risk Level</p>
        {[
          { color: "#ef4444", label: "Critical (85+)" },
          { color: "#f97316", label: "High (70–84)" },
          { color: "#eab308", label: "Medium (55–69)" },
          { color: "#22c55e", label: "Low (<55)" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1.5 mb-1">
            <span className="h-2.5 w-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
            <span className="text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
