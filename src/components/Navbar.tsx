"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Shield,
  Radio,
  Smartphone,
  BarChart3,
  RotateCcw,
  QrCode,
  Wifi,
  WifiOff,
  Lock,
  CheckCircle2,
  X,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

interface NavbarProps {
  role?: "citizen" | "zmc_editor" | "sponsor_readonly";
  liteMode?: boolean;
  onToggleLiteMode?: () => void;
  onResetComplete?: () => void;
}

export default function Navbar({
  role = "zmc_editor",
  liteMode = false,
  onToggleLiteMode,
  onResetComplete,
}: NavbarProps) {
  const pathname = usePathname();
  const [resetting, setResetting] = useState(false);
  const [resetToast, setResetToast] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);

  const origin =
    typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";

  async function handleResetDemo() {
    setResetting(true);
    try {
      await fetch("/api/reset-demo", { method: "POST" });
      setResetToast(true);
      setTimeout(() => setResetToast(false), 3000);
      if (onResetComplete) onResetComplete();
    } finally {
      setResetting(false);
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
        {/* Top ZMC 7-Pillar Compliance Micro-Bar */}
        <div className="bg-emerald-950/70 border-b border-emerald-800/40 px-4 py-1 text-[11px] text-emerald-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-400">
              <Shield className="w-3.5 h-3.5" /> ZMC 7-PILLAR DECLARATION COMPLIANT:
            </span>
            <span className="hidden md:inline text-emerald-100/90">
              1. Low-Cost ($0.008/alert) • 2. Low-Data (WhatsApp/USSD) • 3. Local Context (Shona/Ndebele Geo-RAG) • 4. Human-in-the-Loop • 5. Editorial Independence • 6. Zero-PII SHA-256 • 7. Audio/Voice Accessible
            </span>
          </div>
          <div className="flex items-center gap-2">
            {role === "zmc_editor" && (
              <span className="inline-flex items-center gap-1 rounded bg-amber-500/20 border border-amber-500/40 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                <Lock className="w-3 h-3" /> Accredited Editor: editor@nustfm.co.zw (ZMC-2026-8841)
              </span>
            )}
            {role === "sponsor_readonly" && (
              <span className="inline-flex items-center gap-1 rounded bg-purple-500/20 border border-purple-500/40 px-2 py-0.5 text-[10px] font-semibold text-purple-300">
                <Lock className="w-3 h-3" /> Editorial Firewall Active — Read-Only (Pillar #5)
              </span>
            )}
            {role === "citizen" && (
              <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                <Lock className="w-3 h-3" /> Citizen Edge Channel — Phone Anonymized (SHA-256)
              </span>
            )}
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 via-amber-400 to-rose-600 p-0.5">
              <div className="w-full h-full bg-slate-950 rounded-[7px] flex items-center justify-center font-black text-sm tracking-tighter text-emerald-400">
                ZK
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-tight text-white">
                  ZIMKNOWS
                </span>
                <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  Track 6: Mobility & Road Safety
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Transport Data That Saves Lives • ZMC–NUST Hackathon 2026
              </p>
            </div>
          </Link>

          <nav className="flex flex-wrap items-center gap-1.5 text-xs">
            <Link
              href="/"
              className={`px-2.5 py-1.5 rounded-md font-medium transition ${
                pathname === "/"
                  ? "bg-slate-800 text-white border border-slate-700"
                  : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              Role Gateway
            </Link>
            <Link
              href="/report"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium transition ${
                pathname?.startsWith("/report")
                  ? "bg-emerald-600/20 text-emerald-300 border border-emerald-500/40"
                  : "text-slate-300 hover:text-white hover:bg-slate-900"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              1. Citizen & Bus QR
            </Link>
            <Link
              href="/newsroom"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium transition ${
                pathname?.startsWith("/newsroom")
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                  : "text-slate-300 hover:text-white hover:bg-slate-900"
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              2. Newsroom Triage Desk
            </Link>
            <Link
              href="/alerts"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium transition ${
                pathname?.startsWith("/alerts")
                  ? "bg-sky-500/20 text-sky-300 border border-sky-500/40"
                  : "text-slate-300 hover:text-white hover:bg-slate-900"
              }`}
            >
              <Wifi className="w-3.5 h-3.5" />
              3. Public Commuter Alerts
            </Link>
            <Link
              href="/analytics"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium transition ${
                pathname?.startsWith("/analytics")
                  ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                  : "text-slate-300 hover:text-white hover:bg-slate-900"
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              4. Firewall & Unit Economics
            </Link>
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-2">
            {onToggleLiteMode && (
              <button
                onClick={onToggleLiteMode}
                title="Pillar #2: Toggle 2G Lite Text-Only Bandwidth Mode"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border transition ${
                  liteMode
                    ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                    : "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800"
                }`}
              >
                {liteMode ? (
                  <>
                    <WifiOff className="w-3.5 h-3.5" /> 2G Lite Mode: ON
                  </>
                ) : (
                  <>
                    <Wifi className="w-3.5 h-3.5 text-emerald-400" /> Bandwidth: Standard
                  </>
                )}
              </button>
            )}

            <button
              onClick={() => setShowQrModal(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition"
            >
              <QrCode className="w-3.5 h-3.5 text-emerald-400" />
              Judge QR
            </button>

            <button
              onClick={handleResetDemo}
              disabled={resetting}
              title="Protect Live Demo from Judge Chaos: Restore clean Zimbabwean seed incidents"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-rose-950/60 hover:bg-rose-900/70 text-rose-200 border border-rose-800/60 transition"
            >
              <RotateCcw className={`w-3.5 h-3.5 ${resetting ? "animate-spin" : ""}`} />
              Reset Demo
            </button>
          </div>
        </div>
      </header>

      {resetToast && (
        <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-lg bg-emerald-900/95 border border-emerald-500 px-4 py-2.5 text-xs font-medium text-emerald-100 shadow-xl">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          Demo state restored to clean Bulawayo–Harare highway baseline!
        </div>
      )}

      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="relative w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
            <button
              onClick={() => setShowQrModal(false)}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold text-white">
              Dual QR Sandbox Gateway — Live Judge Testing
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Scan either QR code during the pitch or booth walkthrough for zero-friction, role-locked testing.
            </p>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-emerald-500/30 bg-slate-950 p-4 flex flex-col items-center text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  QR Code A: Citizen & Bus Telemetry
                </span>
                <p className="mt-1 text-[11px] text-slate-400">
                  Zero-install WhatsApp/USSD simulator + $3.50 Bus Speeding QR Decal
                </p>
                <div className="mt-3 rounded-xl bg-white p-3">
                  <QRCodeSVG value={`${origin}/report`} size={148} />
                </div>
                <code className="mt-2 text-[11px] text-emerald-300">{origin}/report</code>
              </div>

              <div className="rounded-xl border border-amber-500/30 bg-slate-950 p-4 flex flex-col items-center text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  QR Code B: Accredited Newsroom Desk
                </span>
                <p className="mt-1 text-[11px] text-slate-400">
                  Pre-authenticated Human-in-the-Loop Triage Desk (ZMC-2026-8841)
                </p>
                <div className="mt-3 rounded-xl bg-white p-3">
                  <QRCodeSVG value={`${origin}/newsroom`} size={148} />
                </div>
                <code className="mt-2 text-[11px] text-amber-300">{origin}/newsroom</code>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

