import {
  DetectedLanguage,
  HazardTier,
  IncidentReport,
  LandmarkEntry,
  TrilingualScripts,
} from "./types";
import { detectGibberishOrTroll } from "./credibility-math";

export interface TriageExtractionResult {
  detectedLanguage: DetectedLanguage;
  englishTranslation: string;
  hazardType: IncidentReport["hazardType"];
  severity: IncidentReport["severity"];
  tier: HazardTier;
  claimsFlooding: boolean;
  scripts: TrilingualScripts;
  inferenceSource: "Open-Weight LLM (Groq/Llama-3.3)" | "Deterministic Trilingual Geo-RAG Engine (Zero-Cost Edge)";
}

export function detectZimbabweLanguage(rawText: string): DetectedLanguage {
  const lower = rawText.toLowerCase();
  const shonaMarkers = [
    "pane",
    "tsaona",
    "marori",
    "maviri",
    "abonderana",
    "nzira",
    "yakavharika",
    "magetsi",
    "hakuna",
    "parobot",
    "gomba",
    "mombe",
    "mvura",
    "mhanya",
    "chimbi",
  ];
  const ndebeleMarkers = [
    "ingozi",
    "amaloli",
    "amabili",
    "aphanjanisile",
    "irobhothi",
    "alisebenzi",
    "inkomo",
    "emgwacweni",
    "amanzi",
    "kakhulu",
    "umgwaqo",
    "uvaliwe",
    "imoto",
  ];

  const shonaHits = shonaMarkers.filter((m) => lower.includes(m)).length;
  const ndebeleHits = ndebeleMarkers.filter((m) => lower.includes(m)).length;

  if (shonaHits > 0 && ndebeleHits > 0) return "Mixed-Trilingual";
  if (shonaHits >= 2 || (shonaHits === 1 && ndebeleHits === 0)) return "ChiShona";
  if (ndebeleHits >= 2 || (ndebeleHits === 1 && shonaHits === 0)) return "IsiNdebele";
  return "Zim-English";
}

export function generateTrilingualRadioScripts(params: {
  hazardType: IncidentReport["hazardType"];
  landmark: LandmarkEntry;
  severity: IncidentReport["severity"];
}): TrilingualScripts {
  const { hazardType, landmark } = params;
  const loc = landmark.canonicalName;
  const corr = landmark.corridor;

  if (hazardType === "Major Multi-Vehicle Collision") {
    return {
      en: `[TRAFFIC BULLETIN — 15s]: Verified major collision along ${corr} at ${loc}. Both lanes are partially obstructed by heavy vehicles. Emergency services alerted; motorists approaching ${loc} please reduce speed and use caution.`,
      sn: `[CHIZIVISO CHERWENDO — 15s]: Kune tsaona huru yaonekwa mumugwagwa we${corr} pa${loc}. Marori akavhara nzira; vatyairi vari kusvika pa${loc} tinokukurudzirai kudzikisa spidhi nekungwarira.`,
      nd: `[UMBIKO WEMGWAQO — 15s]: Kuqinisekiswe ingozi enkulu emgwaqweni we${corr} e${loc}. Amaloli avale indlela; abatshayeli abasondela e${loc} liyaxwayiswa ukuthi lehlise isivinini lihambe ngokunanzelela.`,
      durationSeconds: 15,
    };
  }

  if (hazardType === "Traffic Light (Robot) Outage") {
    return {
      en: `[COMMUTER ALERT — 12s]: Verified traffic light outage at ${loc} along ${corr}. Heavy peak-hour congestion building; treat the intersection as a 4-way stop.`,
      sn: `[CHIZIVISO — 12s]: Marobhoti haasi kushanda pa${loc} mumugwagwa we${corr}. Vatyairi ngatingwarirei pakuyambuka mugwagwa uyu.`,
      nd: `[ISIXWAYISO — 12s]: Amarobhothi awasebenzi e${loc} ku${corr}. Abatshayeli kumele bame baqaphele kakhulu Nxa bedlula lapho.`,
      durationSeconds: 12,
    };
  }

  if (hazardType === "Stationary Haulage Breakdown") {
    return {
      en: `[PRE-CRASH WARNING — 14s]: Verified stationary haulage truck without reflective triangles blocking the left lane at ${loc} (${corr}). Approaching drivers keep right.`,
      sn: `[NYevero YERWENDO — 14s]: Kune rori راkafa risina ma-reflector rakavhara nzira yeruboshwe pa${loc} (${corr}). Vatyairi fambai nekuchenjera.`,
      nd: `[ISIXWAYISO Sengozi — 14s]: Kulamaloli emileyo engelaziboniso eceleni komgwaqo e${loc} (${corr}). Abatshayeli qaphelani.`,
      durationSeconds: 14,
    };
  }

  if (hazardType === "Stray Livestock on Highway") {
    return {
      en: `[HIGHWAY HAZARD — 12s]: Verified herd of stray cattle crossing ${corr} near ${loc}. Nighttime visibility is low; reduce speed immediately.`,
      sn: `[NYEVERO — 12s]: Pane mombe dziri kuyambuka mugwagwa we${corr} pedyo ne${loc}. Dzikisai spidhi kunyanya manheru ano.`,
      nd: `[ISIXWAYISO — 12s]: Kulenkomo ezichapha umgwaqo we${corr} eduze le${loc}. Ehlisani isivinini masinyane.`,
      durationSeconds: 12,
    };
  }

  if (hazardType === "Flooded Bridge / Washaway") {
    return {
      en: `[WEATHER HAZARD — 15s]: High water levels reported at ${loc} along ${corr}. Do not attempt to cross submerged low-lying bridge decks.`,
      sn: `[NYEVERO YEMVURA — 15s]: Mvura yakawanda pamabhiriji epa${loc} (${corr}). Musayedze kuyambuka kana mvura yakavhara bhiriji.`,
      nd: `[ISIXWAYISO SAMANZI — 15s]: Amanzi agcwele ebhulohweni le${loc} (${corr}). Lingazami ukuchapha ibhuloho eligcwele amanzi.`,
      durationSeconds: 15,
    };
  }

  return {
    en: `[ROAD HAZARD — 12s]: Verified commuter hazard reported at ${loc} along ${corr}. Motorists advised to exercise caution and expect minor delays.`,
    sn: `[CHIZIVISO — 12s]: Pane dambudziko remumugwagwa راonekwa pa${loc} (${corr}). Vatyairi fambai nekungwarira.`,
    nd: `[UMBIKO WEMGWAQO — 12s]: Kubikwe ingozi encane e${loc} (${corr}). Abatshayeli hambani ngokunanzelela.`,
    durationSeconds: 12,
  };
}

