"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, Shield, Radio, AlertTriangle, Phone, Activity, Wifi, Compass, Bell, Volume2, VolumeX, QrCode } from "lucide-react";

interface BlackBoxData {
  id: string;
  code: string;
  name: string;
  route: string;
  speed: number;
  speedLimit: number;
  location: string;
  status: string;
  physics: {
    accel: number;
    tilt: number;
    jerk: number;
  };
  passengerCount: number;
  active: boolean;
}

export default function DriverBlackBoxPage() {
  const [selectedBoxId, setSelectedBoxId] = useState<string>("BB-01");
  const [box, setBox] = useState<BlackBoxData | null>(null);
  const [activeMeshCount, setActiveMeshCount] = useState<number>(4);
  const [activeTab, setActiveTab] = useState<"dash" | "emergency" | "news">("dash");
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);
  const [recentAlert, setRecentAlert] = useState<string | null>(null);
  const [showQrModal, setShowQrModal] = useState<boolean>(false);
  const [isSimulatingSpeed, setIsSimulatingSpeed] = useState<boolean>(false);

  // Shake detection state
  const lastShakeRef = useRef<number>(0);

  // Audio speech alert
  const speakAlert = (text: string) => {
    if (!audioEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.05;
      utterance.pitch = 0.95;
      window.speechSynthesis.speak(utterance);
    } catch {}
  };

  // Poll mesh state for current box
  const fetchBoxState = async () => {
    try {
      const res = await fetch(`/api/mesh?boxId=${selectedBoxId}`);
      if (res.ok) {
        const data = await res.json();
        setBox(data.box);
        setActiveMeshCount(data.activeMeshCount || 4);
      }
    } catch {}
  };

  useEffect(() => {
    fetchBoxState();
    const interval = setInterval(fetchBoxState, 1500);
    return () => clearInterval(interval);
  }, [selectedBoxId]);

  // Motion / Shake detection for physical demo
  useEffect(() => {
    const handleDeviceMotion = (e: DeviceMotionEvent) => {
      const acc = e.accelerationIncludingGravity;
      if (!acc || acc.x === null || acc.y === null || acc.z === null) return;
      const magnitude = Math.sqrt(acc.x * acc.x + acc.y * acc.y + acc.z * acc.z);
      // Normal gravity is ~9.8. Sudden shake > 24 m/s^2
      if (magnitude > 25) {
        const now = Date.now();
        if (now - lastShakeRef.current > 3500) {
          lastShakeRef.current = now;
          triggerShakeAlert("Violent Vehicle Motion / Hard Deceleration");
        }
      }
    };

    if (typeof window !== "undefined" && window.DeviceMotionEvent) {
      window.addEventListener("devicemotion", handleDeviceMotion);
    }
    return () => {
      if (typeof window !== "undefined" && window.DeviceMotionEvent) {
        window.removeEventListener("devicemotion", handleDeviceMotion);
      }
    };
  }, [selectedBoxId, box]);

  // Trigger emergency or shake alert
  const triggerShakeAlert = async (reason: string) => {
    if (!box) return;
    speakAlert("Alert! Sudden vehicle jerk detected. Emergency packet queued on mesh.");
    setRecentAlert(reason);
    try {
      await fetch("/api/mesh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "trigger_emergency",
          boxId: box.id,
          type: "SHAKE_JERK",
          title: "Accident / Sudden Jerk Detected",
          description: `${reason} on ${box.name} at ${box.location}. Relayed via Data Caterpillar mesh across 3 vehicles.`,
        }),
      });
      fetchBoxState();
    } catch {}
  };

  // Set speed simulation
  const setDemoSpeed = async (newSpeed: number) => {
    if (!box) return;
    const isOverLimit = newSpeed > box.speedLimit;
    if (isOverLimit) {
      speakAlert(`Alert: Speed limit exceeded! Current speed ${newSpeed} kilometers per hour.`);
      setRecentAlert(`Speed Limit Exceeded (${newSpeed} km/h)`);
    } else {
      setRecentAlert(null);
    }

    try {
      await fetch("/api/mesh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_box",
          boxId: box.id,
          speed: newSpeed,
          status: isOverLimit ? "Speeding Alert" : "Normal Cruise",
          physics: {
            accel: isOverLimit ? 2.4 : 0.1,
            tilt: isOverLimit ? 3.5 : 1.2,
            jerk: isOverLimit ? 1.8 : 0.0,
          },
        }),
      });
      fetchBoxState();
    } catch {}
  };

  const isSpeeding = (box?.speed ?? 0) > (box?.speedLimit ?? 80);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex justify-center selection:bg-emerald-500 selection:text-white">
      {/* Mobile Frame Container */}
      <div className="w-full max-w-md bg-slate-900 border-x border-slate-800 min-h-screen flex flex-col shadow-2xl relative">
        
        {/* Top Header */}
        <header className="p-3 bg-slate-950/90 border-b border-slate-800 backdrop-blur sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back Home</span>
            </Link>

            {/* Sound Mute Toggle */}
            <button
              onClick={() => setAudioEnabled(!audioEnabled)}
              className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition flex items-center gap-1 text-[11px]"
              title={audioEnabled ? "Mute Voice Alerts" : "Enable Voice Alerts"}
            >
              {audioEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[10px] text-emerald-400 font-mono">Audio On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-[10px] text-slate-400 font-mono">Muted</span>
                </>
              )}
            </button>
          </div>

          {/* BlackBox Selector Bar */}
          <div className="mt-2.5 flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
            {["BB-01", "BB-02", "BB-03", "BB-04"].map((id) => (
              <button
                key={id}
                onClick={() => setSelectedBoxId(id)}
                className={`flex-1 py-1 px-1.5 rounded text-[11px] font-mono font-medium transition ${
                  selectedBoxId === id
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {id}
              </button>
            ))}
          </div>

          {/* Unit Details & Data Caterpillar Mesh Status */}
          <div className="mt-2.5 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                {box?.name || "Kudkwase Coach"}
              </div>
              <div className="text-[10px] text-slate-400 font-mono">{box?.route}</div>
            </div>

            {/* Passenger Connect Code */}
            <button
              onClick={() => setShowQrModal(true)}
              className="flex items-center gap-1 px-2 py-1 bg-emerald-950/80 border border-emerald-500/30 rounded-md text-emerald-300 text-xs font-mono hover:bg-emerald-900/60 transition"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>CODE: {box?.code || "KUD1"}</span>
            </button>
          </div>

          {/* The Data Caterpillar Mesh Indicator */}
          <div className="mt-2 bg-slate-900/90 border border-emerald-500/20 px-2.5 py-1 rounded flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span>🐛</span>
              <span>Data Caterpillar V2V Mesh:</span>
            </div>
            <div className="font-mono text-emerald-300 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              {activeMeshCount} BlackBoxes Linked
            </div>
          </div>
        </header>

        {/* Tab Selector (Dash, Emergency, News) */}
        <nav className="flex border-b border-slate-800 bg-slate-950/40 text-xs font-medium">
          <button
            onClick={() => setActiveTab("dash")}
            className={`flex-1 py-2 text-center transition border-b-2 ${
              activeTab === "dash"
                ? "border-emerald-500 text-emerald-400 bg-emerald-950/20 font-semibold"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            HUD Dash
          </button>
          <button
            onClick={() => setActiveTab("emergency")}
            className={`flex-1 py-2 text-center transition border-b-2 ${
              activeTab === "emergency"
                ? "border-red-500 text-red-400 bg-red-950/20 font-semibold"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            Emergency 4-Grid
          </button>
          <button
            onClick={() => setActiveTab("news")}
            className={`flex-1 py-2 text-center transition border-b-2 ${
              activeTab === "news"
                ? "border-amber-500 text-amber-400 bg-amber-950/20 font-semibold"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            Trending & Safety
          </button>
        </nav>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          
          {/* TAB 1: DASH VIEW */}
          {activeTab === "dash" && (
            <div className="space-y-4">
              
              {/* Alert Banner if Speeding or Jerk */}
              {isSpeeding && (
                <div className="p-3 bg-red-950/90 border border-red-500 rounded-xl flex items-center gap-3 animate-pulse text-red-200">
                  <AlertTriangle className="w-6 h-6 text-red-400 shrink-0" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-red-300">
                      Speed Warning Exceeded
                    </div>
                    <div className="text-xs font-mono">
                      Current: {box?.speed} km/h (Limit: {box?.speedLimit} km/h)
                    </div>
                  </div>
                </div>
              )}

              {recentAlert && !isSpeeding && (
                <div className="p-2.5 bg-amber-950/80 border border-amber-500/50 rounded-xl flex items-center justify-between text-xs text-amber-200">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-amber-400" />
                    <span>{recentAlert}</span>
                  </div>
                  <button
                    onClick={() => setRecentAlert(null)}
                    className="text-[10px] text-amber-400 underline"
                  >
                    Clear
                  </button>
                </div>
              )}

              {/* Big Speedometer & Cockpit HUD */}
              <div
                className={`p-6 rounded-2xl border transition-all text-center relative overflow-hidden ${
                  isSpeeding
                    ? "bg-gradient-to-b from-red-950/60 to-slate-900 border-red-500/80 shadow-[0_0_30px_rgba(239,68,68,0.2)]"
                    : "bg-gradient-to-b from-slate-800/80 to-slate-900 border-slate-700"
                }`}
              >
                {/* Speed Limit Stamp in corner */}
                <div className="absolute top-4 right-4 w-12 h-12 rounded-full border-4 border-red-500 bg-white text-slate-950 flex flex-col items-center justify-center font-bold shadow-md">
                  <span className="text-[9px] uppercase leading-none font-sans">LIMIT</span>
                  <span className="text-sm font-mono leading-none">{box?.speedLimit ?? 80}</span>
                </div>

                <div className="text-xs uppercase tracking-widest text-slate-400 font-medium mb-1">
                  GPS Telemetry Speed
                </div>

                {/* Big Speed Dial */}
                <div className="flex items-baseline justify-center gap-1 my-2">
                  <span
                    className={`text-6xl font-extrabold font-mono tracking-tight ${
                      isSpeeding ? "text-red-400" : "text-emerald-400"
                    }`}
                  >
                    {box?.speed ?? 78}
                  </span>
                  <span className="text-slate-400 text-sm font-semibold">km/h</span>
                </div>

                <div className="text-xs text-slate-300 font-mono mt-1">
                  Waypoint: {box?.location ?? "Shangani Bypass"}
                </div>

                {/* Stage Demo Simulation Controls */}
                <div className="mt-5 pt-4 border-t border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider mb-2 font-mono">
                    Pitch Simulation Controls
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setDemoSpeed(78)}
                      className={`py-1.5 px-2 rounded-lg text-xs font-mono font-medium transition ${
                        (box?.speed ?? 0) <= 80
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                      }`}
                    >
                      Cruise (78)
                    </button>
                    <button
                      onClick={() => setDemoSpeed(115)}
                      className={`py-1.5 px-2 rounded-lg text-xs font-mono font-medium transition ${
                        (box?.speed ?? 0) > 80
                          ? "bg-red-600 text-white"
                          : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                      }`}
                    >
                      Speed (115)
                    </button>
                    <button
                      onClick={() => setDemoSpeed(0)}
                      className="py-1.5 px-2 rounded-lg text-xs font-mono font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 transition"
                    >
                      Stop (0)
                    </button>
                  </div>
                </div>
              </div>

              {/* Vehicle Dynamics & Physics Panel */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-emerald-400" />
                    Vehicle Physics Sensors
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400">Sensors Calibrated</span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                  <div className="bg-slate-950 p-2 rounded-lg border border-slate-800/80">
                    <div className="text-[10px] text-slate-400">Accel</div>
                    <div className="font-bold text-slate-200">
                      {box?.physics.accel ?? 0.2} m/s²
                    </div>
                  </div>
                  <div className="bg-slate-950 p-2 rounded-lg border border-slate-800/80">
                    <div className="text-[10px] text-slate-400">Tilt Angle</div>
                    <div className="font-bold text-slate-200">
                      {box?.physics.tilt ?? 1.5}°
                    </div>
                  </div>
                  <div className="bg-slate-950 p-2 rounded-lg border border-slate-800/80">
                    <div className="text-[10px] text-slate-400">Jerk Impact</div>
                    <div className="font-bold text-slate-200">
                      {box?.physics.jerk ?? 0.1} m/s³
                    </div>
                  </div>
                </div>

                {/* Manual Trigger for Stage Demo: Shake Simulator */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">
                    📱 Shake phone to test impact sensor
                  </span>
                  <button
                    onClick={() => triggerShakeAlert("Stage Demo: Simulated Collision Impact")}
                    className="px-2.5 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded text-[11px] font-medium hover:bg-amber-500/30 transition"
                  >
                    Simulate Jerk
                  </button>
                </div>
              </div>

              {/* Corridor Route Visualizer */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-2">
                  <span className="flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-emerald-400" />
                    Highway Corridor Progress
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">Bulawayo → Harare (A5)</span>
                </div>

                {/* Simple route progress line */}
                <div className="relative pt-3 pb-2">
                  <div className="h-1.5 bg-slate-800 rounded-full w-full"></div>
                  <div className="absolute top-3 left-0 h-1.5 bg-emerald-500 rounded-full w-1/3"></div>
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-2">
                    <span>Bulawayo (0km)</span>
                    <span className="text-emerald-400 font-bold">Shangani (74km)</span>
                    <span>Harare (439km)</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: EMERGENCY VIEW (4-GRID QUICK DIAL) */}
          {activeTab === "emergency" && (
            <div className="space-y-4">
              <div className="bg-red-950/40 border border-red-500/30 p-3 rounded-xl text-center">
                <div className="text-xs font-bold text-red-300 uppercase tracking-wide">
                  Emergency Hotlines Panel
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Pre-configured 1-tap dial for highway drivers & commercial fleet
                </div>
              </div>

              {/* 4-Grid Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:995"
                  className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-emerald-500 p-4 rounded-xl flex flex-col items-center justify-center text-center gap-2 transition group"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center group-hover:scale-110 transition">
                    <Shield className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="text-xs font-bold text-slate-200">ZRP Traffic Police</div>
                  <div className="text-[10px] font-mono text-slate-400">Toll-Free: 995</div>
                </a>

                <a
                  href="tel:999"
                  className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-red-500 p-4 rounded-xl flex flex-col items-center justify-center text-center gap-2 transition group"
                >
                  <div className="w-10 h-10 rounded-full bg-red-950/80 border border-red-500/40 flex items-center justify-center group-hover:scale-110 transition">
                    <Phone className="w-5 h-5 text-red-400" />
                  </div>
                  <div className="text-xs font-bold text-slate-200">Ambulance / Hospital</div>
                  <div className="text-[10px] font-mono text-slate-400">Hotline: 999</div>
                </a>

                <button
                  onClick={() => triggerShakeAlert("Roadside Breakdown: Towing Required")}
                  className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-amber-500 p-4 rounded-xl flex flex-col items-center justify-center text-center gap-2 transition group"
                >
                  <div className="w-10 h-10 rounded-full bg-amber-950/80 border border-amber-500/40 flex items-center justify-center group-hover:scale-110 transition">
                    <AlertTriangle className="w-5 h-5 text-amber-400" />
                  </div>
                  <div className="text-xs font-bold text-slate-200">Breakdown Towing</div>
                  <div className="text-[10px] font-mono text-slate-400">Heavy Recovery</div>
                </button>

                <button
                  onClick={() => triggerShakeAlert("Fleet Alert: Mechanical Issue Logged")}
                  className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-blue-500 p-4 rounded-xl flex flex-col items-center justify-center text-center gap-2 transition group"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-950/80 border border-blue-500/40 flex items-center justify-center group-hover:scale-110 transition">
                    <Radio className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="text-xs font-bold text-slate-200">Fleet Dispatch / Base</div>
                  <div className="text-[10px] font-mono text-slate-400">Kudkwase HQ</div>
                </button>
              </div>

              {/* Broadcast Distress over Mesh in Dead Zone */}
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
                <div className="text-xs font-semibold text-slate-300">
                  Dead Zone Distress Beacon
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Even if cellular network drops completely, pressing Broadcast will store and relay this distress ticket across passing vehicles via the <strong className="text-emerald-400">Data Caterpillar</strong> until reaching the nearest tollgate.
                </p>
                <button
                  onClick={() => triggerShakeAlert("Driver Emergency Beacon Broadcasted")}
                  className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-lg shadow-red-950/50 flex items-center justify-center gap-2"
                >
                  <AlertTriangle className="w-4 h-4" />
                  Broadcast SOS to Caterpillar Mesh
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: NEWS & TRENDING VIEW */}
          {activeTab === "news" && (
            <div className="space-y-4">
              <div className="text-xs font-bold text-slate-200 flex items-center justify-between">
                <span>Trending Corridor Hazards</span>
                <span className="text-[10px] font-mono text-emerald-400">Live Wire</span>
              </div>

              <div className="space-y-2.5">
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-amber-300">Unlit Broken Truck</span>
                    <span className="text-[10px] text-slate-400 font-mono">12 mins ago</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    A5 Corridor near Shangani Bridge (left lane blocked). Motorists urged to reduce speed to 60 km/h.
                  </p>
                </div>

                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-emerald-300">Bulawayo Tollgate Traffic</span>
                    <span className="text-[10px] text-slate-400 font-mono">25 mins ago</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Smooth clearance. Normal flow. All automated lanes operational.
                  </p>
                </div>

                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-blue-300">TSCZ Holiday Safety Advisory</span>
                    <span className="text-[10px] text-slate-400 font-mono">Official</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Commercial drivers must observe the 4-hour mandatory rest interval. Avoid driving through fatigue.
                  </p>
                </div>
              </div>

              {/* Non-intrusive sponsor space */}
              <div className="mt-4 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl text-center">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">Non-Intrusive Public Sponsor</span>
                <div className="text-xs font-semibold text-slate-300 mt-0.5">
                  Traffic Safety Council of Zimbabwe (TSCZ)
                </div>
                <div className="text-[10px] text-slate-400">
                  Arrive Alive — Speed Thrills, But It Kills.
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Bottom PWA Bar */}
        <footer className="p-2.5 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-emerald-400" />
            <span>BlackBox HUD</span>
          </div>
          <div className="font-mono text-emerald-400">
            {box?.passengerCount ?? 14} Passengers Linked
          </div>
        </footer>

        {/* QR Code Modal for Passenger Pairing */}
        {showQrModal && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 p-6 rounded-2xl max-w-xs w-full text-center space-y-4 shadow-2xl">
              <div className="text-sm font-bold text-white">Passenger Pairing QR</div>
              <div className="p-4 bg-white rounded-xl inline-block mx-auto shadow-inner">
                {/* SVG QR Code Simulation */}
                <div className="w-36 h-36 border-4 border-slate-900 p-2 flex flex-col justify-between">
                  <div className="flex justify-between">
                    <div className="w-8 h-8 bg-black"></div>
                    <div className="w-8 h-8 bg-black"></div>
                  </div>
                  <div className="text-[10px] font-mono font-bold text-black text-center">
                    ZK-{box?.code}
                  </div>
                  <div className="flex justify-between">
                    <div className="w-8 h-8 bg-black"></div>
                    <div className="w-4 h-4 bg-black"></div>
                  </div>
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Or type manual ride code:</div>
                <div className="text-2xl font-mono font-extrabold text-emerald-400 tracking-wider mt-1">
                  {box?.code || "KUD1"}
                </div>
              </div>
              <button
                onClick={() => setShowQrModal(false)}
                className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold transition"
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

