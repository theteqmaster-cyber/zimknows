import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export interface PresenterState {
  step: number; // 0: Idle/Cruise, 1: Speeding (118 km/h), 2: Passenger Flags Speed, 3: Hazard / Shockwave Brake, 4: Mesh Hop & Radio Bulletin
  speed: number;
  statusText: string;
  hazardText?: string;
  shockwaveActive: boolean;
  passengerFlagged: boolean;
  radioBroadcastActive: boolean;
  timestamp: string;
}

const PRESENTER_STATE_FILE = path.join("/tmp", "zimknows_presenter_state.json");

const DEFAULT_STATE: PresenterState = {
  step: 0,
  speed: 78,
  statusText: "Normal Highway Cruise — A5 Shangani Corridor (Mesh Linked: 3 Vehicles)",
  shockwaveActive: false,
  passengerFlagged: false,
  radioBroadcastActive: false,
  timestamp: new Date().toISOString(),
};

function readState(): PresenterState {
  try {
    if (fs.existsSync(PRESENTER_STATE_FILE)) {
      return JSON.parse(fs.readFileSync(PRESENTER_STATE_FILE, "utf-8"));
    }
  } catch {}
  return DEFAULT_STATE;
}

function writeState(state: PresenterState) {
  try {
    fs.writeFileSync(PRESENTER_STATE_FILE, JSON.stringify(state, null, 2), "utf-8");
  } catch {}
}

export async function GET() {
  return NextResponse.json(readState());
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const current = readState();

    if (body.action === "reset") {
      writeState(DEFAULT_STATE);
      return NextResponse.json(DEFAULT_STATE);
    }

    const step = Number(body.step ?? current.step);
    let nextState: PresenterState;

    switch (step) {
      case 0:
        nextState = {
          step: 0,
          speed: 78,
          statusText: "Normal Highway Cruise — A5 Shangani Corridor (Mesh Linked: 3 Vehicles)",
          shockwaveActive: false,
          passengerFlagged: false,
          radioBroadcastActive: false,
          timestamp: new Date().toISOString(),
        };
        break;
      case 1:
        nextState = {
          step: 1,
          speed: 118,
          statusText: "⚠️ DANGEROUS SPEED DETECTED: +38 km/h above statutory 80 km/h PSV limit!",
          shockwaveActive: false,
          passengerFlagged: false,
          radioBroadcastActive: false,
          timestamp: new Date().toISOString(),
        };
        break;
      case 2:
        nextState = {
          step: 2,
          speed: 118,
          statusText: "🚨 PASSENGER FLAG VERIFIED: Blackbox telemetry matches passenger report. Hashed alert queued to ZRP roadblock.",
          shockwaveActive: false,
          passengerFlagged: true,
          radioBroadcastActive: false,
          timestamp: new Date().toISOString(),
        };
        break;
      case 3:
        nextState = {
          step: 3,
          speed: 34,
          statusText: "💥 SHOCKWAVE ALERT: Emergency deceleration jerk (-18.4 m/s³) detected 1.1km ahead!",
          hazardText: "Unlit Haulage Truck blocking left lane on Shangani Bridge approach.",
          shockwaveActive: true,
          passengerFlagged: true,
          radioBroadcastActive: false,
          timestamp: new Date().toISOString(),
        };
        break;
      case 4:
        nextState = {
          step: 4,
          speed: 0,
          statusText: "📻 LIVE STUDIO BROADCAST: Mesh packet exited dead zone to tower. Radio stations broadcasting live.",
          hazardText: "Single-lane traffic clearance underway at Shangani River Bridge.",
          shockwaveActive: true,
          passengerFlagged: true,
          radioBroadcastActive: true,
          timestamp: new Date().toISOString(),
        };
        break;
      default:
        nextState = { ...current, ...body, timestamp: new Date().toISOString() };
    }

    writeState(nextState);
    return NextResponse.json(nextState);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

