"use client";

import React, { useState, useEffect } from "react";
import {
  Smartphone,
  Play,
  AlertTriangle,
  RotateCcw,
  Radio,
  Shield,
  Bus,
  CheckCircle2,
  Volume2,
} from "lucide-react";

export default function PresenterRemotePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("Connected to Stage Display");

  useEffect(() => {
    fetchState();
    const interval = setInterval(fetchState, 1500);
    return () => clearInterval(interval);
  }, []);

  async function fetchState() {
    try {
      const res = await fetch("/api/presenter");
      const data = await res.json();
      if (typeof data.step === "number") setCurrentStep(data.step);
    } catch {}
  }

  async function setStep(step: number) {
    setLoading(true);
    try {
      const res = await fetch("/api/presenter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ step }),
      });
      const data = await res.json();
      setCurrentStep(data.step);
      setStatusMessage(`Stage Display: Step ${data.step} Active`);
    } finally {
      setLoading(false);
    }
  }

  async function handleReset() {
    setLoading(true);
    try {
      await fetch("/api/presenter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      setCurrentStep(0);
      setStatusMessage("Stage Display Reset to Normal");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 max-w-md mx-auto flex flex-col justify-between select-none">
      {/* Top Header */}
      <div className="space-y-2 border-b border-slate-800 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
            <h1 className="text-sm font-black tracking-wider uppercase text-emerald-400">
              Stage Mobile Remote
            </h1>
          </div>
          <button
            onClick={handleReset}
            disabled={loading}
            className="rounded-lg bg-rose-950/80 hover:bg-rose-900 border border-rose-700 px-3 py-1 text-xs font-bold text-rose-200 flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
        <div className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
          {statusMessage}
        </div>
      </div>

      {/* Main Big-Button Controller Area for the Presenter */}
      <div className="space-y-3 py-4 flex-1 flex flex-col justify-center">
        {/* Step 0 */}
        <button
          onClick={() => setStep(0)}
          className={`w-full text-left p-4 rounded-2xl border transition flex items-center justify-between shadow-lg ${
            currentStep === 0
              ? "bg-emerald-600 text-white border-emerald-300 ring-2 ring-emerald-400/50"
              : "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800"
          }`}
        >
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Step 0 • Normal Baseline
            </div>
            <div className="text-base font-black">1. Steady Cruise (78 km/h)</div>
            <div className="text-[11px] opacity-80 mt-0.5">
              A5 Shangani corridor • 3 cars linked in Caterpillar mesh
            </div>
          </div>
          <Play className="w-6 h-6 shrink-0 opacity-70" />
        </button>

        {/* Step 1 */}
        <button
          onClick={() => setStep(1)}
          className={`w-full text-left p-4 rounded-2xl border transition flex items-center justify-between shadow-lg ${
            currentStep === 1
              ? "bg-amber-600 text-white border-amber-300 ring-2 ring-amber-400/50"
              : "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800"
          }`}
        >
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Step 1 • Driver Speeds
            </div>
            <div className="text-base font-black">2. Acceleration to 118 km/h</div>
            <div className="text-[11px] opacity-80 mt-0.5">
              +38 km/h violation • Passenger HUD flashes red
            </div>
          </div>
          <Bus className="w-6 h-6 shrink-0 opacity-70" />
        </button>

        {/* Step 2 */}
        <button
          onClick={() => setStep(2)}
          className={`w-full text-left p-4 rounded-2xl border transition flex items-center justify-between shadow-lg ${
            currentStep === 2
              ? "bg-rose-600 text-white border-rose-300 ring-2 ring-rose-400/50"
              : "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800"
          }`}
        >
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-rose-300">
              Step 2 • Passenger Shield
            </div>
            <div className="text-base font-black">3. Passenger Flags Speed</div>
            <div className="text-[11px] opacity-80 mt-0.5">
              Kinematic match confirmed • ZRP Roadblock queued
            </div>
          </div>
          <Shield className="w-6 h-6 shrink-0 opacity-70" />
        </button>

        {/* Step 3 */}
        <button
          onClick={() => setStep(3)}
          className={`w-full text-left p-4 rounded-2xl border transition flex items-center justify-between shadow-lg ${
            currentStep === 3
              ? "bg-purple-600 text-white border-purple-300 ring-2 ring-purple-400/50"
              : "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800"
          }`}
        >
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-purple-300">
              Step 3 • Dead Zone Hazard
            </div>
            <div className="text-base font-black">4. Unlit Truck Shockwave</div>
            <div className="text-[11px] opacity-80 mt-0.5">
              Jerk -18.4 m/s³ • V2V car-to-car hop gives 1km warning
            </div>
          </div>
          <AlertTriangle className="w-6 h-6 shrink-0 opacity-70" />
        </button>

        {/* Step 4 */}
        <button
          onClick={() => setStep(4)}
          className={`w-full text-left p-4 rounded-2xl border transition flex items-center justify-between shadow-lg ${
            currentStep === 4
              ? "bg-sky-600 text-white border-sky-300 ring-2 ring-sky-400/50"
              : "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800"
          }`}
        >
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Step 4 • Newsroom Uplink
            </div>
            <div className="text-base font-black">5. Radio Bulletin Broadcast</div>
            <div className="text-[11px] opacity-80 mt-0.5">
              Trilingual Shona/Ndebele alert on Skyz Metro &amp; NUST FM
            </div>
          </div>
          <Radio className="w-6 h-6 shrink-0 opacity-70" />
        </button>
      </div>

      {/* Footer Instructions */}
      <div className="border-t border-slate-800 pt-3 text-center text-[11px] text-slate-400">
        Keep this open on your mobile phone on stage while the big screen displays{" "}
        <strong className="text-emerald-400">/demo</strong>!
      </div>
    </div>
  );
}

