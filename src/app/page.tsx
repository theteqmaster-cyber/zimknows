"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Shield, 
  Radio, 
  AlertTriangle, 
  Phone, 
  Compass, 
  Activity, 
  ArrowRight, 
  Users, 
  Lock, 
  TrendingUp, 
  CheckCircle2, 
  Wifi, 
  Car, 
  Server,
  HeartPulse
} from "lucide-react";

export default function ZimknowsPublicHome() {
  const [meshCount, setMeshCount] = useState<number>(4);
  const [recentPackets, setRecentPackets] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/mesh")
      .then((res) => res.json())
      .then((data) => {
        if (data.activeMeshCount) setMeshCount(data.activeMeshCount);
        if (data.emergencyPackets) setRecentPackets(data.emergencyPackets.slice(0, 3));
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-white">
      
      {/* Top Banner: ZMC Hackathon 2026 Declaration */}
      <div className="bg-emerald-950/70 border-b border-emerald-500/20 px-4 py-2 text-center text-xs font-mono text-emerald-300 flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>ZMC–NUST Media Innovation Hackathon 2026 • Track 6: Mobility & Road Safety</span>
      </div>

      {/* Navigation */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur sticky top-0 z-30 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 p-0.5 shadow-md">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-mono font-black text-emerald-400 text-lg">
                ZK
              </div>
            </div>
            <div>
              <div className="font-extrabold text-base tracking-tight text-white flex items-center gap-2">
                ZIMKNOWS
                <span className="text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                  v2.0
                </span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono hidden sm:block">
                National Road Intelligence & Offline Data Caterpillar
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 text-xs font-medium">
            <Link
              href="/passenger"
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition flex items-center gap-1.5 shadow-md shadow-emerald-950/50"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Passenger Portal</span>
            </Link>
            <Link
              href="/driver"
              className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-xl transition flex items-center gap-1.5"
            >
              <Car className="w-3.5 h-3.5 text-emerald-400" />
              <span>Driver BlackBox</span>
            </Link>
            <Link
              href="/admin"
              className="p-2 text-slate-400 hover:text-slate-200 transition"
              title="Admin Portal"
            >
              <Lock className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 py-16 text-center max-w-4xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950/60 border border-emerald-500/30 rounded-full text-xs font-mono text-emerald-300">
          <Radio className="w-3.5 h-3.5" />
          <span>The Offline Data Caterpillar for Zimbabwean Roads</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
          Our Road is Dark. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
            Zimknows Knows The Road.
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Foreign GPS maps know the city streets. <strong className="text-white">Zimknows knows the national highway</strong>. 
          Connecting driver blackboxes, passenger journey shields, and community radio newsrooms across telecom dead zones.
        </p>

        {/* 3 Main Portal Launch Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 text-left">
          
          {/* 1. Passenger Portal */}
          <Link
            href="/passenger"
            className="group p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-900/60 border border-slate-800 hover:border-emerald-500 transition duration-300 flex flex-col justify-between space-y-4 shadow-xl"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition">
                <Users className="w-6 h-6" />
              </div>
              <h2 className="text-base font-bold text-white group-hover:text-emerald-400 transition">
                Passenger Portal
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Scan your bus code with zero mobile data. Track vehicle speed, answer <em>“How safe am I?”</em>, and access 1-tap emergency hotlines.
              </p>
            </div>
            <div className="text-xs font-mono text-emerald-400 flex items-center gap-1 font-semibold">
              <span>Launch Passenger Shield</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </div>
          </Link>

          {/* 2. Driver BlackBox */}
          <Link
            href="/driver"
            className="group p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-900/60 border border-slate-800 hover:border-emerald-500 transition duration-300 flex flex-col justify-between space-y-4 shadow-xl"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-110 transition">
                <Car className="w-6 h-6" />
              </div>
              <h2 className="text-base font-bold text-white group-hover:text-emerald-400 transition">
                Driver BlackBox
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Cockpit HUD with audible speed limit alerts, vehicle physics sensors, and the peer-to-peer Data Caterpillar V2V mesh.
              </p>
            </div>
            <div className="text-xs font-mono text-emerald-400 flex items-center gap-1 font-semibold">
              <span>Launch Driver HUD</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </div>
          </Link>

          {/* 3. Admin & Values */}
          <Link
            href="/admin"
            className="group p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-900/60 border border-slate-800 hover:border-emerald-500 transition duration-300 flex flex-col justify-between space-y-4 shadow-xl"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-110 transition">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-base font-bold text-white group-hover:text-emerald-400 transition">
                Admin & Values
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Digital sovereignty pledge: We do not sell commuter data. ZMC editorial charter compliance and network health monitor.
              </p>
            </div>
            <div className="text-xs font-mono text-emerald-400 flex items-center gap-1 font-semibold">
              <span>View Mission & Values</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </div>
          </Link>

        </div>
      </section>

      {/* Official Road Safety Reality (ZIMSTAT & ZRP STMS) */}
      <section className="px-6 py-12 bg-slate-900/40 border-y border-slate-800/80">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-white">Why Zimbabwe Needs Zimknows Now More Than Ever</h2>
            <p className="text-xs text-slate-400 max-w-xl mx-auto font-mono">
              Official data from ZIMSTAT, VID, and the November 2026 ZRP Smart Traffic rollout
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl text-center space-y-1">
              <div className="text-3xl font-extrabold text-red-400 font-mono">142</div>
              <div className="text-xs font-bold text-slate-200">Crashes Every Day</div>
              <div className="text-[10px] text-slate-400 leading-normal">
                12,808 accidents reported in Q1 2025 alone (ZIMSTAT).
              </div>
            </div>

            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl text-center space-y-1">
              <div className="text-3xl font-extrabold text-amber-400 font-mono">1,014</div>
              <div className="text-xs font-bold text-slate-200">Deaths in 6 Months</div>
              <div className="text-[10px] text-slate-400 leading-normal">
                More than 5 fatalities every single day on national roads.
              </div>
            </div>

            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl text-center space-y-1">
              <div className="text-3xl font-extrabold text-blue-400 font-mono">35.5%</div>
              <div className="text-xs font-bold text-slate-200">Driver Pass Rate</div>
              <div className="text-[10px] text-slate-400 leading-normal">
                VID Bulawayo competency pass rate. Over 60% fail nationwide.
              </div>
            </div>

            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl text-center space-y-1">
              <div className="text-3xl font-extrabold text-emerald-400 font-mono">20 Spots</div>
              <div className="text-xs font-bold text-slate-200">ZRP STMS Harare</div>
              <div className="text-[10px] text-slate-400 leading-normal">
                Fixed CCTV covers Harare CBD—Zimknows protects the 440km highway void.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Data Caterpillar Innovation */}
      <section className="px-6 py-16 max-w-5xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 uppercase tracking-widest font-semibold">
            <span>🐛 The Core Breakthrough</span>
          </div>
          <h2 className="text-3xl font-black text-white">How The Data Caterpillar Works</h2>
          <p className="text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
            POTRAZ reports confirm extensive rural highway cellular dead zones. Zimknows communicates without internet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold font-mono">
              1
            </div>
            <h3 className="text-sm font-bold text-white">Breakdown in a Dead Zone</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              When a bus experiences a mechanical failure or sudden collision in a telecom dead zone, the Driver BlackBox logs an encrypted distress packet locally.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center font-bold font-mono">
              2
            </div>
            <h3 className="text-sm font-bold text-white">The Peer-to-Peer Hop</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Another vehicle passing within local Wi-Fi / radio range automatically picks up the distress packet in milliseconds—no user action required. Pure convenience.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold font-mono">
              3
            </div>
            <h3 className="text-sm font-bold text-white">Delivered to Tower & Desk</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              As the moving vehicle enters cellular range or passes a tollgate, the packet uploads automatically to police and ZMC community radio newsrooms.
            </p>
          </div>
        </div>
      </section>

      {/* Trending Corridor Hazards & Emergency Hotlines */}
      <section className="px-6 py-12 bg-slate-900/40 border-t border-slate-800/80">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Trending Wire */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                Live Highway Trending Feed
              </h3>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30">
                Verified Reports
              </span>
            </div>

            <div className="space-y-3">
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-300">Unlit Broken Truck • Shangani Bridge (A5)</span>
                  <span className="text-[10px] font-mono text-slate-400">14m ago</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Stationary haulage vehicle blocking northbound lane. Police informed via Data Caterpillar relay. Reduce speed.
                </p>
              </div>

              <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-300">Gweru Bypass Reopened • Clear Flow</span>
                  <span className="text-[10px] font-mono text-slate-400">38m ago</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Morning roadworks completed. Normal speed limits restored along the dual-carriage segment.
                </p>
              </div>
            </div>
          </div>

          {/* Emergency Directory */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-red-400" />
                Official Emergency Directory
              </h3>
              <span className="text-[10px] font-mono text-slate-400">24/7 Hotlines</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                <div className="font-bold text-white">ZRP National Traffic</div>
                <div className="text-emerald-400 font-mono font-bold">995 / 0242 703613</div>
                <div className="text-[10px] text-slate-400">Police General HQ</div>
              </div>

              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                <div className="font-bold text-white">National Ambulance</div>
                <div className="text-red-400 font-mono font-bold">999 / 112</div>
                <div className="text-[10px] text-slate-400">Medical Emergency</div>
              </div>

              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                <div className="font-bold text-white">TSCZ Safety Desk</div>
                <div className="text-amber-400 font-mono font-bold">0800 4220</div>
                <div className="text-[10px] text-slate-400">Traffic Safety Council</div>
              </div>

              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                <div className="font-bold text-white">ZINARA Road Help</div>
                <div className="text-blue-400 font-mono font-bold">0800 4227</div>
                <div className="text-[10px] text-slate-400">Tollgate & Highway Care</div>
              </div>
            </div>

            {/* Non-intrusive sponsor notice */}
            <div className="p-3 bg-slate-950 border border-slate-800/80 rounded-xl text-center">
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">Public Service Partner</span>
              <div className="text-xs font-bold text-slate-300 mt-0.5">
                Zimbabwe Media Commission (ZMC) & NUST Computer Science
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/80 px-6 py-8 text-center text-xs text-slate-500 font-mono space-y-2">
        <div>
          ZIMKNOWS • Track 6: Mobility & Road Safety • ZMC-NUST Hackathon (Nov 3–5, 2026)
        </div>
        <div className="text-[11px] text-slate-500">
          <a href="https://mphathisi.com" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-emerald-400 underline underline-offset-2">
            Mphathisi Ndlovu
          </a>{" "}
          • Siyabonga • Tinevimbo • Meekness (NUST CS Part 2.2) •{" "}
          <a href="https://idevmight29k.vercel.app" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-emerald-400 underline underline-offset-2">
            iDevMight29K (M.P.A.S)
          </a>{" "}
          •{" "}
          <a href="https://github.com/theteqmaster-cyber/zimknows" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-emerald-400 underline underline-offset-2">
            GitHub
          </a>
        </div>
      </footer>

    </div>
  );
}
