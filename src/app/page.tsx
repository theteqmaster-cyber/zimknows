"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import {
  Smartphone,
  Radio,
  BarChart3,
  ShieldCheck,
  Lock,
  Cpu,
  ArrowRight,
  CheckCircle2,
  Bus,
  Users,
  FileCheck2,
  Sparkles,
} from "lucide-react";

export default function GatewayPage() {
  const router = useRouter();

  function launchWithRole(role: "citizen" | "zmc_editor" | "sponsor_readonly", target: string) {
    if (typeof window !== "undefined") {
      localStorage.setItem("zimknows_role", role);
    }
    router.push(target);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#090d16]">
      <Navbar role="zmc_editor" />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 space-y-10">
        {/* Hero Banner & Track 6 Positioning */}
        <section className="relative rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/30 p-6 md:p-8 shadow-2xl overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-500/40 px-3 py-1 text-xs font-bold text-emerald-300">
                <Sparkles className="w-3.5 h-3.5" />
                TRACK 6 SPECIAL SPONSOR CHALLENGE • ZMC–NUST HACKATHON (3–5 NOV 2026)
              </div>
              <h1 className="text-2xl md:text-4xl font-black tracking-tight text-white">
                ZIMKNOWS:{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-300">
                  Transport Data That Saves Lives
                </span>
              </h1>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                Bridging Zimbabwe&apos;s highways, ZMC-accredited radio newsrooms, and low-data commuters. Turning chaotic ChiShona &amp; IsiNdebele WhatsApp/USSD hazard reports and silent bus-speeding telemetry into mathematically cross-verified, human-approved 15-second radio bulletins.
              </p>
            </div>

            {/* Team Badge */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-4 text-xs space-y-1.5 min-w-[240px]">
              <div className="font-bold text-amber-400 uppercase tracking-wider text-[10px]">
                NUST Computer Science (Part 2.2)
              </div>
              <div className="text-white font-semibold">Team Roster:</div>
              <ul className="text-slate-300 space-y-0.5 text-[11px]">
                <li>• Mphathisi</li>
                <li>• Siyabonga</li>
                <li>• Tinevimbo</li>
                <li>• Meekness</li>
              </ul>
            </div>
          </div>

          {/* The "20-Second Receipt" Validation Strip */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3 pt-5 border-t border-slate-800/80">
            <div className="rounded-xl bg-slate-950/70 border border-slate-800/80 p-3.5">
              <div className="text-xl font-black text-emerald-400">86% of Commuters</div>
              <p className="text-xs text-slate-400 mt-0.5">
                Surveyed in Bulawayo rely on unverified WhatsApp groups for highway hazards—7 in 10 hit gridlock or secondary crashes from late/fake tips.
              </p>
            </div>
            <div className="rounded-xl bg-slate-950/70 border border-slate-800/80 p-3.5">
              <div className="text-xl font-black text-amber-400">20–35 Minutes Lost</div>
              <p className="text-xs text-slate-400 mt-0.5">
                Campus &amp; community radio desks waste up to 35 mins cross-checking a single WhatsApp crash rumour before going live on air.
              </p>
            </div>
            <div className="rounded-xl bg-slate-950/70 border border-slate-800/80 p-3.5">
              <div className="text-xl font-black text-sky-400">$0.008 / Verified Alert</div>
              <p className="text-xs text-slate-400 mt-0.5">
                Strict Low-Cost Unit Economics: 1 B2B logistics/insurance subscriber ($150/mo) permanently subsidizes 35 local community radio stations.
              </p>
            </div>
          </div>
        </section>

        {/* 1. The One-Click Role-Locked Judge Evaluation Gateway */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-emerald-400" />
                One-Click Role-Locked Evaluation Gateway
              </h2>
              <p className="text-xs text-slate-400">
                Select a role card below to launch an isolated session with strict Role-Based Access Control (RBAC).
              </p>
            </div>
            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-2.5 py-1 rounded">
              Zero Registration Friction • Strict Role Separation
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: Citizen Channel */}
            <div className="rounded-2xl border border-emerald-500/40 bg-slate-900/80 p-5 flex flex-col justify-between hover:border-emerald-400 transition shadow-lg">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-300">
                    <Smartphone className="w-4 h-4" /> CARD 1: CITIZEN &amp; BUS QR
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">No Login Required</span>
                </div>
                <h3 className="text-base font-bold text-white">
                  Low-Data Commuter &amp; Silent Bus Telemetry
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Report highway hazards via WhatsApp text/voice (ChiShona, IsiNdebele, Zim-English), dial zero-data <code>*789#</code> USSD, or scan the <strong>$3.50 Bus Speeding QR Decal</strong>.
                </p>
                <div className="rounded-lg bg-slate-950 p-2.5 border border-slate-800 text-[11px] text-slate-400 space-y-1">
                  <div>• <strong className="text-emerald-300">Layer 1 Privacy:</strong> SHA-256 phone hashing at edge</div>
                  <div>• <strong className="text-emerald-300">Bus Telemetry:</strong> Dual GPS Haversine velocity proof</div>
                  <div>• <strong className="text-emerald-300">Newsroom Access:</strong> Blocked (403 Unauthorized)</div>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <button
                  onClick={() => launchWithRole("citizen", "/report")}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-xs font-bold text-white shadow transition"
                >
                  Open Citizen WhatsApp / USSD Channel <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => launchWithRole("citizen", "/report?mode=bus")}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 text-xs font-semibold text-emerald-300 transition"
                >
                  <Bus className="w-3.5 h-3.5" /> Test Silent Speeding Bus QR Mode
                </button>
              </div>
            </div>

            {/* Card 2: Accredited Journalist Desk */}
            <div className="rounded-2xl border border-amber-500/40 bg-slate-900/80 p-5 flex flex-col justify-between hover:border-amber-400 transition shadow-lg">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-500/20 px-2.5 py-1 text-xs font-bold text-amber-300">
                    <Radio className="w-4 h-4" /> CARD 2: ZMC JOURNALIST DESK
                  </span>
                  <span className="text-[10px] font-mono text-amber-300">Pillar #4 Gatekeeper</span>
                </div>
                <h3 className="text-base font-bold text-white">
                  Human-in-the-Loop Newsroom Triage Desk
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Inspect AI-clustered incidents, verify deterministic credibility scores ($C$), scrub images with the manual blur brush, and broadcast 15-sec trilingual radio scripts.
                </p>
                <div className="rounded-lg bg-slate-950 p-2.5 border border-slate-800 text-[11px] font-mono text-slate-300 space-y-1">
                  <div>Account: <span className="text-amber-300">editor@nustfm.co.zw</span></div>
                  <div>ZMC Badge: <span className="text-emerald-400">ZMC-2026-8841 (Verified)</span></div>
                  <div>Syndication: <span className="text-slate-400">NUST FM • Skyz Metro • Star FM</span></div>
                </div>
              </div>

              <button
                onClick={() => launchWithRole("zmc_editor", "/newsroom")}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-4 py-2.5 text-xs font-bold text-slate-950 shadow transition"
              >
                Sign in as NUST FM Editor (Demo) <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Card 3: Regulator & Sponsor Firewall */}
            <div className="rounded-2xl border border-purple-500/40 bg-slate-900/80 p-5 flex flex-col justify-between hover:border-purple-400 transition shadow-lg">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-purple-500/20 px-2.5 py-1 text-xs font-bold text-purple-300">
                    <BarChart3 className="w-4 h-4" /> CARD 3: REGULATOR / SPONSOR
                  </span>
                  <span className="text-[10px] font-mono text-purple-300">Read-Only Firewall</span>
                </div>
                <h3 className="text-base font-bold text-white">
                  Editorial Firewall, Blackspots &amp; Unit Economics
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Explore anonymized corridor risk heatmaps, Silent Blackspot investigative dossiers, and our live Unit Economics Deployment Calculator ($3.50/bus).
                </p>
                <div className="rounded-lg bg-slate-950 p-2.5 border border-slate-800 text-[11px] text-slate-400 space-y-1">
                  <div>• <strong className="text-purple-300">Pillar #5 Firewall:</strong> Zero edit/delete buttons in DOM</div>
                  <div>• <strong className="text-purple-300">Anti-Bribe Ledger:</strong> SHA-256 append-only hash chain</div>
                  <div>• <strong className="text-purple-300">Unit Math:</strong> 1 B2B Fleet = 35 Free Newsrooms</div>
                </div>
              </div>

              <button
                onClick={() => launchWithRole("sponsor_readonly", "/analytics")}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-500 px-4 py-2.5 text-xs font-bold text-white shadow transition"
              >
                Sign in as TSCZ / B2B Sponsor Viewer <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 2. The 3-Stage Hybrid AI & Deterministic Credibility Architecture */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-amber-400" />
                3-Stage Hybrid AI &amp; Deterministic Math Architecture
              </h2>
              <p className="text-xs text-slate-400">
                Why we never let an LLM guess if a crash is real or expose Zimbabwean citizens&apos; phone numbers to foreign servers.
              </p>
            </div>
            <span className="text-xs font-mono bg-slate-950 border border-slate-800 px-3 py-1 rounded text-amber-300">
              C = min(100, (w₁·N_cluster + w₂·R_trust + w₃·M_evidence) · e^(-λΔt))
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
              <div className="text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
                Layer 1: Local Edge Scrubbing (0ms, On-Premise)
              </div>
              <p className="text-slate-300">
                Deterministic Regex + SHA-256 hashes phone numbers (<code>+26377... → usr_9f8a...</code>), strips National IDs &amp; EXIF metadata, and runs YOLOv8/Gaussian bounding-box blurring on license plates &amp; trauma before storage.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
              <div className="text-amber-400 font-bold uppercase tracking-wider text-[11px]">
                Layer 2: Open-Weight Geo-RAG (Zero API Lock-In)
              </div>
              <p className="text-slate-300">
                Pairs Open-Weight inference with our curated <strong>Zimbabwean Slang &amp; Corridor Gazetteer</strong> (mapping <em>PaRenkini, KuGodini, Shangani Bridge, eGampu, Mbudzi</em> to exact GPS coordinates) and generates 15s trilingual radio scripts.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
              <div className="text-sky-400 font-bold uppercase tracking-wider text-[11px]">
                Layer 3: Deterministic Haversine &amp; Velocity Math
              </div>
              <p className="text-slate-300">
                Computes spatial-temporal consensus (<code>N_cluster</code> within 1.5 km), reporter reputation (<code>R_trust</code>), Open-Meteo rain cross-checks, and Haversine ground velocity (<code>v = Δd / Δt</code>) to block stationary rival bus tout sabotage.
              </p>
            </div>
          </div>
        </section>

        {/* 3. The 7-Point ZMC Declaration Compliance Matrix */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            7-Point ZMC Hackathon Declaration Matrix
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {[
              {
                pillar: "1. Low-Cost First",
                desc: "Free OpenStreetMap/vector corridors + zero-cost local edge scrubbing. Processing 1 alert costs $0.008; serving a newsroom desk costs $4/mo.",
              },
              {
                pillar: "2. Low-Data & Low-Bandwidth",
                desc: "Zero-install WhatsApp text/voice + *789# USSD ingestion. Public receives text/audio only (never heavy accident photos). 2G Lite toggle for newsrooms.",
              },
              {
                pillar: "3. Local Context",
                desc: "Parses ChiShona, IsiNdebele & Zim-English slang (PaRenkini, eGampu, Shangani) via local Geo-RAG Gazetteer + EcoCash/InnBucks B2B billing.",
              },
              {
                pillar: "4. Human-in-the-Loop",
                desc: "AI never auto-publishes. It clusters, translates, and scores credibility (C), then waits at an Accredited Editor Approval Gate.",
              },
              {
                pillar: "5. Editorial Independence",
                desc: "Simultaneous Multi-Desk Fan-Out + SHA-256 Immutable Audit Ledger makes corporate cover-ups (the 'Simbisa bribe' scenario) mathematically impossible.",
              },
              {
                pillar: "6. Privacy & Security",
                desc: "SHA-256 phone hashing, EXIF stripping, YOLOv8 license plate & dignity blurring + Default Silhouette (<85% confidence) + Manual Editor Brush.",
              },
              {
                pillar: "7. Accessibility",
                desc: "5-second voice-note reporting for commuters who cannot type + instant 15-second English, ChiShona & IsiNdebele audio bulletins.",
              },
              {
                pillar: "Track 6 Sponsor Bridge",
                desc: "Connects Mobility (Commuters & PSV Buses) → Credible Data (4-Gate Truth Filter) → Media (Radio Scripts) → Civic Value (Blackspot Dossiers).",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-800 bg-slate-950 p-3.5 space-y-1.5"
              >
                <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  {item.pillar}
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
