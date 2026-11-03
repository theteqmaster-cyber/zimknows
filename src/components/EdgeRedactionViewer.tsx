"use client";

import React, { useState, useRef } from "react";
import { Shield, Eye, EyeOff, Paintbrush, RotateCcw, CheckCircle2 } from "lucide-react";

interface RedactionBox {
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
}

interface EdgeRedactionViewerProps {
  sceneType?: "shangani_lorry" | "khami_robot" | "mbudzi_gridlock" | "night_blur";
  visionConfidence: number;
  initialSilhouetteLocked?: boolean;
  manualBoxes: Array<{ x: number; y: number; w: number; h: number }>;
  onUpdateManualBoxes: (boxes: Array<{ x: number; y: number; w: number; h: number }>) => void;
}

export default function EdgeRedactionViewer({
  sceneType = "shangani_lorry",
  visionConfidence,
  initialSilhouetteLocked = false,
  manualBoxes,
  onUpdateManualBoxes,
}: EdgeRedactionViewerProps) {
  const [silhouetteLocked, setSilhouetteLocked] = useState(
    initialSilhouetteLocked || visionConfidence < 85
  );
  const [brushActive, setBrushActive] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [currentDrag, setCurrentDrag] = useState<RedactionBox | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Automatic YOLOv8-nano + NSFW/Gore bounding boxes applied in volatile RAM before storage
  const autoBoxes: RedactionBox[] =
    sceneType === "shangani_lorry"
      ? [
          { x: 18, y: 62, w: 22, h: 12, label: "PLATE BLURRED (YOLOv8: 98%)" },
          { x: 64, y: 66, w: 20, h: 11, label: "PLATE BLURRED (YOLOv8: 95%)" },
          { x: 42, y: 48, w: 18, h: 22, label: "DIGNITY / TRAUMA GAUSSIAN SHIELD" },
        ]
      : sceneType === "khami_robot"
      ? [
          { x: 26, y: 65, w: 21, h: 12, label: "PLATE BLURRED (YOLOv8: 89%)" },
          { x: 55, y: 46, w: 14, h: 18, label: "BYSTANDER FACE BLURRED" },
        ]
      : [
          { x: 30, y: 64, w: 24, h: 12, label: "PLATE BLURRED (YOLOv8: 96%)" },
        ];

  function getRelativeCoords(e: React.MouseEvent<HTMLDivElement>) {
    if (!containerRef.current) return { x: 0, y: 0 };
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    return { x, y };
  }

  function handleMouseDown(e: React.MouseEvent<HTMLDivElement>) {
    if (!brushActive || silhouetteLocked) return;
    const pt = getRelativeCoords(e);
    setDragStart(pt);
    setCurrentDrag({ x: pt.x, y: pt.y, w: 0, h: 0 });
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!dragStart || !brushActive) return;
    const pt = getRelativeCoords(e);
    setCurrentDrag({
      x: Math.min(dragStart.x, pt.x),
      y: Math.min(dragStart.y, pt.y),
      w: Math.abs(pt.x - dragStart.x),
      h: Math.abs(pt.y - dragStart.y),
    });
  }

  function handleMouseUp() {
    if (currentDrag && currentDrag.w > 3 && currentDrag.h > 3) {
      onUpdateManualBoxes([
        ...manualBoxes,
        {
          x: Math.round(currentDrag.x),
          y: Math.round(currentDrag.y),
          w: Math.round(currentDrag.w),
          h: Math.round(currentDrag.h),
        },
      ]);
    }
    setDragStart(null);
    setCurrentDrag(null);
  }

  return (
    <div className="rounded-xl border border-emerald-500/30 bg-slate-950 p-3.5 space-y-3">
      {/* Top Ethical & Privacy Shield Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/15 border border-emerald-500/40 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
            <Shield className="w-3.5 h-3.5" />
            In-Memory Edge Sanitizer Active (Pillar #6)
          </span>
          <span className="text-[11px] text-slate-400">
            EXIF Stripped • {autoBoxes.length} Regions Auto-Blurred • Vision Confidence:{" "}
            <strong className={visionConfidence < 85 ? "text-amber-400" : "text-emerald-400"}>
              {visionConfidence}%
            </strong>
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSilhouetteLocked(!silhouetteLocked)}
            className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium border transition ${
              silhouetteLocked
                ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                : "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800"
            }`}
          >
            {silhouetteLocked ? (
              <>
                <Eye className="w-3 h-3" /> Inspect Scene (Unlock Silhouette)
              </>
            ) : (
              <>
                <EyeOff className="w-3 h-3" /> Lock Default Silhouette (&lt;85% Fail-Safe)
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setSilhouetteLocked(false);
              setBrushActive(!brushActive);
            }}
            className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium border transition ${
              brushActive
                ? "bg-emerald-600 text-white border-emerald-400"
                : "bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800"
            }`}
          >
            <Paintbrush className="w-3 h-3" />
            {brushActive ? "Brush Mode: ON (Drag on photo)" : "Manual Redaction Brush"}
          </button>

          {manualBoxes.length > 0 && (
            <button
              type="button"
              onClick={() => onUpdateManualBoxes([])}
              className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] bg-slate-900 border border-slate-700 text-slate-400 hover:text-white"
            >
              <RotateCcw className="w-3 h-3" /> Clear ({manualBoxes.length})
            </button>
          )}
        </div>
      </div>

      {/* Simulated Highway Scene Canvas with Real-Time Bounding-Box Redaction */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        className={`relative h-56 w-full rounded-lg overflow-hidden border border-slate-800 select-none ${
          brushActive ? "cursor-crosshair ring-2 ring-emerald-500/50" : "cursor-default"
        }`}
      >
        {/* Background Scene Illustration (Road, Vehicles, Trees, Tarmac, Sky) */}
        <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
          {/* Dusk Highway Sky */}
          <rect width="400" height="95" fill="#0f172a" />
          {/* Savannah Horizon & Trees (Visible to prove Scene Context remains intact!) */}
          <rect y="95" width="400" height="105" fill="#1e293b" />
          <polygon points="140,95 260,95 370,200 30,200" fill="#334155" />
          <line
            x1="200"
            y1="95"
            x2="200"
            y2="200"
            stroke="#fbbf24"
            strokeWidth="3"
            strokeDasharray="10,8"
          />

          {/* Overturned / Collided Haulage Lorry A */}
          <rect x="55" y="92" width="110" height="52" rx="4" fill="#dc2626" />
          <rect x="65" y="100" width="45" height="22" fill="#93c5fd" opacity="0.6" />
          <circle cx="80" cy="146" r="10" fill="#090d16" />
          <circle cx="140" cy="146" r="10" fill="#090d16" />

          {/* Collided Haulage Lorry B */}
          <rect x="215" y="96" width="120" height="50" rx="4" fill="#2563eb" />
          <rect x="225" y="104" width="40" height="20" fill="#93c5fd" opacity="0.6" />
          <circle cx="245" cy="148" r="10" fill="#090d16" />
          <circle cx="310" cy="148" r="10" fill="#090d16" />

          {/* Visible Scene Verification Metadata Overlay */}
          <text x="12" y="20" fill="#94a3b8" fontSize="9" fontFamily="monospace">
            SCENE CONTEXT INTACT: Wet Tarmac • Dual Lorry Obstruction • Shangani Bridge Guardrail
          </text>
        </svg>

        {/* Auto-Redacted Bounding Boxes (YOLOv8 Plates, Faces & Gore Shield) */}
        {autoBoxes.map((box, idx) => (
          <div
            key={idx}
            style={{
              left: `${box.x}%`,
              top: `${box.y}%`,
              width: `${box.w}%`,
              height: `${box.h}%`,
            }}
            className="absolute rounded border-2 border-emerald-400/90 bg-slate-900/85 backdrop-blur-xl flex flex-col items-center justify-center p-1 text-center shadow-lg"
          >
            <span className="text-[8px] font-black tracking-wider text-emerald-300 uppercase leading-tight">
              {box.label}
            </span>
          </div>
        ))}

        {/* Editor's Manual Redaction Brush Boxes */}
        {manualBoxes.map((box, idx) => (
          <div
            key={`manual-${idx}`}
            style={{
              left: `${box.x}%`,
              top: `${box.y}%`,
              width: `${box.w}%`,
              height: `${box.h}%`,
            }}
            className="absolute rounded border-2 border-amber-400 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-1 text-center"
          >
            <span className="text-[8px] font-bold text-amber-300 uppercase">
              EDITOR REDACTED #{idx + 1}
            </span>
          </div>
        ))}

        {/* Active Drag Preview */}
        {currentDrag && (
          <div
            style={{
              left: `${currentDrag.x}%`,
              top: `${currentDrag.y}%`,
              width: `${currentDrag.w}%`,
              height: `${currentDrag.h}%`,
            }}
            className="absolute rounded border-2 border-dashed border-amber-300 bg-amber-500/30 backdrop-blur-md"
          />
        )}

        {/* Default-Closed Silhouette Overlay (When confidence < 85% or locked) */}
        {silhouetteLocked && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-2xl flex flex-col items-center justify-center p-4 text-center">
            <EyeOff className="w-7 h-7 text-amber-400 mb-1.5" />
            <p className="text-xs font-bold text-white">
              Default-Closed Silhouette Fail-Safe Active (Confidence {visionConfidence}% &lt; 85%)
            </p>
            <p className="text-[11px] text-slate-300 max-w-md mt-1">
              To prevent accidental exposure of angled license plates or graphic trauma in low-light photos, raw pixels remain blurred until an accredited human editor clicks{" "}
              <button
                type="button"
                onClick={() => setSilhouetteLocked(false)}
                className="underline font-bold text-amber-300 hover:text-amber-200"
              >
                Inspect Scene
              </button>
              .
            </p>
          </div>
        )}
      </div>

      {/* Public Zero-Photo Policy Notice */}
      <div className="flex items-center justify-between text-[11px] text-slate-400 bg-slate-900/70 rounded-lg px-3 py-1.5 border border-slate-800">
        <span className="inline-flex items-center gap-1.5 text-emerald-300 font-medium">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Public Commuter Policy (Pillar #2 & #6): Citizens NEVER receive accident photos (100% Text & Voice Only).
        </span>
        <span>Raw RAM image overwritten (`unlink`) after edge blur.</span>
      </div>
    </div>
  );
}