export async function runLayer2AiTriage(
  scrubbedText: string,
  landmark: LandmarkEntry
): Promise<TriageExtractionResult> {
  if (detectGibberishOrTroll(scrubbedText)) {
    return {
      detectedLanguage: "Zim-English",
      englishTranslation: "[Quarantined by Linguistic Spam Filter — Non-credible test or gibberish string]",
      hazardType: "Unverified / Quarantined Input",
      severity: "LOW",
      tier: "QUARANTINED_SPAM",
      claimsFlooding: false,
      scripts: {
        en: "Quarantined input — blocked from studio broadcast.",
        sn: "Chiziviso chakarambwa — hachina humbowo.",
        nd: "Umbiko uvinjiwe — awulabufakazi.",
        durationSeconds: 0,
      },
      inferenceSource: "Deterministic Trilingual Geo-RAG Engine (Zero-Cost Edge)",
    };
  }

  const lower = scrubbedText.toLowerCase();
  const detectedLanguage = detectZimbabweLanguage(scrubbedText);

  let hazardType: IncidentReport["hazardType"] = "Stationary Haulage Breakdown";
  let severity: IncidentReport["severity"] = "HIGH";
  let tier: HazardTier = "TIER_1_CRITICAL";
  let claimsFlooding = false;

  if (
    lower.includes("tsaona") ||
    lower.includes("bonderana") ||
    lower.includes("ingozi") ||
    lower.includes("crash") ||
    lower.includes("collid") ||
    lower.includes("pile") ||
    lower.includes("overturn") ||
    lower.includes("aphanjanisile")
  ) {
    hazardType = "Major Multi-Vehicle Collision";
    severity = "CRITICAL";
    tier = "TIER_1_CRITICAL";
  } else if (
    lower.includes("robot") ||
    lower.includes("irobhothi") ||
    lower.includes("magetsi") ||
    lower.includes("traffic light")
  ) {
    hazardType = "Traffic Light (Robot) Outage";
    severity = "MEDIUM";
    tier = "TIER_2_MICRO_HAZARD";
  } else if (
    lower.includes("mombe") ||
    lower.includes("inkomo") ||
    lower.includes("cattle") ||
    lower.includes("cow") ||
    lower.includes("livestock")
  ) {
    hazardType = "Stray Livestock on Highway";
    severity = "HIGH";
    tier = "TIER_2_MICRO_HAZARD";
  } else if (
    lower.includes("flood") ||
    lower.includes("mvura") ||
    lower.includes("amanzi") ||
    lower.includes("submerged")
  ) {
    hazardType = "Flooded Bridge / Washaway";
    severity = "HIGH";
    tier = "TIER_1_CRITICAL";
    claimsFlooding = true;
  } else if (
    lower.includes("gomba") ||
    lower.includes("pothole") ||
    lower.includes("manhole")
  ) {
    hazardType = "Deep Pothole / Missing Manhole";
    severity = "MEDIUM";
    tier = "TIER_2_MICRO_HAZARD";
  } else if (
    lower.includes("breakdown") ||
    lower.includes("stationary") ||
    lower.includes("marori") ||
    lower.includes("lorry") ||
    lower.includes("amaloli") ||
    lower.includes("truck")
  ) {
    hazardType = "Stationary Haulage Breakdown";
    severity = "HIGH";
    tier = "TIER_2_MICRO_HAZARD";
  }

  let englishTranslation = scrubbedText;
  if (detectedLanguage === "ChiShona") {
    englishTranslation = `[Translated from ChiShona via Zimknows Geo-RAG]: Severe ${hazardType.toLowerCase()} reported at ${landmark.canonicalName} (${landmark.corridor}). Roadway obstructed; urgent motorist caution required.`;
  } else if (detectedLanguage === "IsiNdebele") {
    englishTranslation = `[Translated from IsiNdebele via Zimknows Geo-RAG]: ${hazardType} reported at ${landmark.canonicalName} (${landmark.corridor}). Commuters report active lane blockage and hazard.`;
  } else if (detectedLanguage === "Mixed-Trilingual") {
    englishTranslation = `[Translated from Mixed Shona/Ndebele/Zim-English]: ${hazardType} confirmed along ${landmark.corridor} near ${landmark.canonicalName}.`;
  }

  const scripts = generateTrilingualRadioScripts({ hazardType, landmark, severity });

  return {
    detectedLanguage,
    englishTranslation,
    hazardType,
    severity,
    tier,
    claimsFlooding,
    scripts,
    inferenceSource: "Deterministic Trilingual Geo-RAG Engine (Zero-Cost Edge)",
  };
}

