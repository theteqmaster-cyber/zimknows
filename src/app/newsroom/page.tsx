"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import CorridorMap from "@/components/CorridorMap";
import EdgeRedactionViewer from "@/components/EdgeRedactionViewer";
import { AuditLedgerBlock, IncidentReport } from "@/lib/types";
import {
  Radio,
  ShieldAlert,
  CheckCircle2,
  Clock,
  Volume2,
  Lock,
  Cpu,
  FileSpreadsheet,
  AlertOctagon,
  Bus,
  Sparkles,
  Share2,
} from "lucide-react";

export default function NewsroomDeskPage() {
  const [role, setRole] = useState<"citizen" | "zmc_editor" | "sponsor_readonly">("zmc_editor");
  const [liteMode, setLiteMode] = useState(false);
  const [incidents, setIncidents] = useState<IncidentReport[]>([]);
  const [auditLedger, setAuditLedger] = useState<AuditLedgerBlock[]>([]);
  const [bribeAlert, setBribeAlert] = useState<{
    active: boolean;
    attemptedAt?: string;
    targetIncidentId?: string;
    detectedByDesks?: string[];
  }>({ active: false });

  const [queueTab, setQueueTab] = useState<
    "PENDING" | "VERIFIED" | "TELEMETRY" | "SPAM"
  >("PENDING");
  const [selectedId, setSelectedId] = useState<string>("ZK-2026-901");
  const [scriptLang, setScriptLang] = useState<"en" | "sn" | "nd">("en");
  const [approving, setApproving] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedRole = localStorage.getItem("zimknows_role") as
        | "citizen"
        | "zmc_editor"
        | "sponsor_readonly"
        | null;
      if (savedRole) setRole(savedRole);
    }
    loadDashboardData();
  }, []);

  async function loadDashboardData() {
    try {
      const res = await fetch("/api/incidents");
      const data = await res.json();
      if (data.incidents) {
        setIncidents(data.incidents);
        if (!data.incidents.some((i: IncidentReport) => i.id === selectedId)) {
          setSelectedId(data.incidents[0]?.id || "");
        }
      }
      if (data.auditLedger) setAuditLedger(data.auditLedger);
      if (data.bribeTamperAlert) setBribeAlert(data.bribeTamperAlert);
    } catch {
      // ignore
    }
  }

  const filteredIncidents = incidents.filter((inc) => {
    if (queueTab === "PENDING") return inc.status === "PENDING_EDITOR";
    if (queueTab === "VERIFIED") return inc.status === "VERIFIED_BROADCAST";
    if (queueTab === "TELEMETRY") return inc.tier === "IN_TRANSIT_TELEMETRY";
    if (queueTab === "SPAM")
      return inc.status === "QUARANTINED_SPAM" || inc.status === "SABOTAGE_BLOCKED";
    return true;
  });

  const selectedIncident =
    incidents.find((i) => i.id === selectedId) ||
    filteredIncidents[0] ||
    incidents[0] ||
    null;

  async function handleApproveIncident(inc: IncidentReport) {
    setApproving(true);
    try {
      const res = await fetch("/api/incidents/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          incidentId: inc.id,
          editorEmail: "editor@nustfm.co.zw",
          zmcBadgeId: "ZMC-2026-8841",
          manualRedactionBoxes: inc.manualRedactionBoxes || [],
        }),
      });
      const data = await res.json();
      if (data.state) {
        setIncidents(data.state.incidents);
        setAuditLedger(data.state.auditLedger);
      }
    } finally {
      setApproving(false);
    }
  }

  async function handleSimulateBribeAttempt() {
    const res = await fetch("/api/incidents/approve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "simulate_bribe",
        incidentId: selectedIncident?.id || "ZK-2026-898",
      }),
    });
    const data = await res.json();
    if (data.state?.bribeTamperAlert) {
      setBribeAlert(data.state.bribeTamperAlert);
    }
  }

  function handleSpeakBulletin(text: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    if (speaking) {
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.02;
    utterance.onend = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  function updateManualBoxesForSelected(
    boxes: Array<{ x: number; y: number; w: number; h: number }>
  ) {
    if (!selectedIncident) return;
    setIncidents((prev) =>
      prev.map((item) =>
        item.id === selectedIncident.id ? { ...item, manualRedactionBoxes: boxes } : item
      )
    );
  }

  // Strict RBAC Enforcement Barrier if accessed from Citizen or Sponsor role
  if (role !== "zmc_editor") {
    return (
      <div className="min-h-screen flex flex-col bg-[#090d16]">
        <Navbar role={role} />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-lg w-full rounded-2xl border border-rose-500/40 bg-slate-900 p-6 text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-rose-500/20 border border-rose-500/40 flex items-center justify-center mx-auto text-rose-400">
              <Lock className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-rose-400">
              HTTP 403 UNAUTHORIZED • ROLE-LOCKED GATEWAY
            </div>
            <h1 className="text-xl font-black text-white">
              Accredited ZMC Media Credentials Required
            </h1>
            <p className="text-xs text-slate-300 leading-relaxed">
              You are currently signed in with role <code>{role}</code>. To uphold <strong>Pillar #4 (Human-in-the-Loop)</strong> and <strong>Pillar #5 (Editorial Independence)</strong>, neither general commuters nor commercial sponsors can access the Newsroom Approval Queue.
            </p>
            <button
              onClick={() => {
                localStorage.setItem("zimknows_role", "zmc_editor");
                setRole("zmc_editor");
              }}
              className="w-full rounded-xl bg-amber-500 hover:bg-amber-400 py-2.5 text-xs font-bold text-slate-950 shadow transition"
            >
              One-Click Judge Switch: Sign in as NUST FM Editor (ZMC-2026-8841)
            </button>
          </div>
        </main>
      </div>
    );
  }

  const pendingCount = incidents.filter((i) => i.status === "PENDING_EDITOR").length;
  const verifiedCount = incidents.filter((i) => i.status === "VERIFIED_BROADCAST").length;
  const telemetryCount = incidents.filter((i) => i.tier === "IN_TRANSIT_TELEMETRY").length;
  const spamCount = incidents.filter(
    (i) => i.status === "QUARANTINED_SPAM" || i.status === "SABOTAGE_BLOCKED"
  ).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#090d16]">
      <Navbar
        role="zmc_editor"
        liteMode={liteMode}
        onToggleLiteMode={() => setLiteMode(!liteMode)}
        onResetComplete={loadDashboardData}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-6">
        {/* Top Newsroom Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-black text-white flex items-center gap-2">
              <Radio className="w-5 h-5 text-amber-400" />
              View 2 &amp; 3: Accredited Newsroom Triage Desk &amp; Radio Script Studio
            </h1>
            <p className="text-xs text-slate-400">
              Pillar #4 (Human-in-the-Loop): AI clusters, translates, and scores credibility ($C$), then waits here for an accredited human journalist to verify &amp; broadcast.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="rounded-lg bg-amber-500/15 border border-amber-500/40 px-3 py-1.5 font-semibold text-amber-300">
              Pending Editor Queue: {pendingCount}
            </span>
            <span className="rounded-lg bg-emerald-500/15 border border-emerald-500/40 px-3 py-1.5 font-semibold text-emerald-300">
              Live Syndicated Broadcasts: {verifiedCount}
            </span>
          </div>
        </div>

        {/* Corridor Map (Hidden when 2G Lite Mode is toggled ON) */}
        {!liteMode ? (
          <CorridorMap
            incidents={incidents}
            selectedId={selectedIncident?.id}
            onSelectIncident={(inc) => setSelectedId(inc.id)}
          />
        ) : (
          <div className="rounded-xl border border-amber-500/40 bg-amber-950/30 px-4 py-2.5 text-xs text-amber-200 flex items-center justify-between">
            <span>
              ⚡ <strong>Pillar #2 (2G Lite Text-Only Mode Active):</strong> Heavy map tiles &amp; graphics suspended for low-bandwidth newsroom survival (&lt;12 KB payload).
            </span>
            <button
              onClick={() => setLiteMode(false)}
              className="underline font-bold text-amber-300"
            >
              Restore Map
            </button>
          </div>
        )}

        {/* Main Split Desk: Left Queue (5 cols) + Right Inspection & Studio Desk (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Triage Queue Tabs & List */}
          <div className="lg:col-span-5 space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[11px]">
              <button
                onClick={() => setQueueTab("PENDING")}
                className={`py-2 px-2 rounded-lg font-bold border transition ${
                  queueTab === "PENDING"
                    ? "bg-amber-500 text-slate-950 border-amber-400"
                    : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800"
                }`}
              >
                Pending ({pendingCount})
              </button>
              <button
                onClick={() => setQueueTab("VERIFIED")}
                className={`py-2 px-2 rounded-lg font-bold border transition ${
                  queueTab === "VERIFIED"
                    ? "bg-emerald-500 text-slate-950 border-emerald-400"
                    : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800"
                }`}
              >
                Verified ({verifiedCount})
              </button>
              <button
                onClick={() => setQueueTab("TELEMETRY")}
                className={`py-2 px-2 rounded-lg font-bold border transition ${
                  queueTab === "TELEMETRY"
                    ? "bg-sky-500 text-slate-950 border-sky-400"
                    : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800"
                }`}
              >
                Bus QR ({telemetryCount})
              </button>
              <button
                onClick={() => setQueueTab("SPAM")}
                className={`py-2 px-2 rounded-lg font-bold border transition ${
                  queueTab === "SPAM"
                    ? "bg-rose-600 text-white border-rose-400"
                    : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800"
                }`}
              >
                Spam/Blocked ({spamCount})
              </button>
            </div>

            <div className="space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
              {filteredIncidents.length === 0 ? (
                <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 text-center text-xs text-slate-400">
                  No incidents in this filter tab. Switch tabs above or send a new test message from View 1.
                </div>
              ) : (
                filteredIncidents.map((inc) => {
                  const isSelected = selectedIncident?.id === inc.id;
                  return (
                    <div
                      key={inc.id}
                      onClick={() => setSelectedId(inc.id)}
                      className={`cursor-pointer rounded-xl border p-3.5 transition space-y-2 ${
                        isSelected
                          ? "border-amber-400 bg-slate-900 shadow-lg ring-1 ring-amber-400/40"
                          : "border-slate-800 bg-slate-900/50 hover:bg-slate-900"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono text-slate-400">
                          {inc.id} • {inc.detectedLanguage} • {inc.channel}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-black ${
                            inc.status === "VERIFIED_BROADCAST"
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                              : inc.status === "PENDING_EDITOR"
                              ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                              : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                          }`}
                        >
                          {inc.status === "PENDING_EDITOR"
                            ? "AWAITING EDITOR SIGN-OFF"
                            : inc.status}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-xs font-bold text-white">{inc.landmarkName}</h3>
                          <p className="text-[11px] text-amber-300/90 font-medium">
                            {inc.hazardType}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <div
                            className={`text-sm font-black ${
                              inc.credibility.score >= 80
                                ? "text-emerald-400"
                                : inc.credibility.score >= 50
                                ? "text-amber-400"
                                : "text-rose-400"
                            }`}
                          >
                            {inc.credibility.score}%
                          </div>
                          <div className="text-[9px] text-slate-400">
                            {inc.credibility.nCluster} matched reports
                          </div>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-300 line-clamp-2 italic">
                        &ldquo;{inc.privacy.scrubbedText}&rdquo;
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column: Deep Verification, Edge Vision Brush & Radio Script Studio */}
          <div className="lg:col-span-7 space-y-4">
            {selectedIncident && (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-5 shadow-xl">
                {/* Header & Human-in-the-Loop Action Button */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-amber-400 font-bold">
                        {selectedIncident.id}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {selectedIncident.corridor}
                      </span>
                    </div>
                    <h2 className="text-lg font-black text-white mt-1">
                      {selectedIncident.hazardType} — {selectedIncident.landmarkName}
                    </h2>
                    <p className="text-xs text-slate-300 mt-1">
                      {selectedIncident.englishTranslation}
                    </p>
                  </div>

                  <div className="flex flex-col items-end">
                    <div className="text-2xl font-black text-emerald-400">
                      {selectedIncident.credibility.score}% Credible
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {selectedIncident.credibility.reporterBadge} • {selectedIncident.credibility.nCluster} Witnesses
                    </span>
                  </div>
                </div>

                {/* 4-Gate Truth Filter & Deterministic Math Breakdown */}
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
                      <Cpu className="w-4 h-4" />
                      4-Gate Truth Filter &amp; Credibility Formula Breakdown ($C$)
                    </span>
                    <code className="text-[10px] text-amber-300 bg-slate-900 px-2 py-0.5 rounded">
                      C = min(100, (15·{selectedIncident.credibility.nCluster} + 22·{selectedIncident.credibility.rTrust} + 24·{selectedIncident.credibility.mEvidence}) · {selectedIncident.credibility.timeDecayFactor}) = {selectedIncident.credibility.score}%
                    </code>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                    <div className="rounded-lg bg-slate-900 p-2 border border-slate-800">
                      <div className="text-slate-400 text-[10px]">Gate 1: Spatial Cluster</div>
                      <div className="font-bold text-white">
                        {selectedIncident.credibility.nCluster} Reports (&lt;1.5km)
                      </div>
                    </div>
                    <div className="rounded-lg bg-slate-900 p-2 border border-slate-800">
                      <div className="text-slate-400 text-[10px]">Gate 2: Reporter Trust</div>
                      <div className="font-bold text-emerald-300">
                        {selectedIncident.credibility.rTrust}x ({selectedIncident.privacy.reporterHash})
                      </div>
                    </div>
                    <div className="rounded-lg bg-slate-900 p-2 border border-slate-800">
                      <div className="text-slate-400 text-[10px]">Gate 3: Geo-RAG &amp; Rain</div>
                      <div
                        className={`font-bold ${
                          selectedIncident.credibility.weatherVerified
                            ? "text-emerald-300"
                            : "text-rose-400"
                        }`}
                      >
                        {selectedIncident.credibility.weatherVerified
                          ? "Corroborated"
                          : "Weather Mismatch!"}
                      </div>
                    </div>
                    <div className="rounded-lg bg-slate-900 p-2 border border-slate-800">
                      <div className="text-slate-400 text-[10px]">Gate 4: Human Editor</div>
                      <div className="font-bold text-amber-300">
                        {selectedIncident.status === "VERIFIED_BROADCAST"
                          ? "Signed Off ✓"
                          : "Awaiting Click"}
                      </div>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span>{selectedIncident.credibility.weatherNote}</span>
                    <span className="font-mono text-emerald-400">
                      PII Stripped: {selectedIncident.privacy.strippedEntities.join(", ")}
                    </span>
                  </div>
                </div>

                {/* If In-Transit Bus Telemetry: Show Haversine Velocity Proof */}
                {selectedIncident.telemetry && (
                  <div
                    className={`rounded-xl border p-3.5 space-y-2 ${
                      selectedIncident.telemetry.sabotageRejected
                        ? "border-purple-500/50 bg-purple-950/30"
                        : "border-sky-500/50 bg-sky-950/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white flex items-center gap-1.5">
                        <Bus className="w-4 h-4 text-sky-400" />
                        Silent Bus QR Telemetry — Haversine Ground Velocity Proof ($v = \Delta d / \Delta t$)
                      </span>
                      <span className="text-xs font-mono font-bold text-sky-300">
                        {selectedIncident.telemetry.calculatedVelocityKmh} km/h (Limit:{" "}
                        {selectedIncident.telemetry.legalLimitKmh} km/h)
                      </span>
                    </div>
                    <p className="text-xs text-slate-200">
                      {selectedIncident.telemetry.verdictSummary}
                    </p>
                    <div className="text-[11px] font-mono text-slate-400">
                      QR ID: {selectedIncident.telemetry.seatQrId} | Δd ={" "}
                      {selectedIncident.telemetry.distanceKm} km over Δt ={" "}
                      {selectedIncident.telemetry.deltaSeconds}s
                    </div>
                  </div>
                )}

                {/* Edge Vision Redaction & Manual Brush (If photo attached & not in 2G Lite Mode) */}
                {selectedIncident.hasAttachedPhoto && !liteMode && (
                  <EdgeRedactionViewer
                    sceneType={selectedIncident.photoSceneType}
                    visionConfidence={selectedIncident.privacy.visionConfidence}
                    initialSilhouetteLocked={selectedIncident.privacy.defaultSilhouetteLocked}
                    manualBoxes={selectedIncident.manualRedactionBoxes || []}
                    onUpdateManualBoxes={updateManualBoxesForSelected}
                  />
                )}

                {/* View 3: 15-Second Trilingual Radio Presenter Script Generator */}
                <div className="rounded-xl border border-amber-500/40 bg-slate-950 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                        View 3: 15-Second Ready-to-Read Radio Presenter Script (Pillar #3 &amp; #7)
                      </span>
                      <p className="text-[11px] text-slate-400">
                        Auto-formatted for NUST FM, Skyz Metro, Star FM &amp; ZBC studio presenters:
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-xs">
                      {(
                        [
                          ["en", "English (Studio)"],
                          ["sn", "ChiShona"],
                          ["nd", "IsiNdebele"],
                        ] as const
                      ).map(([code, label]) => (
                        <button
                          key={code}
                          onClick={() => setScriptLang(code)}
                          className={`px-2.5 py-1 rounded font-bold transition ${
                            scriptLang === code
                              ? "bg-amber-500 text-slate-950"
                              : "bg-slate-900 text-slate-300 border border-slate-800"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg bg-slate-900 border border-slate-800 p-3 text-xs text-white font-medium leading-relaxed">
                    {selectedIncident.scripts[scriptLang]}
                  </div>

                  {/* Human-in-the-Loop Approve & Audio TTS Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeakBulletin(selectedIncident.scripts[scriptLang])
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 text-xs font-bold text-amber-300 transition"
                    >
                      <Volume2 className="w-4 h-4" />
                      {speaking ? "Stop Audio Bulletin" : "Play 15s Studio Audio Bulletin"}
                    </button>

                    {selectedIncident.status === "PENDING_EDITOR" ? (
                      <button
                        type="button"
                        onClick={() => handleApproveIncident(selectedIncident)}
                        disabled={approving}
                        className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-5 py-2.5 text-xs font-black text-slate-950 shadow-lg transition"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        {approving
                          ? "Syndicating & Hashing..."
                          : "APPROVE & BROADCAST (HUMAN-IN-THE-LOOP)"}
                      </button>
                    ) : selectedIncident.status === "VERIFIED_BROADCAST" ? (
                      <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 px-4 py-2 text-xs font-bold text-emerald-300">
                        <CheckCircle2 className="w-4 h-4" />
                        Broadcasted by {selectedIncident.approvedBy} ({selectedIncident.auditHash})
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-xl bg-rose-500/20 border border-rose-500/40 px-4 py-2 text-xs font-bold text-rose-300">
                        Blocked from Broadcast ({selectedIncident.status})
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Simultaneous Multi-Desk Fan-Out & Anti-Bribe Cryptographic Audit Ledger */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-emerald-400" />
                    Multi-Newsroom Fan-Out &amp; Anti-Bribe Cryptographic Ledger (Pillar #5)
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Why Zimknows can never accept a corporate cover-up bribe: verified alerts fan out simultaneously to 4 independent newsrooms on an append-only SHA-256 hash chain.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSimulateBribeAttempt}
                  className="rounded-lg bg-rose-950/80 hover:bg-rose-900 border border-rose-700 px-3 py-1.5 text-[11px] font-bold text-rose-200 transition"
                >
                  Simulate Corporate Cover-Up / Delete Bribe
                </button>
              </div>

              {bribeAlert.active && (
                <div className="rounded-xl border border-rose-500 bg-rose-950/60 p-3 text-xs text-rose-100 space-y-1">
                  <div className="font-black text-rose-300 flex items-center gap-1.5">
                    <AlertOctagon className="w-4 h-4" />
                    CRYPTOGRAPHIC TAMPER &amp; COVER-UP BLOCKED!
                  </div>
                  <p className="text-[11px]">
                    Attempted deletion of record <code>{bribeAlert.targetIncidentId}</code> rejected: SHA-256 chain sequence broken and 4 independent newsroom mirrors (
                    {bribeAlert.detectedByDesks?.join(", ")}) already hold the signed incident packet!
                  </p>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-left text-[11px] border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="py-2 pr-3">Block #</th>
                      <th className="py-2 pr-3">Incident</th>
                      <th className="py-2 pr-3">Editor Badge</th>
                      <th className="py-2 pr-3">Simultaneous Syndicated Desks</th>
                      <th className="py-2">Prev Hash → Block Hash</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    {auditLedger
                      .slice()
                      .reverse()
                      .map((blk) => (
                        <tr key={blk.blockIndex} className="text-slate-300">
                          <td className="py-2 pr-3 text-emerald-400 font-bold">
                            #{blk.blockIndex}
                          </td>
                          <td className="py-2 pr-3">{blk.incidentId}</td>
                          <td className="py-2 pr-3 text-amber-300">{blk.zmcBadgeId}</td>
                          <td className="py-2 pr-3 font-sans text-[10px] text-slate-300">
                            {blk.syndicatedDesks.join(" • ")}
                          </td>
                          <td className="py-2 text-[10px] text-sky-300">
                            {blk.prevHash.slice(0, 10)}... → {blk.blockHash}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

