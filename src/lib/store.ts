import crypto from "crypto";
import fs from "fs";
import path from "path";
import { INITIAL_AUDIT_LEDGER, INITIAL_SEED_INCIDENTS } from "./seed-data";
import { AuditLedgerBlock, IncidentReport } from "./types";

interface ZimknowsState {
  incidents: IncidentReport[];
  auditLedger: AuditLedgerBlock[];
  bribeTamperAlert: {
    active: boolean;
    attemptedAt?: string;
    targetIncidentId?: string;
    detectedByDesks?: string[];
  };
}

const STATE_FILE = path.join("/tmp", "zimknows_hackathon_state_2026.json");

function getInitialState(): ZimknowsState {
  return {
    incidents: JSON.parse(JSON.stringify(INITIAL_SEED_INCIDENTS)),
    auditLedger: JSON.parse(JSON.stringify(INITIAL_AUDIT_LEDGER)),
    bribeTamperAlert: { active: false },
  };
}

export function loadState(): ZimknowsState {
  try {
    if (fs.existsSync(STATE_FILE)) {
      const raw = fs.readFileSync(STATE_FILE, "utf-8");
      return JSON.parse(raw) as ZimknowsState;
    }
  } catch {
    // Fallback to initial state
  }
  const initial = getInitialState();
  saveState(initial);
  return initial;
}

export function saveState(state: ZimknowsState): void {
  try {
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), "utf-8");
  } catch {
    // Ignore write errors in read-only environments
  }
}

export function resetStateToCleanDemo(): ZimknowsState {
  const clean = getInitialState();
  saveState(clean);
  return clean;
}

export function appendIncident(incident: IncidentReport): ZimknowsState {
  const state = loadState();
  state.incidents = [incident, ...state.incidents];
  saveState(state);
  return state;
}

export function approveIncidentByEditor(params: {
  incidentId: string;
  editorEmail: string;
  zmcBadgeId: string;
  customScripts?: IncidentReport["scripts"];
  manualRedactionBoxes?: Array<{ x: number; y: number; w: number; h: number }>;
}): { state: ZimknowsState; updated?: IncidentReport; newBlock?: AuditLedgerBlock } {
  const state = loadState();
  const idx = state.incidents.findIndex((i) => i.id === params.incidentId);
  if (idx === -1) return { state };

  const target = state.incidents[idx];
  const syndicatedDesks = ["NUST FM 103.5", "Skyz Metro FM", "Star FM", "ZBC Classic 263"];
  const prevBlock = state.auditLedger[state.auditLedger.length - 1];
  const prevHash = prevBlock ? prevBlock.blockHash : "0000000000000000";

  const timestamp = new Date().toISOString();
  const payloadToHash = `${prevHash}|${target.id}|${target.corridor}|${params.editorEmail}|${params.zmcBadgeId}|${timestamp}`;
  const blockHash =
    "blk_" + crypto.createHash("sha256").update(payloadToHash).digest("hex").slice(0, 16);

  const newBlock: AuditLedgerBlock = {
    blockIndex: state.auditLedger.length + 1,
    timestamp,
    incidentId: target.id,
    corridor: target.corridor,
    hazardSummary: `${target.hazardType} at ${target.landmarkName}`,
    approvedByEditor: params.editorEmail,
    zmcBadgeId: params.zmcBadgeId,
    syndicatedDesks,
    prevHash,
    blockHash,
  };

  target.status = "VERIFIED_BROADCAST";
  target.updatedAt = timestamp;
  target.approvedBy = params.editorEmail;
  target.zmcBadgeId = params.zmcBadgeId;
  target.syndicatedTo = syndicatedDesks;
  target.auditHash = blockHash;
  if (params.customScripts) {
    target.scripts = params.customScripts;
  }
  if (params.manualRedactionBoxes) {
    target.manualRedactionBoxes = params.manualRedactionBoxes;
  }

  state.incidents[idx] = target;
  state.auditLedger.push(newBlock);
  saveState(state);

  return { state, updated: target, newBlock };
}

export function recordPeerVote(incidentId: string, vote: "confirm" | "deny"): ZimknowsState {
  const state = loadState();
  const idx = state.incidents.findIndex((i) => i.id === incidentId);
  if (idx !== -1) {
    if (vote === "confirm") {
      state.incidents[idx].peerConfirmations += 1;
      state.incidents[idx].credibility.score = Math.min(
        98,
        state.incidents[idx].credibility.score + 3
      );
    } else {
      state.incidents[idx].peerDenials += 1;
    }
    saveState(state);
  }
  return state;
}

export function triggerSimulatedBribeDeleteAttempt(incidentId: string): ZimknowsState {
  const state = loadState();
  state.bribeTamperAlert = {
    active: true,
    attemptedAt: new Date().toISOString(),
    targetIncidentId: incidentId,
    detectedByDesks: [
      "NUST FM 103.5 (Hash Mismatch Alert)",
      "Skyz Metro FM (Mirror Intact)",
      "Star FM (Mirror Intact)",
      "ZMC Audit Node (Tamper Blocked)",
    ],
  };
  saveState(state);
  return state;
}

