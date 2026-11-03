"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Bus,
  Shield,
  Radio,
  Wifi,
  WifiOff,
  AlertTriangle,
  CheckCircle2,
  Volume2,
  Smartphone,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { PresenterState } from "../api/presenter/route";

export default function BigScreenDemoPage() {
  const [state, setState] = useState<PresenterState>({
    step: 0,
    speed: 78,
    statusText: "Normal Highway Cruise — A5 Shangani Corridor (Mesh Linked: 3 Vehicles)",
    shockwaveActive: false,
    passengerFlagged: false,
    radioBroadcastActive: false,
    timestamp: new Date().toISOString(),
  });
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    fetchState();
    const interval = setInterval(fetchState, 750);
    return () => clearInterval(interval);
  }, []);

  async function fetchState() {
    try {
      const res = await fetch("/api/presenter");
      const data = await res.json();
      setState(data);
    } catch {}
  }

  function handleSpeakBulletin(text: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    if (speaking) {
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.onend = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  const isOverSpeed = state.speed > 80;

  return (
    <div className="min-h-screen bg-[#070b14] text-white p-4 md:p-6 flex flex-col justify-between select-none">
      {/* Top Banner: Big Screen Status & Stage Link */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-amber-400 to-rose-600 p-0.5 shadow-lg">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-black text-sm text-emerald-400">
              ZK
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg md:text-xl font-black tracking-tight text-white">
                ZIMKNOWS • STAGE DEMO SIMULATOR
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                LIVE BIG-SCREEN HUD
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Simulating the Blackbox Vehicle HUD &amp; Passenger Shield in Real-Time
            </p>
          </div>
        </div>

        {/* Remote Sync Status & Links */}
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-slate-900 border border-slate-800 px-3 py-1.5 text-right">
            <div className="text-[10px] uppercase font-bold text-slate-400">Mobile Remote Sync</div>
            <div className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
              Step {state.step} Active
            </div>
          </div>

          <Link
            href="/remote"
            target="_blank"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 px-3 py-1.5 text-xs text-slate-300"
          >
            <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
            Open Remote (/remote) <ExternalLink className="w-3 h-3 text-slate-400" />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white shadow"
          >
            Judge Portal (/) <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Corridor Live Status Ticker */}
      <div className="my-3 rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-amber-400">CURRENT SIMULATION STATE:</span>
          <span className="text-slate-200">{state.statusText}</span>
        </div>
        <div className="font-mono text-[11px] text-slate-400">
          Corridor: A5 Bulawayo–Harare Highway (Km 48 Shangani)
        </div>
      </div>

      {/* Main Dual-View Stage Split: Left = Driver HUD | Right = Passenger Shield + Newsroom */}
      <main className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 my-2">
        {/* VIEW 1: DRIVER BLACKBOX HUD (Dashboard Mounted Phone) */}
        <section className="rounded-3xl border-2 border-slate-800 bg-black p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          {/* Top Driver Bar */}
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <div className="flex items-center gap-2">
              <Bus className="w-5 h-5 text-emerald-400" />
              <span className="text-xs font-black tracking-wider uppercase text-slate-300">
                Driver BlackBox HUD (In-Vehicle Node #104)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded bg-slate-900 border border-slate-800 px-2.5 py-1 text-[11px] font-mono text-emerald-300">
                <Wifi className="w-3 h-3 text-emerald-400" /> V2V Mesh: 3 Peers Linked
              </span>
            </div>
          </div>

          {/* Central Speedometer Dial */}
          <div className="my-8 flex flex-col items-center justify-center text-center">
            <div
              className={`w-56 h-56 rounded-full border-8 flex flex-col items-center justify-center transition-all duration-500 shadow-2xl ${
                isOverSpeed
                  ? "border-rose-500 bg-rose-950/30 ring-8 ring-rose-500/20 animate-pulse"
                  : "border-emerald-500 bg-emerald-950/20"
              }`}
            >
              <div
                className={`text-6xl font-black tracking-tighter ${
                  isOverSpeed ? "text-rose-400" : "text-emerald-400"
                }`}
              >
                {state.speed}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-1">
                KM / H
              </div>
              <div className="text-[11px] font-mono text-slate-400 mt-1">
                Statutory PSV Limit: 80 km/h
              </div>
            </div>

            {isOverSpeed && (
              <div className="mt-4 rounded-xl bg-rose-950/90 border border-rose-500 px-4 py-2 text-xs font-black text-rose-200 uppercase tracking-wider animate-bounce">
                ⚠️ Speed Violation: Exceeding Legal Limit by +{state.speed - 80} km/h
              </div>
            )}
          </div>

          {/* Shockwave / Emergency Alert Bar (If Triggered) */}
          {state.shockwaveActive ? (
            <div className="rounded-2xl border-2 border-purple-500 bg-purple-950/80 p-4 space-y-2 animate-pulse">
              <div className="flex items-center justify-between">
                <span className="text-sm font-black text-purple-200 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-purple-400" />
                  V2V DECELERATION SHOCKWAVE RECEIVED!
                </span>
                <span className="text-xs font-mono font-bold text-purple-300">
                  Target: 1.1 km Ahead
                </span>
              </div>
              <p className="text-xs text-purple-100">
                {state.hazardText || "Sudden Jerk Spike (-18.4 m/s³) detected by Car #1 ahead. Unlit obstruction in left lane."}
              </p>
              <div className="text-[11px] font-mono text-purple-300">
                Audio Chime: 🔊 &ldquo;WARNING: Decelerate immediately. Hazard 1.1km ahead.&rdquo;
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs text-slate-400 flex items-center justify-between">
              <span>Highway Caterpillar Radar: Clear Forward Corridor</span>
              <span className="font-mono text-emerald-400">Jerk: 0.12 m/s³ (Normal)</span>
            </div>
          )}
        </section>

        {/* VIEW 2: PASSENGER JOURNEY SHIELD + NEWSROOM WIRE */}
        <section className="space-y-4 flex flex-col justify-between">
          {/* Top Card: Passenger Shield Mobile Interface */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-sky-400" />
                <h2 className="text-xs font-black uppercase tracking-wider text-white">
                  Passenger Journey Shield (Seat-Back Pairing)
                </h2>
              </div>
              <span className="text-[10px] font-mono text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 px-2 py-0.5 rounded">
                Paired: ZK-BUS-104 (Shangani Corridor)
              </span>
            </div>

            {/* In-Cabin Speed & Progress */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-slate-950 p-4 border border-slate-800">
                <div className="text-[10px] font-bold uppercase text-slate-400">
                  Current In-Cabin Speed
                </div>
                <div
                  className={`text-3xl font-black mt-1 ${
                    isOverSpeed ? "text-rose-400" : "text-emerald-400"
                  }`}
                >
                  {state.speed} <span className="text-sm font-sans font-normal text-slate-400">km/h</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-1">
                  Verified by BlackBox Accelerometer
                </div>
              </div>

              <div className="rounded-2xl bg-slate-950 p-4 border border-slate-800">
                <div className="text-[10px] font-bold uppercase text-slate-400">
                  Trip Safety Score
                </div>
                <div
                  className={`text-3xl font-black mt-1 ${
                    isOverSpeed ? "text-amber-400" : "text-emerald-400"
                  }`}
                >
                  {isOverSpeed ? "68%" : "98%"}
                </div>
                <div className="text-[10px] text-slate-400 mt-1">
                  {isOverSpeed ? "Excessive Speed Logged" : "Smooth Highway Driving"}
                </div>
              </div>
            </div>

            {/* Passenger Action: Silent Speed Flag */}
            <div className="space-y-2">
              {state.passengerFlagged ? (
                <div className="rounded-xl border border-rose-500/80 bg-rose-950/60 p-3.5 text-xs text-rose-200 space-y-1">
                  <div className="font-bold flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-rose-400" />
                      SILENT SPEED FLAG RECORDED &amp; VERIFIED!
                    </span>
                    <span className="text-[10px] font-mono bg-black/50 px-2 py-0.5 rounded">
                      Ticket #ZK-892
                    </span>
                  </div>
                  <p className="text-[11px] text-rose-300">
                    Kinematic match confirmed (v = 118 km/h). Hashed alert transmitted to nearest ZRP Roadblock and Operator Fleet Control. Passenger identity 100% hidden.
                  </p>
                </div>
              ) : (
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs text-slate-400 flex items-center justify-between">
                  <span>Silent Speed Dispute Button: Ready</span>
                  <span className="text-[10px] text-slate-400">Tap remote step 2 to simulate flag</span>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Card: Live Newsroom Radio Flash Studio */}
          <div className="rounded-3xl border border-amber-500/40 bg-slate-900/90 p-5 space-y-3 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <Radio className="w-5 h-5 text-amber-400" />
                <h3 className="text-xs font-black uppercase tracking-wider text-amber-300">
                  Newsroom Studio Wire (Skyz Metro FM &amp; NUST FM)
                </h3>
              </div>
              <span className="text-[10px] font-mono text-amber-400 bg-amber-950/60 border border-amber-500/40 px-2 py-0.5 rounded">
                ZMC Pillar #4 &amp; #7 Active
              </span>
            </div>

            {/* Trilingual Generated Script */}
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3.5 space-y-2">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Auto-Generated 15-Second Studio Radio Bulletin:
              </div>
              <p className="text-xs text-amber-100 font-medium leading-relaxed">
                {state.radioBroadcastActive
                  ? "[SKYZ METRO / NUST FM HIGHWAY FLASH — 15s]: Verified stationary haulage obstruction along A5 Bulawayo–Harare Highway at Shangani River Bridge. Single-lane clearance in progress. All motorists approaching Shangani, reduce speed to 40 km/h immediately."
                  : "[STANDBY — STUDIO MONITOR]: Highway mesh normal. No active obstruction alerts along A5 corridor."}
              </p>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() =>
                  handleSpeakBulletin(
                    "Verified stationary haulage obstruction along A5 Bulawayo–Harare Highway at Shangani River Bridge. Single-lane clearance in progress. All motorists approaching Shangani, reduce speed to 40 km/h immediately."
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 px-4 py-2 text-xs font-black text-slate-950 shadow transition"
              >
                <Volume2 className="w-4 h-4" />
                {speaking ? "Stop Studio Broadcast" : "Play Live 15s Radio Flash"}
              </button>
              <span className="text-[11px] text-slate-400 font-mono">
                Syndicated to: NUST FM • Skyz Metro • Star FM
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Instructions for Big Screen */}
      <footer className="border-t border-slate-800 pt-3 flex flex-wrap items-center justify-between text-xs text-slate-400">
        <div>
          💡 <strong>Stage Tip:</strong> Tap <strong>/remote</strong> on your phone to trigger speeding, passenger flags, and shockwaves live while speaking.
        </div>
        <div className="font-mono text-emerald-400">
          Zimknows • ZMC-NUST Media Innovation Hackathon 2026
        </div>
      </footer>
    </div>
  );
}
