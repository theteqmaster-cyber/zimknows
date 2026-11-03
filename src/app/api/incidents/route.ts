import { NextRequest, NextResponse } from "next/server";
import { runLayer2AiTriage } from "@/lib/ai-triage";
import {
  computeDeterministicCredibility,
  verifyBusVelocityTelemetry,
} from "@/lib/credibility-math";
import { matchLandmarkFromText, ZIMBABWE_GAZETTEER } from "@/lib/gazetteer";
import { runLayer1PrivacyScrub } from "@/lib/privacy-scrubber";
import { appendIncident, loadState } from "@/lib/store";
import { IncidentReport, InputChannel } from "@/lib/types";

export async function GET() {
  const state = loadState();
  return NextResponse.json({
    ...state,
    gazetteer: ZIMBABWE_GAZETTEER,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const state = loadState();
    const nowIso = new Date().toISOString();
    const id = `ZK-2026-${Math.floor(903 + Math.random() * 90)}`;

    // Branch 1: In-Transit Speeding Bus Telemetry QR Submission
    if (body.mode === "bus_telemetry") {
      const fleetCorridor = body.fleetCorridor || "A5 Bulawayo–Harare Highway Corridor";
      const seatQrId = body.seatQrId || "ZK-BUS-104-SEAT22";
      const ping1Lat = Number(body.ping1Lat ?? -19.7768);
      const ping1Lng = Number(body.ping1Lng ?? 29.3642);
      const ping2Lat = Number(body.ping2Lat ?? -19.7612);
      const ping2Lng = Number(body.ping2Lng ?? 29.3765);
      const deltaSeconds = Number(body.deltaSeconds ?? 60);

      const telemetry = verifyBusVelocityTelemetry({
        fleetCorridor,
        seatQrId,
        ping1Lat,
        ping1Lng,
        ping2Lat,
        ping2Lng,
        deltaSeconds,
        legalLimitKmh: 100,
      });

      const privacy = runLayer1PrivacyScrub(
        body.rawText || `Silent Passenger QR Telemetry Ping (${seatQrId})`,
        body.senderPhone || "+263 778 412 901",
        false
      );

      const isSabotage = telemetry.sabotageRejected;
      const newIncident: IncidentReport = {
        id,
        createdAt: nowIso,
        updatedAt: nowIso,
        channel: "BUS_QR_TELEMETRY",
        rawText:
          body.rawText ||
          `Silent Passenger QR Telemetry Ping from ${seatQrId} along ${fleetCorridor}`,
        detectedLanguage: "Zim-English",
        englishTranslation: telemetry.verdictSummary,
        hazardType: "PSV Speeding Telemetry (>100 km/h)",
        severity: isSabotage
          ? "LOW"
          : telemetry.calculatedVelocityKmh > 100
          ? "CRITICAL"
          : "MEDIUM",
        tier: "IN_TRANSIT_TELEMETRY",
        status: isSabotage ? "SABOTAGE_BLOCKED" : "PENDING_EDITOR",
        corridor: fleetCorridor,
        landmarkName: isSabotage
          ? "Renkini Long-Distance Bus Terminus"
          : "Shangani River Bridge (Byo–Harare Hwy)",
        city: isSabotage ? "Bulawayo" : "Midlands/Highway",
        lat: ping2Lat,
        lng: ping2Lng,
        privacy,
        credibility: {
          score: isSabotage ? 0 : 95,
          nCluster: isSabotage ? 1 : 2,
          w1: 15,
          rTrust: isSabotage ? 0.3 : 1.0,
          reporterBadge: isSabotage ? "Flagged Account" : "Trusted Commuter",
          w2: 22,
          mEvidence: isSabotage ? 0.0 : 1.2,
          w3: 24,
          timeDecayFactor: 1.0,
          deltaMinutes: 1,
          weatherVerified: !isSabotage,
          weatherNote: telemetry.verdictSummary,
          gazetteerMatched: true,
          landmarkName: isSabotage
            ? "Renkini Long-Distance Bus Terminus"
            : "Shangani River Bridge (Byo–Harare Hwy)",
          isGibberishOrTroll: false,
        },
        scripts: {
          en: isSabotage
            ? "Blocked by Anti-Sabotage Velocity Filter — Stationary reporter."
            : `[CORRIDOR TELEMETRY ALERT — 12s]: High-speed public service vehicle telemetry alert logged along ${fleetCorridor} at ${telemetry.calculatedVelocityKmh} km/h. ZRP Highway Patrol & Fleet Control notified.`,
          sn: isSabotage
            ? "Chiziviso chakarambwa — manyepo."
            : `[CHIZIVISO CHEBHAZI — 12s]: Bhazi raonekwa richimhanya ${telemetry.calculatedVelocityKmh} km/h mumugwagwa we${fleetCorridor}. Mapurisa aziviswa.`,
          nd: isSabotage
            ? "Umbiko uvinjiwe."
            : `[ISIXWAYISO SEBHASI — 12s]: Ibhasi libanjwe ligijima nge${telemetry.calculatedVelocityKmh} km/h ku${fleetCorridor}. Amapholisa sebazisiwe.`,
          durationSeconds: isSabotage ? 0 : 12,
        },
        peerConfirmations: isSabotage ? 0 : 3,
        peerDenials: isSabotage ? 2 : 0,
        hasAttachedPhoto: false,
        telemetry,
      };

      const nextState = appendIncident(newIncident);
      return NextResponse.json({ incident: newIncident, state: nextState });
    }

    // Branch 2: Standard Citizen Input (WhatsApp Text, Voice, Image, or USSD *789#)
    const rawText: string = body.rawText || "";
    const senderPhone: string = body.senderPhone || "+263 774 819 289";
    const channel: InputChannel = body.channel || "WHATSAPP_TEXT";
    const hasPhoto: boolean = Boolean(body.hasPhoto);
    const photoSceneType = body.photoSceneType || "shangani_lorry";
    const reporterType = body.reporterType || "scout";

    // Layer 1: Local Edge Privacy Scrubbing
    const privacy = runLayer1PrivacyScrub(rawText, senderPhone, hasPhoto, photoSceneType);

    // Gazetteer Lookup
    const landmark = matchLandmarkFromText(rawText);

    // Layer 2: Open-Weight / Deterministic Trilingual AI Triage
    const triage = await runLayer2AiTriage(privacy.scrubbedText, landmark);

    // Layer 3: Deterministic Credibility Formula
    const credibility = computeDeterministicCredibility({
      rawText: privacy.scrubbedText,
      landmark,
      existingReports: state.incidents,
      reporterType,
      hasPhoto,
      isVoice: channel === "WHATSAPP_VOICE",
      deltaMinutes: 1,
      claimsFlooding: triage.claimsFlooding,
    });

    const isQuarantined = credibility.isGibberishOrTroll || triage.tier === "QUARANTINED_SPAM";

    const newIncident: IncidentReport = {
      id,
      createdAt: nowIso,
      updatedAt: nowIso,
      channel,
      rawText,
      detectedLanguage: triage.detectedLanguage,
      englishTranslation: triage.englishTranslation,
      hazardType: triage.hazardType,
      severity: triage.severity,
      tier: triage.tier,
      status: isQuarantined ? "QUARANTINED_SPAM" : "PENDING_EDITOR",
      corridor: isQuarantined ? "Unverified Corridor" : landmark.corridor,
      landmarkName: isQuarantined ? "Unverified Location" : landmark.canonicalName,
      city: landmark.city,
      lat: landmark.lat,
      lng: landmark.lng,
      privacy,
      credibility,
      scripts: triage.scripts,
      peerConfirmations: isQuarantined ? 0 : 2,
      peerDenials: 0,
      hasAttachedPhoto: hasPhoto,
      photoSceneType: hasPhoto ? photoSceneType : undefined,
      manualRedactionBoxes: [],
    };

    const nextState = appendIncident(newIncident);
    return NextResponse.json({ incident: newIncident, state: nextState });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to process incident triage", details: String(err) },
      { status: 500 }
    );
  }
}

