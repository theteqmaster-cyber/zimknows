"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { IncidentReport } from "@/lib/types";
import { Volume2, ShieldCheck, Wifi, CheckCircle2, Radio } from "lucide-react";

export default function PublicAlertsPage() {
  const [incidents, setIncidents] = useState<IncidentReport[]>([]);
  const [lang, setLang] = useState<"en" | "sn" | "nd">("en");

  useEffect(() => {
    loadVerified();
  }, []);

  async function loadVerified() {
    try {
      const res = await fetch("/api/incidents");
      const data = await res.json();
      if (data.incidents) setIncidents(data.incidents);
    } catch {
      // ignore
    }
  }

  function speakText(text: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(u);
  }

  const verifiedList = incidents.filter((i) => i.status === "VERIFIED_BROADCAST");

  return (
    <div className="min-h-screen flex flex-col bg-[#090d16]">
      <Navbar role="citizen" onResetComplete={loadVerified} />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 space-y-6">
        <div className="rounded-2xl border border-sky-500/30 bg-slate-900/80 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400">
              <Wifi className="w-4 h-4" />
              PUBLIC COMMUTER LOW-BANDWIDTH FEED (TEXT &amp; VOICE ONLY)
            </div>
            <h1 className="text-xl font-black text-white">
              Verified Zimbabwe Highway &amp; Radio Bulletins
            </h1>
            <p className="text-xs text-slate-400">
              Pillar #2 (Low-Data) &amp; Pillar #6 (Victim Dignity): Public commuters receive only human-approved text and 15-second audio alerts—zero raw accident imagery is ever sent to the public.
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            {(
              [
                ["en", "English"],
                ["sn", "ChiShona"],
                ["nd", "IsiNdebele"],
              ] as const
            ).map(([code, label]) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                className={`px-3 py-1.5 rounded-lg font-bold transition ${
                  lang === code
                    ? "bg-sky-500 text-slate-950"
                    : "bg-slate-950 text-slate-300 border border-slate-800"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {verifiedList.map((inc) => (
            <div
              key={inc.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-3 shadow"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                    <CheckCircle2 className="w-3 h-3" /> VERIFIED BY ZMC EDITOR ({inc.zmcBadgeId})
                  </span>
                  <span className="text-xs font-bold text-white">{inc.corridor}</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  Audit Hash: {inc.auditHash}
                </span>
              </div>

              <div className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 text-sm text-slate-100 font-medium leading-relaxed">
                {inc.scripts[lang]}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Radio className="w-3.5 h-3.5 text-amber-400" />
                  Syndicated Live: {inc.syndicatedTo?.join(" • ")}
                </span>
                <button
                  onClick={() => speakText(inc.scripts[lang])}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 px-3 py-1 text-xs font-bold text-sky-300 transition"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Listen to 15s Audio Alert
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

