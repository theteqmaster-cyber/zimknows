"use client";

import React, { useState } from "react";
import { IncidentReport } from "@/lib/types";
import { MapPin, Layers, Radio, AlertTriangle, ShieldAlert } from "lucide-react";

interface CorridorMapProps {
  incidents: IncidentReport[];
  selectedId?: string;
  onSelectIncident?: (incident: IncidentReport) => void;
}

// Convert Zimbabwe Lat/Lng (-21.0..-17.2, 27.2..33.0) to SVG percentage coordinates (0..100)
function projectZimCoords(lat: number, lng: number): { x: number; y: number } {
  // Bounding box focused on Bulawayo -> Midlands -> Harare -> Mutare corridor
  const minLng = 27.4;
  const maxLng = 32.9;
  const minLat = -20.65;
  const maxLat = -17.45;

  const x = ((lng - minLng) / (maxLng - minLng)) * 84 + 8;
  // Invert Y because -17.45 (Harare) is North (top) and -20.65 (Bulawayo) is South (bottom)
  const y = ((maxLat - lat) / (maxLat - minLat)) * 78 + 11;
  return {
    x: Math.max(6, Math.min(94, x)),
    y: Math.max(8, Math.min(92, y)),
  };
}

export default function CorridorMap({
  incidents,
  selectedId,
  onSelectIncident,
}: CorridorMapProps) {
  const [corridorFilter, setCorridorFilter] = useState<"ALL" | "BYO_HRE" | "BULAWAYO" | "HARARE">(
    "ALL"
  );

  const visibleIncidents = incidents.filter((i) => {
    if (i.status === "QUARANTINED_SPAM") return false;
    if (corridorFilter === "BYO_HRE") return i.corridor.includes("A5") || i.landmarkName.includes("Shangani");
    if (corridorFilter === "BULAWAYO") return i.city === "Bulawayo" || i.city === "Matabeleland";
    if (corridorFilter === "HARARE") return i.city === "Harare";
    return true;
  });

  // Key corridor nodes for drawing the A5 Bulawayo-Harare & A4/A8 highway lines
  const pLupane = projectZimCoords(-18.9314, 27.7689);
  const pByo = projectZimCoords(-20.1519, 28.5752);
  const pBembezi = projectZimCoords(-20.0085, 28.9389);
  const pShangani = projectZimCoords(-19.7768, 29.3642);
  const pNorton = projectZimCoords(-17.8825, 30.7014);
  const pHarare = projectZimCoords(-17.8781, 31.0695);
  const pMbudzi = projectZimCoords(-17.9195, 30.9862);
  const pMutare = projectZimCoords(-18.9522, 32.6331);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
      {/* Map Header Controls */}
      <div className="px-4 py-2.5 border-b border-slate-800 bg-slate-900/70 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-white">
            OpenStreetMap / Vector Corridor Intelligence (Offline-Resilient)
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            Zero Paid API Fees (Pillar #1)
          </span>
        </div>

        <div className="flex items-center gap-1 text-[11px]">
          {(
            [
              ["ALL", "All Zim Corridors"],
              ["BYO_HRE", "A5 Byo–Harare Hwy"],
              ["BULAWAYO", "Bulawayo Metro"],
              ["HARARE", "Harare Metro"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setCorridorFilter(key)}
              className={`px-2 py-1 rounded font-medium transition ${
                corridorFilter === key
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive SVG Highway Telemetry Map */}
      <div className="relative h-[300px] w-full bg-[#070b14] select-none overflow-hidden">
        {/* Subtle Radar Grid Background */}
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="zimGrid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="#1e293b"
                strokeWidth="0.2"
                strokeDasharray="1,1"
              />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#zimGrid)" />

          {/* Highway Corridor Polylines */}
          {/* A8 Bulawayo -> Lupane/Vic Falls */}
          <polyline
            points={`${pByo.x},${pByo.y} ${pLupane.x},${pLupane.y}`}
            fill="none"
            stroke="#334155"
            strokeWidth="0.7"
            strokeDasharray="1.5,1"
          />
          {/* A5 Bulawayo -> Bembezi -> Shangani -> Norton -> Harare */}
          <polyline
            points={`${pByo.x},${pByo.y} ${pBembezi.x},${pBembezi.y} ${pShangani.x},${pShangani.y} ${pNorton.x},${pNorton.y} ${pHarare.x},${pHarare.y}`}
            fill="none"
            stroke="#10b981"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          {/* A3 Harare -> Mutare (Christmas Pass) */}
          <polyline
            points={`${pHarare.x},${pHarare.y} ${pMbudzi.x},${pMbudzi.y} ${pMutare.x},${pMutare.y}`}
            fill="none"
            stroke="#38bdf8"
            strokeOpacity="0.35"
            strokeWidth="0.9"
          />

          {/* City & Corridor Hub Labels */}
          {[
            { name: "BULAWAYO HUB (Renkini/Egodini/Khami)", p: pByo },
            { name: "Shangani Bridge (A5)", p: pShangani },
            { name: "Bembezi", p: pBembezi },
            { name: "Norton Tollgate", p: pNorton },
            { name: "HARARE / MBUDZI", p: pHarare },
            { name: "Lupane (A8)", p: pLupane },
            { name: "Christmas Pass (A3)", p: pMutare },
          ].map((hub, idx) => (
            <g key={idx}>
              <circle cx={hub.p.x} cy={hub.p.y} r="1.1" fill="#64748b" />
              <text
                x={hub.p.x + 1.5}
                y={hub.p.y + 0.8}
                fill="#94a3b8"
                fontSize="2.3"
                fontWeight="600"
              >
                {hub.name}
              </text>
            </g>
          ))}
        </svg>

        {/* Interactive Incident Pins Overlay */}
        {visibleIncidents.map((inc, index) => {
          const base = projectZimCoords(inc.lat, inc.lng);
          // Slight offset if multiple pins share Bulawayo or Harare metro coords
          const jitterX = ((index % 3) - 1) * 2.2;
          const jitterY = (Math.floor(index / 3) % 2) * 2.2;
          const left = `${base.x + jitterX}%`;
          const top = `${base.y + jitterY}%`;
          const isSelected = inc.id === selectedId;

          const badgeColor =
            inc.status === "SABOTAGE_BLOCKED"
              ? "bg-purple-600 border-purple-300"
              : inc.status === "VERIFIED_BROADCAST"
              ? "bg-emerald-500 border-emerald-200"
              : "bg-amber-500 border-amber-200";

          return (
            <button
              key={inc.id}
              onClick={() => onSelectIncident && onSelectIncident(inc)}
              style={{ left, top }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 group z-10 flex flex-col items-center transition transform ${
                isSelected ? "scale-125 z-20" : "hover:scale-110"
              }`}
            >
              {/* Haversine 1.5km Cluster Radius Ring */}
              <span
                className={`absolute w-8 h-8 rounded-full animate-ping opacity-30 ${
                  inc.status === "VERIFIED_BROADCAST"
                    ? "bg-emerald-400"
                    : inc.status === "SABOTAGE_BLOCKED"
                    ? "bg-purple-400"
                    : "bg-amber-400"
                }`}
              />
              <div
                className={`relative w-4 h-4 rounded-full border-2 shadow-lg flex items-center justify-center ${badgeColor} ${
                  isSelected ? "ring-4 ring-white/40" : ""
                }`}
              >
                <span className="text-[8px] font-black text-slate-950">
                  {inc.credibility.nCluster}
                </span>
              </div>
              <span
                className={`mt-1 whitespace-nowrap rounded px-1.5 py-0.5 text-[9px] font-bold shadow ${
                  isSelected
                    ? "bg-white text-slate-950"
                    : "bg-slate-900/90 text-slate-200 border border-slate-700"
                }`}
              >
                {inc.landmarkName.split("(")[0].trim()} ({inc.credibility.score}%)
              </span>
            </button>
          );
        })}

        {/* Legend Footer Inside Map */}
        <div className="absolute bottom-2 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-950/90 border border-slate-800 px-3 py-1.5 text-[10px] text-slate-300">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
              Pending Editor Sign-Off (Pillar #4)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
              Verified Radio & Commuter Broadcast
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500 inline-block" />
              Blocked Rival Bus Sabotage
            </span>
          </div>
          <span className="text-slate-400 font-mono">
            Haversine Radius: r = 1.5km | Δt = 15m
          </span>
        </div>
      </div>
    </div>
  );
}

