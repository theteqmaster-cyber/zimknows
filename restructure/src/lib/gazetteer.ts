import { LandmarkEntry } from "./types";

export const ZIMBABWE_GAZETTEER: LandmarkEntry[] = [
  {
    id: "byo-shangani",
    canonicalName: "Shangani River Bridge (Byo–Harare Hwy)",
    corridor: "A5 Bulawayo–Harare Highway",
    city: "Midlands/Highway",
    slangAliases: ["shangani", "pa shangani", "shangani bridge", "shangani river", "eshangani"],
    lat: -19.7768,
    lng: 29.3642,
    isKnownBlackspot: true,
    baselineRainMm: 4.2,
    speedLimitKmh: 100,
    description: "Single-approach high-risk bridge corridor between Insiza and Gweru; frequent heavy haulage bottleneck.",
  },
  {
    id: "byo-renkini",
    canonicalName: "Renkini Long-Distance Bus Terminus",
    corridor: "6th Ave Extension / Luveve Rd Corridor",
    city: "Bulawayo",
    slangAliases: ["parenkini", "pa renkini", "renkini", "emarenkini", "ko renkini", "6th avenue bus rank"],
    lat: -20.1445,
    lng: 28.5678,
    isKnownBlackspot: true,
    baselineRainMm: 0.0,
    speedLimitKmh: 60,
    description: "Major Bulawayo inter-city bus terminus; high pedestrian & kombi congestion zone.",
  },
  {
    id: "byo-egodini",
    canonicalName: "Egodini Public Transport Hub (Basch St)",
    corridor: "Basch Street / Lobengula Street",
    city: "Bulawayo",
    slangAliases: ["kugodini", "egodini", "pa egodini", "basch street", "tm hyper rank", "lobengula rank"],
    lat: -20.1519,
    lng: 28.5752,
    isKnownBlackspot: true,
    baselineRainMm: 0.0,
    speedLimitKmh: 50,
    description: "Central Bulawayo commuter omnibus rank; high-density commuter corridor.",
  },
  {
    id: "byo-khami-gampu",
    canonicalName: "Khami Road & Mpopoma / Gampu Intersection",
    corridor: "Khami Road Industrial Corridor",
    city: "Bulawayo",
    slangAliases: ["egampu", "gampu", "khami road", "khami", "mpopoma robot", "pa khami", "steeldale"],
    lat: -20.1582,
    lng: 28.5419,
    isKnownBlackspot: true,
    baselineRainMm: 0.0,
    speedLimitKmh: 60,
    description: "Frequent traffic light (robot) outages causing repeated minor & major evening collisions.",
  },
  {
    id: "byo-nust-cecil",
    canonicalName: "NUST Main Gate / Gwanda Road & Cecil Ave",
    corridor: "A6 Bulawayo–Beitbridge / Gwanda Road",
    city: "Bulawayo",
    slangAliases: ["nust", "pa nust", "gwanda road", "cecil avenue", "ascot", "killarney robot", "ko nust"],
    lat: -20.1651,
    lng: 28.6418,
    isKnownBlackspot: true,
    baselineRainMm: 1.5,
    speedLimitKmh: 60,
    description: "High pedestrian student crossing and commuter omnibus pickup point along A6 Gwanda highway.",
  },
  {
    id: "byo-luveve",
    canonicalName: "Luveve Road & Entumbane Flyover",
    corridor: "Luveve–Mzilikazi Arterial",
    city: "Bulawayo",
    slangAliases: ["luveve road", "entumbane", "emakhandeni", "mzilikazi robot", "luveve flyover"],
    lat: -20.1294,
    lng: 28.5441,
    isKnownBlackspot: true,
    baselineRainMm: 0.0,
    speedLimitKmh: 60,
    description: "Primary western commuter artery with heavy peak-hour kombi traffic.",
  },
  {
    id: "byo-bembezi",
    canonicalName: "Bembezi / Mbembesi Highway Stretch",
    corridor: "A5 Bulawayo–Harare Highway",
    city: "Matabeleland",
    slangAliases: ["bembezi", "mbembesi", "ntabazinduna", "pa bembezi", "ntabazinduna tollgate", "treetops"],
    lat: -20.0085,
    lng: 28.9389,
    isKnownBlackspot: true,
    baselineRainMm: 2.0,
    speedLimitKmh: 100,
    description: "Open communal grazing stretch along A5 highway; severe nighttime stray cattle & unlit breakdown hazard.",
  },
  {
    id: "hre-mbudzi",
    canonicalName: "Mbudzi Interchange & Masvingo Hwy Merge",
    corridor: "A4 Harare–Beitbridge Highway",
    city: "Harare",
    slangAliases: ["mbudzi", "pa mbudzi", "mbudzi roundabout", "mbudzi interchange", "boka", "glen norah merge"],
    lat: -17.9195,
    lng: 30.9862,
    isKnownBlackspot: true,
    baselineRainMm: 6.5,
    speedLimitKmh: 70,
    description: "Major southern gateway out of Harare; heavy cross-border haulage and long-distance bus merging point.",
  },
  {
    id: "hre-norton",
    canonicalName: "Norton Tollgate & Manyame River Bridge",
    corridor: "A5 Harare–Bulawayo Highway",
    city: "Midlands/Highway",
    slangAliases: ["norton", "pa norton", "manyame bridge", "hunyani bridge", "kuwadzana extension", "whitehouse"],
    lat: -17.8825,
    lng: 30.7014,
    isKnownBlackspot: true,
    baselineRainMm: 5.0,
    speedLimitKmh: 100,
    description: "Dual-to-single carriageway transition near Norton; high speed overtaking and robot failure zone.",
  },
  {
    id: "hre-seke",
    canonicalName: "Seke Road (Graniteside / Maruta Shopping Centre)",
    corridor: "Seke Road Harare–Chitungwiza Corridor",
    city: "Harare",
    slangAliases: ["seke road", "pa seke road", "graniteside", "koala", "chitungwiza road", "hatfield"],
    lat: -17.8781,
    lng: 31.0695,
    isKnownBlackspot: true,
    baselineRainMm: 8.0,
    speedLimitKmh: 70,
    description: "One of Zimbabwe's busiest commuter corridors; deep rain-filled potholes and commuter omnibus collisions.",
  },
  {
    id: "mat-lupane-gwayi",
    canonicalName: "Gwayi River & Lupane Forest Stretch",
    corridor: "A8 Bulawayo–Victoria Falls Highway",
    city: "Matabeleland",
    slangAliases: ["lupane", "gwayi", "gwayi river", "kenmaur", "vic falls road", "st lukes"],
    lat: -18.9314,
    lng: 27.7689,
    isKnownBlackspot: true,
    baselineRainMm: 12.4,
    speedLimitKmh: 100,
    description: "Severe pothole clusters, flash bridge flooding, and wild/domestic animal crossings.",
  },
  {
    id: "man-christmas-pass",
    canonicalName: "Christmas Pass Escarpment Descent",
    corridor: "A3 Harare–Mutare Highway",
    city: "Masvingo/Manicaland",
    slangAliases: ["christmas pass", "mutare pass", "pa christmas pass", "feruka"],
    lat: -18.9522,
    lng: 32.6331,
    isKnownBlackspot: true,
    baselineRainMm: 15.0,
    speedLimitKmh: 60,
    description: "Steep mountain descent into Mutare; high risk for haulage truck brake failures and fog.",
  },
];

export function matchLandmarkFromText(text: string): LandmarkEntry {
  const lower = text.toLowerCase();
  for (const entry of ZIMBABWE_GAZETTEER) {
    if (lower.includes(entry.canonicalName.toLowerCase())) {
      return entry;
    }
    for (const alias of entry.slangAliases) {
      if (lower.includes(alias.toLowerCase())) {
        return entry;
      }
    }
  }
  // Default fallback to Bulawayo-Harare corridor (Shangani) or Khami Road if Bulawayo mentioned
  if (lower.includes("harare") || lower.includes("mbare")) {
    return ZIMBABWE_GAZETTEER[7]; // Mbudzi
  }
  if (lower.includes("byo") || lower.includes("bulawayo") || lower.includes("robot")) {
    return ZIMBABWE_GAZETTEER[3]; // Khami / Gampu
  }
  return ZIMBABWE_GAZETTEER[0]; // Shangani Bridge
}

