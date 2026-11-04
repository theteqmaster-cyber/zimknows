"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { IncidentReport } from "@/lib/types";
import {
  Send,
  Mic,
  Camera,
  Shield,
  Hash,
  Bus,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Phone,
  Volume2,
  Sparkles,
  XCircle,
} from "lucide-react";

export default function CitizenReportPage() {
  const [activeTab, setActiveTab] = useState<"whatsapp" | "ussd" | "bus">("whatsapp");
  const [rawText, setRawText] = useState(
    "Pane tsaona huru paShangani bridge, marori maviri abonderana plate ABZ 4421, nzira yakavharika!"
  );
  const [senderPhone, setSenderPhone] = useState("+263 774 819 289");
  const [reporterType, setReporterType] = useState<"scout" | "commuter" | "new">("scout");
  const [hasPhoto, setHasPhoto] = useState(true);
  const [photoSceneType, setPhotoSceneType] = useState<
    "shangani_lorry" | "khami_robot" | "mbudzi_gridlock" | "night_blur"
  >("shangani_lorry");
  const [isVoice, setIsVoice] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [lastSubmitted, setLastSubmitted] = useState<IncidentReport | null>(null);
  const [incidents, setIncidents] = useState<IncidentReport[]>([]);

  // USSD state
  const [ussdStep, setUssdStep] = useState<0 | 1 | 2 | 3>(0);
  const [ussdCorridorIdx, setUssdCorridorIdx] = useState(0);

  // Bus QR Telemetry state
  const [busScenario, setBusScenario] = useState<"speeding_highway" | "sabotage_renkini">(
    "speeding_highway"
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("mode") === "bus") {
        setActiveTab("bus");
      }
    }
    fetchIncidents();
  }, []);

  async function fetchIncidents() {
    try {
      const res = await fetch("/api/incidents");
      const data = await res.json();
      if (data.incidents) setIncidents(data.incidents);
    } catch {
      // ignore
    }
  }

  async function handleSubmitReport(e?: React.FormEvent) {
    if (e) e.preventDefault();
    if (!rawText.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/incidents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawText,
          senderPhone,
          reporterType,
          hasPhoto,
          photoSceneType,
          channel: isVoice
            ? "WHATSAPP_VOICE"
            : hasPhoto
            ? "WHATSAPP_IMAGE"
            : "WHATSAPP_TEXT",
        }),
      });
      const data = await res.json();
      if (data.incident) {
        setLastSubmitted(data.incident);
        if (data.state?.incidents) setIncidents(data.state.incidents);
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleUssdQuickSubmit(corridorText: string) {
    setSubmitting(true);
    try {
      const res = await fetch("/api/incidents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawText: corridorText,
          senderPhone: "+263 712 904 118",
          reporterType: "commuter",
          hasPhoto: false,
          channel: "USSD_789",
        }),
      });
      const data = await res.json();
      if (data.incident) {
        setLastSubmitted(data.incident);
        setUssdStep(3);
        if (data.state?.incidents) setIncidents(data.state.incidents);
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleBusTelemetrySubmit() {
    setSubmitting(true);
    try {
      const payload =
        busScenario === "speeding_highway"
          ? {
              mode: "bus_telemetry",
              fleetCorridor: "A5 Bulawayo–Harare Highway (Shangani Approach)",
              seatQrId: "ZK-BUS-104-SEAT22 ($3.50 Decal)",
              ping1Lat: -19.7768,
              ping1Lng: 29.3642,
              ping2Lat: -19.7612,
              ping2Lng: 29.3765,
              deltaSeconds: 60,
              rawText:
                "Silent Passenger 2-Tap QR Ping: Inter-city coach overtaking haulage lorry on blind crest near Shangani.",
            }
          : {
              mode: "bus_telemetry",
              fleetCorridor: "Disputed Claim (Stationary at Renkini Rank)",
              seatQrId: "RIVAL-TOUT-SPOOF-ATTEMPT",
              ping1Lat: -20.1445,
              ping1Lng: 28.5678,
              ping2Lat: -20.14455,
              ping2Lng: 28.56785,
              deltaSeconds: 60,
              rawText:
                "Rival operator bus is speeding at 150km/h near Norton! Suspend their route permit immediately!",
            };

      const res = await fetch("/api/incidents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.incident) {
        setLastSubmitted(data.incident);
        if (data.state?.incidents) setIncidents(data.state.incidents);
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handlePeerVote(incidentId: string, vote: "confirm" | "deny") {
    const res = await fetch("/api/incidents/approve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "peer_vote", incidentId, vote }),
    });
    const data = await res.json();
    if (data.state?.incidents) setIncidents(data.state.incidents);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#090d16]">
      <Navbar role="citizen" onResetComplete={fetchIncidents} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-6">
        {/* Top Channel Selector Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-xl font-black text-white">
              View 1: Low-Bandwidth Citizen &amp; In-Transit Bus Telemetry Channel
            </h1>
            <p className="text-xs text-slate-400">
              Pillar #2 (Low-Data), Pillar #3 (Shona/Ndebele Context), Pillar #6 (Edge SHA-256 Anonymization) &amp; Pillar #7 (Voice/USSD Accessibility).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveTab("whatsapp")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                activeTab === "whatsapp"
                  ? "bg-emerald-600 text-white shadow-lg"
                  : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
              }`}
            >
              WhatsApp Bot Simulator (Text / Voice / Photo)
            </button>
            <button
              onClick={() => setActiveTab("ussd")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                activeTab === "ussd"
                  ? "bg-amber-500 text-slate-950 shadow-lg"
                  : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
              }`}
            >
              <Hash className="w-3.5 h-3.5" /> *789# Zero-Data USSD
            </button>
            <button
              onClick={() => setActiveTab("bus")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                activeTab === "bus"
                  ? "bg-sky-500 text-slate-950 shadow-lg"
                  : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
              }`}
            >
              <Bus className="w-3.5 h-3.5" /> $3.50 Speeding Bus QR Telemetry
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column (7 cols): Interactive Simulator */}
          <div className="lg:col-span-7 space-y-4">
            {activeTab === "whatsapp" && (
              <div className="rounded-2xl border border-emerald-500/30 bg-slate-900/80 overflow-hidden shadow-xl">
                {/* WhatsApp Top Header */}
                <div className="bg-[#075E54] px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-emerald-950 flex items-center justify-center font-black text-xs text-emerald-300 border border-emerald-400/40">
                      ZK
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white flex items-center gap-1.5">
                        Zimknows Highway &amp; Newsroom Bot
                        <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                      </div>
                      <div className="text-[11px] text-emerald-100/90">
                        +263 78 000 2026 • Zero-Rated Low-Bandwidth Webhook
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono bg-black/30 px-2 py-1 rounded text-emerald-200">
                    SHA-256 Edge Shield ON
                  </span>
                </div>

                {/* Automatic Encryption Banner Inside Chat */}
                <div className="bg-[#0b141a] p-4 space-y-4">
                  <div className="rounded-lg bg-amber-950/50 border border-amber-500/30 p-2.5 text-[11px] text-amber-200 text-center">
                    🔒 <strong>Pillar #6 Zero-PII Guarantee:</strong> Your phone number (
                    <code>{senderPhone}</code>) is SHA-256 hashed on our local edge before AI processing. License plates &amp; faces are blurred in volatile RAM.
                  </div>

                  {/* 1-Click Stage Presets for Fast Live Demo */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                      1-Click Live Stage Demo Presets (Click to Load):
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setRawText(
                            "Pane tsaona huru paShangani bridge, marori maviri abonderana plate ABZ 4421, nzira yakavharika!"
                          );
                          setHasPhoto(true);
                          setPhotoSceneType("shangani_lorry");
                          setIsVoice(false);
                          setReporterType("scout");
                        }}
                        className="text-left rounded-lg border border-emerald-500/40 bg-emerald-950/30 hover:bg-emerald-950/60 p-2 text-[11px] text-emerald-200 transition"
                      >
                        <strong>1. ChiShona Crash + Photo (Shangani):</strong> &ldquo;Pane tsaona huru paShangani bridge, marori maviri abonderana...&rdquo;
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setRawText(
                            "Amaloli amabili aphanjanisile eGampu near Khami Road, irobhothi alisebenzi khathesi!"
                          );
                          setHasPhoto(true);
                          setPhotoSceneType("khami_robot");
                          setIsVoice(true);
                          setReporterType("commuter");
                        }}
                        className="text-left rounded-lg border border-sky-500/40 bg-sky-950/30 hover:bg-sky-950/60 p-2 text-[11px] text-sky-200 transition"
                      >
                        <strong>2. IsiNdebele Voice Note (eGampu / Khami Rd):</strong> &ldquo;Amaloli amabili aphanjanisile eGampu, irobhothi alisebenzi...&rdquo;
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setRawText(
                            "Bridge completely flooded under deep rainwater paRenkini bus rank right now!"
                          );
                          setHasPhoto(false);
                          setIsVoice(false);
                          setReporterType("new");
                        }}
                        className="text-left rounded-lg border border-amber-500/40 bg-amber-950/30 hover:bg-amber-950/60 p-2 text-[11px] text-amber-200 transition"
                      >
                        <strong>3. Weather Lie Test (Dry Day Flood Claim):</strong> Triggers Open-Meteo 0.0mm satellite rain mismatch penalty!
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setRawText("asdfghjkl12345 fake crash prank test");
                          setHasPhoto(false);
                          setIsVoice(false);
                          setReporterType("new");
                        }}
                        className="text-left rounded-lg border border-rose-500/40 bg-rose-950/30 hover:bg-rose-950/60 p-2 text-[11px] text-rose-200 transition"
                      >
                        <strong>4. Judge Troll / Gibberish Test:</strong> Sends &ldquo;asdfghjkl12345&rdquo; → Auto-quarantined to Spam (5%)!
                      </button>
                    </div>
                  </div>

                  {/* Message Input Form */}
                  <form onSubmit={handleSubmitReport} className="space-y-3 pt-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">
                          Simulated Reporter Phone (Will be SHA-256 Hashed):
                        </label>
                        <input
                          type="text"
                          value={senderPhone}
                          onChange={(e) => setSenderPhone(e.target.value)}
                          className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">
                          Reporter Reputation Tier (R_trust):
                        </label>
                        <select
                          value={reporterType}
                          onChange={(e) =>
                            setReporterType(e.target.value as "scout" | "commuter" | "new")
                          }
                          className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-white"
                        >
                          <option value="scout">
                            Verified Highway Scout / Rank Marshal (1.25x weight)
                          </option>
                          <option value="commuter">Trusted Commuter (1.0x weight)</option>
                          <option value="new">New Anonymous Number (0.65x weight)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">
                        WhatsApp Message / Voice Note Transcript (ChiShona, IsiNdebele, or Zim-English):
                      </label>
                      <textarea
                        rows={3}
                        value={rawText}
                        onChange={(e) => setRawText(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-700 p-3 text-xs text-white focus:border-emerald-500 focus:outline-none"
                        placeholder="Type hazard report in ChiShona, IsiNdebele, or English..."
                      />
                    </div>

                    {/* Attachments & Voice Toggles */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setHasPhoto(!hasPhoto)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium border transition ${
                            hasPhoto
                              ? "bg-emerald-500/20 border-emerald-500 text-emerald-300"
                              : "bg-slate-900 border-slate-700 text-slate-400"
                          }`}
                        >
                          <Camera className="w-3.5 h-3.5" />
                          {hasPhoto ? "Crash Photo Attached (Edge Blur ON)" : "Attach Crash Photo"}
                        </button>

                        <button
                          type="button"
                          onClick={() => setIsVoice(!isVoice)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium border transition ${
                            isVoice
                              ? "bg-sky-500/20 border-sky-500 text-sky-300"
                              : "bg-slate-900 border-slate-700 text-slate-400"
                          }`}
                        >
                          <Mic className="w-3.5 h-3.5" />
                          {isVoice ? "5s Voice Note Mode (Pillar #7)" : "Simulate Voice Note"}
                        </button>
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2 text-xs font-bold text-white shadow-lg transition"
                      >
                        <Send className="w-3.5 h-3.5" />
                        {submitting ? "Scrubbing & Triaging..." : "Send to Zimknows Bot"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {activeTab === "ussd" && (
              <div className="rounded-2xl border border-amber-500/30 bg-slate-900/80 p-6 flex flex-col items-center">
                <div className="w-full max-w-xs rounded-3xl border-4 border-slate-700 bg-slate-950 p-4 shadow-2xl space-y-4">
                  <div className="text-center border-b border-slate-800 pb-2">
                    <span className="text-[10px] font-mono text-amber-400 uppercase">
                      Econet / NetOne Zero-Rated USSD (*789#)
                    </span>
                    <div className="text-xs font-bold text-white">
                      2G Feature Phone Mode (0 MB Data)
                    </div>
                  </div>

                  {/* LCD Screen */}
                  <div className="rounded-xl bg-[#9bbc0f] text-slate-950 font-mono p-3.5 text-xs space-y-2 min-h-[190px] shadow-inner">
                    {ussdStep === 0 && (
                      <>
                        <div className="font-bold border-b border-slate-950/30 pb-1">
                          ZIMKNOWS ROAD SAFETY (*789#)
                        </div>
                        <div>Phone Hash: Protected (SHA-256)</div>
                        <div className="pt-1 space-y-1 font-semibold">
                          <div>1. Report Highway Crash / Hazard</div>
                          <div>2. Report Broken Robot / Pothole</div>
                          <div>3. Check Byo-Harare Corridor</div>
                        </div>
                      </>
                    )}

                    {ussdStep === 1 && (
                      <>
                        <div className="font-bold border-b border-slate-950/30 pb-1">
                          SELECT CORRIDOR LANDMARK:
                        </div>
                        <div className="space-y-1 font-semibold">
                          <div>1. Shangani Bridge (Byo-Hre A5)</div>
                          <div>2. Khami Rd / eGampu (Bulawayo)</div>
                          <div>3. Mbudzi Interchange (Harare)</div>
                          <div>4. Bembezi Stray Cattle Zone</div>
                        </div>
                      </>
                    )}

                    {ussdStep === 2 && (
                      <>
                        <div className="font-bold border-b border-slate-950/30 pb-1">
                          SELECT HAZARD TYPE:
                        </div>
                        <div className="space-y-1 font-semibold">
                          <div>1. Major Collision (Lanes Blocked)</div>
                          <div>2. Stationary Lorry (No Triangles)</div>
                          <div>3. Robot Outage / Stray Livestock</div>
                        </div>
                      </>
                    )}

                    {ussdStep === 3 && (
                      <>
                        <div className="font-bold border-b border-slate-950/30 pb-1">
                          ✓ REPORT LOGGED (ZERO-PII)
                        </div>
                        <div>
                          Your USSD report has been hashed and queued at the NUST FM / Skyz Metro Triage Desk.
                        </div>
                        <div className="pt-1 font-bold">Cost: $0.00 (Zero-Rated)</div>
                      </>
                    )}
                  </div>

                  {/* Keypad Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    {ussdStep === 0 && (
                      <>
                        <button
                          onClick={() => setUssdStep(1)}
                          className="col-span-2 rounded-lg bg-amber-500 hover:bg-amber-400 py-2 text-xs font-bold text-slate-950"
                        >
                          Dial Option 1 (Report Crash/Hazard)
                        </button>
                      </>
                    )}
                    {ussdStep === 1 &&
                      [
                        "Pane tsaona huru paShangani bridge, marori maviri abonderana",
                        "Amaloli aphanjanisile eGampu Khami Road, irobhothi alisebenzi",
                        "Heavy haulage breakdown blocking Mbudzi Interchange merge",
                        "Mombe dziri mumugwagwa near Bembezi on Byo-Harare highway",
                      ].map((txt, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setUssdCorridorIdx(i);
                            handleUssdQuickSubmit(txt);
                          }}
                          className="rounded-lg bg-slate-800 hover:bg-slate-700 py-2 px-2 text-[11px] font-bold text-amber-300 border border-slate-700"
                        >
                          Press [{i + 1}]
                        </button>
                      ))}
                    {ussdStep > 0 && (
                      <button
                        onClick={() => setUssdStep(0)}
                        className="col-span-2 rounded-lg bg-slate-900 border border-slate-700 py-1.5 text-xs text-slate-400 hover:text-white"
                      >
                        Reset *789# Menu
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "bus" && (
              <div className="rounded-2xl border border-sky-500/30 bg-slate-900/80 p-5 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400">
                      $3.50 / Bus Seat-Back QR Decal ($0.05 per seat)
                    </span>
                    <h3 className="text-base font-bold text-white">
                      Silent In-Transit Speeding Bus Telemetry (Anti-Sabotage Engine)
                    </h3>
                  </div>
                  <Bus className="w-6 h-6 text-sky-400" />
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Terrified passengers inside a speeding bus cannot speak out loud without being victimized—and rival bus touts at Renkini or Mbare try to send fake reports to sabotage competitors. Zimknows solves both using <strong>60-Second Dual GPS Haversine Velocity Math ($v = \Delta d / \Delta t$)</strong>.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setBusScenario("speeding_highway")}
                    className={`text-left rounded-xl p-3.5 border transition ${
                      busScenario === "speeding_highway"
                        ? "border-emerald-400 bg-emerald-950/40"
                        : "border-slate-800 bg-slate-950 hover:border-slate-700"
                    }`}
                  >
                    <div className="text-xs font-bold text-emerald-300">
                      Scenario A: Real Passenger Inside Speeding Coach
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Ping 1 (-19.7768, 29.3642) → Ping 2 (-19.7612, 29.3765) in 60s ={" "}
                      <strong className="text-white">2.13 km (127.8 km/h)</strong>. Exceeds 100 km/h PSV limit!
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setBusScenario("sabotage_renkini")}
                    className={`text-left rounded-xl p-3.5 border transition ${
                      busScenario === "sabotage_renkini"
                        ? "border-purple-400 bg-purple-950/40"
                        : "border-slate-800 bg-slate-950 hover:border-slate-700"
                    }`}
                  >
                    <div className="text-xs font-bold text-purple-300">
                      Scenario B: Rival Bus Tout Sabotage at Renkini Rank
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Claims rival bus is speeding at 150 km/h, but GPS moves only{" "}
                      <strong className="text-white">10m in 60s (0.6 km/h Stationary)</strong> → Blocked!
                    </p>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleBusTelemetrySubmit}
                  disabled={submitting}
                  className="w-full rounded-xl bg-sky-500 hover:bg-sky-400 py-2.5 text-xs font-bold text-slate-950 shadow-lg transition"
                >
                  {submitting
                    ? "Computing Haversine Ground Velocity..."
                    : busScenario === "speeding_highway"
                    ? "Transmit Silent 60s Passenger GPS Ping (127.8 km/h)"
                    : "Simulate Rival Tout Stationary Sabotage Attack (0.6 km/h)"}
                </button>
              </div>
            )}

            {/* Geofenced 2-Tap Peer Verification Prompt (For Tier-2 Minor Hazards) */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4 text-amber-400" />
                  Tier-2 Pre-Crash Micro-Hazard Peer Verification (Zero-App Waze for WhatsApp)
                </span>
                <span className="text-[10px] text-slate-400">1-Tap Commuter Consensus</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Why minor breakdowns &amp; dead robots never go unnoticed: approaching commuters receive a 1-tap prompt to corroborate hazards before a fatal nighttime pile-up occurs.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {incidents.slice(0, 2).map((inc) => (
                  <div
                    key={inc.id}
                    className="rounded-xl border border-slate-800 bg-slate-950 p-3 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-200">{inc.landmarkName}</div>
                      <div className="text-[11px] text-slate-400">{inc.hazardType}</div>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] font-mono text-emerald-400">
                        {inc.peerConfirmations} Confirmed • Score: {inc.credibility.score}%
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handlePeerVote(inc.id, "confirm")}
                          className="rounded bg-emerald-600/20 hover:bg-emerald-600/40 border border-emerald-500/40 px-2 py-0.5 text-[10px] font-bold text-emerald-300"
                        >
                          [1: Still There]
                        </button>
                        <button
                          onClick={() => handlePeerVote(inc.id, "deny")}
                          className="rounded bg-slate-800 hover:bg-slate-700 px-2 py-0.5 text-[10px] text-slate-400"
                        >
                          [2: Cleared]
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Live Edge Scrubbing & Triage Receipt */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 space-y-4 h-full">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  Live 3-Layer Edge Processing Receipt
                </h2>
                <span className="text-[10px] font-mono text-emerald-400">$0.008 / Alert</span>
              </div>

              {!lastSubmitted ? (
                <div className="py-12 text-center space-y-2 text-slate-400 text-xs">
                  <p>
                    Click <strong>&ldquo;Send to Zimknows Bot&rdquo;</strong> or trigger a preset on the left to watch Layer 1 Privacy Scrubbing, Layer 2 Geo-RAG Translation, and Layer 3 Credibility Math run live!
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5 text-xs">
                  {/* Status Banner */}
                  <div
                    className={`rounded-xl p-3 border ${
                      lastSubmitted.status === "QUARANTINED_SPAM" ||
                      lastSubmitted.status === "SABOTAGE_BLOCKED"
                        ? "bg-rose-950/50 border-rose-500/50 text-rose-200"
                        : "bg-emerald-950/50 border-emerald-500/50 text-emerald-200"
                    }`}
                  >
                    <div className="font-bold flex items-center justify-between">
                      <span>Incident ID: {lastSubmitted.id}</span>
                      <span className="px-2 py-0.5 rounded bg-black/40 text-[10px] font-mono">
                        {lastSubmitted.status}
                      </span>
                    </div>
                    <p className="text-[11px] mt-1">
                      {lastSubmitted.status === "QUARANTINED_SPAM"
                        ? "Caught by Anti-Troll Guardrail! Routed to Quarantined Spam (5%) tab so main Newsroom Desk stays clean."
                        : lastSubmitted.status === "SABOTAGE_BLOCKED"
                        ? lastSubmitted.telemetry?.verdictSummary
                        : "Queued at Accredited Journalist Triage Desk (Pillar #4: AI cannot auto-publish without human sign-off)."}
                    </p>
                  </div>

                  {/* Layer 1 Privacy Receipt */}
                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                      Layer 1: Local Edge Privacy Scrubber (Pillar #6)
                    </div>
                    <div className="font-mono text-[11px] text-slate-300 space-y-0.5">
                      <div>
                        Masked Phone: <span className="text-white">{lastSubmitted.privacy.maskedPhone}</span>
                      </div>
                      <div>
                        SHA-256 Hash: <span className="text-emerald-300">{lastSubmitted.privacy.reporterHash}</span>
                      </div>
                      <div>
                        Stripped Entities:{" "}
                        <span className="text-amber-300">
                          {lastSubmitted.privacy.strippedEntities.join(", ")}
                        </span>
                      </div>
                      <div>
                        Scrubbed Text: <span className="text-slate-400">&ldquo;{lastSubmitted.privacy.scrubbedText}&rdquo;</span>
                      </div>
                    </div>
                  </div>

                  {/* Layer 2 Geo-RAG Receipt */}
                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                      Layer 2: Trilingual Geo-RAG Extraction (Pillar #3)
                    </div>
                    <div className="text-[11px] text-slate-300 space-y-1">
                      <div>
                        Language Detected: <strong className="text-white">{lastSubmitted.detectedLanguage}</strong>
                      </div>
                      <div>
                        Gazetteer Match: <strong className="text-amber-300">{lastSubmitted.landmarkName}</strong> ({lastSubmitted.lat}, {lastSubmitted.lng})
                      </div>
                      <div className="text-slate-400 italic">
                        {lastSubmitted.englishTranslation}
                      </div>
                    </div>
                  </div>

                  {/* Layer 3 Credibility Math Receipt */}
                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400">
                        Layer 3: Deterministic Credibility Score (C)
                      </span>
                      <span className="text-base font-black text-white">
                        {lastSubmitted.credibility.score}%
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">
                      N_cluster={lastSubmitted.credibility.nCluster} | R_trust={lastSubmitted.credibility.rTrust} | M_ev={lastSubmitted.credibility.mEvidence} | Decay={lastSubmitted.credibility.timeDecayFactor}
                    </div>
                    <div
                      className={`text-[11px] ${
                        lastSubmitted.credibility.weatherVerified
                          ? "text-emerald-400"
                          : "text-amber-400 font-semibold"
                      }`}
                    >
                      {lastSubmitted.credibility.weatherNote}
                    </div>
                  </div>

                  <Link
                    href="/newsroom"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 py-2.5 text-xs font-bold text-slate-950 shadow transition"
                  >
                    Step 2: Open Newsroom Triage Desk to Approve <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
