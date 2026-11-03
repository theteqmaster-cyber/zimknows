"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import {
  ShieldAlert,
  Lock,
  BarChart3,
  Calculator,
  Bus,
  Radio,
  CheckCircle2,
  FileText,
  TrendingUp,
  Sparkles,
} from "lucide-react";

export default function AnalyticsFirewallPage() {
  // Interactive Judge Budget Slider ($500 to $5,000, default $1,400 from prep doc!)
  const [grantBudget, setGrantBudget] = useState<number>(1400);

  // Unit Economics breakdown based on the exact prep doc numbers:
  // $3.50 per bus (75% of budget), $48/year ($4/mo) per newsroom desk (~17% of budget), $0.008 per zero-rated incident credit (~8% of budget)
  const busesEquipped = Math.floor((grantBudget * 0.75) / 3.5);
  const passengersProtectedDaily = busesEquipped * 65;
  const newsroomsFundedYear = Math.max(1, Math.floor((grantBudget * 0.17) / 48));
  const whatsappIncidentCredits = Math.floor((grantBudget * 0.08) / 0.008);

  return (
    <div className="min-h-screen flex flex-col bg-[#090d16]">
      <Navbar role="sponsor_readonly" />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-8">
        {/* Pillar #5 Editorial Independence Firewall Banner */}
        <div className="rounded-2xl border border-purple-500/50 bg-purple-950/30 p-5 flex flex-wrap items-center justify-between gap-4 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300 shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-purple-300 font-bold">
                PILLAR #5 ENFORCED • EDITORIAL FIREWALL ACTIVE (READ-ONLY ACCESS)
              </div>
              <h1 className="text-lg font-black text-white">
                Sponsor-Free Civic Analytics, Blackspot Dossiers &amp; Unit Economics
              </h1>
              <p className="text-xs text-slate-300 mt-0.5">
                Commercial fleet subscribers, insurers, and sponsors can view aggregated corridor analytics here, but all <code>Approve / Edit / Suppress / Delete</code> controls are completely stripped at the DOM and API middleware layers.
              </p>
            </div>
          </div>

          <span className="rounded-lg bg-slate-950 border border-purple-500/40 px-3 py-1.5 text-xs font-mono text-purple-300">
            100% Sponsor-Free Editorial Data
          </span>
        </div>

        {/* Section 1: Interactive Unit Economics & "Operation Festive Shield" Deployment Calculator */}
        <section className="rounded-2xl border border-emerald-500/40 bg-slate-900/80 p-6 space-y-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Calculator className="w-4 h-4" />
                Zero-Defense Unit Economics &amp; &ldquo;Operation Festive Shield&rdquo; Deployment Ask
              </span>
              <h2 className="text-xl font-black text-white mt-0.5">
                Why We Don&apos;t Ask for a Vague &ldquo;3-Month Pilot&rdquo; — Pure Unit Math
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                December Festive Highway Migration hits Zimbabwe in 25 days. Drag the slider below to test how Zimknows scales cleanly at any grant size ($500 to $5,000):
              </p>
            </div>

            <div className="rounded-xl bg-emerald-950/60 border border-emerald-500/40 px-4 py-2 text-right">
              <div className="text-[10px] font-bold uppercase text-emerald-300">
                Golden Cross-Subsidy Ratio
              </div>
              <div className="text-sm font-black text-white">
                1 B2B Fleet ($150/mo) = 35 Free Newsrooms
              </div>
            </div>
          </div>

          {/* 3-Unit Cost Breakdown Table */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400">
                  UNIT 1: Verified Incident Alert
                </span>
                <span className="text-lg font-black text-white">$0.008</span>
              </div>
              <p className="text-[11px] text-slate-400">
                0.8 cents per trilingual road incident (WhatsApp/USSD session $0.005 + Local PII scrub $0.00 + Open-weight Geo-RAG inference $0.003).
              </p>
              <div className="text-[10px] font-mono text-emerald-300 pt-1 border-t border-slate-800">
                100 highway alerts/day = Only $24/month across an entire province.
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-sky-400">
                  UNIT 2: Equipped 65-Seater Bus
                </span>
                <span className="text-lg font-black text-white">$3.50 / yr</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Only <strong>$0.05 (5 cents) per passenger seat!</strong> Covers weatherproof tamper-evident interior QR telemetry decals ($1.50) + annual webhook bandwidth ($2.00).
              </p>
              <div className="text-[10px] font-mono text-sky-300 pt-1 border-t border-slate-800">
                Turns every inter-city coach into a live speed &amp; hazard sensor.
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400">
                  UNIT 3: Accredited Newsroom Desk
                </span>
                <span className="text-lg font-black text-white">$4.00 / mo</span>
              </div>
              <p className="text-[11px] text-slate-400">
                $48/year in shared compute per community radio station (NUST FM, Skyz Metro). Subsidized 100% by B2B logistics &amp; insurance API subscribers ($150/mo).
              </p>
              <div className="text-[10px] font-mono text-amber-300 pt-1 border-t border-slate-800">
                Satisfies Pillar #1 (Low-Cost First) &amp; Pillar #5 (Independence).
              </div>
            </div>
          </div>

          {/* Interactive Judge Q&A Budget Slider */}
          <div className="rounded-xl border border-emerald-500/30 bg-slate-950 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <label className="text-xs font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  Interactive Judge Q&amp;A Budget Scaler (Test Any Grant Amount):
                </label>
                <p className="text-[11px] text-slate-400">
                  If a judge asks: &ldquo;What if we give you $500 instead of $1,400?&rdquo; — click or slide to show immediate unit allocation:
                </p>
              </div>
              <div className="flex items-center gap-2">
                {[500, 1000, 1400, 2000, 3000].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setGrantBudget(preset)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition ${
                      grantBudget === preset
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                    }`}
                  >
                    ${preset.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            <input
              type="range"
              min={300}
              max={5000}
              step={100}
              value={grantBudget}
              onChange={(e) => setGrantBudget(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
              <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5">
                <div className="text-[10px] text-slate-400 uppercase font-bold">
                  Deployment Budget
                </div>
                <div className="text-2xl font-black text-emerald-400">
                  ${grantBudget.toLocaleString()}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  0% wasted on dev salaries
                </div>
              </div>

              <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5">
                <div className="text-[10px] text-slate-400 uppercase font-bold">
                  Highway Buses Equipped
                </div>
                <div className="text-2xl font-black text-sky-400">
                  {busesEquipped} Buses
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Protects {passengersProtectedDaily.toLocaleString()} commuters/day
                </div>
              </div>

              <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5">
                <div className="text-[10px] text-slate-400 uppercase font-bold">
                  Newsroom Desks (Full Year)
                </div>
                <div className="text-2xl font-black text-amber-400">
                  {newsroomsFundedYear} Stations
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  At $48/year ($4/mo compute)
                </div>
              </div>

              <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5">
                <div className="text-[10px] text-slate-400 uppercase font-bold">
                  Zero-Rated Commuter Alerts
                </div>
                <div className="text-2xl font-black text-purple-400">
                  {whatsappIncidentCredits.toLocaleString()}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  At $0.008 per verified alert
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: The "Silent Blackspot" Investigative Journalism Dossier */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                &ldquo;Silent Blackspot&rdquo; Investigative Journalism Dossiers (Civic Accountability)
              </h2>
              <p className="text-xs text-slate-400">
                One minor fender-bender isn&apos;t national news—14 minor collisions at the same broken municipal robot in 3 weeks IS an investigative story.
              </p>
            </div>
            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-800/50 px-2.5 py-1 rounded">
              Auto-Compiled for Accredited Journalists
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold text-[10px]">
                  DOSSIER #1: MUNICIPAL ROBOT FAILURE
                </span>
                <span className="font-mono text-slate-400">14 Reports / 21 Days</span>
              </div>
              <h3 className="text-sm font-bold text-white">
                Khami Road &amp; eGampu Intersection (Bulawayo)
              </h3>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Aggregated 14 minor evening collisions and commuter near-misses linked to recurring traffic light outages between 17:30 and 20:00. Ready for Skyz Metro / Cite municipal accountability broadcast.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold text-[10px]">
                  DOSSIER #2: CORRIDOR SPEED TELEMETRY
                </span>
                <span className="font-mono text-slate-400">25 Velocity Proofs</span>
              </div>
              <h3 className="text-sm font-bold text-white">
                A5 Bulawayo–Harare Corridor (Shangani–Norton)
              </h3>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                25 Haversine-verified PSV bus speeding incidents (&gt;120 km/h) logged by passengers via interior QR codes, with 4 stationary rank sabotage attempts automatically filtered out.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold text-[10px]">
                  DOSSIER #3: UNLIT NIGHT BREAKDOWNS
                </span>
                <span className="font-mono text-slate-400">19 Pre-Crash Alerts</span>
              </div>
              <h3 className="text-sm font-bold text-white">
                Bembezi to Ntabazinduna Highway Stretch
              </h3>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                19 stationary haulage breakdowns without reflective triangles and stray livestock crossings peer-verified by highway scouts before secondary fatal crashes occurred.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

