import { NextRequest, NextResponse } from "next/server";
import {
  approveIncidentByEditor,
  recordPeerVote,
  triggerSimulatedBribeDeleteAttempt,
} from "@/lib/store";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (body.action === "peer_vote") {
      const state = recordPeerVote(body.incidentId, body.vote === "deny" ? "deny" : "confirm");
      return NextResponse.json({ state });
    }

    if (body.action === "simulate_bribe") {
      const state = triggerSimulatedBribeDeleteAttempt(body.incidentId || "ZK-2026-898");
      return NextResponse.json({
        state,
        message:
          "CRYPTOGRAPHIC TAMPER ALERT: Attempted deletion blocked by Multi-Desk Syndication & SHA-256 Audit Chain!",
      });
    }

    const result = approveIncidentByEditor({
      incidentId: body.incidentId,
      editorEmail: body.editorEmail || "editor@nustfm.co.zw",
      zmcBadgeId: body.zmcBadgeId || "ZMC-2026-8841",
      customScripts: body.customScripts,
      manualRedactionBoxes: body.manualRedactionBoxes,
    });

    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to process approval action", details: String(err) },
      { status: 500 }
    );
  }
}

