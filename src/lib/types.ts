export type UserRole = "citizen" | "zmc_editor" | "sponsor_readonly";

export type HazardTier =
  | "TIER_1_CRITICAL"
  | "TIER_2_MICRO_HAZARD"
  | "IN_TRANSIT_TELEMETRY"
  | "QUARANTINED_SPAM";

export type VerificationStatus =
  | "PENDING_EDITOR"
  | "VERIFIED_BROADCAST"
  | "PEER_VERIFYING"
  | "QUARANTINED_SPAM"
  | "SABOTAGE_BLOCKED";

export type InputChannel =
  | "WHATSAPP_TEXT"
  | "WHATSAPP_VOICE"
  | "WHATSAPP_IMAGE"
  | "USSD_789"
  | "BUS_QR_TELEMETRY";

export type DetectedLanguage = "ChiShona" | "IsiNdebele" | "Zim-English" | "Mixed-Trilingual";

export interface LandmarkEntry {
  id: string;
  canonicalName: string;
  corridor: string;
  city: "Bulawayo" | "Harare" | "Midlands/Highway" | "Matabeleland" | "Masvingo/Manicaland";
  slangAliases: string[];
  lat: number;
  lng: number;
  isKnownBlackspot: boolean;
  baselineRainMm: number;
  speedLimitKmh: number;
  description: string;
}

export interface PrivacyScrubReceipt {
  rawLength: number;
  scrubbedText: string;
  maskedPhone: string;
  reporterHash: string;
  piiTokensStripped: number;
  strippedEntities: string[];
  exifStripped: boolean;
  visionRedactionApplied: boolean;
  platesBlurred: number;
  facesBlurred: number;
  goreFilterTriggered: boolean;
  visionConfidence: number; // 0 to 100
  defaultSilhouetteLocked: boolean;
}

export interface CredibilityBreakdown {
  score: number; // 0 to 100
  nCluster: number; // Independent reports within 1.5km in last 30m
  w1: number;
  rTrust: number; // 0.5 (new), 1.0 (regular), 1.25 (Verified Scout / Rank Marshal)
  reporterBadge: "Verified Highway Scout" | "Trusted Commuter" | "New Anonymous Number" | "Flagged Account";
  w2: number;
  mEvidence: number; // Multimodal & landmark completeness score
  w3: number;
  timeDecayFactor: number; // e^(-lambda * dt)
  deltaMinutes: number;
  weatherVerified: boolean;
  weatherNote: string;
  gazetteerMatched: boolean;
  landmarkName: string;
  isGibberishOrTroll: boolean;
}

export interface TelemetryProof {
  fleetCorridor: string;
  seatQrId: string;
  ping1: { lat: number; lng: number; timestamp: string };
  ping2: { lat: number; lng: number; timestamp: string };
  deltaSeconds: number;
  distanceKm: number;
  calculatedVelocityKmh: number;
  legalLimitKmh: number;
  isMovingOnCorridor: boolean;
  sabotageRejected: boolean;
  verdictSummary: string;
}

export interface TrilingualScripts {
  en: string;
  sn: string;
  nd: string;
  durationSeconds: number;
}

export interface AuditLedgerBlock {
  blockIndex: number;
  timestamp: string;
  incidentId: string;
  corridor: string;
  hazardSummary: string;
  approvedByEditor: string;
  zmcBadgeId: string;
  syndicatedDesks: string[];
  prevHash: string;
  blockHash: string;
}

export interface IncidentReport {
  id: string;
  createdAt: string;
  updatedAt: string;
  channel: InputChannel;
  rawText: string;
  detectedLanguage: DetectedLanguage;
  englishTranslation: string;
  hazardType:
    | "Major Multi-Vehicle Collision"
    | "Stationary Haulage Breakdown"
    | "Traffic Light (Robot) Outage"
    | "Stray Livestock on Highway"
    | "Flooded Bridge / Washaway"
    | "Deep Pothole / Missing Manhole"
    | "PSV Speeding Telemetry (>100 km/h)"
    | "Unverified / Quarantined Input";
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  tier: HazardTier;
  status: VerificationStatus;
  corridor: string;
  landmarkName: string;
  city: string;
  lat: number;
  lng: number;
  privacy: PrivacyScrubReceipt;
  credibility: CredibilityBreakdown;
  scripts: TrilingualScripts;
  peerConfirmations: number;
  peerDenials: number;
  hasAttachedPhoto: boolean;
  photoSceneType?: "shangani_lorry" | "khami_robot" | "mbudzi_gridlock" | "night_blur";
  manualRedactionBoxes?: Array<{ x: number; y: number; w: number; h: number }>;
  telemetry?: TelemetryProof;
  approvedBy?: string;
  zmcBadgeId?: string;
  syndicatedTo?: string[];
  auditHash?: string;
}

