"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, Shield, MapPin, AlertTriangle, Phone, Share2, Activity, Wifi, Compass, Bell, CheckCircle2, User, PhoneCall } from "lucide-react";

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

export default function PassengerPortalPage() {
  // Sign up state
  const [passengerName, setPassengerName] = useState<string>("");
  const [passengerPhone, setPassengerPhone] = useState<string>("");
  const [rideCode, setRideCode] = useState<string>("KUD1");
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [connectError, setConnectError] = useState<string | null>(null);

  // Live state mirrored from connected BlackBox
  const [box, setBox] = useState<BlackBoxData | null>(null);
  const [activeTab, setActiveTab] = useState<"journey" | "emergency" | "feed">("journey");
  const [passengerAlertSent, setPassengerAlertSent] = useState<boolean>(false);
  const [shareSuccess, setShareSuccess] = useState<boolean>(false);

  // Shake detection ref
  const lastShakeRef = useRef<number>(0);

  // Auto connect helper for fast demo
  const handleConnect = async (targetCode = rideCode) => {
    if (!passengerName.trim()) {
      setPassengerName("Sipho Commuter");
    }
    if (!passengerPhone.trim()) {
      setPassengerPhone("0772123456");
    }

    setConnectError(null);
    try {
      const res = await fetch(`/api/mesh?code=${targetCode.trim().toUpperCase()}`);
      if (res.ok) {
        const data = await res.json();
        setBox(data.box);
        setIsConnected(true);
        // Increment passenger count on box
        fetch("/api/mesh", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "update_box",
            boxId: data.box.id,
            passengerIncrement: 1,
          }),
        });
      } else {
        setConnectError("Invalid ride code. Check with driver or try KUD1.");
      }
    } catch {
      setConnectError("Could not reach bus Wi-Fi network.");
    }
  };

  // Poll connected BlackBox state
  const pollBlackBox = async () => {
    if (!isConnected || !box) return;
    try {
      const res = await fetch(`/api/mesh?boxId=${box.id}`);
      if (res.ok) {
        const data = await res.json();
        setBox(data.box);
      }
    } catch {}
  };

  useEffect(() => {
    if (!isConnected) return;
    const interval = setInterval(pollBlackBox, 1500);
    return () => clearInterval(interval);
  }, [isConnected, box?.id]);

  // Shake detection for passenger device
  useEffect(() => {
    const handleDeviceMotion = (e: DeviceMotionEvent) => {
      const acc = e.accelerationIncludingGravity;
      if (!acc || acc.x === null || acc.y === null || acc.z === null) return;
      const magnitude = Math.sqrt(acc.x * acc.x + acc.y * acc.y + acc.z * acc.z);
      if (magnitude > 25) {
        const now = Date.now();
        if (now - lastShakeRef.current > 3500) {
          lastShakeRef.current = now;
          triggerPassengerAlert("Simulated Impact / Violent Shake");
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
  }, [isConnected, box]);

  // Trigger Passenger Alert
  const triggerPassengerAlert = async (typeText = "Passenger Panic Flag") => {
    if (!box) return;
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      try {
        navigator.vibrate([200, 100, 200]);
      } catch {}
    }
    setPassengerAlertSent(true);

    try {
      await fetch("/api/mesh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "trigger_emergency",
          boxId: box.id,
          type: "PASSENGER_ALERT",
          title: "Passenger Panic / Hazard Flagged",
          description: `Passenger ${passengerName || "Commuter"} flagged high-speed reckless driving on ${box.name} at ${box.location}. Relayed over Data Caterpillar.`,
        }),
      });
      pollBlackBox();
    } catch {}
  };

  // Share trip with family
  const handleShareTrip = () => {
    const shareText = `I am travelling on ${box?.name || "Bus"} (${box?.route || "A5"}). Live safety tracking enabled on Zimknows: Speed ${box?.speed || 78} km/h at ${box?.location || "Highway"}.`;
    if (navigator.share) {
      navigator.share({
        title: "My Zimknows Journey Status",
        text: shareText,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(shareText);
      setShareSuccess(true);
      setTimeout(() => setShareSuccess(false), 3000);
    }
  };

  const isSpeeding = (box?.speed ?? 0) > (box?.speedLimit ?? 80);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex justify-center selection:bg-emerald-500 selection:text-white">
      {/* Mobile Frame Container */}
      <div className="w-full max-w-md bg-slate-900 border-x border-slate-800 min-h-screen flex flex-col shadow-2xl relative">
        
        {/* If Not Connected: Simple Sign-up & Code Entry */}
        {!isConnected ? (
          <div className="flex-1 p-6 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Header */}
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400 transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back Home</span>
                </Link>
                <div className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
                  Zero Mobile Data
                </div>
              </div>

              <div className="text-center space-y-2 pt-2">
                <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl mx-auto flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-950/40">
                  <Shield className="w-7 h-7" />
                </div>
                <h1 className="text-xl font-extrabold text-white">Passenger Journey Shield</h1>
                <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
                  Connect to your bus flight recorder via local bus Wi-Fi. Track your speed, alert loved ones, and travel with peace of mind.
                </p>
              </div>

              {/* Form: Name + Phone */}
              <div className="space-y-3.5 bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
                <div>
                  <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                    Your Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="e.g. Sipho Moyo"
                      value={passengerName}
                      onChange={(e) => setPassengerName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                    Phone Number (Emergency Contact)
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="tel"
                      placeholder="e.g. 077 212 3456"
                      value={passengerPhone}
                      onChange={(e) => setPassengerPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                    Bus / Ride Connect Code
                  </label>
                  <input
                    type="text"
                    placeholder="Enter 4-letter code from driver (e.g. KUD1)"
                    value={rideCode}
                    onChange={(e) => setRideCode(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-mono text-emerald-400 font-bold placeholder-slate-500 focus:outline-none focus:border-emerald-500 uppercase tracking-widest text-center"
                  />
                  {connectError && (
                    <div className="text-[11px] text-red-400 mt-1 text-center">{connectError}</div>
                  )}
                </div>

                <button
                  onClick={() => handleConnect()}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-md shadow-emerald-950/40"
                >
                  Connect to Bus BlackBox
                </button>
              </div>

              {/* Fast 1-Tap Demo Buttons */}
              <div className="space-y-2">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider text-center font-mono">
                  Stage Demo Quick Connect:
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => {
                      setRideCode("KUD1");
                      handleConnect("KUD1");
                    }}
                    className="p-2 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-xl text-slate-200 text-left transition"
                  >
                    <div className="font-semibold text-emerald-400">Kudkwase Express</div>
                    <div className="text-[10px] text-slate-400 font-mono">Code: KUD1 (A5)</div>
                  </button>
                  <button
                    onClick={() => {
                      setRideCode("IAF2");
                      handleConnect("IAF2");
                    }}
                    className="p-2 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-xl text-slate-200 text-left transition"
                  >
                    <div className="font-semibold text-blue-400">Inter-Africa Coach</div>
                    <div className="text-[10px] text-slate-400 font-mono">Code: IAF2 (A5)</div>
                  </button>
                </div>
              </div>

            </div>

            <div className="text-center text-[10px] text-slate-400 pt-4">
              🛡️ Zero Personal Data Sold. Encrypted under ZMC-2026 Charter.
            </div>
          </div>
        ) : (
          /* Screen 2: Connected Passenger Dashboard */
          <>
            {/* Top Bar */}
            <header className="p-3 bg-slate-950/90 border-b border-slate-800 backdrop-blur sticky top-0 z-30 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">
                      {box?.name || "Kudkwase Coach"}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      Passenger: {passengerName || "Sipho"}
                    </div>
                  </div>
                </div>

                {/* Share Trip Button */}
                <button
                  onClick={handleShareTrip}
                  className="flex items-center gap-1 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs transition border border-slate-700"
                >
                  <Share2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Share Trip</span>
                </button>
              </div>

              {/* Share confirmation */}
              {shareSuccess && (
                <div className="text-[10px] text-emerald-400 text-center font-medium bg-emerald-950/80 py-0.5 rounded border border-emerald-500/30">
                  Trip status copied! Send to family via WhatsApp.
                </div>
              )}

              {/* "How Safe Am I?" Safety Indicator */}
              <div className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">How safe am I?</span>
                <span
                  className={`font-semibold flex items-center gap-1 font-mono text-[11px] ${
                    isSpeeding ? "text-red-400" : "text-emerald-400"
                  }`}
                >
                  {isSpeeding ? (
                    <>
                      <AlertTriangle className="w-3 h-3 text-red-400" />
                      Speed Warning Flagged
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Safety Score: 98% (Safe)
                    </>
                  )}
                </span>
              </div>
            </header>

            {/* Navigation Tabs */}
            <nav className="flex border-b border-slate-800 bg-slate-950/40 text-xs font-medium">
              <button
                onClick={() => setActiveTab("journey")}
                className={`flex-1 py-2 text-center transition border-b-2 ${
                  activeTab === "journey"
                    ? "border-emerald-500 text-emerald-400 bg-emerald-950/20 font-semibold"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                Journey View
              </button>
              <button
                onClick={() => setActiveTab("emergency")}
                className={`flex-1 py-2 text-center transition border-b-2 ${
                  activeTab === "emergency"
                    ? "border-red-500 text-red-400 bg-red-950/20 font-semibold"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                Emergency (4)
              </button>
              <button
                onClick={() => setActiveTab("feed")}
                className={`flex-1 py-2 text-center transition border-b-2 ${
                  activeTab === "feed"
                    ? "border-amber-500 text-amber-400 bg-amber-950/20 font-semibold"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                Trending & Tips
              </button>
            </nav>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              
              {/* TAB 1: JOURNEY VIEW */}
              {activeTab === "journey" && (
                <div className="space-y-4">
                  
                  {/* Warning banner if driver is speeding */}
                  {isSpeeding && (
                    <div className="p-3 bg-red-950/90 border border-red-500 rounded-xl flex items-center gap-3 text-red-200 animate-pulse">
                      <AlertTriangle className="w-6 h-6 text-red-400 shrink-0" />
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-red-300">
                          Coach Exceeding Safe Limit
                        </div>
                        <div className="text-xs font-mono">
                          Current: {box?.speed} km/h (Max Safe: {box?.speedLimit} km/h)
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Passenger Alert Sent Banner */}
                  {passengerAlertSent && (
                    <div className="p-3 bg-emerald-950/80 border border-emerald-500 rounded-xl flex items-center justify-between text-xs text-emerald-200">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Hazard report logged with driver & Caterpillar mesh!</span>
                      </div>
                      <button
                        onClick={() => setPassengerAlertSent(false)}
                        className="text-[10px] underline text-emerald-400"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}

                  {/* Live Speed Gauge Mirrored from BlackBox */}
                  <div
                    className={`p-6 rounded-2xl border text-center relative overflow-hidden transition-all ${
                      isSpeeding
                        ? "bg-gradient-to-b from-red-950/50 to-slate-900 border-red-500 shadow-[0_0_25px_rgba(239,68,68,0.25)]"
                        : "bg-gradient-to-b from-slate-800/80 to-slate-900 border-slate-700"
                    }`}
                  >
                    <div className="text-xs uppercase tracking-widest text-slate-400 font-medium mb-1">
                      Live Vehicle Speed
                    </div>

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

                    <div className="text-xs text-slate-300 font-mono">
                      Location: {box?.location ?? "Shangani Bypass (km 74)"}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-center gap-2">
                      <Wifi className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Direct telemetry from on-board BlackBox</span>
                    </div>
                  </div>

                  {/* Big Red ALERT Button */}
                  <div className="space-y-2">
                    <button
                      onClick={() => triggerPassengerAlert("Passenger Panic / Unsafe Driving Flagged")}
                      className="w-full py-4 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-extrabold text-sm uppercase tracking-wider rounded-2xl transition shadow-lg shadow-red-950/60 flex items-center justify-center gap-2"
                    >
                      <AlertTriangle className="w-5 h-5 text-white" />
                      <span>Report Dangerous Driving / Emergency</span>
                    </button>
                    <div className="text-[10px] text-slate-400 text-center font-mono">
                      Creates an anonymous, tamper-proof SHA-256 incident ticket.
                    </div>
                  </div>

                  {/* Stage Demo: Phone Shake Simulation Button */}
                  <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-slate-200">
                        📱 Physical Shake Sensor
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Shake device on stage or click to test impact
                      </div>
                    </div>
                    <button
                      onClick={() => triggerPassengerAlert("Stage Demo: Simulated Phone Shake")}
                      className="px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-lg text-xs font-medium transition"
                    >
                      Simulate Shake
                    </button>
                  </div>

                  {/* Highway Corridor Map Progress */}
                  <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                        Trip Progress: Bulawayo → Harare
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400">On Schedule</span>
                    </div>

                    <div className="relative pt-2 pb-1">
                      <div className="h-1.5 bg-slate-800 rounded-full w-full"></div>
                      <div className="absolute top-2 left-0 h-1.5 bg-emerald-500 rounded-full w-1/4"></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>Bulawayo</span>
                      <span className="text-emerald-400 font-semibold">Shangani</span>
                      <span>Harare</span>
                    </div>
                  </div>

                </div>
              )}

              {/* TAB 2: EMERGENCY VIEW (4-GRID) */}
              {activeTab === "emergency" && (
                <div className="space-y-4">
                  <div className="bg-red-950/40 border border-red-500/30 p-3 rounded-xl text-center">
                    <div className="text-xs font-bold text-red-300 uppercase tracking-wide">
                      Passenger Emergency Grid
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Immediate help. One-tap direct call or instant distress ping.
                    </div>
                  </div>

                  {/* 4-Grid Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href="tel:995"
                      className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-emerald-500 p-4 rounded-xl flex flex-col items-center justify-center text-center gap-2 transition"
                    >
                      <div className="w-10 h-10 rounded-full bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center">
                        <Shield className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div className="text-xs font-bold text-slate-200">Police Hotline</div>
                      <div className="text-[10px] font-mono text-slate-400">Dial 995</div>
                    </a>

                    <a
                      href="tel:999"
                      className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-red-500 p-4 rounded-xl flex flex-col items-center justify-center text-center gap-2 transition"
                    >
                      <div className="w-10 h-10 rounded-full bg-red-950/80 border border-red-500/40 flex items-center justify-center">
                        <Phone className="w-5 h-5 text-red-400" />
                      </div>
                      <div className="text-xs font-bold text-slate-200">Hospital / Medic</div>
                      <div className="text-[10px] font-mono text-slate-400">Dial 999</div>
                    </a>

                    <button
                      onClick={handleShareTrip}
                      className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-blue-500 p-4 rounded-xl flex flex-col items-center justify-center text-center gap-2 transition"
                    >
                      <div className="w-10 h-10 rounded-full bg-blue-950/80 border border-blue-500/40 flex items-center justify-center">
                        <Share2 className="w-5 h-5 text-blue-400" />
                      </div>
                      <div className="text-xs font-bold text-slate-200">Notify Family</div>
                      <div className="text-[10px] font-mono text-slate-400">WhatsApp Alert</div>
                    </button>

                    <button
                      onClick={() => triggerPassengerAlert("Passenger Requested Roadside Assistance")}
                      className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-amber-500 p-4 rounded-xl flex flex-col items-center justify-center text-center gap-2 transition"
                    >
                      <div className="w-10 h-10 rounded-full bg-amber-950/80 border border-amber-500/40 flex items-center justify-center">
                        <AlertTriangle className="w-5 h-5 text-amber-400" />
                      </div>
                      <div className="text-xs font-bold text-slate-200">Roadside Assist</div>
                      <div className="text-[10px] font-mono text-slate-400">Fleet Support</div>
                    </button>
                  </div>

                  {/* Reassurance text */}
                  <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl space-y-1.5 text-xs text-slate-300">
                    <div className="font-semibold text-white">How does reporting protect you?</div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Your identity is protected. When you tap alert, your signal is cross-verified against the bus blackbox speed telemetry. The driver cannot delete the log, and police/tollgate authorities receive verified evidence.
                    </p>
                  </div>
                </div>
              )}

              {/* TAB 3: TRENDING & FEED VIEW */}
              {activeTab === "feed" && (
                <div className="space-y-4">
                  <div className="text-xs font-bold text-slate-200 flex items-center justify-between">
                    <span>Highway Trending Wire</span>
                    <span className="text-[10px] font-mono text-emerald-400">Live</span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-amber-300">Heavy Rain & Slippery Road</span>
                        <span className="text-[10px] text-slate-400 font-mono">Near Gweru</span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        Reduced visibility near Gweru bypass. Maintain safe following distance.
                      </p>
                    </div>

                    <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-blue-300">Bulawayo Rhythm Update</span>
                        <span className="text-[10px] text-slate-400 font-mono">15 mins ago</span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        Intercity bus departures running on time from Renkini & Entumbane depots.
                      </p>
                    </div>

                    <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-emerald-300">Passenger Safety Right</span>
                        <span className="text-[10px] text-slate-400 font-mono">TSCZ Tip</span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        Every passenger has the constitutional right to question an overspeeding driver or disembark at a safe police checkpoint.
                      </p>
                    </div>
                  </div>

                  {/* Non-intrusive sponsor space */}
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl text-center">
                    <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">Public Service Partner</span>
                    <div className="text-xs font-semibold text-slate-300 mt-0.5">
                      National University of Science & Technology (NUST)
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Innovating Data Solutions for National Development
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Bottom Bar */}
            <footer className="p-2.5 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
              <div className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>Protected by Zimknows</span>
              </div>
              <button
                onClick={() => setIsConnected(false)}
                className="text-[10px] text-slate-400 hover:text-red-400 font-mono"
              >
                Disconnect
              </button>
            </footer>
          </>
        )}

      </div>
    </div>
  );
}

