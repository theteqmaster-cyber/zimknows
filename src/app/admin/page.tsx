"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Shield, Lock, Radio, Database, CheckCircle2, Server } from "lucide-react";

export default function AdminPortalPage() {
  const [meshCount, setMeshCount] = useState<number>(4);
  const [packetCount, setPacketCount] = useState<number>(0);

  useEffect(() => {
    fetch("/api/mesh")
      .then((res) => res.json())
      .then((data) => {
        setMeshCount(data.activeMeshCount || 4);
        setPacketCount(data.emergencyPackets?.length || 0);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-emerald-500 selection:text-white">
      {/* Top Navbar */}
      <header className="p-4 border-b border-slate-800/80 bg-slate-950/60 backdrop-blur sticky top-0 z-30">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs text-slate-400 hover:text-emerald-400 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Public Site</span>
          </Link>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono bg-slate-900 px-2.5 py-1 rounded-full border border-slate-800">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Admin Gateway (Read-Only Preview)</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-3xl mx-auto px-6 py-12 text-center space-y-8 flex-1 flex flex-col justify-center">
        
        {/* Zimknows Official Logo */}
        <div className="space-y-4">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-emerald-600 to-teal-400 p-0.5 mx-auto shadow-2xl shadow-emerald-950/60">
            <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center">
              <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 font-mono">
                ZK
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              ZIMKNOWS
            </h1>
            <p className="text-sm font-mono text-emerald-400">
              National Transport Intelligence & Road Safety Grid
            </p>
          </div>
        </div>

        {/* Mission & Core Values Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 text-left space-y-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl"></div>

          <div>
            <h2 className="text-xs uppercase tracking-widest text-emerald-400 font-bold mb-2 font-mono">
              Our National Mission
            </h2>
            <p className="text-slate-200 text-base leading-relaxed">
              To eliminate road highway blindspots across Zimbabwe by uniting decentralized vehicle flight recorders, passenger empowerment, and community media newsrooms—ensuring that every commuter arrives alive regardless of cellular network dead zones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-800">
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Digital Sovereignty
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                We do not sell commuter data. All passenger flags are cryptographically hashed and owned nationally.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <Radio className="w-4 h-4 text-emerald-400" />
                The Data Caterpillar
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Offline-first peer-to-peer V2V mesh ensuring life-saving packets hop through telecom dead zones.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-emerald-400" />
                Mutual Protection
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Empowering passengers with a verified voice while shielding professional drivers against false blame.
              </p>
            </div>
          </div>

          {/* Network Health Summary */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs font-mono text-slate-400 gap-2">
            <div className="flex items-center gap-2">
              <Server className="w-3.5 h-3.5 text-emerald-400" />
              <span>Mesh Status: <strong className="text-white">{meshCount} BlackBoxes Active</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-blue-400" />
              <span>Cryptographic Packets Logged: <strong className="text-white">{packetCount}</strong></span>
            </div>
          </div>
        </div>

        {/* Back Links to Primary Portals */}
        <div className="flex justify-center gap-4 text-xs font-medium">
          <Link
            href="/passenger"
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-slate-700 rounded-xl transition"
          >
            Launch Passenger Portal →
          </Link>
          <Link
            href="/driver"
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition shadow-md shadow-emerald-950/40"
          >
            Launch Driver BlackBox →
          </Link>
        </div>

      </main>

      {/* Footer */}
      <footer className="p-4 border-t border-slate-800/80 text-center text-xs text-slate-500 font-mono">
        ZMC–NUST Media Innovation Hackathon 2026 • Track 6: Mobility & Road Safety
      </footer>
    </div>
  );
}

