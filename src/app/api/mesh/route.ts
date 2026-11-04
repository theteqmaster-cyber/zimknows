import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export interface BlackBoxData {
  id: string;
  code: string;
  name: string;
  route: string;
  speed: number;
  speedLimit: number;
  location: string;
  status: "Normal Cruise" | "Speeding Alert" | "Accident / Jerk" | "Breakdown in Dead Zone";
  physics: {
    accel: number; // m/s^2
    tilt: number;  // degrees
    jerk: number;  // m/s^3
  };
  passengerCount: number;
  lastPing: number;
  active: boolean;
}

export interface EmergencyPacket {
  id: string;
  sourceBoxId: string;
  boxName: string;
  type: "SHAKE_JERK" | "SPEED_VIOLATION" | "PASSENGER_ALERT" | "BREAKDOWN_DEADZONE";
  title: string;
  description: string;
  timestamp: string;
  hops: string[]; // BlackBoxes that carried this via Data Caterpillar
  deliveredToTower: boolean;
  sha256Hash: string;
}

export interface MeshState {
  boxes: Record<string, BlackBoxData>;
  emergencyPackets: EmergencyPacket[];
  lastReset: string;
}

const MESH_STATE_FILE = path.join("/tmp", "zimknows_mesh_state.json");

const INITIAL_BOXES: Record<string, BlackBoxData> = {
  "BB-01": {
    id: "BB-01",
    code: "KUD1",
    name: "Kudkwase Coach (Bus 42)",
    route: "A5 Corridor: Bulawayo → Gweru",
    speed: 78,
    speedLimit: 80,
    location: "Shangani Bypass (km 74)",
    status: "Normal Cruise",
    physics: { accel: 0.2, tilt: 1.5, jerk: 0.1 },
    passengerCount: 14,
    lastPing: Date.now(),
    active: true,
  },
  "BB-02": {
    id: "BB-02",
    code: "IAF2",
    name: "Inter-Africa Express (Coach 18)",
    route: "A5 Corridor: Gweru → Kwekwe",
    speed: 82,
    speedLimit: 80,
    location: "Battlefields Dip (km 192)",
    status: "Normal Cruise",
    physics: { accel: -0.1, tilt: -0.8, jerk: 0.0 },
    passengerCount: 22,
    lastPing: Date.now(),
    active: true,
  },
  "BB-03": {
    id: "BB-03",
    code: "ZUP3",
    name: "Zupco Highway Intercity (Bus 09)",
    route: "A5 Corridor: Kadoma → Harare",
    speed: 70,
    speedLimit: 80,
    location: "Norton Highway (km 390)",
    status: "Normal Cruise",
    physics: { accel: 0.0, tilt: 0.2, jerk: 0.0 },
    passengerCount: 31,
    lastPing: Date.now(),
    active: true,
  },
  "BB-04": {
    id: "BB-04",
    code: "HLG4",
    name: "Haulage Cross-Border Logistics",
    route: "A6 Corridor: Beitbridge → Masvingo",
    speed: 62,
    speedLimit: 80,
    location: "Mwenezi River Valley (Dead Zone)",
    status: "Normal Cruise",
    physics: { accel: 0.1, tilt: 2.1, jerk: 0.2 },
    passengerCount: 2,
    lastPing: Date.now(),
    active: true,
  },
};

function readMeshState(): MeshState {
  try {
    if (fs.existsSync(MESH_STATE_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(MESH_STATE_FILE, "utf-8"));
      if (parsed && parsed.boxes) return parsed;
    }
  } catch {}
  return {
    boxes: INITIAL_BOXES,
    emergencyPackets: [],
    lastReset: new Date().toISOString(),
  };
}

function writeMeshState(state: MeshState) {
  try {
    fs.writeFileSync(MESH_STATE_FILE, JSON.stringify(state, null, 2), "utf-8");
  } catch {}
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const boxId = searchParams.get("boxId");
  const code = searchParams.get("code");
  const state = readMeshState();

  // Active count for Caterpillar mesh
  const activeCount = Object.values(state.boxes).filter((b) => b.active).length;

  if (code) {
    const matched = Object.values(state.boxes).find(
      (b) => b.code.toUpperCase() === code.trim().toUpperCase()
    );
    if (matched) {
      return NextResponse.json({
        found: true,
        box: matched,
        activeMeshCount: activeCount,
        packets: state.emergencyPackets.filter(
          (p) => p.sourceBoxId === matched.id || p.hops.includes(matched.id)
        ),
      });
    }
    return NextResponse.json({ found: false, message: "Code not found on network" }, { status: 404 });
  }

  if (boxId && state.boxes[boxId]) {
    return NextResponse.json({
      box: state.boxes[boxId],
      activeMeshCount: activeCount,
      allBoxes: state.boxes,
      packets: state.emergencyPackets,
    });
  }

  return NextResponse.json({
    boxes: state.boxes,
    activeMeshCount: activeCount,
    emergencyPackets: state.emergencyPackets,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const state = readMeshState();

    if (body.action === "reset") {
      const resetState: MeshState = {
        boxes: INITIAL_BOXES,
        emergencyPackets: [],
        lastReset: new Date().toISOString(),
      };
      writeMeshState(resetState);
      return NextResponse.json(resetState);
    }

    if (body.action === "update_box") {
      const { boxId, speed, status, physics, passengerIncrement } = body;
      if (state.boxes[boxId]) {
        if (typeof speed === "number") state.boxes[boxId].speed = speed;
        if (status) state.boxes[boxId].status = status;
        if (physics) {
          state.boxes[boxId].physics = {
            ...state.boxes[boxId].physics,
            ...physics,
          };
        }
        if (passengerIncrement) {
          state.boxes[boxId].passengerCount += passengerIncrement;
        }
        state.boxes[boxId].lastPing = Date.now();
        state.boxes[boxId].active = true;
      }
      writeMeshState(state);
      return NextResponse.json({ ok: true, box: state.boxes[boxId] });
    }

    if (body.action === "trigger_emergency") {
      const { boxId, type, title, description } = body;
      const targetBox = state.boxes[boxId] || state.boxes["BB-01"];

      // Update box state
      targetBox.status = type === "SPEED_VIOLATION" ? "Speeding Alert" : "Accident / Jerk";

      // Caterpillar mesh simulation: hops across other blackboxes
      const activeIds = Object.keys(state.boxes).filter((id) => id !== targetBox.id);
      const hops = [targetBox.id, ...activeIds.slice(0, 2)];

      const packet: EmergencyPacket = {
        id: "PKT-" + Math.random().toString(36).substring(2, 8).toUpperCase(),
        sourceBoxId: targetBox.id,
        boxName: targetBox.name,
        type: type || "SHAKE_JERK",
        title: title || "Highway Impact / Sudden Jerk Detected",
        description:
          description ||
          `Violent vehicle motion detected on ${targetBox.name} at ${targetBox.location}. Relayed via Data Caterpillar mesh across 3 vehicles.`,
        timestamp: new Date().toLocaleTimeString("en-ZW", { hour12: false }),
        hops,
        deliveredToTower: true,
        sha256Hash:
          "zk_" +
          Array.from({ length: 16 }, () =>
            Math.floor(Math.random() * 16).toString(16)
          ).join(""),
      };

      state.emergencyPackets.unshift(packet);
      if (state.emergencyPackets.length > 20) state.emergencyPackets.pop();

      writeMeshState(state);
      return NextResponse.json({ ok: true, packet, box: targetBox });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

