(() => {
  "use strict";

  /**
   * Core game constants for logical pixel-art resolution, physics, shadow, and ambient particles.
   */
  const CONFIG = Object.freeze({
    WIDTH: 640,
    HEIGHT: 360,
    WORLD_HEIGHT: 360,
    FIXED_DT: 1 / 120,
    MAX_DT: 0.05,
    GRAVITY: 1280,
    FALL_GRAVITY_MULT: 1.22,
    APEX_GRAVITY_MULT: 0.78,
    APEX_SPEED_THRESHOLD: 62,
    MAX_FALL_SPEED: 580,
    MOVE_SPEED: 182,
    GROUND_ACCEL: 1680,
    GROUND_TURN_ACCEL: 2850,
    GROUND_FRICTION: 1620,
    AIR_ACCEL: 1380,
    AIR_TURN_ACCEL: 1740,
    AIR_DRAG: 380,
    JUMP_VELOCITY: -410,
    JUMP_CUT_MULTIPLIER: 0.52,
    JUMP_MIN_CUT_VY: -110,
    COYOTE_TIME: 0.105,
    JUMP_BUFFER_TIME: 0.12,
    SNOW_COUNT: 130,
    MOTE_COUNT: 34,
    MAX_BURSTS: 220,
    MAX_PULSES: 24,
    MAX_FLOATING_TEXTS: 16,
    MAX_SUB_STEPS: 8,
    APERTURE_ROT_SPEED: 2.45,
    SILHOUETTE_RANGE: 120,
    SHADOW_DELAY: 3.0,
    SHADOW_WARN_DIST: 145,
    SHADOW_DANGER_DIST: 72,
    ICE_HAZARD_GRAVITY: 540,
  });

  /**
   * Per-level tuning configurations preserving Level 1 tutorial pacing and escalating Level 2.
   */
  /**
   * Ordered sector identifiers and master level specifications (Levels 1-5).
   */
  const LEVEL_IDS = Object.freeze([1, 2, 3, 4, 5]);
  const TOTAL_LEVELS = LEVEL_IDS.length;

  const LEVEL_CONFIGS = Object.freeze({
    1: {
      id: 1,
      sectorTag: "SECTOR 01",
      badge: "TUTORIAL",
      difficulty: "Standard",
      mainMechanic: "Iris Calibration",
      hudLabel: "LEVEL 1 // FROZEN RIDGE",
      introEyebrow: "SECTOR 01 // INTRODUCTION",
      introTitle: "FROZEN RIDGE",
      cardDesc: "Learn movement, iris alignment, and delayed shadow evasion on stable ledges.",
      introDesc:
        "Master movement, aperture alignment, and light exposure while outrunning your 3-second shadow.",
      introTip:
        "TIP: Align the cyan iris inside the yellow skylight arc before pressing F or holding Light to conserve exposure.",
      introCornices: "INACTIVE",
      theme: "ridge",
      worldWidth: 1600,
      spawnX: 48,
      spawnY: 264,
      exposureMax: 6.5,
      alignToleranceDeg: 14,
      shutterTier: 1,
      captureDuration: 1.15,
      speedTargetSec: 45,
      snowDensity: 1.0,
      ambienceFreq: 370,
      ambienceDrone: 0.085,
      hasHazards: false,
      hazardTip: "Outrun your 3s shadow.",
      bannerText: "LEVEL 1 // FROZEN RIDGE",
    },
    2: {
      id: 2,
      sectorTag: "SECTOR 02",
      badge: "CHALLENGE",
      difficulty: "Hard",
      mainMechanic: "Moving Cornices",
      hudLabel: "LEVEL 2 // ALPINE ICEFIELD",
      introEyebrow: "SECTOR 02 // CHALLENGE",
      introTitle: "ALPINE ICEFIELD",
      cardDesc: "Cross narrow ice bridges, survive moving cornices, and lock the ±9° dual-ring iris.",
      introDesc:
        "Navigate narrow ice bridges, evade collapsing snow cornices, and lock the ±9° dual-ring iris with limited exposure.",
      introTip:
        "TIP: Watch for cracking snow ledges and overhead warning fissures while locking the tighter ±9° iris.",
      introCornices: "ACTIVE",
      theme: "icefield",
      worldWidth: 2400,
      spawnX: 42,
      spawnY: 264,
      exposureMax: 4.8,
      alignToleranceDeg: 9,
      shutterTier: 2,
      captureDuration: 1.1,
      speedTargetSec: 70,
      snowDensity: 1.45,
      ambienceFreq: 310,
      ambienceDrone: 0.11,
      hasHazards: true,
      hazardTip: "Watch collapsing cornices & your 3s shadow.",
      bannerText: "LEVEL 2 // ALPINE ICEFIELD",
    },
    3: {
      id: 3,
      sectorTag: "SECTOR 03",
      badge: "EXPERT",
      difficulty: "Very Hard",
      mainMechanic: "Crystal Refraction",
      hudLabel: "LEVEL 3 // CRYSTAL VEIL",
      introEyebrow: "SECTOR 03 // REFRACTION CAVERN",
      introTitle: "CRYSTAL VEIL",
      cardDesc: "Rotate crystal prisms past shutter gates, evade pulsing cavern beams, and lock a ±8° iris.",
      introDesc:
        "Descend into a luminous crystal cavern. Tune three optical prism pedestals past shifting shutter gates to refract cavern light onto silhouettes before locking the ±8° iris.",
      introTip:
        "TIP: Stand near a Crystal Prism and press [W], [↑], [G], or Click the prism (TUNE ◈ on touch) to redirect rays onto uncaptured silhouettes!",
      introCornices: "CAVERN HAZARDS",
      theme: "veil",
      worldWidth: 2600,
      spawnX: 44,
      spawnY: 264,
      exposureMax: 4.9,
      alignToleranceDeg: 8,
      shutterTier: 2,
      captureDuration: 1.05,
      speedTargetSec: 82,
      snowDensity: 1.35,
      ambienceFreq: 340,
      ambienceDrone: 0.105,
      hasHazards: true,
      hazardTip: "Tune prisms, time crystal blockers, & dodge beams.",
      bannerText: "LEVEL 3 // CRYSTAL VEIL",
      layout: {
        platforms: [
          { x: 0, y: 288, width: 180, height: 72, variant: "ice" },
          { x: 226, y: 256, width: 110, height: 18, variant: "bridge" },
          { x: 384, y: 226, width: 210, height: 134, variant: "ice" },
          { x: 778, y: 236, width: 192, height: 124, variant: "ice" },
          { x: 1016, y: 206, width: 96, height: 18, variant: "bridge" },
          { x: 1158, y: 234, width: 228, height: 126, variant: "ice" },
          { x: 1560, y: 194, width: 110, height: 20, variant: "bridge" },
          { x: 1714, y: 222, width: 256, height: 138, variant: "ice" },
          { x: 2016, y: 196, width: 106, height: 18, variant: "bridge" },
          { x: 2168, y: 176, width: 432, height: 184, variant: "ice" },
        ],
        cornices: [
          { x: 640, y: 212, width: 86, height: 16, active: true, kind: "platform", moveRange: 12, moveSpeed: 1.25, phaseOffset: 0.1, cycleDuration: 0, warningDuration: 1.0, reformDuration: 1.8 },
          { x: 850, y: 86, width: 46, height: 14, active: true, kind: "overhead", moveRange: 34, moveSpeed: 1.5, phaseOffset: 1.0, cycleDuration: 2.0, warningDuration: 1.05, reformDuration: 1.45 },
          { x: 1428, y: 214, width: 82, height: 16, active: true, kind: "platform", moveRange: 12, moveSpeed: 1.35, phaseOffset: 1.5, cycleDuration: 0, warningDuration: 0.95, reformDuration: 1.8 },
          { x: 2048, y: 74, width: 42, height: 13, active: true, kind: "overhead", moveRange: 26, moveSpeed: 1.75, phaseOffset: 1.9, cycleDuration: 1.7, warningDuration: 0.95, reformDuration: 1.3 },
        ],
        crystalPrisms: [
          {
            id: 1,
            x: 430,
            y: 226,
            targetSilhouetteId: 1,
            presetAnglesDeg: [-54, -26, -3, 18],
            initialStep: 0,
            alignedStep: 2,
            sourceX: 406,
            sourceY: 76,
            maxRayDist: 220,
          },
          {
            id: 2,
            x: 1200,
            y: 234,
            targetSilhouetteId: 2,
            presetAnglesDeg: [-58, -32, -3, -152],
            initialStep: 0,
            alignedStep: 2,
            sourceX: 1178,
            sourceY: 78,
            maxRayDist: 240,
          },
          {
            id: 3,
            x: 1756,
            y: 222,
            targetSilhouetteId: 3,
            presetAnglesDeg: [-145, -42, -3, 28],
            initialStep: 0,
            alignedStep: 2,
            sourceX: 1732,
            sourceY: 74,
            maxRayDist: 230,
          },
        ],
        crystalObstacles: [
          { kind: "beam", x: 274, y: 66, width: 18, height: 34, beamHeight: 156, cyclePeriod: 3.4, chargeDuration: 1.15, activeDuration: 0.8, phaseOffset: 0.3 },
          { kind: "blocker", x: 1256, y: 162, width: 16, height: 38, moveRangeY: 26, moveSpeed: 1.45, phaseOffset: 0.8 },
          { kind: "beam", x: 1606, y: 54, width: 18, height: 32, beamHeight: 108, cyclePeriod: 3.2, chargeDuration: 1.1, activeDuration: 0.78, phaseOffset: 1.4 },
          { kind: "blocker", x: 1804, y: 162, width: 16, height: 34, moveRangeY: 18, moveSpeed: 1.75, phaseOffset: 1.2 },
          { kind: "beam", x: 2060, y: 52, width: 18, height: 30, beamHeight: 114, cyclePeriod: 3.0, chargeDuration: 1.05, activeDuration: 0.78, phaseOffset: 2.1 },
        ],
        beacons: [
          { x: 138, y: 288, scale: 0.95 },
          { x: 406, y: 226, scale: 1.0 },
          { x: 830, y: 236, scale: 0.92 },
          { x: 1180, y: 234, scale: 1.05 },
          { x: 1584, y: 194, scale: 0.88 },
          { x: 1922, y: 222, scale: 1.0 },
          { x: 2260, y: 176, scale: 1.2 },
        ],
        silhouettes: [
          { id: 1, x: 528, y: 226, lightAngleDeg: -48, requiresRefraction: true, linkedPrismId: 1 },
          { id: 2, x: 1324, y: 234, lightAngleDeg: -128, requiresRefraction: true, linkedPrismId: 2 },
          { id: 3, x: 1868, y: 222, lightAngleDeg: -68, requiresRefraction: true, linkedPrismId: 3 },
        ],
        checkpoints: [
          { id: 1, x: 562, y: 226, label: "PRISM OVERLOOK" },
          { id: 2, x: 1354, y: 234, label: "VEIL ARCH" },
          { id: 3, x: 1922, y: 222, label: "REFRACTION GATE" },
        ],
        exitPortal: { x: 2450, y: 176 },
        tutorialSigns: [
          { x: 110, y: 175, line1: "SECTOR 03 // CRYSTAL VEIL", line2: "Tune Crystal Prisms [W/↑/G or Click] to refract light" },
          { x: 1215, y: 122, line1: "SHUTTER BLOCKER", line2: "Time crystal gates so refracted beams hit the target" },
          { x: 2015, y: 118, line1: "PULSING CAVERN BEAM", line2: "Cross cavern bridges cleanly before amber charge fires" },
        ],
      },
    },
    4: {
      id: 4,
      sectorTag: "SECTOR 04",
      badge: "EXTREME",
      difficulty: "Severe",
      mainMechanic: "Vertical Chasm & Wind",
      hudLabel: "LEVEL 4 // FROSTFALL ABYSS",
      introEyebrow: "SECTOR 04 // DEEP CHASM DESCENT",
      introTitle: "FROSTFALL ABYSS",
      cardDesc: "Descend a deep vertical crevasse on timed ice lifts amid crosswinds and hanging icicles.",
      introDesc:
        "Descend into the deep vertical Frostfall Chasm across suspended elevators, shearing bridges, chasm wind gusts, and climbing shafts before capturing 4 silhouettes.",
      introTip:
        "TIP: Ride vertical ice lifts cleanly to their endpoint dwell, brace against amber wind gusts, and conserve your 5.2s light across 4 silhouettes.",
      introCornices: "SEVERE CHASM",
      theme: "abyss",
      worldWidth: 2900,
      worldHeightY: 560,
      crevasseY: 548,
      cameraMinY: -36,
      cameraMaxY: 208,
      spawnX: 38,
      spawnY: 124,
      exposureMax: 5.2,
      alignToleranceDeg: 8,
      shutterTier: 2,
      captureDuration: 1.05,
      speedTargetSec: 94,
      snowDensity: 1.6,
      ambienceFreq: 285,
      ambienceDrone: 0.12,
      hasHazards: true,
      hazardTip: "Time vertical lifts, chasm wind & icicle drops.",
      bannerText: "LEVEL 4 // FROSTFALL ABYSS",
      layout: {
        platforms: [
          { x: 0, y: 148, width: 200, height: 412, variant: "ice" },
          { x: 248, y: 184, width: 96, height: 16, variant: "bridge" },
          { x: 392, y: 224, width: 175, height: 336, variant: "ice" },
          { x: 738, y: 318, width: 186, height: 242, variant: "ice" },
          { x: 1090, y: 378, width: 205, height: 182, variant: "ice" },
          { x: 1460, y: 452, width: 230, height: 108, variant: "ice" },
          { x: 1736, y: 432, width: 92, height: 18, variant: "bridge" },
          { x: 1874, y: 396, width: 140, height: 164, variant: "ice" },
          { x: 2178, y: 292, width: 225, height: 268, variant: "ice" },
          { x: 2446, y: 262, width: 88, height: 18, variant: "bridge" },
          { x: 2704, y: 216, width: 196, height: 344, variant: "ice" },
        ],
        movingPlatforms: [
          { x: 614, y: 266, width: 78, height: 16, moveRangeY: 44, moveSpeed: 1.25, phaseOffset: 0.0, kind: "elevator" },
          { x: 1340, y: 410, width: 74, height: 16, moveRangeY: 40, moveSpeed: 1.4, phaseOffset: 1.1, kind: "elevator" },
          { x: 2058, y: 342, width: 76, height: 16, moveRangeY: 54, moveSpeed: 1.35, phaseOffset: 0.6, kind: "elevator" },
          { x: 2578, y: 234, width: 76, height: 16, moveRangeX: 14, moveRangeY: 14, moveSpeed: 1.45, phaseOffset: 1.0, kind: "shuttle" },
        ],
        windZones: [
          { x: 1706, y: 295, width: 156, height: 165, forceX: 96, forceY: -185, gustPeriod: 4.0, activeDuration: 2.3, phaseOffset: 0.4, label: "UPDRAFT" },
          { x: 2430, y: 120, width: 255, height: 150, forceX: -125, forceY: 0, gustPeriod: 3.8, activeDuration: 2.0, phaseOffset: 1.5, label: "HEADWIND" },
        ],
        cornices: [
          { x: 270, y: 36, width: 44, height: 13, active: true, kind: "overhead", moveRange: 26, moveSpeed: 1.45, phaseOffset: 0.2, cycleDuration: 2.0, warningDuration: 1.1, reformDuration: 1.45 },
          { x: 432, y: 66, width: 46, height: 14, active: true, kind: "overhead", moveRange: 32, moveSpeed: 1.55, phaseOffset: 1.1, cycleDuration: 1.85, warningDuration: 1.0, reformDuration: 1.4 },
          { x: 786, y: 162, width: 46, height: 14, active: true, kind: "overhead", moveRange: 34, moveSpeed: 1.65, phaseOffset: 0.8, cycleDuration: 1.75, warningDuration: 0.95, reformDuration: 1.35 },
          { x: 968, y: 344, width: 76, height: 16, active: true, kind: "platform", moveRange: 10, moveSpeed: 1.2, phaseOffset: 0.0, cycleDuration: 0, warningDuration: 0.95, reformDuration: 1.8 },
          { x: 1138, y: 224, width: 48, height: 14, active: true, kind: "overhead", moveRange: 34, moveSpeed: 1.7, phaseOffset: 1.9, cycleDuration: 1.7, warningDuration: 0.95, reformDuration: 1.3 },
          { x: 1504, y: 284, width: 50, height: 14, active: true, kind: "overhead", moveRange: 38, moveSpeed: 1.8, phaseOffset: 0.5, cycleDuration: 1.65, warningDuration: 0.9, reformDuration: 1.25 },
          { x: 1908, y: 238, width: 44, height: 13, active: true, kind: "overhead", moveRange: 30, moveSpeed: 1.75, phaseOffset: 1.4, cycleDuration: 1.65, warningDuration: 0.9, reformDuration: 1.3 },
          { x: 2466, y: 104, width: 42, height: 13, active: true, kind: "overhead", moveRange: 26, moveSpeed: 1.85, phaseOffset: 1.7, cycleDuration: 1.55, warningDuration: 0.88, reformDuration: 1.25 },
        ],
        beacons: [
          { x: 140, y: 148, scale: 1.0 },
          { x: 422, y: 224, scale: 0.95 },
          { x: 785, y: 318, scale: 0.95 },
          { x: 1130, y: 378, scale: 1.0 },
          { x: 1495, y: 452, scale: 1.05 },
          { x: 1910, y: 396, scale: 0.95 },
          { x: 2218, y: 292, scale: 1.05 },
          { x: 2742, y: 216, scale: 1.2 },
        ],
        silhouettes: [
          { id: 1, x: 472, y: 224, lightAngleDeg: -38 },
          { id: 2, x: 1192, y: 378, lightAngleDeg: -135 },
          { id: 3, x: 1556, y: 452, lightAngleDeg: -75 },
          { id: 4, x: 2266, y: 292, lightAngleDeg: -112 },
        ],
        checkpoints: [
          { id: 1, x: 882, y: 318, label: "UPPER CHASM" },
          { id: 2, x: 1648, y: 452, label: "ABYSS FLOOR" },
          { id: 3, x: 2354, y: 292, label: "FROSTFALL RIM" },
        ],
        exitPortal: { x: 2816, y: 216 },
        tutorialSigns: [
          { x: 114, y: 64, line1: "SECTOR 04 // FROSTFALL ABYSS", line2: "Descend via ice lifts • Mind wind drafts & 4 silhouettes" },
          { x: 1560, y: 368, line1: "ABYSS FLOOR // UPDRAFT AHEAD", line2: "Ride rising chasm gusts onto the ascent shaft" },
          { x: 2270, y: 204, line1: "FINAL CHASM CROSSING", line2: "Time headwind gusts across the summit shuttle" },
        ],
      },
    },
    5: {
      id: 5,
      sectorTag: "SECTOR 05",
      badge: "FINALE",
      difficulty: "Master",
      mainMechanic: "Multi-Aperture Sync (±7°)",
      hudLabel: "LEVEL 5 // AURORA CROWN",
      introEyebrow: "SECTOR 05 // FINAL SUMMIT",
      introTitle: "AURORA CROWN",
      cardDesc: "Synchronize sequential prism relays, cross summit lifts and gales, and capture 4 silhouettes with a ±7° iris.",
      introDesc:
        "Ascend the Aurora Crown summit: align sequential crystal relays across moving lifts and summit gales, capture all 4 ±7° silhouettes, and synchronize the Final Convergence Prism to unlock the polar portal.",
      introTip:
        "TIP: Tune Prism Stations #1 → #2 → #3 → Final Convergence Prism #4 in order; use ±7° precision to capture every summit silhouette.",
      introCornices: "FULL COMBINED",
      theme: "crown",
      worldWidth: 3100,
      spawnX: 40,
      spawnY: 264,
      exposureMax: 5.5,
      alignToleranceDeg: 7,
      shutterTier: 2,
      captureDuration: 1.05,
      speedTargetSec: 98,
      snowDensity: 1.7,
      ambienceFreq: 265,
      ambienceDrone: 0.125,
      hasHazards: true,
      hazardTip: "Sync prisms, lock ±7° iris, & brave summit hazards.",
      bannerText: "LEVEL 5 // AURORA CROWN",
      layout: {
        platforms: [
          { x: 0, y: 288, width: 175, height: 72, variant: "ice" },
          { x: 221, y: 256, width: 96, height: 18, variant: "bridge" },
          { x: 363, y: 226, width: 220, height: 134, variant: "ice" },
          { x: 754, y: 228, width: 196, height: 132, variant: "ice" },
          { x: 996, y: 198, width: 92, height: 18, variant: "bridge" },
          { x: 1134, y: 216, width: 230, height: 144, variant: "ice" },
          { x: 1536, y: 186, width: 100, height: 18, variant: "bridge" },
          { x: 1808, y: 206, width: 240, height: 154, variant: "ice" },
          { x: 2096, y: 182, width: 96, height: 18, variant: "bridge" },
          { x: 2240, y: 164, width: 860, height: 196, variant: "ice" },
        ],
        movingPlatforms: [
          { x: 632, y: 214, width: 82, height: 16, moveRangeX: 14, moveRangeY: 22, moveSpeed: 1.35, phaseOffset: 0.2, kind: "shuttle" },
          { x: 1682, y: 196, width: 80, height: 16, moveRangeY: 34, moveSpeed: 1.35, phaseOffset: 0.8, kind: "elevator" },
        ],
        windZones: [
          { x: 1515, y: 86, width: 165, height: 120, forceX: 90, forceY: -165, gustPeriod: 3.9, activeDuration: 2.2, phaseOffset: 0.4, label: "SUMMIT UPDRAFT" },
          { x: 2080, y: 78, width: 175, height: 120, forceX: -115, forceY: 0, gustPeriod: 3.6, activeDuration: 1.9, phaseOffset: 1.2, label: "SUMMIT GALE" },
        ],
        cornices: [
          { x: 248, y: 92, width: 42, height: 13, active: true, kind: "overhead", moveRange: 28, moveSpeed: 1.55, phaseOffset: 0.2, cycleDuration: 1.9, warningDuration: 1.05, reformDuration: 1.4 },
          { x: 826, y: 80, width: 48, height: 14, active: true, kind: "overhead", moveRange: 38, moveSpeed: 1.8, phaseOffset: 0.7, cycleDuration: 1.65, warningDuration: 0.9, reformDuration: 1.3 },
          { x: 1410, y: 200, width: 84, height: 16, active: true, kind: "platform", moveRange: 10, moveSpeed: 1.4, phaseOffset: 0.9, cycleDuration: 0, warningDuration: 0.9, reformDuration: 1.75 },
          { x: 1900, y: 66, width: 48, height: 14, active: true, kind: "overhead", moveRange: 40, moveSpeed: 1.85, phaseOffset: 0.3, cycleDuration: 1.5, warningDuration: 0.88, reformDuration: 1.25 },
        ],
        crystalPrisms: [
          {
            id: 1,
            x: 404,
            y: 226,
            targetSilhouetteId: 1,
            presetAnglesDeg: [-56, -28, -3, 20],
            initialStep: 0,
            alignedStep: 2,
            sourceX: 384,
            sourceY: 70,
            maxRayDist: 210,
          },
          {
            id: 2,
            x: 1172,
            y: 216,
            targetSilhouetteId: 2,
            requiresUpstreamIds: [1],
            presetAnglesDeg: [-140, -45, -3, 24],
            initialStep: 0,
            alignedStep: 2,
            sourceX: 1152,
            sourceY: 66,
            maxRayDist: 220,
          },
          {
            id: 3,
            x: 1848,
            y: 206,
            targetSilhouetteId: 3,
            requiresUpstreamIds: [2],
            presetAnglesDeg: [-60, -34, -3, 25],
            initialStep: 0,
            alignedStep: 2,
            sourceX: 1824,
            sourceY: 64,
            maxRayDist: 220,
          },
          {
            id: 4,
            x: 2630,
            y: 164,
            targetPortal: true,
            requiresUpstreamIds: [1, 2, 3],
            presetAnglesDeg: [-55, -28, -2, 22],
            initialStep: 0,
            alignedStep: 2,
            sourceX: 2595,
            sourceY: 44,
            maxRayDist: 220,
          },
        ],
        crystalObstacles: [
          { kind: "beam", x: 1033, y: 38, width: 18, height: 32, beamHeight: 128, cyclePeriod: 3.3, chargeDuration: 1.1, activeDuration: 0.78, phaseOffset: 0.5 },
          { kind: "blocker", x: 1236, y: 144, width: 16, height: 36, moveRangeY: 24, moveSpeed: 1.55, phaseOffset: 0.6 },
          { kind: "beam", x: 2135, y: 36, width: 18, height: 30, beamHeight: 116, cyclePeriod: 3.1, chargeDuration: 1.0, activeDuration: 0.75, phaseOffset: 1.8 },
          { kind: "blocker", x: 2704, y: 92, width: 16, height: 36, moveRangeY: 22, moveSpeed: 1.85, phaseOffset: 1.1 },
        ],
        beacons: [
          { x: 124, y: 288, scale: 1.0 },
          { x: 384, y: 226, scale: 1.05 },
          { x: 785, y: 228, scale: 0.95 },
          { x: 1152, y: 216, scale: 1.05 },
          { x: 1584, y: 186, scale: 0.92 },
          { x: 1824, y: 206, scale: 1.1 },
          { x: 2295, y: 164, scale: 1.15 },
          { x: 2560, y: 164, scale: 1.25 },
        ],
        silhouettes: [
          { id: 1, x: 514, y: 226, lightAngleDeg: -50, requiresRefraction: true, linkedPrismId: 1 },
          { id: 2, x: 1306, y: 216, lightAngleDeg: -132, requiresRefraction: true, linkedPrismId: 2 },
          { id: 3, x: 1968, y: 206, lightAngleDeg: -64, requiresRefraction: true, linkedPrismId: 3 },
          { id: 4, x: 2380, y: 164, lightAngleDeg: -118 },
        ],
        checkpoints: [
          { id: 1, x: 556, y: 226, label: "SUMMIT VANGUARD" },
          { id: 2, x: 1344, y: 216, label: "OPTICAL RELAY" },
          { id: 3, x: 2020, y: 206, label: "ZENITH ANCHOR" },
        ],
        exitPortal: { x: 2790, y: 164, requiresPrismSync: true, theme: "crown" },
        tutorialSigns: [
          { x: 110, y: 175, line1: "SECTOR 05 // AURORA CROWN", line2: "Sequential Prism Sync (#1→#4) + ±7° Zenith Iris" },
          { x: 2330, y: 90, line1: "FINAL CONVERGENCE ALTAR", line2: "Capture S4, then tune Prism #4 into the Aurora Portal" },
        ],
      },
    },
  });

  /**
   * High-level game states managed by the central state machine.
   */
  const GAME_STATES = Object.freeze({
    HOME: "HOME",
    MENU: "MENU",
    LEVEL_SELECT: "LEVEL_SELECT",
    ACHIEVEMENTS: "ACHIEVEMENTS",
    INSTRUCTIONS: "INSTRUCTIONS",
    SETTINGS: "SETTINGS",
    LEVEL_INTRO: "LEVEL_INTRO",
    PLAYING: "PLAYING",
    PAUSED: "PAUSED",
    FAILED: "FAILED",
    VICTORY: "VICTORY",
    FINAL_VICTORY: "FINAL_VICTORY",
  });

  const ACHIEVEMENTS_CATALOG = Object.freeze([
    {
      id: "first_capture",
      title: "FIRST EXPOSURE",
      desc: "Capture your first frozen silhouette.",
      conditionText: "Align the mechanical iris and capture 1 frozen silhouette in any sector.",
      rarity: "COMMON",
      category: "OPTICS",
      icon: "✦",
    },
    {
      id: "collector_5",
      title: "LIGHT COLLECTOR",
      desc: "Capture 5 silhouettes across expeditions.",
      conditionText: "Reach 5 cumulative frozen silhouette captures across runs.",
      rarity: "RARE",
      category: "ARCHIVE",
      icon: "◈",
    },
    {
      id: "ridge_clear",
      title: "RIDGE PIONEER",
      desc: "Complete Sector 01 // Frozen Ridge.",
      conditionText: "Capture all Sector 01 silhouettes and enter the Exit Aperture.",
      rarity: "COMMON",
      category: "EXPEDITION",
      icon: "▲",
    },
    {
      id: "icefield_clear",
      title: "ICEFIELD SURVIVOR",
      desc: "Complete Sector 02 // Alpine Icefield.",
      conditionText: "Survive collapsing cornices, capture all 3 silhouettes, and exit Sector 02.",
      rarity: "RARE",
      category: "EXPEDITION",
      icon: "❄",
    },
    {
      id: "veil_clear",
      title: "CRYSTAL CARTOGRAPHER",
      desc: "Complete Sector 03 // Crystal Veil.",
      conditionText: "Refract cavern beams past crystal blockers and capture all Sector 03 silhouettes.",
      rarity: "RARE",
      category: "OPTICS",
      icon: "❖",
    },
    {
      id: "abyss_clear",
      title: "ABYSS DESCENDER",
      desc: "Complete Sector 04 // Frostfall Abyss.",
      conditionText: "Navigate vertical ice lifts and chasm winds to clear Sector 04.",
      rarity: "RARE",
      category: "CHASM",
      icon: "▼",
    },
    {
      id: "crown_clear",
      title: "AURORA ASCENDANT",
      desc: "Complete Sector 05 // Aurora Crown.",
      conditionText: "Synchronize sequential prism stations with a ±7° iris and exit Sector 05.",
      rarity: "EPIC",
      category: "SUMMIT",
      icon: "✦",
    },
    {
      id: "no_fall_sector",
      title: "GLACIAL PRECISION",
      desc: "Clear any sector with zero checkpoint retries.",
      conditionText: "Complete any sector from start to portal without checkpoint retries.",
      rarity: "EPIC",
      category: "MASTERY",
      icon: "◎",
    },
    {
      id: "speed_runner",
      title: "SUB-ZERO SPRINT",
      desc: "Clear any sector within its target speedrun time.",
      conditionText: "Finish Sector 01 ≤ 45s, 02 ≤ 70s, 03 ≤ 82s, 04 ≤ 94s, or 05 ≤ 98s.",
      rarity: "EPIC",
      category: "VELOCITY",
      icon: "⚡",
    },
    {
      id: "light_master",
      title: "PHOTON STEWARD",
      desc: "Finish any sector with at least 1.8s of exposure left.",
      conditionText: "Reach the Exit Portal while conserving ≥ 1.8s light energy.",
      rarity: "RARE",
      category: "OPTICS",
      icon: "☀",
    },
    {
      id: "dual_expedition",
      title: "AURORA MASTER",
      desc: "Complete Sectors 01 & 02 to unlock the Aurora Prism Core reward.",
      conditionText: "Clear Sector 01 (Frozen Ridge) and Sector 02 (Alpine Icefield).",
      rarity: "LEGENDARY",
      category: "CROWN",
      icon: "★",
    },
    {
      id: "crown_conqueror",
      title: "FIVE HORIZON CONQUEROR",
      desc: "Complete all five glacial sectors to claim the Five Horizon Crown.",
      conditionText: "Verify completion across Sectors 01, 02, 03, 04, and 05.",
      rarity: "LEGENDARY",
      category: "HORIZON",
      icon: "♛",
    },
  ]);

  const AURORA_PRISM_META = Object.freeze({
    id: "aurora_prism",
    title: "AURORA PRISM CORE",
    desc: "Legendary expedition artifact that infuses your explorer's iris with an aurora cosmic halo across all sectors.",
    conditionText: "Complete Sectors 01 & 02 (preserved across all five sectors).",
    rarity: "LEGENDARY",
    category: "SPECIAL ARTIFACT",
  });

  const FIVE_HORIZON_META = Object.freeze({
    id: "five_horizon_crown",
    title: "FIVE HORIZON CROWN",
    desc: "Ultimate five-sector mastery reward crowning your explorer's iris with a golden-emerald zenith aura across every glacier sector.",
    conditionText: "Complete all five glacial sectors (01 Frozen Ridge through 05 Aurora Crown).",
    rarity: "LEGENDARY",
    category: "ULTIMATE REWARD",
  });

  const VALID_ACHIEVEMENT_IDS = new Set(ACHIEVEMENTS_CATALOG.map((a) => a.id));

  /**
   * Computes authentic live progress for an achievement strictly from saved records.
   */
  function getAchievementProgress(achId, data) {
    const unlocked = Boolean(data && data.achievements && data.achievements[achId]);
    const captures = data ? data.totalSilhouettesCaptured || 0 : 0;
    const completed = (data && data.completedLevels) || {};
    const c1 = Boolean(completed[1]);
    const c2 = Boolean(completed[2]);
    let completedCount = 0;
    for (const id of LEVEL_IDS) {
      if (completed[id]) completedCount++;
    }
    const bestTimes = (data && data.bestTimes) || {};
    const bestExp = data && typeof data.bestExposureRemaining === "number" ? data.bestExposureRemaining : null;
    const zeroClears = data ? data.zeroRetryClears || 0 : 0;

    switch (achId) {
      case "first_capture": {
        const cur = Math.min(1, captures);
        return { current: cur, target: 1, pct: cur * 100, label: unlocked ? "1 / 1 Captured" : `${cur} / 1 Silhouettes` };
      }
      case "collector_5": {
        const cur = Math.min(5, captures);
        return { current: cur, target: 5, pct: Math.round((cur / 5) * 100), label: `${captures >= 5 ? 5 : cur} / 5 Silhouettes` };
      }
      case "ridge_clear": {
        const cur = c1 ? 1 : 0;
        return { current: cur, target: 1, pct: cur * 100, label: c1 ? "Sector 01 Cleared" : "0 / 1 Sector" };
      }
      case "icefield_clear": {
        const cur = c2 ? 1 : 0;
        return { current: cur, target: 1, pct: cur * 100, label: c2 ? "Sector 02 Cleared" : "0 / 1 Sector" };
      }
      case "veil_clear": {
        const cur = unlocked || Boolean(completed[3]) ? 1 : 0;
        return { current: cur, target: 1, pct: cur * 100, label: cur ? "Sector 03 Cleared" : "0 / 1 Sector 03 Clear" };
      }
      case "abyss_clear": {
        const cur = unlocked || Boolean(completed[4]) ? 1 : 0;
        return { current: cur, target: 1, pct: cur * 100, label: cur ? "Sector 04 Cleared" : "0 / 1 Sector 04 Clear" };
      }
      case "crown_clear": {
        const cur = unlocked || Boolean(completed[5]) ? 1 : 0;
        return { current: cur, target: 1, pct: cur * 100, label: cur ? "Sector 05 Cleared" : "0 / 1 Sector 05 Clear" };
      }
      case "no_fall_sector": {
        const cur = unlocked || zeroClears > 0 ? 1 : 0;
        return {
          current: cur,
          target: 1,
          pct: cur * 100,
          label: cur ? `Flawless Clears: ${Math.max(1, zeroClears)}` : "0 / 1 Clean Clear",
        };
      }
      case "speed_runner": {
        let bestRatio = 0;
        let label = "Target: ≤ 45.0s S1 / ≤ 70.0s S2";
        for (const id of LEVEL_IDS) {
          const bt = bestTimes[id];
          const goal = (LEVEL_CONFIGS[id] && LEVEL_CONFIGS[id].speedTargetSec) || 70;
          if (typeof bt === "number") {
            const r = Math.min(1, goal / Math.max(1, bt));
            if (r >= bestRatio) {
              bestRatio = r;
              label = `Best S${id}: ${bt.toFixed(1)}s (Goal ≤ ${goal}s)`;
            }
          }
        }
        const pct = unlocked ? 100 : Math.round(bestRatio * 90);
        return { current: unlocked ? 1 : 0, target: 1, pct, label };
      }
      case "light_master": {
        const val = typeof bestExp === "number" ? Math.min(1.8, bestExp) : 0;
        const pct = unlocked ? 100 : Math.min(99, Math.round((val / 1.8) * 100));
        const label = typeof bestExp === "number" ? `Best Left: ${bestExp.toFixed(1)}s / 1.8s` : "0.0s / 1.8s Light Left";
        return { current: unlocked ? 1 : 0, target: 1, pct, label };
      }
      case "dual_expedition":
      case "aurora_prism": {
        const doneDual = (c1 ? 1 : 0) + (c2 ? 1 : 0);
        const pct = unlocked || Boolean(data && data.rewardUnlocked)
          ? 100
          : Math.round((doneDual / 2) * 100);
        return { current: doneDual, target: 2, pct, label: `${doneDual} / 2 Core Sectors` };
      }
      case "crown_conqueror":
      case "five_horizon_crown": {
        const pct = unlocked || Boolean(data && data.crownMasterUnlocked)
          ? 100
          : Math.round((completedCount / TOTAL_LEVELS) * 100);
        return { current: completedCount, target: TOTAL_LEVELS, pct, label: `${completedCount} / ${TOTAL_LEVELS} Sectors Cleared` };
      }
      default:
        return { current: unlocked ? 1 : 0, target: 1, pct: unlocked ? 100 : 0, label: unlocked ? "Complete" : "Locked" };
    }
  }

  /**
   * Generates bespoke engraved metallic & crystalline vector medals for each award.
   */
  function getAwardSvgMarkup(id, unlocked = true) {
    const uid = `ga_${id}_${unlocked ? "u" : "l"}`;
    const rimHi = id === "dual_expedition" || id === "aurora_prism"
      ? "#9bffea"
      : id === "no_fall_sector" || id === "speed_runner"
        ? "#6effc8"
        : "#7be8ff";
    const rimLo = id === "dual_expedition" || id === "aurora_prism"
      ? "#4e7dff"
      : "#164875";
    const coreFill = unlocked ? "#0e2b4b" : "#0a1728";
    const glyphColor = unlocked ? rimHi : "#4f6885";
    const accentColor = unlocked ? "#f4faff" : "#647e9b";

    let glyph = "";
    switch (id) {
      case "first_capture":
        glyph = `
          <circle cx="32" cy="32" r="13" stroke="${glyphColor}" stroke-width="1.6" stroke-dasharray="4 3"/>
          <path d="M32 18 L35 28 L45 32 L35 35 L32 46 L29 35 L19 32 L29 28 Z" fill="${accentColor}" opacity="0.92"/>
          <circle cx="32" cy="32" r="3.5" fill="${glyphColor}"/>`;
        break;
      case "collector_5":
        glyph = `
          <polygon points="32,14 47,26 41,46 23,46 17,26" fill="${glyphColor}" fill-opacity="0.22" stroke="${glyphColor}" stroke-width="1.6"/>
          <polygon points="32,20 40,29 36,41 28,41 24,29" fill="${accentColor}" fill-opacity="0.88"/>`;
        break;
      case "ridge_clear":
        glyph = `
          <polygon points="15,44 28,22 36,33 41,25 50,44" fill="${glyphColor}" fill-opacity="0.28" stroke="${glyphColor}" stroke-width="1.6" stroke-linejoin="round"/>
          <polygon points="28,22 32,29 28,28 24,31" fill="${accentColor}"/>`;
        break;
      case "icefield_clear":
        glyph = `
          <g stroke="${glyphColor}" stroke-width="1.8" stroke-linecap="round">
            <line x1="32" y1="15" x2="32" y2="49"/>
            <line x1="17" y1="23.5" x2="47" y2="40.5"/>
            <line x1="47" y1="23.5" x2="17" y2="40.5"/>
          </g>
          <polygon points="32,25 38,28.5 38,35.5 32,39 26,35.5 26,28.5" fill="${accentColor}" fill-opacity="0.86"/>`;
        break;
      case "veil_clear":
        glyph = `
          <polygon points="32,14 45,32 32,50 19,32" fill="${glyphColor}" fill-opacity="0.25" stroke="${glyphColor}" stroke-width="1.6"/>
          <line x1="14" y1="26" x2="32" y2="32" stroke="${accentColor}" stroke-width="1.5"/>
          <line x1="32" y1="32" x2="50" y2="29" stroke="#8cffda" stroke-width="1.8"/>`;
        break;
      case "abyss_clear":
        glyph = `
          <path d="M18 17 V45 M46 17 V45" stroke="${glyphColor}" stroke-width="2" stroke-linecap="round"/>
          <polygon points="32,47 24,25 40,25" fill="${glyphColor}" fill-opacity="0.32" stroke="${accentColor}" stroke-width="1.5" stroke-linejoin="round"/>
          <line x1="25" y1="20" x2="39" y2="20" stroke="${accentColor}" stroke-width="1.6"/>`;
        break;
      case "crown_clear":
        glyph = `
          <polygon points="32,14 39,29 32,46 25,29" fill="${accentColor}" fill-opacity="0.88" stroke="${glyphColor}" stroke-width="1.4"/>
          <circle cx="32" cy="30" r="14" stroke="${glyphColor}" stroke-width="1.4" stroke-dasharray="4 3" fill="none"/>`;
        break;
      case "no_fall_sector":
        glyph = `
          <circle cx="32" cy="32" r="14" stroke="${glyphColor}" stroke-width="1.6"/>
          <circle cx="32" cy="32" r="8" stroke="${accentColor}" stroke-width="1.5"/>
          <circle cx="32" cy="32" r="3.2" fill="${glyphColor}"/>
          <path d="M32 14 V19 M32 45 V50 M14 32 H19 M45 32 H50" stroke="${glyphColor}" stroke-width="1.5" stroke-linecap="round"/>`;
        break;
      case "speed_runner":
        glyph = `
          <circle cx="32" cy="32" r="14.5" stroke="${glyphColor}" stroke-width="1.4" stroke-dasharray="3 2.5"/>
          <polygon points="35,16 23,34 31,34 29,48 42,29 34,29" fill="${accentColor}" stroke="${glyphColor}" stroke-width="1.1" stroke-linejoin="round"/>`;
        break;
      case "light_master":
        glyph = `
          <circle cx="32" cy="32" r="8" fill="${accentColor}" stroke="${glyphColor}" stroke-width="1.5"/>
          <g stroke="${glyphColor}" stroke-width="1.7" stroke-linecap="round">
            <line x1="32" y1="14" x2="32" y2="20"/>
            <line x1="32" y1="44" x2="32" y2="50"/>
            <line x1="14" y1="32" x2="20" y2="32"/>
            <line x1="44" y1="32" x2="50" y2="32"/>
            <line x1="19" y1="19" x2="24" y2="24"/>
            <line x1="40" y1="40" x2="45" y2="45"/>
            <line x1="45" y1="19" x2="40" y2="24"/>
            <line x1="24" y1="40" x2="19" y2="45"/>
          </g>`;
        break;
      case "dual_expedition":
        glyph = `
          <circle cx="32" cy="32" r="15" stroke="${glyphColor}" stroke-width="1.4"/>
          <polygon points="32,16 36.2,26.8 47.6,27.2 38.6,34.4 41.8,45.6 32,39.2 22.2,45.6 25.4,34.4 16.4,27.2 27.8,26.8" fill="${accentColor}" fill-opacity="0.92" stroke="${glyphColor}" stroke-width="1.2" stroke-linejoin="round"/>`;
        break;
      case "crown_conqueror":
      case "five_horizon_crown":
        glyph = `
          <path d="M16 42 L19 23 L27 32 L32 18 L37 32 L45 23 L48 42 Z" fill="${glyphColor}" fill-opacity="0.28" stroke="#ffd166" stroke-width="1.7" stroke-linejoin="round"/>
          <rect x="16" y="44" width="32" height="3.5" rx="1.5" fill="#ffd166"/>
          <circle cx="32" cy="17" r="2.6" fill="${accentColor}"/>
          <circle cx="19" cy="22" r="2.1" fill="#8cffda"/>
          <circle cx="45" cy="22" r="2.1" fill="#8cffda"/>`;
        break;
      case "aurora_prism":
      default:
        return `
          <svg viewBox="0 0 64 64" class="award-svg is-prism" aria-hidden="true">
            <defs>
              <linearGradient id="${uid}_g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#9effea"/>
                <stop offset="50%" stop-color="#48e0ff"/>
                <stop offset="100%" stop-color="#7c96ff"/>
              </linearGradient>
            </defs>
            <circle cx="32" cy="32" r="28" stroke="${glyphColor}" stroke-opacity="0.4" stroke-width="1.2" stroke-dasharray="4 3" fill="none"/>
            <polygon points="32,6 50,24 44,52 20,52 14,24" fill="${coreFill}" stroke="url(#${uid}_g)" stroke-width="2" stroke-linejoin="round"/>
            <polygon points="32,6 50,24 32,33" fill="#b8fff4" fill-opacity="0.34"/>
            <polygon points="32,6 14,24 32,33" fill="#4ce3ff" fill-opacity="0.22"/>
            <polygon points="32,33 50,24 44,52 20,52 14,24" fill="url(#${uid}_g)" fill-opacity="0.16"/>
            <polygon points="32,15 41,28 32,44 23,28" fill="${accentColor}" fill-opacity="0.92"/>
          </svg>`;
    }

    return `
      <svg viewBox="0 0 64 64" class="award-svg" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}_rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${rimHi}"/>
            <stop offset="100%" stop-color="${rimLo}"/>
          </linearGradient>
        </defs>
        <polygon points="32,4 54,16.5 54,47.5 32,60 10,47.5 10,16.5" fill="${coreFill}" stroke="url(#${uid}_rim)" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="32,9 49.5,19 49.5,45 32,55 14.5,45 14.5,19" fill="none" stroke="${glyphColor}" stroke-opacity="0.32" stroke-width="1"/>
        ${glyph}
      </svg>`;
  }

  /**
   * Persistent five-level progression, level records, achievements, timestamps, and expedition rewards.
   * Stored strictly separately from active level state; never bypasses mandatory gameplay objectives.
   */
  class ProgressionManager {
    constructor(storageKey = "glacier_aperture_progress_v1") {
      this.storageKey = storageKey;
      this.storageAvailable = false;
      this.data = this._defaultData();
      this.load();
    }

    _defaultData() {
      const completedLevels = {};
      const completionsCount = {};
      const bestTimes = {};
      for (const id of LEVEL_IDS) {
        completedLevels[id] = false;
        completionsCount[id] = 0;
        bestTimes[id] = null;
      }
      return {
        saveVersion: 2,
        completedLevels,
        completionsCount,
        bestTimes,
        bestExposureRemaining: null,
        zeroRetryClears: 0,
        totalSilhouettesCaptured: 0,
        achievements: {},
        seenAchievements: {},
        recentUnlocks: [],
        rewardUnlocked: false,
        rewardUnlockedAt: null,
        crownMasterUnlocked: false,
        crownMasterUnlockedAt: null,
      };
    }

    _getStorage() {
      try {
        if (typeof window === "undefined" || !window.localStorage) return null;
        const ls = window.localStorage;
        const probe = "__ga_probe__";
        ls.setItem(probe, "1");
        ls.removeItem(probe);
        return ls;
      } catch (_err) {
        return null;
      }
    }

    load() {
      const fresh = this._defaultData();
      const ls = this._getStorage();
      this.storageAvailable = Boolean(ls);
      if (!ls) {
        this.data = fresh;
        return;
      }
      try {
        const raw = ls.getItem(this.storageKey);
        if (!raw) {
          this.data = fresh;
          return;
        }
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") {
          this.data = fresh;
          return;
        }
        for (const lvl of LEVEL_IDS) {
          fresh.completedLevels[lvl] = Boolean(
            parsed.completedLevels && parsed.completedLevels[lvl]
          );
          const count = Number(parsed.completionsCount && parsed.completionsCount[lvl]);
          fresh.completionsCount[lvl] = Number.isFinite(count) && count >= 0 ? Math.floor(count) : 0;
          const bt = parsed.bestTimes ? parsed.bestTimes[lvl] : null;
          fresh.bestTimes[lvl] =
            typeof bt === "number" && Number.isFinite(bt) && bt > 0 ? bt : null;
        }
        const tot = Number(parsed.totalSilhouettesCaptured);
        fresh.totalSilhouettesCaptured =
          Number.isFinite(tot) && tot >= 0 ? Math.floor(tot) : 0;

        if (typeof parsed.bestExposureRemaining === "number" && Number.isFinite(parsed.bestExposureRemaining) && parsed.bestExposureRemaining >= 0) {
          fresh.bestExposureRemaining = parsed.bestExposureRemaining;
        }
        const zc = Number(parsed.zeroRetryClears);
        fresh.zeroRetryClears = Number.isFinite(zc) && zc >= 0 ? Math.floor(zc) : 0;

        if (parsed.achievements && typeof parsed.achievements === "object") {
          for (const [id, ts] of Object.entries(parsed.achievements)) {
            if (VALID_ACHIEVEMENT_IDS.has(id) && typeof ts === "number" && Number.isFinite(ts)) {
              fresh.achievements[id] = ts;
            }
          }
        }

        const hasSeenMap = parsed.seenAchievements && typeof parsed.seenAchievements === "object";
        if (hasSeenMap) {
          for (const id of Object.keys(fresh.achievements)) {
            if (parsed.seenAchievements[id]) fresh.seenAchievements[id] = true;
          }
        } else {
          // Legacy save upgrade: treat pre-existing unlocks as already viewed so no false NEW flags appear
          for (const id of Object.keys(fresh.achievements)) {
            fresh.seenAchievements[id] = true;
          }
        }

        if (Array.isArray(parsed.recentUnlocks)) {
          for (const item of parsed.recentUnlocks) {
            if (item && VALID_ACHIEVEMENT_IDS.has(item.id) && fresh.achievements[item.id]) {
              fresh.recentUnlocks.push({
                id: item.id,
                timestamp: typeof item.timestamp === "number" ? item.timestamp : fresh.achievements[item.id],
              });
            }
          }
        } else {
          fresh.recentUnlocks = Object.entries(fresh.achievements)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 4)
            .map(([id, timestamp]) => ({ id, timestamp }));
        }

        // Legacy migration: preserve prior 2-sector rewardUnlocked/dual_expedition OR unlock when Sectors 1 & 2 clear
        const dualDone = Boolean(fresh.completedLevels[1] && fresh.completedLevels[2]);
        fresh.rewardUnlocked = Boolean(parsed.rewardUnlocked) || Boolean(fresh.achievements.dual_expedition) || dualDone;
        fresh.rewardUnlockedAt =
          typeof parsed.rewardUnlockedAt === "number" && Number.isFinite(parsed.rewardUnlockedAt)
            ? parsed.rewardUnlockedAt
            : fresh.rewardUnlocked
              ? (fresh.achievements.dual_expedition || Date.now())
              : null;

        const allFiveDone = LEVEL_IDS.every((id) => fresh.completedLevels[id]);
        fresh.crownMasterUnlocked = Boolean(parsed.crownMasterUnlocked) || Boolean(fresh.achievements.crown_conqueror) || allFiveDone;
        fresh.crownMasterUnlockedAt =
          typeof parsed.crownMasterUnlockedAt === "number" && Number.isFinite(parsed.crownMasterUnlockedAt)
            ? parsed.crownMasterUnlockedAt
            : fresh.crownMasterUnlocked
              ? (fresh.achievements.crown_conqueror || Date.now())
              : null;
        this.data = fresh;
      } catch (_err) {
        this.data = fresh;
      }
    }

    save() {
      const ls = this._getStorage();
      this.storageAvailable = Boolean(ls);
      if (!ls) return false;
      try {
        ls.setItem(this.storageKey, JSON.stringify(this.data));
        return true;
      } catch (_err) {
        return false;
      }
    }

    reset() {
      this.data = this._defaultData();
      const ls = this._getStorage();
      this.storageAvailable = Boolean(ls);
      if (ls) {
        try {
          ls.removeItem(this.storageKey);
        } catch (_err) {}
      }
    }

    _unlockAchievement(id, unlockedList) {
      if (!VALID_ACHIEVEMENT_IDS.has(id) || this.data.achievements[id]) return;
      const nowTs = Date.now();
      this.data.achievements[id] = nowTs;
      this.data.recentUnlocks = [
        { id, timestamp: nowTs },
        ...this.data.recentUnlocks.filter((r) => r.id !== id),
      ].slice(0, 4);
      const meta = ACHIEVEMENTS_CATALOG.find((a) => a.id === id);
      if (meta) unlockedList.push({ ...meta, unlockedAt: nowTs, isSpecialReward: false });
    }

    markAllSeen() {
      let changed = false;
      for (const id of Object.keys(this.data.achievements)) {
        if (!this.data.seenAchievements[id]) {
          this.data.seenAchievements[id] = true;
          changed = true;
        }
      }
      if (changed) this.save();
    }

    getUnreadCount() {
      let unread = 0;
      for (const id of Object.keys(this.data.achievements)) {
        if (!this.data.seenAchievements[id]) unread++;
      }
      return unread;
    }

    getCompletionPercentage() {
      return Math.round((this.getUnlockedAchievementCount() / ACHIEVEMENTS_CATALOG.length) * 100);
    }

    recordSilhouetteCapture() {
      this.data.totalSilhouettesCaptured += 1;
      const newlyUnlocked = [];
      if (this.data.totalSilhouettesCaptured >= 1) {
        this._unlockAchievement("first_capture", newlyUnlocked);
      }
      if (this.data.totalSilhouettesCaptured >= 5) {
        this._unlockAchievement("collector_5", newlyUnlocked);
      }
      this.save();
      return newlyUnlocked;
    }

    recordLevelCompletion(levelId, timeSec, exposureLeft, retryCount = 0) {
      const cfg = LEVEL_CONFIGS[levelId] || LEVEL_CONFIGS[1];
      const lvl = cfg.id;
      const cleanTime = Number.isFinite(timeSec) && timeSec > 0 ? timeSec : 0.1;
      const cleanExp = Number.isFinite(exposureLeft) && exposureLeft >= 0 ? Number(exposureLeft.toFixed(2)) : 0;

      this.data.completedLevels[lvl] = true;
      this.data.completionsCount[lvl] = (this.data.completionsCount[lvl] || 0) + 1;

      const prevBest = this.data.bestTimes[lvl];
      const isNewBest = prevBest === null || cleanTime < prevBest;
      if (isNewBest) {
        this.data.bestTimes[lvl] = Number(cleanTime.toFixed(2));
      }

      if (this.data.bestExposureRemaining === null || cleanExp > this.data.bestExposureRemaining) {
        this.data.bestExposureRemaining = cleanExp;
      }
      if (retryCount === 0) {
        this.data.zeroRetryClears = (this.data.zeroRetryClears || 0) + 1;
      }

      const newlyUnlocked = [];
      if (lvl === 1) this._unlockAchievement("ridge_clear", newlyUnlocked);
      if (lvl === 2) this._unlockAchievement("icefield_clear", newlyUnlocked);
      if (lvl === 3) this._unlockAchievement("veil_clear", newlyUnlocked);
      if (lvl === 4) this._unlockAchievement("abyss_clear", newlyUnlocked);
      if (lvl === 5) this._unlockAchievement("crown_clear", newlyUnlocked);
      if (retryCount === 0) this._unlockAchievement("no_fall_sector", newlyUnlocked);
      if (cleanTime <= (cfg.speedTargetSec || 70)) {
        this._unlockAchievement("speed_runner", newlyUnlocked);
      }
      if (cleanExp >= 1.8) {
        this._unlockAchievement("light_master", newlyUnlocked);
      }

      const hadReward = this.data.rewardUnlocked;
      if (this.data.completedLevels[1] && this.data.completedLevels[2]) {
        this.data.rewardUnlocked = true;
        if (!this.data.rewardUnlockedAt) {
          this.data.rewardUnlockedAt = Date.now();
        }
        this._unlockAchievement("dual_expedition", newlyUnlocked);
      }

      const hadCrown = this.data.crownMasterUnlocked;
      const allSectorsDone = LEVEL_IDS.every((id) => this.data.completedLevels[id]);
      if (allSectorsDone) {
        this.data.crownMasterUnlocked = true;
        if (!this.data.crownMasterUnlockedAt) {
          this.data.crownMasterUnlockedAt = Date.now();
        }
        this._unlockAchievement("crown_conqueror", newlyUnlocked);
      }

      this.save();
      return {
        isNewBest,
        newlyUnlocked,
        rewardJustUnlocked: !hadReward && this.data.rewardUnlocked,
        crownJustUnlocked: !hadCrown && this.data.crownMasterUnlocked,
      };
    }

    getCompletedSectorCount() {
      let count = 0;
      for (const id of LEVEL_IDS) {
        if (this.data.completedLevels[id]) count++;
      }
      return count;
    }

    getUnlockedAchievementCount() {
      return Object.keys(this.data.achievements).length;
    }
  }

  /**
   * Normalizes an angle in radians to [-PI, PI].
   */
  function normalizeAngle(angle) {
    let a = angle;
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  }

  const TWO_PI = Math.PI * 2;
  const _ctxCacheMap = typeof WeakMap === "function" ? new WeakMap() : null;

  function getCtxRenderCache(ctx) {
    if (!ctx || !_ctxCacheMap) return null;
    let cache = _ctxCacheMap.get(ctx);
    if (!cache) {
      cache = Object.create(null);
      _ctxCacheMap.set(ctx, cache);
    }
    return cache;
  }

  function getCachedRadialGlow(ctx, key, r0, r1, stops) {
    const cache = getCtxRenderCache(ctx);
    if (cache && cache[key]) return cache[key];
    const grad = ctx.createRadialGradient(0, 0, r0, 0, 0, r1);
    for (let i = 0; i < stops.length; i++) {
      grad.addColorStop(stops[i][0], stops[i][1]);
    }
    if (cache) cache[key] = grad;
    return grad;
  }

  const STAR_ALPHA_STEPS = 16;
  const STAR_COLORS_RIDGE = Array.from({ length: STAR_ALPHA_STEPS }, (_, i) => {
    const a = 0.35 + (i / (STAR_ALPHA_STEPS - 1)) * 0.55;
    return `rgba(195, 240, 255, ${a.toFixed(2)})`;
  });
  const STAR_COLORS_ICEFIELD = Array.from({ length: STAR_ALPHA_STEPS }, (_, i) => {
    const a = 0.35 + (i / (STAR_ALPHA_STEPS - 1)) * 0.55;
    return `rgba(175, 225, 255, ${a.toFixed(2)})`;
  });
  const SNOW_BAND_ALPHAS = [0.28, 0.48, 0.68, 0.84];

  function buildDialTicks(outerRadius) {
    const r1 = outerRadius - 2;
    const r2 = outerRadius + 2;
    const ticks = [];
    for (let i = 0; i < 12; i++) {
      const a = (i * TWO_PI) / 12;
      const c = Math.cos(a);
      const s = Math.sin(a);
      ticks.push({ x1: c * r1, y1: s * r1, x2: c * r2, y2: s * r2 });
    }
    return ticks;
  }
  const APERTURE_DIAL_TICKS_T1 = buildDialTicks(24);
  const APERTURE_DIAL_TICKS_T2 = buildDialTicks(26);

  /**
   * Procedural Web Audio API synthesizer for arctic ambience and gameplay SFX.
   * Initializes strictly after the first user interaction to comply with browser autoplay rules.
   */
  class AudioSystem {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.sfxGain = null;
      this.ambienceGain = null;
      this.noiseBuffer = null;
      this.initialized = false;
      this.muted = false;
      this.masterVolume = 1.0;
      this.sfxVolume = 1.0;
      this.musicVolume = 1.0;
      this.isPlayingIntensity = false;
      this.ambienceLevelId = 1;
      this.shadowWarningState = "CLEAR";
      this.lastTickTime = 0;
      this.lastMisalignTime = -10;
      this.lastShadowWarnTime = -10;
      this.lastCorniceWarnTime = -10;
      this.activeVoices = 0;
      this.maxVoices = 16;
      this._ambienceNodes = [];
      this._windFilter = null;
      this._droneGain = null;
      this._shimmerGain = null;
      this._unlockInProgress = false;
      this._suspendedByVisibility = false;
      this.destroyed = false;
    }

    unlock() {
      if (this.destroyed || this._unlockInProgress) return;
      if (this.ctx) {
        this.resumeIfNeeded();
        return;
      }

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this._unlockInProgress = true;
      try {
        const ctx = new AudioCtx();
        this.ctx = ctx;

        if (typeof ctx.addEventListener === "function") {
          this._onCtxStateChange = () => {
            if (this.ctx && this.ctx.state === "running" && this.masterGain) {
              this._syncMasterGain(0.18);
            }
          };
          ctx.addEventListener("statechange", this._onCtxStateChange);
        }

        this.masterGain = ctx.createGain();
        const initialGain = this.muted ? 0 : 0.42 * this.masterVolume;
        this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(initialGain, ctx.currentTime, 0.14);
        this.masterGain.connect(ctx.destination);

        this.sfxGain = ctx.createGain();
        this.sfxGain.gain.value = this.sfxVolume;
        this.sfxGain.connect(this.masterGain);

        this.noiseBuffer = this._createNoiseBuffer();
        this._startAmbience();
        this.initialized = true;

        if (ctx.state === "suspended" && typeof ctx.resume === "function") {
          ctx.resume().catch(() => {});
        }
      } catch (_err) {
        this.ctx = null;
      } finally {
        this._unlockInProgress = false;
      }
    }

    resumeIfNeeded() {
      if (!this.ctx || this.destroyed) return;
      if (this.ctx.state === "suspended" || this.ctx.state === "interrupted") {
        if (typeof this.ctx.resume === "function") {
          this.ctx.resume().then(() => {
            this._suspendedByVisibility = false;
            this._syncMasterGain(0.12);
          }).catch(() => {});
        }
      }
    }

    onAppVisibilityChange(hidden) {
      if (!this.ctx || this.destroyed) return;
      if (hidden) {
        this._suspendedByVisibility = true;
        if (this.masterGain) {
          this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.04);
        }
        if (this.ctx.state === "running" && typeof this.ctx.suspend === "function") {
          this.ctx.suspend().catch(() => {});
        }
      } else if (this._suspendedByVisibility) {
        this.resumeIfNeeded();
      }
    }

    toggleMute() {
      this.muted = !this.muted;
      this._syncMasterGain(0.035);
      return this.muted;
    }

    setMasterVolume(norm) {
      this.masterVolume = Math.max(0, Math.min(1, norm));
      this._syncMasterGain(0.035);
    }

    setSfxVolume(norm) {
      this.sfxVolume = Math.max(0, Math.min(1, norm));
      if (this.sfxGain && this.ctx) {
        this.sfxGain.gain.setTargetAtTime(this.sfxVolume, this.ctx.currentTime, 0.03);
      }
    }

    setMusicVolume(norm) {
      this.musicVolume = Math.max(0, Math.min(1, norm));
      this.setAmbienceContext(this.isPlayingIntensity, this.ambienceLevelId, this.shadowWarningState);
    }

    _syncMasterGain(tau = 0.04) {
      if (this.masterGain && this.ctx) {
        const target = this.muted ? 0 : 0.42 * this.masterVolume;
        this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, tau);
      }
    }

    setAmbienceContext(isPlaying, levelId = 1, shadowWarning = "CLEAR") {
      const cfg = LEVEL_CONFIGS[levelId] || LEVEL_CONFIGS[1];
      this.isPlayingIntensity = Boolean(isPlaying);
      this.ambienceLevelId = cfg.id;
      this.shadowWarningState = shadowWarning || "CLEAR";
      if (!this.ambienceGain || !this.ctx) return;

      const now = this.ctx.currentTime;
      const baseVol = this.isPlayingIntensity ? 0.2 : 0.095;
      this.ambienceGain.gain.setTargetAtTime(baseVol * this.musicVolume, now, 0.28);

      if (this._windFilter) {
        const dangerBoost = this.isPlayingIntensity && this.shadowWarningState === "DANGER" ? 85 : 0;
        const baseFreq = cfg.ambienceFreq || 340;
        this._windFilter.frequency.setTargetAtTime(
          (this.isPlayingIntensity ? baseFreq : 250) + dangerBoost,
          now,
          0.35
        );
      }
      if (this._droneGain) {
        const droneTarget = this.isPlayingIntensity ? (cfg.ambienceDrone || 0.095) : 0.055;
        this._droneGain.gain.setTargetAtTime(droneTarget, now, 0.35);
      }
      if (this._shimmerGain) {
        const shimmerTarget = this.isPlayingIntensity ? 0.038 : 0.022;
        this._shimmerGain.gain.setTargetAtTime(shimmerTarget, now, 0.35);
      }
    }

    _createNoiseBuffer() {
      const sampleRate = this.ctx.sampleRate;
      const length = sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        // Soft pink-ish arctic wind noise
        lastOut = (lastOut + 0.04 * white) / 1.04;
        data[i] = lastOut * 2.8;
      }
      return buffer;
    }

    _startAmbience() {
      if (!this.ctx || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;

      this.ambienceGain = this.ctx.createGain();
      this.ambienceGain.gain.setValueAtTime(0.0001, now);
      this.ambienceGain.gain.setTargetAtTime(
        (this.isPlayingIntensity ? 0.2 : 0.095) * this.musicVolume,
        now,
        0.35
      );
      this.ambienceGain.connect(this.masterGain);

      // Layer 1: Primary sweeping arctic valley wind
      const windSource = this.ctx.createBufferSource();
      windSource.buffer = this.noiseBuffer;
      windSource.loop = true;

      const windFilter = this.ctx.createBiquadFilter();
      windFilter.type = "bandpass";
      windFilter.frequency.value = 340;
      windFilter.Q.value = 1.55;
      this._windFilter = windFilter;

      const windLfo = this.ctx.createOscillator();
      const windLfoGain = this.ctx.createGain();
      windLfo.frequency.value = 0.12;
      windLfoGain.gain.value = 135;
      windLfo.connect(windLfoGain);
      windLfoGain.connect(windFilter.frequency);

      windSource.connect(windFilter);
      windFilter.connect(this.ambienceGain);
      windSource.start();
      windLfo.start();

      // Layer 2: Crisp high-altitude crystalline breeze shimmer
      const shimmerFilter = this.ctx.createBiquadFilter();
      shimmerFilter.type = "highpass";
      shimmerFilter.frequency.value = 1450;
      shimmerFilter.Q.value = 0.9;
      const shimmerGain = this.ctx.createGain();
      shimmerGain.gain.value = this.isPlayingIntensity ? 0.038 : 0.022;
      this._shimmerGain = shimmerGain;
      windSource.connect(shimmerFilter);
      shimmerFilter.connect(shimmerGain);
      shimmerGain.connect(this.ambienceGain);

      // Layer 3: Deep glacial sub-harmonic pad (A1 + A2 + subtle E3 fifth)
      const subDrone = this.ctx.createOscillator();
      const drone = this.ctx.createOscillator();
      const fifthPad = this.ctx.createOscillator();
      const droneGain = this.ctx.createGain();
      subDrone.type = "sine";
      subDrone.frequency.value = 55; // A1
      drone.type = "sine";
      drone.frequency.value = 110; // A2
      fifthPad.type = "triangle";
      fifthPad.frequency.value = 164.81; // E3

      const fifthGain = this.ctx.createGain();
      fifthGain.gain.value = 0.35;
      droneGain.gain.value = this.isPlayingIntensity ? 0.085 : 0.055;
      this._droneGain = droneGain;

      subDrone.connect(droneGain);
      drone.connect(droneGain);
      fifthPad.connect(fifthGain);
      fifthGain.connect(droneGain);
      droneGain.connect(this.ambienceGain);

      subDrone.start();
      drone.start();
      fifthPad.start();

      this._ambienceNodes = [
        windSource,
        windLfo,
        subDrone,
        drone,
        fifthPad,
        windFilter,
        windLfoGain,
        shimmerFilter,
        shimmerGain,
        fifthGain,
        droneGain,
        this.ambienceGain,
      ];
    }

    _noiseBurst(duration, cutoffFreq, filterType = "bandpass", volume = 0.14, delay = 0, q = 1.2) {
      if (!this.ctx || !this.noiseBuffer || this.muted || this.destroyed) return;
      if (this.activeVoices >= this.maxVoices) return;

      const now = this.ctx.currentTime + delay;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.value = cutoffFreq;
      filter.Q.value = q;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.012, duration * 0.2));
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain || this.masterGain);

      this.activeVoices++;
      let cleaned = false;
      src.onended = () => {
        if (cleaned) return;
        cleaned = true;
        this.activeVoices = Math.max(0, this.activeVoices - 1);
        src.onended = null;
        for (const node of [src, filter, gain]) {
          if (node && typeof node.disconnect === "function") {
            try {
              node.disconnect();
            } catch (_err) {}
          }
        }
      };

      src.start(now, Math.random() * 0.8);
      src.stop(now + duration + 0.02);
    }

    _tone(freqStart, freqEnd, duration, type = "sine", volume = 0.2, delay = 0) {
      if (!this.ctx || this.muted || this.destroyed) return;
      if (this.activeVoices >= this.maxVoices) return;
      if (volume < 0.06 && this.activeVoices >= 12) return;

      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
      }

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.015, duration * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.sfxGain || this.masterGain);

      this.activeVoices++;
      let cleaned = false;
      osc.onended = () => {
        if (cleaned) return;
        cleaned = true;
        this.activeVoices = Math.max(0, this.activeVoices - 1);
        osc.onended = null;
        if (typeof osc.disconnect === "function") {
          try {
            osc.disconnect();
          } catch (_err) {}
        }
        if (typeof gain.disconnect === "function") {
          try {
            gain.disconnect();
          } catch (_err) {}
        }
      };

      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    destroy() {
      this.destroyed = true;
      if (this.ctx && this._onCtxStateChange && typeof this.ctx.removeEventListener === "function") {
        try {
          this.ctx.removeEventListener("statechange", this._onCtxStateChange);
        } catch (_err) {}
      }
      this._onCtxStateChange = null;
      for (const node of this._ambienceNodes) {
        if (!node) continue;
        if (typeof node.stop === "function") {
          try {
            node.stop();
          } catch (_err) {}
        }
        if (typeof node.disconnect === "function") {
          try {
            node.disconnect();
          } catch (_err) {}
        }
      }
      this._ambienceNodes = [];
      this._windFilter = null;
      this._droneGain = null;
      this._shimmerGain = null;
      for (const node of [this.sfxGain, this.masterGain]) {
        if (node && typeof node.disconnect === "function") {
          try {
            node.disconnect();
          } catch (_err) {}
        }
      }
      if (this.ctx && typeof this.ctx.close === "function") {
        try {
          const p = this.ctx.close();
          if (p && typeof p.catch === "function") p.catch(() => {});
        } catch (_err) {}
      }
      this.ctx = null;
      this.masterGain = null;
      this.sfxGain = null;
      this.ambienceGain = null;
      this.noiseBuffer = null;
      this.initialized = false;
      this.activeVoices = 0;
    }

    playTransition(isStart = true) {
      if (!this.ctx || this.muted || this.destroyed) return;
      if (isStart) {
        this._noiseBurst(0.28, 720, "bandpass", 0.08, 0, 1.4);
        this._tone(293.66, 440, 0.24, "sine", 0.075, 0.02);
      } else {
        this._noiseBurst(0.2, 420, "lowpass", 0.06, 0, 1.0);
      }
    }

    playJump() {
      this._noiseBurst(0.06, 1100, "highpass", 0.075, 0, 0.8);
      this._tone(220, 500, 0.14, "triangle", 0.15);
      this._tone(360, 740, 0.11, "sine", 0.085, 0.015);
    }

    playLand() {
      this._noiseBurst(0.08, 480, "bandpass", 0.13, 0, 1.1);
      this._tone(145, 58, 0.09, "triangle", 0.13);
    }

    playApertureTick(nearTarget = false) {
      if (!this.ctx || this.muted || this.destroyed) return;
      const now = this.ctx.currentTime;
      if (now - this.lastTickTime < 0.068) return;
      this.lastTickTime = now;
      this._noiseBurst(0.015, nearTarget ? 2100 : 1600, "highpass", 0.025, 0, 1.5);
      if (nearTarget) {
        this._tone(940, 660, 0.028, "triangle", 0.04);
      } else {
        this._tone(760, 520, 0.024, "triangle", 0.032);
      }
    }

    playCrystalTune(aligned = false) {
      if (aligned) {
        this._noiseBurst(0.03, 2800, "highpass", 0.045, 0, 1.8);
        this._tone(740, 1108.73, 0.14, "sine", 0.11);
        this._tone(1479.98, 1479.98, 0.16, "triangle", 0.06, 0.04);
      } else {
        this._tone(520, 620, 0.065, "triangle", 0.07);
      }
    }

    playAlignmentLock() {
      this._noiseBurst(0.02, 2400, "bandpass", 0.04, 0, 2.0);
      this._tone(659.25, 880, 0.09, "sine", 0.12);
      this._tone(987.77, 1318.5, 0.14, "sine", 0.09, 0.035);
    }

    playMisalignedExpose() {
      if (!this.ctx || this.muted || this.destroyed) return;
      const now = this.ctx.currentTime;
      if (now - this.lastMisalignTime < 0.32) return;
      this.lastMisalignTime = now;
      this._tone(230, 155, 0.08, "square", 0.045);
    }

    playShutter(isOpen) {
      if (isOpen) {
        this._noiseBurst(0.055, 1650, "bandpass", 0.06, 0, 1.6);
        this._tone(440, 780, 0.075, "triangle", 0.11);
      } else {
        this._noiseBurst(0.045, 920, "bandpass", 0.045, 0, 1.4);
        this._tone(580, 260, 0.065, "triangle", 0.09);
      }
    }

    playCapture() {
      this._noiseBurst(0.18, 2200, "highpass", 0.06, 0.02, 1.1);
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
      notes.forEach((freq, i) => {
        this._tone(freq, freq * 1.008, 0.28, "sine", 0.15, i * 0.06);
      });
      this._tone(1567.98, 1567.98, 0.36, "triangle", 0.07, 0.22);
    }

    playShadowWarning(level) {
      if (!this.ctx || this.muted || this.destroyed) return;
      const now = this.ctx.currentTime;
      const isDanger = level === "DANGER";
      const cooldown = isDanger ? 0.45 : 0.92;
      if (now - this.lastShadowWarnTime < cooldown) return;
      this.lastShadowWarnTime = now;
      if (isDanger) {
        this._tone(96, 72, 0.16, "triangle", 0.11);
        this._tone(233.08, 207.65, 0.12, "sine", 0.055, 0.04);
      } else {
        this._tone(78, 66, 0.18, "sine", 0.075);
      }
    }

    playCorniceWarning() {
      if (!this.ctx || this.muted || this.destroyed) return;
      const now = this.ctx.currentTime;
      if (now - this.lastCorniceWarnTime < 0.4) return;
      this.lastCorniceWarnTime = now;
      this._noiseBurst(0.07, 2300, "highpass", 0.07, 0, 1.8);
      this._tone(1480, 740, 0.09, "triangle", 0.075);
    }

    playCorniceCollapse() {
      this._noiseBurst(0.24, 420, "lowpass", 0.2, 0, 1.0);
      this._tone(165, 44, 0.24, "sawtooth", 0.14);
      this._tone(92, 36, 0.28, "triangle", 0.14, 0.03);
    }

    playCrash() {
      this._noiseBurst(0.18, 1200, "bandpass", 0.18, 0, 1.0);
      this._tone(190, 48, 0.28, "sawtooth", 0.2);
      this._tone(420, 110, 0.18, "square", 0.09, 0.02);
    }

    playShadowCatch() {
      this._noiseBurst(0.28, 620, "bandpass", 0.16, 0, 1.3);
      this._tone(220, 58, 0.38, "sawtooth", 0.21);
      this._tone(155.56, 45, 0.44, "triangle", 0.18, 0.05);
    }

    playVictory(isFinal) {
      this._noiseBurst(0.22, 1800, "highpass", 0.055, 0, 1.0);
      const notes = isFinal
        ? [440, 554.37, 659.25, 880, 1108.73, 1318.51]
        : [440, 554.37, 659.25, 880];
      notes.forEach((freq, i) => {
        this._tone(freq, freq, isFinal && i === notes.length - 1 ? 0.55 : 0.34, "triangle", 0.15, i * 0.09);
        this._tone(freq * 0.5, freq * 0.5, 0.32, "sine", 0.07, i * 0.09);
      });
    }

    playUiClick() {
      if (!this.ctx || this.muted || this.destroyed) return;
      const now = this.ctx.currentTime;
      if (now - (this.lastUiClickTime || -10) < 0.08) return;
      this.lastUiClickTime = now;
      this._tone(1046.5, 1318.5, 0.036, "sine", 0.042);
    }

    playAchievementAward(isLegendary = false) {
      if (!this.ctx || this.muted || this.destroyed) return;
      if (isLegendary) {
        this._noiseBurst(0.24, 2400, "highpass", 0.055, 0, 1.0);
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
        notes.forEach((f, idx) => {
          this._tone(f, f * 1.005, 0.38, "sine", 0.13, idx * 0.065);
          this._tone(f * 0.5, f * 0.5, 0.34, "triangle", 0.06, idx * 0.065);
        });
      } else {
        this._tone(659.25, 659.25, 0.18, "sine", 0.11, 0);
        this._tone(987.77, 1046.5, 0.24, "sine", 0.12, 0.065);
        this._tone(1318.51, 1318.51, 0.28, "triangle", 0.065, 0.13);
      }
    }
  }

  /**
   * Tracks keyboard, mouse, and touch input with edge-triggering, focus guards, and scroll safety.
   */
  class InputManager {
    constructor(canvas, onUserGesture, isGameplayActive = () => false) {
      this.canvas = canvas;
      this.onUserGesture = onUserGesture;
      this.isGameplayActive = isGameplayActive;
      this.keysDown = new Set();
      this.keysPressed = new Set();
      this.keysReleased = new Set();
      this._horizStack = [];
      this._rotStack = [];

      this.mouse = {
        x: CONFIG.WIDTH * 0.5,
        y: CONFIG.HEIGHT * 0.5,
        clientX: null,
        clientY: null,
        inCanvas: false,
        isDown: false,
        justClicked: false,
        movedThisFrame: false,
      };

      this.touch = {
        left: false,
        right: false,
        jump: false,
        rotCcw: false,
        rotCw: false,
        expose: false,
        interact: false,
      };
      this._touchHorizStack = [];
      this._touchRotStack = [];
      this._lastTouchAt = -10000;
      this.touchDetected =
        typeof navigator !== "undefined" && Number(navigator.maxTouchPoints) > 0;

      this._listeners = [];
      this._bindEvents();
    }

    _on(target, type, handler, opts) {
      if (!target || typeof target.addEventListener !== "function") return;
      target.addEventListener(type, handler, opts);
      this._listeners.push({ target, type, handler, opts });
    }

    destroy() {
      for (const entry of this._listeners) {
        if (entry.target && typeof entry.target.removeEventListener === "function") {
          entry.target.removeEventListener(entry.type, entry.handler, entry.opts);
        }
      }
      this._listeners = [];
      this.clearAll();
    }

    _isTypingTarget(target) {
      if (!target || typeof target !== "object") return false;
      const tag = target.tagName ? String(target.tagName).toUpperCase() : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
      if (target.isContentEditable) return true;
      if (typeof target.closest === "function" && target.closest("[contenteditable='true']")) {
        return true;
      }
      return false;
    }

    _isButtonTarget(target) {
      if (!target || typeof target !== "object") return false;
      const tag = target.tagName ? String(target.tagName).toUpperCase() : "";
      if (tag === "BUTTON" || tag === "A") return true;
      if (typeof target.closest === "function" && target.closest("button, a[href]")) {
        return true;
      }
      return false;
    }

    _syncDirectionStacks() {
      const leftHeld = this.keysDown.has("KeyA") || this.keysDown.has("ArrowLeft");
      const rightHeld = this.keysDown.has("KeyD") || this.keysDown.has("ArrowRight");
      this._horizStack = this._horizStack.filter((d) => (d === "left" ? leftHeld : rightHeld));

      const ccwHeld = this.keysDown.has("KeyQ");
      const cwHeld = this.keysDown.has("KeyE");
      this._rotStack = this._rotStack.filter((d) => (d === "ccw" ? ccwHeld : cwHeld));
    }

    _pushDirectionForCode(code) {
      if (code === "KeyA" || code === "ArrowLeft") {
        this._horizStack = this._horizStack.filter((d) => d !== "left");
        this._horizStack.push("left");
      } else if (code === "KeyD" || code === "ArrowRight") {
        this._horizStack = this._horizStack.filter((d) => d !== "right");
        this._horizStack.push("right");
      } else if (code === "KeyQ") {
        this._rotStack = this._rotStack.filter((d) => d !== "ccw");
        this._rotStack.push("ccw");
      } else if (code === "KeyE") {
        this._rotStack = this._rotStack.filter((d) => d !== "cw");
        this._rotStack.push("cw");
      }
    }

    setTouchControl(action, isPressed, isTouchOrigin = true) {
      const active = Boolean(isPressed);
      if (active) {
        if (this.onUserGesture) this.onUserGesture();
        if (isTouchOrigin) {
          this._lastTouchAt = performance.now();
          this.touchDetected = true;
        }
      }

      if (action === "interact") {
        this.touch.interact = active;
        if (active) {
          if (!this.keysDown.has("KeyG")) {
            this.keysPressed.add("KeyG");
          }
          this.keysDown.add("KeyG");
          this.mouse.isDown = false;
          this.mouse.movedThisFrame = false;
        } else {
          if (this.keysDown.delete("KeyG")) {
            this.keysReleased.add("KeyG");
          }
        }
        return;
      }

      if (action === "jump") {
        this.touch.jump = active;
        if (active) {
          if (!this.keysDown.has("Space")) {
            this.keysPressed.add("Space");
          }
          this.keysDown.add("Space");
        } else {
          if (this.keysDown.delete("Space")) {
            this.keysReleased.add("Space");
          }
        }
        return;
      }

      if (Object.prototype.hasOwnProperty.call(this.touch, action)) {
        this.touch[action] = active;
        if (action === "left" || action === "right") {
          this._touchHorizStack = this._touchHorizStack.filter((d) => d !== action);
          if (active) this._touchHorizStack.push(action);
        } else if (action === "rotCcw" || action === "rotCw") {
          this._touchRotStack = this._touchRotStack.filter((d) => d !== action);
          if (active) this._touchRotStack.push(action);
          if (active) {
            // Prevent emulated mouse hover/click from overriding touch Q/E iris rotation
            this.mouse.isDown = false;
            this.mouse.movedThisFrame = false;
          }
        } else if (action === "expose" && active) {
          this.mouse.movedThisFrame = false;
        }
      }
    }

    clearTouchControls() {
      this.touch.left = false;
      this.touch.right = false;
      if (this.touch.jump) {
        this.touch.jump = false;
        if (this.keysDown.delete("Space")) {
          this.keysReleased.add("Space");
        }
      }
      this.touch.rotCcw = false;
      this.touch.rotCw = false;
      this.touch.expose = false;
      if (this.touch.interact) {
        this.touch.interact = false;
        if (this.keysDown.delete("KeyG")) {
          this.keysReleased.add("KeyG");
        }
      }
      this._touchHorizStack = [];
      this._touchRotStack = [];
    }

    _isEmulatedTouchMouseEvent(event) {
      if (event && event.sourceCapabilities && event.sourceCapabilities.firesTouchEvents) {
        return true;
      }
      return performance.now() - this._lastTouchAt < 700;
    }

    clearPressed() {
      this.keysPressed.clear();
      this.keysReleased.clear();
      this.mouse.justClicked = false;
      this.mouse.movedThisFrame = false;
    }

    clearKeys() {
      this.keysDown.clear();
      this.keysPressed.clear();
      this.keysReleased.clear();
      this._horizStack = [];
      this._rotStack = [];
      this.clearTouchControls();
    }

    clearAll() {
      this.clearKeys();
      this.mouse.isDown = false;
      this.mouse.justClicked = false;
      this.mouse.movedThisFrame = false;
    }

    _bindEvents() {
      const scrollBlockCodes = new Set([
        "Space",
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "PageUp",
        "PageDown",
        "Home",
        "End",
      ]);

      this._on(window, "keydown", (event) => {
        const target = event.target || document.activeElement;
        if (this._isTypingTarget(target)) {
          return;
        }

        const gameplayActive = this.isGameplayActive();
        const onButton = this._isButtonTarget(target);

        // Ignore OS/browser modifier chords so shortcuts (Ctrl+R, Alt+Tab, Cmd+M) never stick keys
        if (event.ctrlKey || event.metaKey || event.altKey) {
          this.clearKeys();
          return;
        }

        if (event.repeat) {
          if (
            scrollBlockCodes.has(event.code) &&
            (gameplayActive || !onButton)
          ) {
            event.preventDefault();
          } else if (onButton && (event.code === "Space" || event.code === "Enter")) {
            // Prevent holding Enter/Space on focused buttons from firing repeated activations
            event.preventDefault();
          }
          return;
        }

        if (this.onUserGesture) this.onUserGesture();

        if (scrollBlockCodes.has(event.code)) {
          if (gameplayActive || !onButton || event.code.startsWith("Arrow")) {
            event.preventDefault();
          }
        }

        if (gameplayActive && onButton && target instanceof HTMLElement) {
          target.blur();
        }

        // Prevent Space/Enter held for button activation in overlays from queuing gameplay presses
        if (!gameplayActive && onButton && (event.code === "Space" || event.code === "Enter")) {
          return;
        }

        if (!this.keysDown.has(event.code)) {
          this.keysPressed.add(event.code);
        }
        this.keysDown.add(event.code);
        this._pushDirectionForCode(event.code);
      });

      this._on(window, "keyup", (event) => {
        if (this.keysDown.delete(event.code)) {
          this.keysReleased.add(event.code);
        }
        this._syncDirectionStacks();
      });

      this._on(window, "blur", () => {
        this.clearAll();
      });

      this._on(document, "visibilitychange", () => {
        if (document.hidden) {
          this.clearAll();
        }
      });

      this._on(window, "pagehide", () => {
        this.clearAll();
      });

      this._on(window, "focus", () => {
        this.clearPressed();
      });

      this._on(this.canvas, "contextmenu", (event) => {
        event.preventDefault();
        this.clearAll();
      });

      this._on(window, "mousemove", (event) => {
        if (this._isEmulatedTouchMouseEvent(event)) return;
        const rect = this.canvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        const insideRect =
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom;

        const target = event.target;
        const onBlockingOverlay =
          target &&
          typeof target.closest === "function" &&
          Boolean(target.closest(".overlay:not(.hidden), .touch-controls"));
        const onCanvasOrHud =
          target === this.canvas ||
          (this.isGameplayActive() && insideRect && !onBlockingOverlay);

        if (!insideRect || !onCanvasOrHud) {
          this.mouse.inCanvas = false;
          return;
        }

        const prevX = this.mouse.x;
        const prevY = this.mouse.y;
        this._updateMousePosition(event, rect);
        this.mouse.inCanvas = true;
        if (Math.hypot(this.mouse.x - prevX, this.mouse.y - prevY) > 0.15) {
          this.mouse.movedThisFrame = true;
        }
      });

      this._on(document, "mouseleave", () => {
        this.mouse.inCanvas = false;
        this.mouse.isDown = false;
      });

      this._on(this.canvas, "mousedown", (event) => {
        if (this._isEmulatedTouchMouseEvent(event)) return;
        if (this.onUserGesture) this.onUserGesture();
        if (event.button !== 0) return;
        this._updateMousePosition(event);
        this.mouse.inCanvas = true;
        this.mouse.isDown = true;
        this.mouse.justClicked = true;
        this.mouse.movedThisFrame = true;
      });

      this._on(window, "mouseup", (event) => {
        if (this._isEmulatedTouchMouseEvent(event)) return;
        if (event.button === 0) {
          this.mouse.isDown = false;
        }
      });

      this._on(
        this.canvas,
        "touchstart",
        (event) => {
          this._lastTouchAt = performance.now();
          this.touchDetected = true;
          this.mouse.inCanvas = false;
          this.mouse.isDown = false;
          if (this.isGameplayActive()) {
            event.preventDefault();
          }
        },
        { passive: false }
      );

      this._on(
        this.canvas,
        "touchmove",
        (event) => {
          if (this.isGameplayActive()) {
            event.preventDefault();
          }
        },
        { passive: false }
      );
    }

    _applyMouseClientCoords(clientX, clientY, rect) {
      const scaleX = CONFIG.WIDTH / rect.width;
      const scaleY = CONFIG.HEIGHT / rect.height;
      this.mouse.x = Math.max(0, Math.min(CONFIG.WIDTH, (clientX - rect.left) * scaleX));
      this.mouse.y = Math.max(0, Math.min(CONFIG.HEIGHT, (clientY - rect.top) * scaleY));
    }

    _updateMousePosition(event, cachedRect = null) {
      if (!Number.isFinite(event.clientX) || !Number.isFinite(event.clientY)) return;
      this.mouse.clientX = event.clientX;
      this.mouse.clientY = event.clientY;
      const rect = cachedRect || this.canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      this._applyMouseClientCoords(event.clientX, event.clientY, rect);
    }

    syncMouseOnResize() {
      if (!this.mouse.inCanvas) return;
      if (!Number.isFinite(this.mouse.clientX) || !Number.isFinite(this.mouse.clientY)) return;
      const rect = this.canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const insideRect =
        this.mouse.clientX >= rect.left &&
        this.mouse.clientX <= rect.right &&
        this.mouse.clientY >= rect.top &&
        this.mouse.clientY <= rect.bottom;
      if (!insideRect) {
        this.mouse.inCanvas = false;
        return;
      }
      this._applyMouseClientCoords(this.mouse.clientX, this.mouse.clientY, rect);
    }

    isDown(code) {
      return this.keysDown.has(code);
    }

    consumePressed(code) {
      const pressed = this.keysPressed.has(code);
      if (pressed) {
        this.keysPressed.delete(code);
      }
      return pressed;
    }

    getHorizontalAxis() {
      if (this._touchHorizStack.length > 0) {
        return this._touchHorizStack[this._touchHorizStack.length - 1] === "right" ? 1 : -1;
      }
      if (this.touch.left !== this.touch.right) {
        return this.touch.right ? 1 : -1;
      }
      if (this._horizStack.length > 0) {
        return this._horizStack[this._horizStack.length - 1] === "right" ? 1 : -1;
      }
      const left = this.isDown("KeyA") || this.isDown("ArrowLeft") ? 1 : 0;
      const right = this.isDown("KeyD") || this.isDown("ArrowRight") ? 1 : 0;
      return right - left;
    }

    getApertureAxis() {
      if (this._touchRotStack.length > 0) {
        return this._touchRotStack[this._touchRotStack.length - 1] === "cw" ? 1 : -1;
      }
      if (this.touch.rotCcw !== this.touch.rotCw) {
        return this.touch.rotCw ? 1 : -1;
      }
      if (this._rotStack.length > 0) {
        return this._rotStack[this._rotStack.length - 1] === "cw" ? 1 : -1;
      }
      const ccw = this.isDown("KeyQ") ? 1 : 0;
      const cw = this.isDown("KeyE") ? 1 : 0;
      return cw - ccw;
    }

    endFrame() {
      this.keysPressed.clear();
      this.keysReleased.clear();
      this.mouse.justClicked = false;
      this.mouse.movedThisFrame = false;
    }
  }

  /**
   * Manages layered atmospheric snow particles, glowing ice motes, bursts, click pulses, and banners.
   */
  class ParticleSystem {
    constructor() {
      this.worldWidth = 2400;
      this.snowflakes = [];
      this.snowBands = [[], [], [], []];
      this.motes = [];
      this.bursts = [];
      this.pulses = [];
      this.floatingTexts = [];
      this._burstPool = [];
      this._pulsePool = [];
      this._textPool = [];
      this._initAmbient();
    }

    setWorldWidth(width) {
      this.worldWidth = width;
      for (const mote of this.motes) {
        mote.x = Math.random() * this.worldWidth;
      }
    }

    _initAmbient() {
      this.snowBands = [[], [], [], []];
      for (let i = 0; i < CONFIG.SNOW_COUNT; i++) {
        const depth = Math.random();
        const band = Math.min(3, Math.floor(depth * 4));
        const flake = {
          x: Math.random() * CONFIG.WIDTH,
          y: Math.random() * CONFIG.HEIGHT,
          depth,
          size: band === 3 ? 2 : band === 2 && depth > 0.68 ? 2 : 1,
          speedY: 11 + depth * depth * 46,
          speedX: -8 - depth * 28,
          phase: Math.random() * Math.PI * 2,
          swayFreq: 0.9 + depth * 1.1,
          swayAmp: 4 + depth * 14,
          alpha: 0.22 + depth * 0.68,
          band,
          sparkle: band === 3 && (i % 2 === 0),
        };
        this.snowflakes.push(flake);
        this.snowBands[band].push(flake);
      }

      for (let i = 0; i < CONFIG.MOTE_COUNT; i++) {
        this.motes.push({
          x: Math.random() * this.worldWidth,
          y: 110 + Math.random() * 220,
          vx: (Math.random() - 0.5) * 10,
          vy: -8 - Math.random() * 14,
          phase: Math.random() * Math.PI * 2,
          radius: 1 + Math.random() * 1.5,
          sizePx: 2,
          alpha: 0.25 + Math.random() * 0.45,
        });
      }
      for (const mote of this.motes) {
        mote.sizePx = Math.ceil(mote.radius);
      }
    }

    clearDynamic() {
      for (let i = 0; i < this.bursts.length; i++) {
        if (this._burstPool.length < CONFIG.MAX_BURSTS) this._burstPool.push(this.bursts[i]);
      }
      for (let i = 0; i < this.pulses.length; i++) {
        if (this._pulsePool.length < CONFIG.MAX_PULSES) this._pulsePool.push(this.pulses[i]);
      }
      for (let i = 0; i < this.floatingTexts.length; i++) {
        if (this._textPool.length < CONFIG.MAX_FLOATING_TEXTS) this._textPool.push(this.floatingTexts[i]);
      }
      this.bursts.length = 0;
      this.pulses.length = 0;
      this.floatingTexts.length = 0;
    }

    spawnSnowBurst(x, y, count, spreadX = 65, speedY = -65, colorOverride = null) {
      for (let i = 0; i < count; i++) {
        let item;
        if (this.bursts.length >= CONFIG.MAX_BURSTS) {
          // Recycle oldest active burst slot cleanly without array growth or GC
          item = this.bursts[i % this.bursts.length];
        } else {
          item = this._burstPool.length > 0 ? this._burstPool.pop() : {};
          this.bursts.push(item);
        }
        item.x = x + (Math.random() - 0.5) * 8;
        item.y = y;
        item.vx = (Math.random() - 0.5) * spreadX;
        item.vy = speedY * (0.4 + Math.random() * 0.8);
        item.life = 0.28 + Math.random() * 0.3;
        item.maxLife = 0.58;
        item.size = Math.random() > 0.45 ? 2 : 1;
        item.color = colorOverride || (Math.random() > 0.35 ? "#b9f4ff" : "#5be2ff");
      }
    }

    spawnLightPulse(worldX, worldY, color = "rgba(190, 250, 255, 0.7)") {
      let item;
      if (this.pulses.length >= CONFIG.MAX_PULSES) {
        item = this.pulses[0];
      } else {
        item = this._pulsePool.length > 0 ? this._pulsePool.pop() : {};
        this.pulses.push(item);
      }
      item.x = worldX;
      item.y = worldY;
      item.radius = 4;
      item.maxRadius = 44;
      item.life = 0.48;
      item.maxLife = 0.48;
      item.color = color;
      this.spawnSnowBurst(worldX, worldY, 7, 85, -40);
    }

    spawnFloatingText(worldX, worldY, text, color = "#8cffda") {
      let item;
      if (this.floatingTexts.length >= CONFIG.MAX_FLOATING_TEXTS) {
        item = this.floatingTexts[0];
      } else {
        item = this._textPool.length > 0 ? this._textPool.pop() : {};
        this.floatingTexts.push(item);
      }
      item.x = worldX;
      item.y = worldY;
      item.text = text;
      item.color = color;
      item.life = 1.5;
      item.maxLife = 1.5;
    }

    update(dt, time, cameraDeltaX, windBoost = 1) {
      const gust = windBoost * (1 + Math.sin(time * 0.45) * 0.26 + Math.cos(time * 0.19) * 0.12);
      const windMult = windBoost > 1 ? 1.15 : 1 + Math.max(0, gust - 1) * 0.18;
      const flakes = this.snowflakes;
      for (let i = 0; i < flakes.length; i++) {
        const flake = flakes[i];
        const depthFactor = 0.16 + flake.depth * 0.48;
        flake.y += flake.speedY * dt * windMult;
        flake.x += (flake.speedX * gust + Math.sin(time * flake.swayFreq + flake.phase) * flake.swayAmp) * dt;
        flake.x -= cameraDeltaX * depthFactor;

        if (flake.y > CONFIG.HEIGHT + 4) {
          flake.y = -4;
          flake.x = Math.random() * CONFIG.WIDTH;
        }
        if (flake.x < -6) flake.x += CONFIG.WIDTH + 10;
        if (flake.x > CONFIG.WIDTH + 6) flake.x -= CONFIG.WIDTH + 10;
      }

      const motes = this.motes;
      for (let i = 0; i < motes.length; i++) {
        const mote = motes[i];
        mote.x += (mote.vx + Math.sin(time + mote.phase) * 7) * dt;
        mote.y += mote.vy * dt;
        if (mote.y < 30) {
          mote.y = CONFIG.HEIGHT - 20;
          mote.x = Math.random() * this.worldWidth;
        }
      }

      const bursts = this.bursts;
      for (let i = bursts.length - 1; i >= 0; i--) {
        const p = bursts[i];
        p.life -= dt;
        if (p.life <= 0) {
          if (this._burstPool.length < CONFIG.MAX_BURSTS) this._burstPool.push(p);
          const lastIdx = bursts.length - 1;
          if (i !== lastIdx) bursts[i] = bursts[lastIdx];
          bursts.pop();
          continue;
        }
        p.vy += 260 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }

      const pulses = this.pulses;
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pulse = pulses[i];
        pulse.life -= dt;
        if (pulse.life <= 0) {
          if (this._pulsePool.length < CONFIG.MAX_PULSES) this._pulsePool.push(pulse);
          const lastIdx = pulses.length - 1;
          if (i !== lastIdx) pulses[i] = pulses[lastIdx];
          pulses.pop();
          continue;
        }
        const progress = 1 - pulse.life / pulse.maxLife;
        pulse.radius = 4 + (pulse.maxRadius - 4) * (1 - (1 - progress) * (1 - progress));
      }

      const texts = this.floatingTexts;
      for (let i = texts.length - 1; i >= 0; i--) {
        const ft = texts[i];
        ft.life -= dt;
        ft.y -= 18 * dt;
        if (ft.life <= 0) {
          if (this._textPool.length < CONFIG.MAX_FLOATING_TEXTS) this._textPool.push(ft);
          const lastIdx = texts.length - 1;
          if (i !== lastIdx) texts[i] = texts[lastIdx];
          texts.pop();
        }
      }
    }

    renderWorldParticles(ctx, cameraX, time) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = "#6cecff";
      const time3 = time * 3;
      const motes = this.motes;
      for (let i = 0; i < motes.length; i++) {
        const mote = motes[i];
        const sx = Math.round(mote.x - cameraX);
        if (sx < -8 || sx > CONFIG.WIDTH + 8) continue;
        const sy = Math.round(mote.y);
        if (sy < -8 || sy > CONFIG.HEIGHT + 8) continue;
        const pulse = 0.65 + 0.35 * Math.sin(time3 + mote.phase);
        ctx.globalAlpha = mote.alpha * pulse;
        ctx.fillRect(sx, sy, mote.sizePx, mote.sizePx);
      }

      if (this.pulses.length > 0) {
        const pulseGrad = getCachedRadialGlow(ctx, "world_pulse_glow", 1, 44, [
          [0, "rgba(190, 250, 255, 0.65)"],
          [0.65, "rgba(75, 225, 255, 0.32)"],
          [1, "rgba(75, 225, 255, 0)"],
        ]);
        ctx.strokeStyle = "#aff8ff";
        ctx.lineWidth = 1;
        for (let i = 0; i < this.pulses.length; i++) {
          const pulse = this.pulses[i];
          const sx = Math.round(pulse.x - cameraX);
          if (sx < -52 || sx > CONFIG.WIDTH + 52) continue;
          const sy = Math.round(pulse.y);
          if (sy < -52 || sy > CONFIG.HEIGHT + 52) continue;
          const alpha = (pulse.life / pulse.maxLife) * 0.75;
          const scale = pulse.radius / 44;

          ctx.globalAlpha = alpha;
          ctx.save();
          ctx.translate(sx, sy);
          ctx.scale(scale, scale);
          ctx.fillStyle = pulseGrad;
          ctx.beginPath();
          ctx.arc(0, 0, 44, 0, TWO_PI);
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.arc(sx, sy, Math.round(pulse.radius), 0, TWO_PI);
          ctx.stroke();
        }
      }
      ctx.restore();

      let lastBurstColor = "";
      const bursts = this.bursts;
      for (let i = 0; i < bursts.length; i++) {
        const p = bursts[i];
        const sx = Math.round(p.x - cameraX);
        if (sx < -6 || sx > CONFIG.WIDTH + 6) continue;
        const sy = Math.round(p.y);
        if (sy < -6 || sy > CONFIG.HEIGHT + 6) continue;
        const alpha = p.life / p.maxLife;
        ctx.globalAlpha = alpha < 0 ? 0 : alpha > 1 ? 1 : alpha;
        if (p.color !== lastBurstColor) {
          lastBurstColor = p.color;
          ctx.fillStyle = lastBurstColor;
        }
        ctx.fillRect(sx, sy, p.size, p.size);
      }

      if (this.floatingTexts.length > 0) {
        ctx.font = "bold 9px Consolas, monospace";
        ctx.textAlign = "center";
        for (let i = 0; i < this.floatingTexts.length; i++) {
          const ft = this.floatingTexts[i];
          const sx = Math.round(ft.x - cameraX);
          if (sx < -100 || sx > CONFIG.WIDTH + 100) continue;
          const sy = Math.round(ft.y);
          if (sy < -24 || sy > CONFIG.HEIGHT + 24) continue;
          const alpha = Math.max(0, Math.min(1, ft.life / (ft.maxLife * 0.5)));
          ctx.globalAlpha = alpha;
          ctx.fillStyle = "#041020";
          ctx.fillText(ft.text, sx + 1, sy + 1);
          ctx.fillStyle = ft.color;
          ctx.fillText(ft.text, sx, sy);
        }
        ctx.textAlign = "left";
      }
      ctx.globalAlpha = 1;
    }

    renderScreenSnow(ctx, quality = "high") {
      const highDetail = quality !== "balanced";
      const step = highDetail ? 1 : 2;
      ctx.fillStyle = "#dcf8ff";
      for (let b = 0; b < 4; b++) {
        const band = this.snowBands[b];
        if (band.length === 0) continue;
        ctx.globalAlpha = SNOW_BAND_ALPHAS[b];
        for (let i = 0; i < band.length; i += step) {
          const flake = band[i];
          const fx = Math.round(flake.x);
          const fy = Math.round(flake.y);
          ctx.fillRect(fx, fy, flake.size, flake.size);
          // Subtle foreground crystal trail & cross sparkle on nearest snow band
          if (highDetail && flake.sparkle) {
            ctx.fillRect(fx + 2, fy, 1, 1);
            ctx.fillRect(fx, fy - 1, 1, 1);
          }
        }
      }
      ctx.globalAlpha = 1;
    }
  }

  const ENVIRONMENT_THEMES = Object.freeze({
    ridge: {
      key: "ridge",
      skyStops: ["#020814", "#071832", "#0d294d", "#07162a"],
      starPalette: STAR_COLORS_RIDGE,
      auroraBands: 3,
      auroraBaseY: 48,
      auroraColors: ["#3cd7ff", "#69f5e4"],
      beamTop: "rgba(92, 230, 255, 0.075)",
      beamMid: "rgba(72, 195, 240, 0.03)",
      fogMain: "rgba(24, 82, 128, 0.14)",
      fogSub: "rgba(72, 195, 235, 0.07)",
      farFill: "#0a203d",
      farHi: "#13365e",
      midFill: "#0e2b4e",
      midHi: "#1c4d7a",
      landmark: "monoliths",
      mistMid: "rgba(18, 62, 102, 0.24)",
      mistBot: "rgba(38, 128, 178, 0.36)",
      mistSpeed: 0.45,
      mistBandA: "rgba(110, 232, 255, 0.055)",
      mistBandB: "rgba(145, 240, 255, 0.045)",
    },
    icefield: {
      key: "icefield",
      skyStops: ["#020410", "#0b1738", "#142f5e", "#081933"],
      starPalette: STAR_COLORS_ICEFIELD,
      auroraBands: 4,
      auroraBaseY: 36,
      auroraColors: ["#48d2ff", "#9478ff"],
      beamTop: "rgba(120, 210, 255, 0.085)",
      beamMid: "rgba(95, 165, 255, 0.035)",
      fogMain: "rgba(38, 86, 156, 0.16)",
      fogSub: "rgba(88, 175, 245, 0.08)",
      farFill: "#091936",
      farHi: "#1a3c6e",
      midFill: "#0d254c",
      midHi: "#26598f",
      landmark: "arches",
      mistMid: "rgba(24, 52, 104, 0.28)",
      mistBot: "rgba(62, 140, 215, 0.42)",
      mistSpeed: 0.72,
      mistBandA: "rgba(130, 224, 255, 0.085)",
      mistBandB: "rgba(165, 238, 255, 0.06)",
    },
    veil: {
      key: "veil",
      skyStops: ["#030614", "#0c1c3e", "#173c63", "#0b223d"],
      starPalette: STAR_COLORS_RIDGE,
      auroraBands: 4,
      auroraBaseY: 38,
      auroraColors: ["#5cf2ff", "#a48eff"],
      beamTop: "rgba(145, 225, 255, 0.085)",
      beamMid: "rgba(120, 170, 255, 0.035)",
      fogMain: "rgba(46, 98, 158, 0.16)",
      fogSub: "rgba(115, 200, 255, 0.08)",
      farFill: "#0b1d3c",
      farHi: "#1d4575",
      midFill: "#112b54",
      midHi: "#2c669b",
      landmark: "monoliths",
      mistMid: "rgba(30, 68, 118, 0.26)",
      mistBot: "rgba(75, 165, 230, 0.38)",
      mistSpeed: 0.62,
      mistBandA: "rgba(145, 235, 255, 0.08)",
      mistBandB: "rgba(180, 225, 255, 0.055)",
    },
    abyss: {
      key: "abyss",
      skyStops: ["#01030b", "#071029", "#0f234c", "#051126"],
      starPalette: STAR_COLORS_ICEFIELD,
      auroraBands: 4,
      auroraBaseY: 34,
      auroraColors: ["#3cb4ff", "#6b7eff"],
      beamTop: "rgba(95, 175, 255, 0.075)",
      beamMid: "rgba(75, 130, 230, 0.03)",
      fogMain: "rgba(24, 58, 118, 0.19)",
      fogSub: "rgba(65, 140, 225, 0.09)",
      farFill: "#061229",
      farHi: "#142f5c",
      midFill: "#0a1c3b",
      midHi: "#1c4478",
      landmark: "arches",
      mistMid: "rgba(16, 40, 86, 0.32)",
      mistBot: "rgba(42, 108, 185, 0.46)",
      mistSpeed: 0.8,
      mistBandA: "rgba(105, 195, 255, 0.09)",
      mistBandB: "rgba(140, 215, 255, 0.065)",
    },
    crown: {
      key: "crown",
      skyStops: ["#020a18", "#07203d", "#0e3b5c", "#09253d"],
      starPalette: STAR_COLORS_RIDGE,
      auroraBands: 5,
      auroraBaseY: 30,
      auroraColors: ["#6effc8", "#5ce6ff"],
      beamTop: "rgba(130, 255, 225, 0.09)",
      beamMid: "rgba(92, 230, 255, 0.04)",
      fogMain: "rgba(30, 104, 138, 0.16)",
      fogSub: "rgba(110, 255, 215, 0.085)",
      farFill: "#09213c",
      farHi: "#194a70",
      midFill: "#0d2e50",
      midHi: "#266e96",
      landmark: "monoliths",
      mistMid: "rgba(22, 82, 112, 0.28)",
      mistBot: "rgba(68, 205, 215, 0.42)",
      mistSpeed: 0.78,
      mistBandA: "rgba(130, 255, 225, 0.09)",
      mistBandB: "rgba(165, 248, 255, 0.065)",
    },
  });

  /**
   * Renders distinct glacier environments across Levels 1-5 cleanly from ENVIRONMENT_THEMES.
   */
  class GlacierEnvironment {
    constructor() {
      this.stars = this._createStars(64);
      this.farPeaks = this._createMountainLayer(20, 95, 175, 420);
      this.midSpires = this._createMountainLayer(24, 130, 215, 680);
      this.alpinePeaks = this._createMountainLayer(24, 62, 148, 910);
    }

    _createStars(count) {
      const stars = [];
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.floor((i * 197 + 41) % 640),
          y: Math.floor((i * 89 + 17) % 155),
          size: i % 5 === 0 ? 2 : 1,
          phase: i * 0.73,
        });
      }
      return stars;
    }

    _createMountainLayer(count, minTopY, maxTopY, spanOffset) {
      const peaks = [];
      const segmentWidth = 96;
      for (let i = -1; i < count; i++) {
        const seed = Math.sin(i * 12.9898 + spanOffset) * 43758.5453;
        const frac = seed - Math.floor(seed);
        const topY = Math.round(minTopY + frac * (maxTopY - minTopY));
        peaks.push({
          x: i * segmentWidth,
          width: segmentWidth + 38,
          topY,
        });
      }
      return peaks;
    }

    renderBackground(ctx, cameraX, time, themeName = "ridge", quality = "high", cameraY = 0) {
      const t = ENVIRONMENT_THEMES[themeName] || ENVIRONMENT_THEMES.ridge;
      const cache = getCtxRenderCache(ctx);
      const skyKey = `sky_grad_${t.key}`;
      let skyGrad = cache ? cache[skyKey] : null;
      if (!skyGrad) {
        skyGrad = ctx.createLinearGradient(0, 0, 0, CONFIG.HEIGHT);
        skyGrad.addColorStop(0, t.skyStops[0]);
        skyGrad.addColorStop(0.42, t.skyStops[1]);
        skyGrad.addColorStop(0.8, t.skyStops[2]);
        skyGrad.addColorStop(1, t.skyStops[3]);
        if (cache) cache[skyKey] = skyGrad;
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

      const starPalette = t.starPalette;
      const starTime = time * 1.8;
      const starShift = cameraX * 0.04;
      let lastStarColor = "";
      for (let i = 0; i < this.stars.length; i++) {
        const star = this.stars[i];
        const sx = Math.round((star.x - starShift + CONFIG.WIDTH * 4) % CONFIG.WIDTH);
        const normTwinkle = 0.5 + 0.5 * Math.sin(starTime + star.phase);
        const idx = Math.min(STAR_ALPHA_STEPS - 1, Math.max(0, (normTwinkle * STAR_ALPHA_STEPS) | 0));
        const col = starPalette[idx];
        if (col !== lastStarColor) {
          lastStarColor = col;
          ctx.fillStyle = col;
        }
        ctx.fillRect(sx, star.y, star.size, star.size);
        if (quality !== "balanced" && star.size > 1 && idx >= STAR_ALPHA_STEPS - 3) {
          ctx.fillRect(sx - 1, star.y, 1, 1);
          ctx.fillRect(sx + 2, star.y, 1, 1);
        }
      }

      this._renderAurora(ctx, cameraX, time, t, quality);
      this._renderGlacierLightingAndFog(ctx, cameraX, time, t, quality);

      const farPeaks = t.landmark === "arches" ? this.alpinePeaks : this.farPeaks;
      this._renderRidge(ctx, farPeaks, cameraX * 0.13, t.farFill, t.farHi);
      this._renderRidge(ctx, this.midSpires, cameraX * 0.3, t.midFill, t.midHi);
      if (t.key === "veil") {
        this._renderCavernVaultAndCrystals(ctx, cameraX * 0.35, time, quality);
      } else if (t.key === "abyss") {
        this._renderAbyssChasmDepth(ctx, cameraX * 0.34, cameraY, time, quality);
      } else if (t.key === "crown") {
        this._renderAuroraCrownSummit(ctx, cameraX * 0.36, time, quality);
      } else if (t.landmark === "arches") {
        this._renderIcefieldArches(ctx, cameraX * 0.36, time, quality);
      } else {
        this._renderApertureMonoliths(ctx, cameraX * 0.38, time, quality);
      }
    }

    _renderGlacierLightingAndFog(ctx, cameraX, time, t, quality = "high") {
      const highDetail = quality !== "balanced";
      const cache = getCtxRenderCache(ctx);
      const beamKey = `skybeam_grad_${t.key}`;
      let beamGrad = cache ? cache[beamKey] : null;
      if (!beamGrad) {
        beamGrad = ctx.createLinearGradient(0, 0, 0, CONFIG.HEIGHT - 60);
        beamGrad.addColorStop(0, t.beamTop);
        beamGrad.addColorStop(0.65, t.beamMid);
        beamGrad.addColorStop(1, "rgba(20, 65, 120, 0)");
        if (cache) cache[beamKey] = beamGrad;
      }

      // Overhead moonlit/glacial light shafts gently breathing behind foreground peaks
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = beamGrad;
      const beamCount = highDetail ? 3 : 1;
      for (let i = 0; i < beamCount; i++) {
        const baseX = (130 + i * 210 - (cameraX * 0.16) % 640 + 640) % (CONFIG.WIDTH + 140) - 70;
        const sway = Math.sin(time * 0.35 + i * 1.9) * 14;
        const topX = Math.round(baseX + sway);
        const topW = 28 + (i % 2) * 14;
        const botSpread = 64 + (i % 2) * 18;
        ctx.globalAlpha = 0.65 + 0.35 * Math.sin(time * 0.55 + i * 2.1);
        ctx.beginPath();
        ctx.moveTo(topX, 0);
        ctx.lineTo(topX + topW, 0);
        ctx.lineTo(topX + topW + botSpread, CONFIG.HEIGHT - 60);
        ctx.lineTo(topX - 18, CONFIG.HEIGHT - 60);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Distant atmospheric valley fog band drifting smoothly across lower skyline
      const fogDriftA = Math.round(Math.sin(time * 0.28) * 24 - (cameraX * 0.08) % 64);
      const fogDriftB = Math.round(Math.cos(time * 0.21) * 18 - (cameraX * 0.14) % 96);
      ctx.fillStyle = t.fogMain;
      ctx.fillRect(fogDriftA - 40, 224, CONFIG.WIDTH + 80, 34);
      if (highDetail) {
        ctx.fillStyle = t.fogSub;
        ctx.fillRect(fogDriftB - 60, 244, CONFIG.WIDTH + 120, 24);
      }
    }

    _renderAurora(ctx, cameraX, time, t, quality = "high") {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const bandCount = quality === "balanced" ? 2 : t.auroraBands;
      const stepX = quality === "balanced" ? 32 : 20;
      const camPhase = cameraX * 0.002;
      for (let b = 0; b < bandCount; b++) {
        const baseY = t.auroraBaseY + b * 22;
        const alpha = 0.055 + (b === 1 ? 0.032 : 0.016);
        ctx.fillStyle = b % 2 === 0 ? t.auroraColors[0] : t.auroraColors[1];
        ctx.globalAlpha = b % 2 === 0 ? alpha : alpha * 0.92;
        const tBand = time * (0.42 + b * 0.1) + camPhase + b;
        const tCos = -time * 0.28 + b * 2;
        const tHeight = time + b;

        ctx.beginPath();
        for (let x = 0; x <= CONFIG.WIDTH + stepX; x += stepX) {
          const cx = Math.min(CONFIG.WIDTH, x);
          const wave = Math.sin(cx * 0.014 + tBand) * 15 + Math.cos(cx * 0.029 + tCos) * 7;
          const yTop = baseY + wave;
          if (x === 0) ctx.moveTo(cx, yTop);
          else ctx.lineTo(cx, yTop);
        }
        for (let x = CONFIG.WIDTH; x >= 0; x -= stepX) {
          const wave = Math.sin(x * 0.014 + tBand) * 15 + Math.cos(x * 0.029 + tCos) * 7;
          const h = 24 + Math.sin(x * 0.021 + tHeight) * 10;
          ctx.lineTo(x, baseY + wave + h);
        }
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    _renderRidge(ctx, peaks, offsetX, bodyColor, highlightColor) {
      for (const peak of peaks) {
        const baseLeft = Math.round(peak.x - (offsetX % 960));
        for (let wrap = -1; wrap <= 1; wrap++) {
          const x = baseLeft + wrap * 960;
          if (x + peak.width < -24 || x > CONFIG.WIDTH + 24) continue;

          const midX = x + Math.round(peak.width * 0.48);
          const rightX = x + peak.width;
          const shoulderX = x + Math.round(peak.width * 0.22);
          const shoulderY = peak.topY + Math.round((CONFIG.HEIGHT - peak.topY) * 0.34);
          const leeSpurX = x + Math.round(peak.width * 0.74);
          const leeSpurY = peak.topY + Math.round((CONFIG.HEIGHT - peak.topY) * 0.42);

          // Main shadowed alpine massif polygon
          ctx.fillStyle = bodyColor;
          ctx.beginPath();
          ctx.moveTo(x, CONFIG.HEIGHT);
          ctx.lineTo(shoulderX, shoulderY);
          ctx.lineTo(midX, peak.topY);
          ctx.lineTo(leeSpurX, leeSpurY);
          ctx.lineTo(rightX, CONFIG.HEIGHT);
          ctx.closePath();
          ctx.fill();

          // Sunlit snow-covered windward glacier slope (left face)
          ctx.fillStyle = highlightColor;
          ctx.beginPath();
          ctx.moveTo(midX, peak.topY);
          ctx.lineTo(shoulderX, shoulderY);
          ctx.lineTo(shoulderX + Math.round(peak.width * 0.14), shoulderY + 34);
          ctx.lineTo(midX + 5, peak.topY + 58);
          ctx.lineTo(midX + 2, peak.topY + 18);
          ctx.closePath();
          ctx.fill();

          // Subtle sunlit snow ridge rim edge
          ctx.strokeStyle = "rgba(180, 236, 255, 0.22)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(shoulderX, shoulderY);
          ctx.lineTo(midX, peak.topY);
          ctx.stroke();
        }
      }
    }

    _renderApertureMonoliths(ctx, offsetX, time, quality = "high") {
      const span = 1120;
      const positions = [180, 590, 960];
      const highDetail = quality !== "balanced";
      for (let i = 0; i < positions.length; i++) {
        const rawX = positions[i] - ((offsetX * 0.8) % span);
        for (let wrap = 0; wrap <= 1; wrap++) {
          const sx = Math.round(rawX + wrap * span);
          if (sx < -60 || sx > CONFIG.WIDTH + 60) continue;

          const baseY = 290;
          const h = 95 + (i % 2) * 24;
          const topY = baseY - h;

          // Beveled carved arctic stone obelisk with angled snow cap
          ctx.fillStyle = "#0b2442";
          ctx.beginPath();
          ctx.moveTo(sx + 2, topY + 6);
          ctx.lineTo(sx + 12, topY - 4);
          ctx.lineTo(sx + 24, topY + 4);
          ctx.lineTo(sx + 26, baseY + 80);
          ctx.lineTo(sx, baseY + 80);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = "#164373";
          ctx.beginPath();
          ctx.moveTo(sx + 2, topY + 6);
          ctx.lineTo(sx + 12, topY - 4);
          ctx.lineTo(sx + 10, baseY + 80);
          ctx.lineTo(sx, baseY + 80);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = "#bceeff";
          ctx.beginPath();
          ctx.moveTo(sx + 1, topY + 6);
          ctx.lineTo(sx + 12, topY - 5);
          ctx.lineTo(sx + 23, topY + 3);
          ctx.lineTo(sx + 12, topY);
          ctx.closePath();
          ctx.fill();

          const pulse = 0.55 + 0.45 * Math.sin(time * 2.2 + i * 1.4);
          ctx.fillStyle = "#5ce8ff";
          ctx.globalAlpha = 0.48 * pulse;
          ctx.fillRect(sx + 10, topY + 14, 3, 34);
          ctx.fillRect(sx + 8, topY + 54, 7, 2);
          if (highDetail) {
            const wispY = Math.round((time * 16 + i * 19) % 24);
            ctx.fillRect(sx + 11, topY + 10 - wispY, 2, 2);
          }
          ctx.globalAlpha = 1;
        }
      }
    }

    _renderAuroraCrownSummit(ctx, offsetX, time, quality = "high") {
      const highDetail = quality !== "balanced";
      const span = 980;
      const positions = [120, 420, 740];

      // High-altitude suspended crystalline monoliths & optical halo rings at the summit
      for (let i = 0; i < positions.length; i++) {
        const rawX = positions[i] - ((offsetX * 0.78) % span);
        for (let wrap = 0; wrap <= 1; wrap++) {
          const sx = Math.round(rawX + wrap * span);
          if (sx < -100 || sx > CONFIG.WIDTH + 100) continue;

          const floatBob = Math.sin(time * 1.4 + i * 2.1) * 5;
          const spireY = Math.round(92 + (i % 2) * 24 + floatBob);
          const pulse = 0.55 + 0.45 * Math.sin(time * 2.5 + i * 1.7);

          // Giant optical zenith ring frame behind summit spires
          ctx.save();
          ctx.strokeStyle = `rgba(110, 255, 200, ${(0.22 * pulse).toFixed(2)})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(sx, spireY - 6, 30, 0, TWO_PI);
          ctx.stroke();
          if (highDetail) {
            ctx.strokeStyle = "rgba(125, 235, 255, 0.16)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(sx, spireY - 6, 40, time * 0.4, time * 0.4 + Math.PI * 1.3);
            ctx.stroke();
          }
          ctx.restore();

          // Floating crystalline summit ice monolith
          ctx.fillStyle = "#0a2748";
          ctx.beginPath();
          ctx.moveTo(sx, spireY - 34);
          ctx.lineTo(sx + 16, spireY - 6);
          ctx.lineTo(sx + 10, spireY + 46);
          ctx.lineTo(sx, spireY + 62);
          ctx.lineTo(sx - 10, spireY + 46);
          ctx.lineTo(sx - 16, spireY - 6);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = "#195282";
          ctx.beginPath();
          ctx.moveTo(sx, spireY - 34);
          ctx.lineTo(sx - 16, spireY - 6);
          ctx.lineTo(sx - 10, spireY + 46);
          ctx.lineTo(sx, spireY + 62);
          ctx.closePath();
          ctx.fill();

          // Luminous aurora energy seam
          ctx.fillStyle = `rgba(140, 255, 218, ${(0.52 * pulse).toFixed(2)})`;
          ctx.fillRect(sx - 1, spireY - 22, 3, 52);
        }
      }
    }

    _renderIcefieldArches(ctx, offsetX, time, quality = "high") {
      const span = 1120;
      const positions = [140, 500, 860];
      const highDetail = quality !== "balanced";
      for (let i = 0; i < positions.length; i++) {
        const rawX = positions[i] - ((offsetX * 0.75) % span);
        for (let wrap = 0; wrap <= 1; wrap++) {
          const sx = Math.round(rawX + wrap * span);
          if (sx < -120 || sx > CONFIG.WIDTH + 120) continue;

          const archH = 62 + (i % 2) * 18;
          // Hanging glacial ice stalactite arch
          ctx.fillStyle = "#0a2042";
          ctx.beginPath();
          ctx.moveTo(sx, 0);
          ctx.lineTo(sx + 28, 0);
          ctx.lineTo(sx + 22, archH - 12);
          ctx.lineTo(sx + 13, archH + 6);
          ctx.lineTo(sx + 4, archH - 8);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = "#1d4f8a";
          ctx.beginPath();
          ctx.moveTo(sx, 0);
          ctx.lineTo(sx + 11, 0);
          ctx.lineTo(sx + 13, archH + 6);
          ctx.lineTo(sx + 4, archH - 8);
          ctx.closePath();
          ctx.fill();

          const pulse = 0.5 + 0.5 * Math.sin(time * 2.6 + i * 1.8);
          ctx.fillStyle = "#73dcff";
          ctx.globalAlpha = 0.32 * pulse;
          ctx.fillRect(sx + 10, 10, 4, 24);
          if (highDetail) {
            const dripY = Math.round((time * 14 + i * 11) % 18);
            ctx.fillRect(sx + 12, archH + dripY, 2, 2);
          }
          ctx.globalAlpha = 1;
        }
      }
    }

    _renderCavernVaultAndCrystals(ctx, offsetX, time, quality = "high") {
      const highDetail = quality !== "balanced";
      // Overhead glacier cavern roof ridge & ceiling crystal vault
      ctx.fillStyle = "#040c1f";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let sx = 0; sx <= CONFIG.WIDTH + 48; sx += 48) {
        const wave = Math.sin((sx + offsetX * 0.45) * 0.022) * 14 + Math.cos((sx + offsetX * 0.28) * 0.055) * 7;
        ctx.lineTo(sx, 26 + wave);
      }
      ctx.lineTo(CONFIG.WIDTH, 0);
      ctx.closePath();
      ctx.fill();

      // Glowing crystal cavern formations rising from cavern terraces & ceiling stalactites
      const span = 960;
      const positions = [95, 290, 485, 690, 845];
      for (let i = 0; i < positions.length; i++) {
        const rawX = positions[i] - ((offsetX * 0.72) % span);
        for (let wrap = 0; wrap <= 1; wrap++) {
          const sx = Math.round(rawX + wrap * span);
          if (sx < -80 || sx > CONFIG.WIDTH + 80) continue;

          // Hanging translucent violet-cyan crystal spire from cavern ceiling
          const ceilH = 48 + (i % 3) * 16;
          ctx.fillStyle = i % 2 === 0 ? "rgba(74, 152, 245, 0.32)" : "rgba(136, 110, 255, 0.28)";
          ctx.beginPath();
          ctx.moveTo(sx - 12, 0);
          ctx.lineTo(sx + 14, 0);
          ctx.lineTo(sx + 7, ceilH * 0.68);
          ctx.lineTo(sx + 1, ceilH);
          ctx.lineTo(sx - 6, ceilH * 0.64);
          ctx.closePath();
          ctx.fill();

          if (highDetail) {
            ctx.fillStyle = "rgba(180, 245, 255, 0.24)";
            ctx.beginPath();
            ctx.moveTo(sx - 6, 0);
            ctx.lineTo(sx + 2, 0);
            ctx.lineTo(sx + 1, ceilH - 4);
            ctx.closePath();
            ctx.fill();
          }

          // Background glowing cavern floor crystal pillar + prism arch rib
          const baseY = 305;
          const colH = 82 + ((i + 1) % 3) * 26;
          const topY = baseY - colH;
          const pulse = 0.55 + 0.45 * Math.sin(time * 2.1 + i * 1.3);
          ctx.fillStyle = "rgba(14, 42, 86, 0.78)";
          ctx.beginPath();
          ctx.moveTo(sx - 16, baseY + 60);
          ctx.lineTo(sx - 12, topY + 18);
          ctx.lineTo(sx, topY);
          ctx.lineTo(sx + 14, topY + 20);
          ctx.lineTo(sx + 18, baseY + 60);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = `rgba(98, 224, 255, ${(0.22 * pulse).toFixed(2)})`;
          ctx.beginPath();
          ctx.moveTo(sx - 6, baseY + 20);
          ctx.lineTo(sx - 5, topY + 16);
          ctx.lineTo(sx, topY + 2);
          ctx.lineTo(sx + 4, topY + 18);
          ctx.lineTo(sx + 3, baseY + 20);
          ctx.closePath();
          ctx.fill();
        }
      }
    }

    _renderAbyssChasmDepth(ctx, offsetX, cameraY, time, quality = "high") {
      const highDetail = quality !== "balanced";
      const depthParallax = Math.round(cameraY * 0.35);
      // Tall frozen vertical glacier canyon walls descending deep into the abyss
      const span = 880;
      const pillars = [70, 260, 460, 660, 810];
      for (let i = 0; i < pillars.length; i++) {
        const rawX = pillars[i] - (offsetX % span);
        for (let wrap = 0; wrap <= 1; wrap++) {
          const sx = Math.round(rawX + wrap * span);
          if (sx < -90 || sx > CONFIG.WIDTH + 90) continue;

          const colW = 42 + (i % 3) * 14;
          const topY = -20 - depthParallax * 0.4;
          ctx.fillStyle = "rgba(4, 15, 36, 0.72)";
          ctx.beginPath();
          ctx.moveTo(sx, topY);
          ctx.lineTo(sx + colW, topY);
          ctx.lineTo(sx + colW - 6, CONFIG.HEIGHT);
          ctx.lineTo(sx + 6, CONFIG.HEIGHT);
          ctx.closePath();
          ctx.fill();

          // Vertical stratified ice fracture highlight along chasm wall
          ctx.fillStyle = "rgba(56, 138, 210, 0.16)";
          ctx.fillRect(sx + 6, 0, 5, CONFIG.HEIGHT);
          if (highDetail) {
            ctx.fillStyle = "rgba(135, 222, 255, 0.12)";
            const bandShift = Math.round((-cameraY * 0.5 + i * 32) % 90);
            for (let by = bandShift; by < CONFIG.HEIGHT; by += 90) {
              ctx.fillRect(sx + 4, by, colW - 10, 2);
            }
          }

          // Hanging chasm icicle clusters from upper ice shelves
          const icH = 44 + (i % 2) * 20;
          ctx.fillStyle = "rgba(26, 74, 128, 0.65)";
          ctx.beginPath();
          ctx.moveTo(sx - 8, 0);
          ctx.lineTo(sx + colW + 8, 0);
          ctx.lineTo(sx + colW * 0.68, icH);
          ctx.lineTo(sx + colW * 0.42, icH + 16);
          ctx.lineTo(sx + colW * 0.16, icH - 6);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Subtle downward chasm depth vignette intensifying as player descends
      const abyssRatio = Math.max(0, Math.min(1, cameraY / 210));
      if (abyssRatio > 0.02) {
        ctx.fillStyle = `rgba(2, 6, 18, ${(0.28 * abyssRatio).toFixed(2)})`;
        ctx.fillRect(0, 0, CONFIG.WIDTH, 76);
      }
    }

    renderForegroundMist(ctx, time, themeName = "ridge", quality = "high", cameraY = 0) {
      const t = ENVIRONMENT_THEMES[themeName] || ENVIRONMENT_THEMES.ridge;
      const cache = getCtxRenderCache(ctx);
      const mistKey = `mist_grad_${t.key}`;
      let mistGrad = cache ? cache[mistKey] : null;
      if (!mistGrad) {
        mistGrad = ctx.createLinearGradient(0, CONFIG.HEIGHT - 72, 0, CONFIG.HEIGHT);
        mistGrad.addColorStop(0, "rgba(10, 32, 60, 0)");
        mistGrad.addColorStop(0.65, t.mistMid);
        mistGrad.addColorStop(1, t.mistBot);
        if (cache) cache[mistKey] = mistGrad;
      }
      ctx.fillStyle = mistGrad;
      ctx.fillRect(0, CONFIG.HEIGHT - 72, CONFIG.WIDTH, 72);

      // Slow drifting ground fog banks along the glacier abyss edge
      const shiftA = Math.round(Math.sin(time * t.mistSpeed) * 28);
      ctx.fillStyle = t.mistBandA;
      ctx.fillRect(shiftA - 28, CONFIG.HEIGHT - 24, CONFIG.WIDTH + 56, 12);

      if (t.key === "abyss" && cameraY > 40) {
        const extraAlpha = Math.min(0.24, (cameraY - 40) / 700);
        ctx.fillStyle = `rgba(72, 168, 255, ${extraAlpha.toFixed(2)})`;
        ctx.fillRect(0, CONFIG.HEIGHT - 36, CONFIG.WIDTH, 36);
      }

      if (quality !== "balanced") {
        const shiftB = Math.round(Math.cos(time * (t.mistSpeed * 0.78)) * 34);
        ctx.fillStyle = t.mistBandB;
        ctx.fillRect(shiftB - 34, CONFIG.HEIGHT - 38, CONFIG.WIDTH + 68, 9);
      }
    }
  }

  /**
   * Optical ray-segment intersection helpers for genuine beam blocking and refraction hits.
   */
  function raycastSegmentAgainstRect(ox, oy, dx, dy, maxDist, rect) {
    let tMin = 0;
    let tMax = maxDist;
    if (Math.abs(dx) < 1e-8) {
      if (ox < rect.x || ox > rect.x + rect.width) return Infinity;
    } else {
      const invDx = 1 / dx;
      let t1 = (rect.x - ox) * invDx;
      let t2 = (rect.x + rect.width - ox) * invDx;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
      }
      tMin = Math.max(tMin, t1);
      tMax = Math.min(tMax, t2);
      if (tMin > tMax) return Infinity;
    }
    if (Math.abs(dy) < 1e-8) {
      if (oy < rect.y || oy > rect.y + rect.height) return Infinity;
    } else {
      const invDy = 1 / dy;
      let t1 = (rect.y - oy) * invDy;
      let t2 = (rect.y + rect.height - oy) * invDy;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
      }
      tMin = Math.max(tMin, t1);
      tMax = Math.min(tMax, t2);
      if (tMin > tMax) return Infinity;
    }
    return tMin >= 0 && tMin <= maxDist ? tMin : Infinity;
  }

  function raycastCircleHit(ox, oy, dx, dy, maxDist, cx, cy, r) {
    const fx = ox - cx;
    const fy = oy - cy;
    const b = 2 * (fx * dx + fy * dy);
    const c = fx * fx + fy * fy - r * r;
    const disc = b * b - 4 * c;
    if (disc < 0) return Infinity;
    const sqrtD = Math.sqrt(disc);
    const t1 = (-b - sqrtD) * 0.5;
    if (t1 >= 0 && t1 <= maxDist) return t1;
    const t2 = (-b + sqrtD) * 0.5;
    if (t2 >= 0 && t2 <= maxDist) return t2;
    return Infinity;
  }

  /**
   * Interactive cavern crystal refraction unit redirecting skylight toward a target silhouette.
   */
  class CrystalPrism {
    constructor(options) {
      this.id = options.id;
      this.x = options.x;
      this.y = options.y;
      this.targetSilhouetteId = options.targetSilhouetteId || null;
      this.targetPortal = Boolean(options.targetPortal);
      this.requiresUpstreamIds = Array.isArray(options.requiresUpstreamIds)
        ? options.requiresUpstreamIds.slice()
        : [];
      this.presetAnglesDeg = Array.isArray(options.presetAnglesDeg) && options.presetAnglesDeg.length > 0
        ? options.presetAnglesDeg
        : [-60, -25, 0, 22];
      this.initialStep = Number.isInteger(options.initialStep) ? options.initialStep : 0;
      this.alignedStep = Number.isInteger(options.alignedStep) ? options.alignedStep : 2;
      this.sourceX = typeof options.sourceX === "number" ? options.sourceX : this.x - 12;
      this.sourceY = typeof options.sourceY === "number" ? options.sourceY : Math.max(24, this.y - 135);
      this.maxRayDist = options.maxRayDist || 360;
      this.interactRadius = 58;
      this.reset();
    }

    reset() {
      this.stepIndex = this.initialStep % this.presetAnglesDeg.length;
      const deg = this.presetAnglesDeg[this.stepIndex];
      this.angle = (deg * Math.PI) / 180;
      this.displayAngle = this.angle;
      this.state = "MISALIGNED";
      this.isAlignedToTarget = false;
      this.rayEndDist = this.maxRayDist;
      this.hitX = this.x + Math.cos(this.angle) * this.maxRayDist;
      this.hitY = this.y - 16 + Math.sin(this.angle) * this.maxRayDist;
    }

    forceAligned() {
      this.stepIndex = this.alignedStep % this.presetAnglesDeg.length;
      this.angle = (this.presetAnglesDeg[this.stepIndex] * Math.PI) / 180;
      this.displayAngle = this.angle;
    }

    getCenter() {
      return { x: this.x, y: this.y - 16 };
    }

    isPlayerNear(player, radius = this.interactRadius) {
      if (!player) return false;
      const pcx = player.x + player.width * 0.5;
      const pcy = player.y + player.height * 0.5;
      const c = this.getCenter();
      return Math.hypot(pcx - c.x, pcy - c.y) <= radius;
    }

    rotateStep(targetObj, blockers, solidPlatforms, particles, audio, allPrisms = null) {
      this.stepIndex = (this.stepIndex + 1) % this.presetAnglesDeg.length;
      this.angle = (this.presetAnglesDeg[this.stepIndex] * Math.PI) / 180;
      this.evaluateBeam(targetObj, blockers, solidPlatforms, allPrisms);

      const c = this.getCenter();
      if (particles) {
        const sparkCol = this.isAlignedToTarget
          ? "#6effc8"
          : this.state === "BLOCKED"
            ? "#ff9f43"
            : this.state === "UNPOWERED"
              ? "#c4b5fd"
              : "#7be8ff";
        particles.spawnLightPulse(c.x, c.y, sparkCol);
        particles.spawnSnowBurst(c.x, c.y, 8, 70, -50, sparkCol);
        const label = this.isAlignedToTarget
          ? (this.targetPortal ? "PORTAL SYNCED!" : "REFRACTION LOCKED!")
          : this.state === "BLOCKED"
            ? "PATH BLOCKED!"
            : this.state === "UNPOWERED"
              ? "SYNC UPSTREAM PRISM FIRST!"
              : "PRISM TUNED";
        particles.spawnFloatingText(c.x, c.y - 22, label, sparkCol);
      }
      if (audio) {
        audio.playCrystalTune(this.isAlignedToTarget);
      }
      return this.state;
    }

    update(dt, targetObj, blockers, solidPlatforms, allPrisms = null) {
      const diff = normalizeAngle(this.angle - this.displayAngle);
      this.displayAngle = normalizeAngle(this.displayAngle + diff * (1 - Math.exp(-16 * dt)));
      this.evaluateBeam(targetObj, blockers, solidPlatforms, allPrisms);
    }

    evaluateBeam(targetObj, blockers, solidPlatforms, allPrisms = null) {
      const c = this.getCenter();
      if (this.requiresUpstreamIds.length > 0 && allPrisms) {
        for (let i = 0; i < this.requiresUpstreamIds.length; i++) {
          const uid = this.requiresUpstreamIds[i];
          let upstream = null;
          for (let j = 0; j < allPrisms.length; j++) {
            if (allPrisms[j].id === uid) {
              upstream = allPrisms[j];
              break;
            }
          }
          if (!upstream || !upstream.isAlignedToTarget) {
            this.state = "UNPOWERED";
            this.isAlignedToTarget = false;
            this.rayEndDist = 0;
            this.hitX = c.x;
            this.hitY = c.y;
            return;
          }
        }
      }

      const dx = Math.cos(this.angle);
      const dy = Math.sin(this.angle);
      let nearestBlocker = this.maxRayDist;

      // Test ray against active crystal blockers and solid world platforms (ignoring thin ledge under prism)
      if (blockers) {
        for (let i = 0; i < blockers.length; i++) {
          const b = blockers[i];
          if (!b.isSolid || !b.isSolid()) continue;
          const t = raycastSegmentAgainstRect(c.x, c.y, dx, dy, nearestBlocker, b);
          if (t < nearestBlocker) nearestBlocker = t;
        }
      }
      if (solidPlatforms) {
        for (let i = 0; i < solidPlatforms.length; i++) {
          const p = solidPlatforms[i];
          if (!p.isSolid || !p.isSolid()) continue;
          if (p.y >= this.y - 2 && this.x >= p.x && this.x <= p.x + p.width) continue;
          const t = raycastSegmentAgainstRect(c.x, c.y, dx, dy, nearestBlocker, p);
          if (t < nearestBlocker) nearestBlocker = t;
        }
      }

      let targetHitDist = Infinity;
      if (targetObj) {
        const sc = typeof targetObj.getCenter === "function"
          ? targetObj.getCenter()
          : { x: targetObj.x, y: targetObj.y - 24 };
        const hitRadius = this.targetPortal ? 24 : 22;
        targetHitDist = raycastCircleHit(c.x, c.y, dx, dy, this.maxRayDist, sc.x, sc.y, hitRadius);
      }

      if (targetHitDist < Infinity && targetHitDist <= nearestBlocker + 1) {
        this.state = "ALIGNED";
        this.isAlignedToTarget = true;
        this.rayEndDist = targetHitDist;
      } else if (nearestBlocker < this.maxRayDist) {
        this.state = "BLOCKED";
        this.isAlignedToTarget = false;
        this.rayEndDist = nearestBlocker;
      } else {
        this.state = "MISALIGNED";
        this.isAlignedToTarget = false;
        this.rayEndDist = this.maxRayDist;
      }
      this.hitX = c.x + dx * this.rayEndDist;
      this.hitY = c.y + dy * this.rayEndDist;
    }

    render(ctx, cameraX, time, player, isTouchDevice = false) {
      const c = this.getCenter();
      const sx = Math.round(c.x - cameraX);
      const sy = Math.round(this.y);
      const cy = Math.round(c.y);
      if (sx < -260 || sx > CONFIG.WIDTH + 260) return;

      const srcX = Math.round(this.sourceX - cameraX);
      const srcY = Math.round(this.sourceY);
      const ex = Math.round(this.hitX - cameraX);
      const ey = Math.round(this.hitY);

      // Incoming ambient cavern light feeding the crystal prism
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = "rgba(135, 228, 255, 0.24)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(srcX, srcY);
      ctx.lineTo(sx, cy);
      ctx.stroke();
      ctx.strokeStyle = "rgba(210, 250, 255, 0.52)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(srcX, srcY);
      ctx.lineTo(sx, cy);
      ctx.stroke();

      // Outgoing refracted ray showing genuine physics hit state
      if (this.state === "ALIGNED") {
        const pulse = 0.8 + 0.2 * Math.sin(time * 8);
        ctx.strokeStyle = `rgba(92, 245, 210, ${(0.28 * pulse).toFixed(2)})`;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(sx, cy);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.strokeStyle = "#8cffda";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(sx, cy);
        ctx.lineTo(ex, ey);
        ctx.stroke();
      } else if (this.state === "BLOCKED") {
        ctx.strokeStyle = "rgba(255, 130, 95, 0.68)";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(sx, cy);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#ff9f43";
        ctx.beginPath();
        ctx.arc(ex, ey, 3.5 + Math.sin(time * 16) * 1.2, 0, TWO_PI);
        ctx.fill();
      } else {
        ctx.strokeStyle = "rgba(170, 145, 255, 0.42)";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(sx, cy);
        ctx.lineTo(ex, ey);
        ctx.stroke();
      }
      ctx.restore();

      // Crystal pedestal & rotating faceted reflector housing
      ctx.fillStyle = "#0e294a";
      ctx.beginPath();
      ctx.moveTo(sx - 9, sy);
      ctx.lineTo(sx - 6, sy - 6);
      ctx.lineTo(sx + 6, sy - 6);
      ctx.lineTo(sx + 9, sy);
      ctx.closePath();
      ctx.fill();

      ctx.save();
      ctx.translate(sx, cy);
      ctx.rotate(this.displayAngle);
      ctx.fillStyle = this.isAlignedToTarget ? "#236878" : this.state === "BLOCKED" ? "#5c2a3a" : "#1c4375";
      ctx.strokeStyle = this.isAlignedToTarget ? "#8cffda" : this.state === "BLOCKED" ? "#ff9f43" : "#7be8ff";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-7, -9);
      ctx.lineTo(9, 0);
      ctx.lineTo(-7, 9);
      ctx.lineTo(-10, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#e6fcff";
      ctx.beginPath();
      ctx.arc(0, 0, 2.5, 0, TWO_PI);
      ctx.fill();
      ctx.restore();

      // Nearby interaction prompt cleanly centered above prism
      if (this.isPlayerNear(player)) {
        const prompt =
          this.state === "UNPOWERED"
            ? "SYNC UPSTREAM PRISM"
            : isTouchDevice
              ? "TUNE ◈"
              : "[W/G/CLICK] TUNE";
        const boxW = this.state === "UNPOWERED" ? 92 : 68;
        ctx.font = "bold 7px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(6, 20, 42, 0.85)";
        ctx.fillRect(sx - boxW * 0.5, cy - 26, boxW, 12);
        ctx.strokeStyle =
          this.isAlignedToTarget
            ? "rgba(110, 255, 200, 0.72)"
            : this.state === "UNPOWERED"
              ? "rgba(196, 181, 253, 0.65)"
              : "rgba(92, 230, 255, 0.65)";
        ctx.lineWidth = 1;
        ctx.strokeRect(sx - boxW * 0.5, cy - 26, boxW, 12);
        ctx.fillStyle =
          this.isAlignedToTarget ? "#8cffda" : this.state === "UNPOWERED" ? "#ddd6fe" : "#d9f6ff";
        ctx.fillText(prompt, sx, cy - 17);
        ctx.textAlign = "left";
      }
    }
  }

  /**
   * Level 3 cavern crystal hazards: oscillating shutter blockers & pulsing energy beams.
   */
  class CrystalObstacle {
    constructor(options) {
      this.originX = options.x;
      this.originY = options.y;
      this.x = options.x;
      this.y = options.y;
      this.width = options.width || 18;
      this.height = options.height || 44;
      this.kind = options.kind || "blocker"; // "blocker" | "beam"
      this.moveRangeY = options.moveRangeY || 0;
      this.moveSpeed = options.moveSpeed || 1.4;
      this.phaseOffset = options.phaseOffset || 0;
      this.cyclePeriod = options.cyclePeriod || 3.4;
      this.chargeDuration = options.chargeDuration || 1.15;
      this.activeDuration = options.activeDuration || 0.85;
      this.beamHeight = options.beamHeight || 130;
      this.reset();
    }

    reset() {
      this.timer = this.phaseOffset || 0;
      this.prevY = this.originY;
      this.x = this.originX;
      this.y = this.originY;
      this.beamState = "IDLE"; // "IDLE" | "CHARGING" | "ACTIVE"
      this.chargeRatio = 0;
      this._warnedThisCycle = false;
    }

    isSolid() {
      return this.kind === "blocker";
    }

    update(dt, player = null, audio = null, particles = null) {
      if (dt <= 0) return;
      this.prevY = this.y;
      this.timer += dt;

      if (this.kind === "blocker") {
        if (this.moveRangeY > 0) {
          this.y = this.originY + Math.sin(this.timer * this.moveSpeed + this.phaseOffset) * this.moveRangeY;
        }
      } else if (this.kind === "beam") {
        const tMod = this.timer % this.cyclePeriod;
        const idleDur = Math.max(0.4, this.cyclePeriod - this.chargeDuration - this.activeDuration);
        if (tMod < idleDur) {
          this.beamState = "IDLE";
          this.chargeRatio = 0;
          this._warnedThisCycle = false;
        } else if (tMod < idleDur + this.chargeDuration) {
          this.beamState = "CHARGING";
          this.chargeRatio = Math.min(1, (tMod - idleDur) / this.chargeDuration);
          if (!this._warnedThisCycle) {
            this._warnedThisCycle = true;
            if (audio && player && Math.abs(player.x - this.x) <= 440) {
              audio.playCorniceWarning();
            }
          }
          if (particles && Math.random() < 0.25) {
            particles.spawnSnowBurst(this.x + this.width * 0.5, this.y + this.height, 1, 20, 40, "#c89eff");
          }
        } else {
          this.beamState = "ACTIVE";
          this.chargeRatio = 1;
        }
      }
    }

    overlapsHazard(player) {
      if (!player || this.kind !== "beam" || this.beamState !== "ACTIVE") return false;
      const beamX = this.x + this.width * 0.5 - 4;
      const beamW = 8;
      const beamY = this.y + this.height;
      return (
        player.x + 2 < beamX + beamW &&
        player.x + player.width - 2 > beamX &&
        player.y + 2 < beamY + this.beamHeight &&
        player.y + player.height - 2 > beamY
      );
    }

    render(ctx, cameraX, time, interpAlpha = 1) {
      const rx = Math.round(this.x - cameraX);
      if (rx + this.width < -40 || rx > CONFIG.WIDTH + 40) return;

      if (this.kind === "blocker") {
        const ry = Math.round(this.prevY + (this.y - this.prevY) * interpAlpha);
        ctx.fillStyle = "#173766";
        ctx.beginPath();
        ctx.moveTo(rx + 2, ry);
        ctx.lineTo(rx + this.width - 2, ry);
        ctx.lineTo(rx + this.width, ry + this.height * 0.5);
        ctx.lineTo(rx + this.width - 2, ry + this.height);
        ctx.lineTo(rx + 2, ry + this.height);
        ctx.lineTo(rx, ry + this.height * 0.5);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = "#7b8cff";
        ctx.lineWidth = 1.3;
        ctx.stroke();

        ctx.fillStyle = "rgba(180, 220, 255, 0.3)";
        ctx.fillRect(rx + 4, ry + 5, 3, this.height - 10);
        return;
      }

      // Ceiling pulse emitter housing + warning / active beam
      const sx = Math.round(this.x);
      const cx = sx - Math.round(cameraX) + Math.round(this.width * 0.5);
      const sy = Math.round(this.y);
      const shake = this.beamState === "CHARGING" ? Math.round(Math.sin(time * 48) * 1.2) : 0;

      ctx.fillStyle = "#162d58";
      ctx.beginPath();
      ctx.moveTo(cx - 8 + shake, sy);
      ctx.lineTo(cx + 8 + shake, sy);
      ctx.lineTo(cx + 4 + shake, sy + this.height);
      ctx.lineTo(cx - 4 + shake, sy + this.height);
      ctx.closePath();
      ctx.fill();

      const emitterCol =
        this.beamState === "ACTIVE"
          ? "#ff5c9e"
          : this.beamState === "CHARGING"
            ? "#ffd166"
            : "#6fd4ff";
      ctx.fillStyle = emitterCol;
      ctx.beginPath();
      ctx.arc(cx + shake, sy + this.height, 3, 0, TWO_PI);
      ctx.fill();

      if (this.beamState === "CHARGING") {
        ctx.save();
        ctx.strokeStyle = `rgba(255, 209, 102, ${(0.35 + 0.5 * this.chargeRatio).toFixed(2)})`;
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(cx, sy + this.height + 2);
        ctx.lineTo(cx, sy + this.height + this.beamHeight);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      } else if (this.beamState === "ACTIVE") {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = "rgba(255, 82, 148, 0.34)";
        ctx.fillRect(cx - 6, sy + this.height, 12, this.beamHeight);
        ctx.fillStyle = "rgba(255, 195, 230, 0.88)";
        ctx.fillRect(cx - 2, sy + this.height, 4, this.beamHeight);
        ctx.restore();
      }
    }
  }

  /**
   * Frozen snow-capped platform with pixel-art ice facets and icicles.
   */
  class Platform {
    constructor(x, y, width, height, variant = "ice") {
      this.x = x;
      this.y = y;
      this.width = width;
      this.height = height;
      this.variant = variant;
      this.deltaX = 0;
      this.icicles = this._generateIcicles();
    }

    isSolid() {
      return true;
    }

    _generateIcicles() {
      const list = [];
      for (let ix = 8; ix < this.width - 10; ix += 14) {
        const seed = Math.abs(Math.sin((this.x + ix) * 0.37));
        if (seed > 0.32) {
          list.push({
            offsetX: ix,
            length: 5 + Math.floor(seed * 11),
            width: seed > 0.72 ? 4 : 3,
          });
        }
      }
      return list;
    }

    render(ctx, cameraX, time = 0) {
      const sx = Math.round(this.x - cameraX);
      if (sx + this.width < -16 || sx > CONFIG.WIDTH + 16) return;
      const sy = Math.round(this.y);
      const isBridge = this.variant === "bridge";

      // Batched pointed sculptural icicles beneath the glacier shelf
      if (this.icicles.length > 0) {
        const iy = sy + this.height - 1;
        ctx.fillStyle = "#2b73a3";
        ctx.beginPath();
        for (let i = 0; i < this.icicles.length; i++) {
          const ic = this.icicles[i];
          const ix = sx + ic.offsetX;
          ctx.moveTo(ix, iy);
          ctx.lineTo(ix + ic.width + 1, iy);
          ctx.lineTo(ix + ic.width * 0.45, iy + ic.length);
          ctx.closePath();
        }
        ctx.fill();

        ctx.fillStyle = "#92edff";
        ctx.beginPath();
        for (let i = 0; i < this.icicles.length; i++) {
          const ic = this.icicles[i];
          const ix = sx + ic.offsetX;
          ctx.moveTo(ix, iy);
          ctx.lineTo(ix + 1.5, iy);
          ctx.lineTo(ix + ic.width * 0.45, iy + ic.length);
          ctx.closePath();
        }
        ctx.fill();
      }

      // Layered vertical ice slab gradient (cached per height & bridge/ledge variant)
      const cache = getCtxRenderCache(ctx);
      const gradKey = `plat_${isBridge ? "b" : "i"}_${this.height}`;
      let slabGrad = cache ? cache[gradKey] : null;
      if (!slabGrad) {
        slabGrad = ctx.createLinearGradient(0, 0, 0, this.height);
        if (isBridge) {
          slabGrad.addColorStop(0, "#1f6196");
          slabGrad.addColorStop(0.48, "#123b63");
          slabGrad.addColorStop(1, "#081c36");
        } else {
          slabGrad.addColorStop(0, "#1a5285");
          slabGrad.addColorStop(0.5, "#0d2b4d");
          slabGrad.addColorStop(1, "#061428");
        }
        if (cache) cache[gradKey] = slabGrad;
      }

      ctx.save();
      ctx.translate(sx, sy);
      ctx.fillStyle = slabGrad;
      ctx.fillRect(0, 3, this.width, Math.max(4, this.height - 3));

      // Diagonal crystalline ice strata veins & subsurface refraction
      const shimmerPulse = 0.16 + 0.08 * Math.sin(time * 1.9 + this.x * 0.02);
      ctx.fillStyle = `rgba(130, 236, 255, ${shimmerPulse.toFixed(2)})`;
      ctx.beginPath();
      for (let gx = 10; gx < this.width - 14; gx += 28) {
        ctx.moveTo(gx, 6);
        ctx.lineTo(gx + 10, 6);
        ctx.lineTo(gx + 4, Math.min(this.height - 3, 18));
        ctx.lineTo(gx - 4, Math.min(this.height - 3, 18));
        ctx.closePath();
      }
      ctx.fill();

      // Craggy bottom shadow bevel
      ctx.fillStyle = "#040f20";
      ctx.fillRect(0, this.height - 2, this.width, 2);

      // Sculpted overhanging top snow crust with gentle natural drifts
      ctx.fillStyle = "#bfefff";
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.lineTo(0, 1);
      ctx.quadraticCurveTo(3, 0, 6, 0);
      ctx.lineTo(this.width - 6, 0);
      ctx.quadraticCurveTo(this.width - 3, 0, this.width, 1);
      ctx.lineTo(this.width, 4);
      for (let nx = this.width - 8; nx >= 6; nx -= 14) {
        ctx.quadraticCurveTo(nx + 4, 6.5, nx, 4.2);
      }
      ctx.closePath();
      ctx.fill();

      // Sunlit crisp snow rim
      ctx.fillStyle = "#f0fcff";
      ctx.fillRect(2, 0, Math.max(2, this.width - 4), 2);

      // Traveling specular ice sheen across snow cap
      if (this.width >= 24) {
        const sweepSpan = this.width + 28;
        const sweepPos = ((time * 34 + this.x * 0.35) % sweepSpan) - 14;
        const rx = Math.max(2, Math.round(sweepPos));
        const rw = Math.min(12, this.width - 2 - rx);
        if (rw > 0) {
          ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
          ctx.fillRect(rx, 0, rw, 2);
        }
      }
      ctx.restore();
    }
  }

  /**
   * Moving vertical/horizontal abyss ice platforms with smooth endpoint dwell and carry physics.
   */
  class MovingPlatform {
    constructor(options) {
      this.originX = options.x;
      this.originY = options.y;
      this.width = options.width || 76;
      this.height = options.height || 16;
      this.moveRangeX = options.moveRangeX || 0;
      this.moveRangeY = options.moveRangeY || 0;
      this.moveSpeed = options.moveSpeed || 1.3;
      this.phaseOffset = options.phaseOffset || 0;
      this.kind = options.kind || "elevator"; // "elevator" | "shuttle"
      this.reset();
    }

    _evalWave(t) {
      const raw = Math.sin(t * this.moveSpeed + this.phaseOffset);
      // C-infinity smooth plateau near endpoints so timed landings feel fair and predictable
      return Math.tanh(raw * 1.45) / 0.89569;
    }

    reset() {
      this.timer = 0;
      const w = this._evalWave(0);
      this.x = this.originX + w * this.moveRangeX;
      this.y = this.originY + w * this.moveRangeY;
      this.prevX = this.x;
      this.prevY = this.y;
      this.deltaX = 0;
      this.deltaY = 0;
    }

    isSolid() {
      return true;
    }

    update(dt) {
      if (dt <= 0) return;
      this.prevX = this.x;
      this.prevY = this.y;
      this.timer += dt;
      const w = this._evalWave(this.timer);
      this.x = this.originX + w * this.moveRangeX;
      this.y = this.originY + w * this.moveRangeY;
      this.deltaX = this.x - this.prevX;
      this.deltaY = this.y - this.prevY;
    }

    render(ctx, cameraX, time = 0, interpAlpha = 1) {
      const rx = this.prevX + (this.x - this.prevX) * interpAlpha;
      const ry = this.prevY + (this.y - this.prevY) * interpAlpha;
      const sx = Math.round(rx - cameraX);
      if (sx + this.width < -32 || sx > CONFIG.WIDTH + 32) return;
      const sy = Math.round(ry);

      // Draw translucent travel rail guide so vertical/horizontal limits stay readable
      ctx.save();
      ctx.strokeStyle = "rgba(110, 218, 255, 0.24)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      if (this.moveRangeY > 0) {
        const railX = Math.round(this.originX + this.width * 0.5 - cameraX);
        ctx.beginPath();
        ctx.moveTo(railX, Math.round(this.originY - this.moveRangeY));
        ctx.lineTo(railX, Math.round(this.originY + this.moveRangeY + this.height));
        ctx.stroke();
      }
      if (this.moveRangeX > 0) {
        const railY = Math.round(this.originY + this.height * 0.5);
        ctx.beginPath();
        ctx.moveTo(Math.round(this.originX - this.moveRangeX - cameraX), railY);
        ctx.lineTo(Math.round(this.originX + this.width + this.moveRangeX - cameraX), railY);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.restore();

      // Platform frozen core & underside facets
      ctx.fillStyle = "#164d7d";
      ctx.fillRect(sx, sy + 3, this.width, this.height - 3);
      ctx.fillStyle = "#092342";
      ctx.fillRect(sx, sy + this.height - 3, this.width, 3);

      // Top ice crust with pulsing rim highlights
      ctx.fillStyle = "#c8f4ff";
      ctx.fillRect(sx, sy, this.width, 3);
      ctx.fillStyle = "#f4fdff";
      ctx.fillRect(sx + 2, sy, this.width - 4, 1);

      const glow = 0.55 + 0.45 * Math.sin(time * 4.2 + this.phaseOffset);
      ctx.fillStyle = `rgba(92, 235, 255, ${glow.toFixed(2)})`;
      ctx.fillRect(sx + 4, sy + 6, 6, 4);
      ctx.fillRect(sx + this.width - 10, sy + 6, 6, 4);

      // Motion direction chevron indicator
      const cx = Math.round(sx + this.width * 0.5);
      const cy = sy + 9;
      ctx.fillStyle = "#9cf5ff";
      ctx.font = "bold 7px Consolas, monospace";
      ctx.textAlign = "center";
      const cue =
        this.moveRangeY > 0
          ? this.deltaY < -0.02 ? "▲ LIFT" : this.deltaY > 0.02 ? "▼ LIFT" : "◆ HOLD"
          : this.deltaX > 0.02 ? "SHUTTLE ▶" : this.deltaX < -0.02 ? "◀ SHUTTLE" : "◆ HOLD";
      ctx.fillText(cue, cx, cy);
      ctx.textAlign = "left";
    }
  }

  /**
   * Controlled Arctic crosswind & chasm updraft zones affecting airborne player trajectory.
   */
  class WindZone {
    constructor(options) {
      this.x = options.x;
      this.y = options.y;
      this.width = options.width;
      this.height = options.height;
      this.forceX = options.forceX || 0;
      this.forceY = options.forceY || 0;
      this.gustPeriod = options.gustPeriod || 4.0;
      this.activeDuration = options.activeDuration || 2.2;
      this.warnDuration = options.warnDuration || 0.75;
      this.phaseOffset = options.phaseOffset || 0;
      this.continuous = Boolean(options.continuous);
      this.label = options.label || (this.forceY < -40 ? "UPDRAFT" : this.forceX < 0 ? "HEADWIND" : "GUST");
      this.reset();
    }

    reset() {
      this.timer = this.phaseOffset || 0;
      this.state = this.continuous ? "ACTIVE" : "IDLE";
      this.strength = this.continuous ? 1 : 0;
    }

    update(dt) {
      if (dt <= 0) return;
      this.timer += dt;
      if (this.continuous) {
        this.state = "ACTIVE";
        this.strength = 1;
        return;
      }
      const mod = this.timer % this.gustPeriod;
      const idleDur = Math.max(0.4, this.gustPeriod - this.warnDuration - this.activeDuration);
      if (mod < idleDur) {
        this.state = "IDLE";
        this.strength = 0;
      } else if (mod < idleDur + this.warnDuration) {
        this.state = "WARNING";
        this.strength = 0.25 * ((mod - idleDur) / this.warnDuration);
      } else {
        this.state = "ACTIVE";
        const u = (mod - idleDur - this.warnDuration) / this.activeDuration;
        this.strength = Math.sin(u * Math.PI) * 0.35 + 0.65;
      }
    }

    containsPlayer(player) {
      if (!player) return false;
      const cx = player.x + player.width * 0.5;
      const cy = player.y + player.height * 0.5;
      return cx >= this.x && cx <= this.x + this.width && cy >= this.y && cy <= this.y + this.height;
    }

    render(ctx, cameraX, time) {
      const sx = Math.round(this.x - cameraX);
      if (sx + this.width < -20 || sx > CONFIG.WIDTH + 20) return;

      const alpha =
        this.state === "ACTIVE"
          ? 0.34
          : this.state === "WARNING"
            ? 0.22 + 0.1 * Math.sin(time * 24)
            : 0.08;
      const strokeCol =
        this.forceY < -40
          ? `rgba(110, 255, 220, ${alpha.toFixed(2)})`
          : this.state === "WARNING"
            ? `rgba(255, 209, 102, ${alpha.toFixed(2)})`
            : `rgba(135, 222, 255, ${alpha.toFixed(2)})`;

      ctx.save();
      ctx.fillStyle =
        this.state === "ACTIVE" ? "rgba(72, 185, 245, 0.07)" : "rgba(56, 130, 195, 0.025)";
      ctx.fillRect(sx, Math.round(this.y), this.width, this.height);

      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = this.state === "ACTIVE" ? 1.6 : 1;
      const speedMul = this.state === "ACTIVE" ? 125 : 42;
      const streamCount = this.forceY < -40 ? 4 : 3;
      ctx.beginPath();
      if (this.forceY < -40) {
        for (let i = 0; i < streamCount; i++) {
          const lx = Math.round(sx + ((i + 0.5) / streamCount) * this.width);
          const off = (time * speedMul + i * 37) % this.height;
          const ly = Math.round(this.y + this.height - off);
          ctx.moveTo(lx, Math.min(this.y + this.height, ly + 18));
          ctx.lineTo(lx, Math.max(this.y, ly));
        }
      } else {
        const dir = this.forceX >= 0 ? 1 : -1;
        for (let i = 0; i < streamCount; i++) {
          const ly = Math.round(this.y + ((i + 0.5) / streamCount) * this.height);
          const off = (time * speedMul + i * 44) % this.width;
          const lx = dir > 0 ? sx + off : sx + this.width - off;
          ctx.moveTo(Math.max(sx, Math.min(sx + this.width, lx)), ly);
          ctx.lineTo(Math.max(sx, Math.min(sx + this.width, lx + dir * 24)), ly);
        }
      }
      ctx.stroke();

      if (this.state !== "IDLE") {
        ctx.font = "bold 7px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = strokeCol;
        const dirArrow = this.forceY < -40 ? "↑" : this.forceX < 0 ? "←" : "→";
        ctx.fillText(`${dirArrow} ${this.label} ${dirArrow}`, Math.round(sx + this.width * 0.5), Math.round(this.y + 11));
        ctx.textAlign = "left";
      }
      ctx.restore();
    }
  }

  /**
   * Falling snow & ice chunk spawned when a cornice collapses.
   */
  class FallingIceHazard {
    constructor(x, y, width, height, vx, vy, kind = "shard") {
      this.x = x;
      this.y = y;
      this.prevX = x;
      this.prevY = y;
      this.width = width;
      this.height = height;
      this.vx = vx;
      this.vy = vy;
      this.kind = kind;
      this.age = 0;
      this.trailTimer = 0;
      this.dead = false;
    }

    update(dt, solidPlatforms, particles, maxBottomY = CONFIG.WORLD_HEIGHT + 16) {
      if (this.dead || dt <= 0) return;
      this.prevX = this.x;
      this.prevY = this.y;
      this.age += dt;
      this.vy += CONFIG.ICE_HAZARD_GRAVITY * dt;
      this.x += this.vx * dt;
      this.y += this.vy * dt;

      // Shed icy snow mist trail while plummeting
      this.trailTimer += dt;
      if (this.trailTimer >= 0.055 && particles) {
        this.trailTimer = 0;
        particles.spawnSnowBurst(
          this.x + this.width * 0.5,
          this.y + 1,
          1,
          14,
          -12,
          "#d9f9ff"
        );
      }

      if (this.y > maxBottomY) {
        this.dead = true;
        return;
      }

      for (const plat of solidPlatforms) {
        if (!plat.isSolid()) continue;
        const overlapsX = this.x < plat.x + plat.width && this.x + this.width > plat.x;
        const sweptDown = this.prevY + this.height <= plat.y + 4 && this.y + this.height >= plat.y;
        const overlapsBox = this.y < plat.y + plat.height && this.y + this.height > plat.y;
        if (overlapsX && (sweptDown || overlapsBox)) {
          this.dead = true;
          if (particles) {
            particles.spawnSnowBurst(
              this.x + this.width * 0.5,
              plat.y,
              10,
              85,
              -62,
              "#d9f9ff"
            );
          }
          return;
        }
      }
    }

    overlapsPlayer(player) {
      if (this.dead || !player) return false;
      // Forgiving bevel margins matching tapered icicle silhouette + swept midpoint guard
      const pPadX = 2.5;
      const pPadY = 2;
      const hPadX = 1.5;
      const hPadY = 1;
      const testBox = (hx, hy) =>
        player.x + pPadX < hx + this.width - hPadX &&
        player.x + player.width - pPadX > hx + hPadX &&
        player.y + pPadY < hy + this.height - hPadY &&
        player.y + player.height - pPadY > hy + hPadY;

      if (testBox(this.x, this.y)) return true;
      const midX = (this.prevX + this.x) * 0.5;
      const midY = (this.prevY + this.y) * 0.5;
      return testBox(midX, midY);
    }

    render(ctx, cameraX, interpAlpha = 1) {
      if (this.dead) return;
      const rx = this.prevX + (this.x - this.prevX) * interpAlpha;
      const ry = this.prevY + (this.y - this.prevY) * interpAlpha;
      const sx = Math.round(rx - cameraX);
      if (sx + this.width < -12 || sx > CONFIG.WIDTH + 12) return;
      const sy = Math.round(ry);

      if (this.kind === "clump") {
        // Tumbling frosted snow boulder
        const cx = sx + this.width * 0.5;
        const cy = sy + this.height * 0.5;
        const r = Math.max(3, Math.min(this.width, this.height) * 0.5);
        ctx.fillStyle = "rgba(180, 240, 255, 0.24)";
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.7, sy);
        ctx.lineTo(cx, sy - 6);
        ctx.lineTo(cx + r * 0.7, sy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#4fa8d6";
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, TWO_PI);
        ctx.fill();
        ctx.fillStyle = "#ddf9ff";
        ctx.beginPath();
        ctx.arc(cx - r * 0.18, cy - r * 0.2, r * 0.68, 0, TWO_PI);
        ctx.fill();
      } else {
        // Tapered glacial icicle shard with speed streak and crystal spine
        const cx = sx + this.width * 0.5;
        ctx.fillStyle = "rgba(180, 245, 255, 0.28)";
        ctx.beginPath();
        ctx.moveTo(cx - this.width * 0.35, sy);
        ctx.lineTo(cx, sy - 7);
        ctx.lineTo(cx + this.width * 0.35, sy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#2b8ec2";
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + this.width, sy);
        ctx.lineTo(sx + this.width * 0.78, sy + this.height * 0.52);
        ctx.lineTo(cx, sy + this.height);
        ctx.lineTo(sx + this.width * 0.22, sy + this.height * 0.52);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#dcfbff";
        ctx.beginPath();
        ctx.moveTo(sx + 1, sy + 1);
        ctx.lineTo(cx + 0.5, sy + 1);
        ctx.lineTo(cx, sy + this.height - 2);
        ctx.lineTo(sx + this.width * 0.26, sy + this.height * 0.45);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  /**
   * Snow cornice system: dormant in Level 1, moving/warning/collapsing hazards in Level 2.
   */
  class SnowCornice {
    constructor(options) {
      this.originX = options.x;
      this.x = options.x;
      this.prevX = options.x;
      this.y = options.y;
      this.width = options.width;
      this.height = options.height || 14;
      this.active = Boolean(options.active);
      this.kind = options.kind || "overhead";
      this.moveRange = options.moveRange || 0;
      this.moveSpeed = options.moveSpeed || 1.2;
      this.phaseOffset = options.phaseOffset || 0;
      this.cycleDuration = options.cycleDuration || 2.6;
      this.warningDuration = this.active ? Math.max(0.75, options.warningDuration || 1.0) : 0;
      this.reformDuration = options.reformDuration || 1.5;

      this.reset();
    }

    reset() {
      const initialOffset =
        this.active && this.moveRange > 0 ? Math.sin(this.phaseOffset) * this.moveRange : 0;
      this.x = this.originX + initialOffset;
      this.prevX = this.x;
      this.deltaX = 0;
      this.motionTimer = 0;
      this.state = "MOVING";
      this.stateTimer = this.cycleDuration;
      this.warningRatio = 0;
      this.reformProgress = 0;
      this.shakeOffset = 0;
      this._warnSoundPlayed = false;
    }

    isSolid() {
      return this.active && this.kind === "platform" && this.state !== "COLLAPSED";
    }

    notifyPlayerStanding() {
      if (this.active && this.kind === "platform" && this.state === "MOVING") {
        this.state = "WARNING";
        this.stateTimer = this.warningDuration;
        this.warningRatio = 0;
      }
    }

    _overlapsPlayerArea(player) {
      if (!player) return false;
      return (
        player.x < this.x + this.width + 2 &&
        player.x + player.width > this.x - 2 &&
        player.y < this.y + this.height + 2 &&
        player.y + player.height > this.y - 2
      );
    }

    _isNearPlayer(player) {
      if (!player) return true;
      const cx = this.x + this.width * 0.5;
      const px = player.x + player.width * 0.5;
      return Math.abs(px - cx) <= 460;
    }

    update(dt, time, hazards, particles, player = null, audio = null) {
      this.deltaX = 0;
      this.prevX = this.x;
      if (!this.active || dt <= 0) return;

      if (this.state !== "COLLAPSED" && this.moveRange > 0) {
        this.motionTimer += dt;
        this.x =
          this.originX +
          Math.sin(this.motionTimer * this.moveSpeed + this.phaseOffset) * this.moveRange;
        this.deltaX = this.x - this.prevX;
      }

      if (this.state === "MOVING") {
        this.warningRatio = 0;
        this.reformProgress = 0;
        this._warnSoundPlayed = false;
        if (this.kind === "overhead") {
          if (this._isNearPlayer(player)) {
            this.stateTimer -= dt;
            if (Math.random() < 0.08 && particles) {
              particles.spawnSnowBurst(
                this.x + Math.random() * this.width,
                this.y + this.height,
                1,
                12,
                15,
                "#cceeff"
              );
            }
            if (this.stateTimer <= 0) {
              this.state = "WARNING";
              this.stateTimer = this.warningDuration;
              this.warningRatio = 0;
            }
          } else {
            // Keep patrol phase predictable while preventing off-screen premature collapse
            this.stateTimer = Math.max(this.stateTimer, Math.min(this.cycleDuration, 1.0));
          }
        }
      } else if (this.state === "WARNING") {
        if (!this._warnSoundPlayed) {
          this._warnSoundPlayed = true;
          if (audio && this._isNearPlayer(player)) {
            audio.playCorniceWarning();
          }
        }
        this.stateTimer = Math.max(0, this.stateTimer - dt);
        this.warningRatio =
          this.warningDuration > 0
            ? Math.max(0, Math.min(1, 1 - this.stateTimer / this.warningDuration))
            : 1;
        this.shakeOffset = Math.round(Math.sin(time * 54) * (1 + this.warningRatio * 1.8));

        if (Math.random() < 0.25 + this.warningRatio * 0.45 && particles) {
          particles.spawnSnowBurst(
            this.x + Math.random() * this.width,
            this.y + this.height,
            1,
            24 + this.warningRatio * 16,
            35,
            this.warningRatio > 0.6 ? "#ff9f43" : "#ffd166"
          );
        }

        if (this.stateTimer <= 0) {
          this._collapse(hazards, particles, audio, player);
        }
      } else if (this.state === "COLLAPSED") {
        this.shakeOffset = 0;
        this.warningRatio = 0;
        this.stateTimer -= dt;
        this.reformProgress =
          this.reformDuration > 0
            ? Math.max(0, Math.min(1, 1 - this.stateTimer / this.reformDuration))
            : 1;
        if (this.stateTimer <= 0) {
          // Delay platform reform briefly if player currently occupies the reform volume
          if (this.kind === "platform" && this._overlapsPlayerArea(player)) {
            this.stateTimer = 0.12;
            this.reformProgress = 0.95;
            return;
          }
          this.state = "MOVING";
          this.stateTimer = this.cycleDuration;
          this.reformProgress = 0;
          if (particles) {
            particles.spawnSnowBurst(
              this.x + this.width * 0.5,
              this.y + this.height * 0.5,
              8,
              60,
              -25,
              "#a8f2ff"
            );
          }
        }
      }
    }

    _collapse(hazards, particles, audio = null, player = null) {
      if (!this.active) return;
      this.state = "COLLAPSED";
      this.stateTimer = this.reformDuration;
      this.warningRatio = 0;
      this.reformProgress = 0;
      this.shakeOffset = 0;

      if (audio && this._isNearPlayer(player)) {
        audio.playCorniceCollapse();
      }

      const cx = this.x + this.width * 0.5;
      if (particles) {
        particles.spawnSnowBurst(cx, this.y + this.height, 18, 105, 32, "#dff9ff");
      }

      if (this.kind === "overhead") {
        hazards.push(new FallingIceHazard(cx - 5, this.y + this.height, 10, 14, 0, 72, "shard"));
        hazards.push(new FallingIceHazard(this.x + 4, this.y + this.height, 7, 10, -14, 52, "shard"));
        hazards.push(new FallingIceHazard(this.x + this.width - 11, this.y + this.height, 7, 10, 14, 52, "shard"));
      } else {
        hazards.push(new FallingIceHazard(cx - 4, this.y + this.height, 8, 11, 0, 45, "snowchunk"));
      }
    }

    render(ctx, cameraX, time, interpAlpha = 1) {
      const renderX = this.prevX + (this.x - this.prevX) * interpAlpha;
      const sx = Math.round(renderX - cameraX) + this.shakeOffset;
      if (sx + this.width < -24 || sx > CONFIG.WIDTH + 24) return;
      const sy = Math.round(this.y);

      if (!this.active) {
        ctx.fillStyle = "#5cb4d9";
        ctx.fillRect(sx, sy - 3, this.width, 4);
        ctx.fillStyle = "#c9f5ff";
        ctx.fillRect(sx + 2, sy - 4, this.width - 4, 2);
        ctx.fillStyle = "#2b6f9b";
        ctx.fillRect(sx + 4, sy + 1, Math.max(6, this.width - 10), 3);
        return;
      }

      if (this.moveRange > 0) {
        const trackLeft = Math.round(this.originX - this.moveRange - cameraX);
        const trackWidth = this.width + this.moveRange * 2;
        ctx.fillStyle = "rgba(92, 230, 255, 0.16)";
        ctx.fillRect(trackLeft, sy + 2, trackWidth, 2);
      }

      if (this.state === "COLLAPSED") {
        const ghostX = Math.round(renderX - cameraX);
        ctx.strokeStyle = `rgba(130, 235, 255, ${(0.22 + 0.35 * this.reformProgress).toFixed(2)})`;
        ctx.setLineDash([3, 3]);
        ctx.strokeRect(ghostX, sy, this.width, this.height);
        ctx.setLineDash([]);
        if (this.reformProgress > 0.05) {
          ctx.fillStyle = "rgba(110, 240, 255, 0.25)";
          ctx.fillRect(ghostX + 2, sy + this.height - 3, Math.round((this.width - 4) * this.reformProgress), 2);
        }
        return;
      }

      const isWarning = this.state === "WARNING";
      const flash = isWarning && Math.sin(time * (20 + this.warningRatio * 18)) > 0;

      if (isWarning && this.kind === "overhead") {
        ctx.save();
        ctx.strokeStyle = `rgba(255, 194, 71, ${(0.3 + 0.45 * this.warningRatio).toFixed(2)})`;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(sx + Math.round(this.width * 0.5), sy + this.height);
        ctx.lineTo(sx + Math.round(this.width * 0.5), CONFIG.HEIGHT);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      ctx.fillStyle = flash ? "#c96f2d" : "#154670";
      ctx.beginPath();
      ctx.moveTo(sx, sy + 2);
      ctx.lineTo(sx + this.width, sy + 2);
      ctx.lineTo(sx + this.width - 2, sy + this.height);
      ctx.lineTo(sx + 2, sy + this.height);
      ctx.closePath();
      ctx.fill();

      // Overhanging scalloped snow lip
      ctx.fillStyle = flash ? "#ffe0b2" : "#ddf8ff";
      ctx.beginPath();
      ctx.moveTo(sx - 1, sy + 3);
      ctx.quadraticCurveTo(sx + this.width * 0.25, sy - 1, sx + this.width * 0.5, sy + 1);
      ctx.quadraticCurveTo(sx + this.width * 0.78, sy - 1, sx + this.width + 1, sy + 3);
      ctx.lineTo(sx + this.width, sy + 6);
      ctx.lineTo(sx, sy + 6);
      ctx.closePath();
      ctx.fill();

      if (isWarning) {
        const crackH = Math.max(4, Math.round((this.height - 3) * (0.4 + 0.6 * this.warningRatio)));
        ctx.strokeStyle = "#ff4f7b";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        const c1x = sx + Math.round(this.width * 0.32);
        const c2x = sx + Math.round(this.width * 0.66);
        ctx.moveTo(c1x, sy + 3);
        ctx.lineTo(c1x - 2, sy + 3 + crackH * 0.55);
        ctx.lineTo(c1x + 1, sy + 3 + crackH);
        ctx.moveTo(c2x, sy + 2);
        ctx.lineTo(c2x + 2, sy + 2 + crackH * 0.5);
        ctx.lineTo(c2x - 1, sy + 2 + crackH);
        ctx.stroke();

        // Countdown fuse bar showing time remaining until collapse
        const fuseW = Math.max(2, Math.round((this.width - 4) * (1 - this.warningRatio)));
        ctx.fillStyle = "#ffd166";
        ctx.fillRect(sx + 2, sy + this.height - 3, fuseW, 2);

        ctx.font = "bold 9px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = this.warningRatio > 0.65 ? "#ff5c7f" : "#ffd166";
        ctx.fillText("!", sx + Math.round(this.width * 0.5), sy - 5);
        ctx.textAlign = "left";
      } else {
        ctx.fillStyle = "#8ce9ff";
        ctx.beginPath();
        for (let ix = 5; ix < this.width - 5; ix += 9) {
          ctx.moveTo(sx + ix - 1.5, sy + this.height);
          ctx.lineTo(sx + ix + 1.5, sy + this.height);
          ctx.lineTo(sx + ix, sy + this.height + 6);
          ctx.closePath();
        }
        ctx.fill();
      }
    }
  }

  /**
   * Glowing crystalline aperture beacon placed on glacier ledges for atmosphere.
   */
  class CrystalBeacon {
    constructor(x, y, scale = 1) {
      this.x = x;
      this.y = y;
      this.scale = scale;
      this.phase = x * 0.05;
    }

    render(ctx, cameraX, time) {
      const sx = Math.round(this.x - cameraX);
      if (sx < -48 || sx > CONFIG.WIDTH + 48) return;
      const sy = Math.round(this.y);
      const pulse = 0.78 + 0.22 * Math.sin(time * 2.8 + this.phase);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.translate(sx, sy - 10);
      const scale = (30 * this.scale * pulse) / 30;
      ctx.scale(scale, scale);
      ctx.fillStyle = getCachedRadialGlow(ctx, "beacon_glow", 2, 30, [
        [0, "rgba(130, 245, 255, 0.36)"],
        [0.5, "rgba(40, 195, 245, 0.14)"],
        [1, "rgba(40, 195, 245, 0)"],
      ]);
      ctx.beginPath();
      ctx.arc(0, 0, 30, 0, TWO_PI);
      ctx.fill();
      ctx.restore();

      const h = Math.round(16 * this.scale);
      const w = Math.round(5 * this.scale);
      // Subtle ground-ice crystalline reflection beneath beacon base
      ctx.fillStyle = `rgba(120, 238, 255, ${(0.14 * pulse).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(sx, sy + 2, w + 4, 2.2, 0, 0, TWO_PI);
      ctx.fill();

      // Frost base mound
      ctx.fillStyle = "#0e3156";
      ctx.beginPath();
      ctx.ellipse(sx, sy, w + 3, 3, 0, Math.PI, TWO_PI);
      ctx.fill();

      // Side & central faceted crystal spires
      ctx.fillStyle = "#1d7fb3";
      ctx.beginPath();
      ctx.moveTo(sx - w, sy);
      ctx.lineTo(sx - w * 0.65, sy - h * 0.65);
      ctx.lineTo(sx - 1, sy - h * 0.35);
      ctx.lineTo(sx, sy - h);
      ctx.lineTo(sx + w * 0.85, sy - h * 0.58);
      ctx.lineTo(sx + w, sy);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#7deeff";
      ctx.beginPath();
      ctx.moveTo(sx - w * 0.45, sy);
      ctx.lineTo(sx, sy - h);
      ctx.lineTo(sx + w * 0.35, sy - h * 0.48);
      ctx.lineTo(sx + w * 0.25, sy);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#ebfcff";
      ctx.beginPath();
      ctx.moveTo(sx - 1.2, sy - 2);
      ctx.lineTo(sx, sy - h + 1);
      ctx.lineTo(sx + 1.4, sy - h * 0.4);
      ctx.closePath();
      ctx.fill();
    }
  }

  /**
   * Mechanical circular iris aperture with rotating shutter blades, glowing lock feedback, and light beams.
   */
  class ApertureSystem {
    constructor(audio) {
      this.audio = audio;
      this.configure(LEVEL_CONFIGS[1]);
    }

    configure(levelCfg) {
      this.levelId = levelCfg.id;
      this.exposureMax = levelCfg.exposureMax;
      this.alignToleranceDeg = levelCfg.alignToleranceDeg;
      this.alignTolerance = (levelCfg.alignToleranceDeg * Math.PI) / 180;
      this.shutterTier = levelCfg.shutterTier;
      this.bladeCount = this.shutterTier === 2 ? 10 : 8;
      this.reset();
    }

    reset() {
      this.angle = -Math.PI * 0.5;
      this.unwrappedAngle = this.angle;
      this.targetLightAngle = -Math.PI * 0.33;
      this.openAmount = 0.22;
      this.bladeRotation = this.unwrappedAngle * 0.55 + (1 - this.openAmount) * 0.62;
      this.innerBladeRotation = -this.unwrappedAngle * 0.95 - (1 - this.openAmount) * 0.52;
      this.exposureRemaining = this.exposureMax;
      this.activeExposureTime = 0;
      this.lastExposedTargetId = null;
      this.fToggled = false;
      this._pendingToggleF = false;
      this._requireExposeRelease = false;
      this.lightActive = false;
      this.lastExposeDt = 0;
      this.isAligned = false;
      this.alignmentQuality = 0;
      this.sharpness = 0;
      this.angleDiff = 0;
      this.hasActiveTarget = false;
      this.hasTargetInRange = false;
      this.activeTargetId = null;
      this.activeTargetPos = null;
      this.activeTargetDist = Infinity;
      this.aimMode = "keyboard";
      this.rotHoldTime = 0;
      this._tickAngleAccum = 0;
      this.lockFlashTimer = 0;
      this.lockHoldTime = 0;
      this.misalignedExposeTimer = 0;
      this.diagnosticCue = "";
      this.pendingDiagnostic = null;
      this._diagCooldown = 0;
      this.locked = false;
    }

    queueExposureToggle() {
      if (!this.locked && this.exposureRemaining > 0) {
        this._pendingToggleF = true;
      }
    }

    setLocked(locked) {
      this.locked = Boolean(locked);
      if (this.locked) {
        this.rotHoldTime = 0;
        this._pendingToggleF = false;
        this.closeShutter(false);
      }
    }

    getCenter(player, interpAlpha = 1) {
      const rx =
        player.prevX !== undefined
          ? player.prevX + (player.x - player.prevX) * interpAlpha
          : player.x;
      const ry =
        player.prevY !== undefined
          ? player.prevY + (player.y - player.prevY) * interpAlpha
          : player.y;
      return {
        x: rx + player.width * 0.5,
        y: ry + 10,
      };
    }

    update(dt, input, player, cameraX, targetSilhouette, cameraY = 0) {
      if (this.locked) return;

      const center = this.getCenter(player);
      const prevAngle = this.angle;
      const wasAligned = this.isAligned;
      const wasLightActive = this.lightActive;

      if (targetSilhouette && !targetSilhouette.captured) {
        this.targetLightAngle = targetSilhouette.lightAngle;
        this.hasActiveTarget = true;
        this.activeTargetId = targetSilhouette.id;
        this.activeTargetPos = targetSilhouette.getCenter();
        this.activeTargetDist = Math.hypot(center.x - this.activeTargetPos.x, center.y - this.activeTargetPos.y);
        this.hasTargetInRange = targetSilhouette.isPlayerInRange(player);
      } else {
        this.hasActiveTarget = false;
        this.activeTargetId = null;
        this.activeTargetPos = null;
        this.activeTargetDist = Infinity;
        this.hasTargetInRange = false;
      }

      if (this.lastExposedTargetId !== null && this.lastExposedTargetId !== this.activeTargetId) {
        this.activeExposureTime = 0;
        this.lastExposedTargetId = this.activeTargetId;
      }

      const rotAxis = input.getApertureAxis();
      if (rotAxis !== 0) {
        this.aimMode = "keyboard";
        this.rotHoldTime = Math.min(0.28, this.rotHoldTime + dt);
        // Start with crisp micro-adjustment speed on tap, then ramp smoothly for wide sweeps
        const speedMult = 0.68 + 0.52 * (this.rotHoldTime / 0.28);
        this.angle = normalizeAngle(this.angle + rotAxis * CONFIG.APERTURE_ROT_SPEED * speedMult * dt);
      } else {
        this.rotHoldTime = 0;
        if (input.mouse.inCanvas && (input.mouse.movedThisFrame || input.mouse.justClicked)) {
          this.aimMode = "mouse";
        }
      }

      if (this.aimMode === "mouse" && input.mouse.inCanvas) {
        const mouseWorldX = input.mouse.x + cameraX;
        const mouseWorldY = input.mouse.y + cameraY;
        const dx = mouseWorldX - center.x;
        const dy = mouseWorldY - center.y;
        if (Math.hypot(dx, dy) > 3) {
          this.angle = Math.atan2(dy, dx);
        }
      }

      const deltaAngle = normalizeAngle(this.angle - prevAngle);
      this.unwrappedAngle += deltaAngle;
      this._tickAngleAccum += Math.abs(deltaAngle);
      if (this._tickAngleAccum >= 0.11) {
        this._tickAngleAccum %= 0.11;
        if (this.audio) {
          const nearTick =
            this.hasActiveTarget &&
            Math.abs(normalizeAngle(this.angle - this.targetLightAngle)) <= this.alignTolerance * 2.2;
          this.audio.playApertureTick(nearTick);
        }
      }

      const holdInputActive = input.mouse.isDown || input.touch.expose;
      if (!holdInputActive) {
        this._requireExposeRelease = false;
      }

      const fPressed = this._pendingToggleF || input.consumePressed("KeyF");
      this._pendingToggleF = false;
      if (fPressed && this.exposureRemaining > 0) {
        this.fToggled = !this.fToggled;
        this._requireExposeRelease = false;
      }

      const wantsLight =
        this.fToggled || (holdInputActive && !this._requireExposeRelease);
      if (wantsLight && this.exposureRemaining > 0) {
        // Credit exact sub-step remainder so final capture millisecond is never dropped
        const usedDt = Math.min(dt, this.exposureRemaining);
        this.lightActive = true;
        this.lastExposeDt = usedDt;
        this.exposureRemaining = Math.max(0, this.exposureRemaining - usedDt);
        this.activeExposureTime += usedDt;
        this.lastExposedTargetId = this.activeTargetId;
      } else {
        this.lightActive = false;
        this.lastExposeDt = 0;
        if (this.exposureRemaining <= 0) {
          this.fToggled = false;
        }
      }

      if (this.lightActive !== wasLightActive && this.audio) {
        this.audio.playShutter(this.lightActive);
      }

      this.angleDiff = this.hasActiveTarget ? normalizeAngle(this.angle - this.targetLightAngle) : 0;
      this.isAligned =
        this.hasActiveTarget && Math.abs(this.angleDiff) <= this.alignTolerance + 1e-6;
      this.alignmentQuality = this.isAligned
        ? Math.max(0, Math.min(1, 1 - Math.abs(this.angleDiff) / Math.max(0.001, this.alignTolerance)))
        : 0;
      const distRatio = this.hasTargetInRange
        ? Math.max(0, Math.min(1, 1 - this.activeTargetDist / CONFIG.SILHOUETTE_RANGE))
        : 0;
      this.sharpness = this.isAligned
        ? Math.max(0.55, Math.min(1, this.alignmentQuality * 0.78 + distRatio * 0.22))
        : 0;

      if (!wasAligned && this.isAligned) {
        this.lockFlashTimer = 0.38;
        this.lockHoldTime = 0;
        if (this.audio) this.audio.playAlignmentLock();
      }
      if (this.isAligned) {
        this.lockHoldTime += dt;
      } else {
        this.lockHoldTime = 0;
      }
      this.lockFlashTimer = Math.max(0, this.lockFlashTimer - dt);
      this._diagCooldown = Math.max(0, this._diagCooldown - dt);

      if (!this.hasActiveTarget) {
        this.diagnosticCue = "";
      } else if (!this.hasTargetInRange) {
        this.diagnosticCue = "MOVE CLOSER TO PRISM";
      } else if (!this.isAligned) {
        const turnDir = -Math.sign(this.angleDiff);
        this.diagnosticCue = turnDir < 0 ? "ROTATE ↺ TOWARD SKYLINE" : "ROTATE ↻ TOWARD SKYLINE";
      } else {
        this.diagnosticCue = "SHARP LOCK — READY";
      }

      if (this.lightActive && this.hasActiveTarget && (!this.isAligned || !this.hasTargetInRange)) {
        this.misalignedExposeTimer = Math.min(0.45, this.misalignedExposeTimer + dt * 2.6);
        if (this.audio) this.audio.playMisalignedExpose();
        if (this._diagCooldown <= 0 && this.misalignedExposeTimer >= 0.18) {
          this._diagCooldown = 1.35;
          if (!this.hasTargetInRange) {
            this.pendingDiagnostic = "TOO FAR // STEP INSIDE PRISM RANGE";
          } else {
            const turnWord = -Math.sign(this.angleDiff) < 0 ? "COUNTER-CLOCKWISE ↺" : "CLOCKWISE ↻";
            this.pendingDiagnostic = `OFF-AXIS // ROTATE ${turnWord} TO LOCK`;
          }
        }
      } else {
        this.misalignedExposeTimer = Math.max(0, this.misalignedExposeTimer - dt * 2.4);
      }

      const desiredOpen = this.lightActive ? 1.0 : this.isAligned ? 0.46 : 0.18;
      this.openAmount += (desiredOpen - this.openAmount) * (1 - Math.exp(-15 * dt));

      const targetBladeRot = this.unwrappedAngle * 0.55 + (1 - this.openAmount) * 0.62;
      const targetInnerRot = -this.unwrappedAngle * 0.95 - (1 - this.openAmount) * 0.52;
      const bladeEase = 1 - Math.exp(-24 * dt);
      this.bladeRotation += (targetBladeRot - this.bladeRotation) * bladeEase;
      this.innerBladeRotation += (targetInnerRot - this.innerBladeRotation) * bladeEase;
    }

    closeShutter(requireRelease = false) {
      this.fToggled = false;
      this.lightActive = false;
      this.lastExposeDt = 0;
      this.activeExposureTime = 0;
      this.misalignedExposeTimer = 0;
      if (requireRelease) {
        this._requireExposeRelease = true;
      }
    }

    render(ctx, cameraX, player, time, interpAlpha = 1, prismReward = false, crownReward = false) {
      const center = this.getCenter(player, interpAlpha);
      const sx = Math.round(center.x - cameraX);
      const sy = Math.round(center.y);
      const outerRadius = this.shutterTier === 2 ? 26 : 24;
      const innerRadius = Math.max(4, Math.round(5 + this.openAmount * 13));
      const nearTarget =
        this.hasActiveTarget && !this.isAligned && Math.abs(this.angleDiff) <= this.alignTolerance * 2.2;
      const misalignPulse = this.misalignedExposeTimer > 0 ? 0.55 + 0.45 * Math.sin(time * 18) : 0;

      // Glowing ambient halo & volumetric light beam via cached centered gradients (zero per-frame gradient allocs)
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.translate(sx, sy);

      // Cosmetic Aurora Prism Core (Sectors 01-02) and Five Horizon Crown (All 5 Sectors) halos
      if (prismReward && !this.misalignedExposeTimer) {
        const prismPulse = 0.2 + 0.12 * Math.sin(time * 4.2);
        ctx.strokeStyle = `rgba(110, 255, 215, ${prismPulse.toFixed(2)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, outerRadius + 7, time * 1.4, time * 1.4 + Math.PI * 1.35);
        ctx.stroke();
        ctx.strokeStyle = `rgba(155, 180, 255, ${(prismPulse * 0.85).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(0, 0, outerRadius + 9, -time * 1.1, -time * 1.1 + Math.PI * 0.9);
        ctx.stroke();
      }
      if (crownReward && !this.misalignedExposeTimer) {
        const crownPulse = 0.22 + 0.1 * Math.sin(time * 5.0);
        ctx.strokeStyle = `rgba(255, 214, 102, ${crownPulse.toFixed(2)})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(0, 0, outerRadius + 11.5, time * 0.95, time * 0.95 + Math.PI * 1.1);
        ctx.stroke();
      }

      const glowR = this.isAligned ? outerRadius + 13 : outerRadius + 6;
      const haloScale = glowR / 36;
      let haloKey;
      let haloAlpha = 1;
      let haloStops;
      if (this.isAligned) {
        haloKey = "aperture_halo_aligned";
        haloAlpha = Math.min(1, (0.22 + 0.12 * this.alignmentQuality) / 0.34);
        haloStops = [
          [0, "rgba(110, 255, 200, 0.34)"],
          [1, "rgba(82, 220, 255, 0)"],
        ];
      } else if (this.misalignedExposeTimer > 0) {
        haloKey = "aperture_halo_misalign";
        haloAlpha = misalignPulse;
        haloStops = [
          [0, "rgba(255, 110, 140, 0.18)"],
          [1, "rgba(82, 220, 255, 0)"],
        ];
      } else {
        haloKey = "aperture_halo_idle";
        haloStops = [
          [0, "rgba(82, 220, 255, 0.12)"],
          [1, "rgba(82, 220, 255, 0)"],
        ];
      }

      ctx.save();
      ctx.scale(haloScale, haloScale);
      ctx.globalAlpha = haloAlpha;
      ctx.fillStyle = getCachedRadialGlow(ctx, haloKey, 4, 36, haloStops);
      ctx.beginPath();
      ctx.arc(0, 0, 36, 0, TWO_PI);
      ctx.fill();
      ctx.restore();

      // Active animated volumetric light beam (only reaches full resonance when locked & target in range)
      if (this.lightActive) {
        const focusedHit = this.hasActiveTarget && this.hasTargetInRange && this.isAligned;
        const beamLen = focusedHit ? CONFIG.SILHOUETTE_RANGE + 8 : 88;
        const spread = focusedHit
          ? (this.shutterTier === 2 ? 0.14 : 0.18)
          : (this.shutterTier === 2 ? 0.20 : 0.25);
        const beamScale = beamLen / 128;
        let beamKey;
        let beamStops;
        if (focusedHit) {
          beamKey = "aperture_beam_hit";
          beamStops = [
            [0, "rgba(175, 255, 238, 0.72)"],
            [0.55, "rgba(82, 235, 255, 0.34)"],
            [1, "rgba(82, 235, 255, 0)"],
          ];
        } else if (this.isAligned) {
          beamKey = "aperture_beam_aligned";
          beamStops = [
            [0, "rgba(120, 235, 255, 0.32)"],
            [0.55, "rgba(82, 200, 255, 0.12)"],
            [1, "rgba(82, 200, 255, 0)"],
          ];
        } else {
          beamKey = "aperture_beam_misalign";
          beamStops = [
            [0, "rgba(255, 130, 115, 0.38)"],
            [0.55, "rgba(255, 165, 90, 0.13)"],
            [1, "rgba(255, 140, 80, 0)"],
          ];
        }

        ctx.save();
        ctx.scale(beamScale, beamScale);
        ctx.fillStyle = getCachedRadialGlow(ctx, beamKey, 4, 128, beamStops);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 128, this.angle - spread, this.angle + spread);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Animated light caustic ray streaks inside active cone (batched in one path)
        ctx.strokeStyle = focusedHit
          ? "rgba(195, 255, 245, 0.48)"
          : this.isAligned
            ? "rgba(130, 235, 255, 0.24)"
            : "rgba(255, 165, 130, 0.26)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let r = -1; r <= 1; r++) {
          const rayA = this.angle + r * spread * 0.48;
          const cosA = Math.cos(rayA);
          const sinA = Math.sin(rayA);
          const pulseLen = (focusedHit ? 88 : 58) + Math.sin(time * 9 + r * 2) * 14;
          ctx.moveTo(cosA * 8, sinA * 8);
          ctx.lineTo(cosA * pulseLen, sinA * pulseLen);
        }
        ctx.stroke();
      }
      ctx.restore();

      ctx.save();
      ctx.translate(sx, sy);

      ctx.strokeStyle = "rgba(8, 28, 52, 0.85)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, outerRadius, 0, TWO_PI);
      ctx.stroke();

      const dialTicks = this.shutterTier === 2 ? APERTURE_DIAL_TICKS_T2 : APERTURE_DIAL_TICKS_T1;
      ctx.strokeStyle = this.isAligned
        ? "rgba(110, 255, 200, 0.58)"
        : "rgba(120, 224, 255, 0.45)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < dialTicks.length; i++) {
        const tick = dialTicks[i];
        ctx.moveTo(tick.x1, tick.y1);
        ctx.lineTo(tick.x2, tick.y2);
      }
      ctx.stroke();

      // Tangentially overlapping iris shutter blades driven by continuous unwrapped rotation
      const stepA = (Math.PI * 2) / this.bladeCount;
      const bladeSweep = 0.24 + (1 - this.openAmount) * 0.52;
      for (let b = 0; b < this.bladeCount; b++) {
        const pinA = this.bladeRotation + b * stepA;
        const shoulderA = pinA + stepA * 0.92;
        const tipA = pinA + bladeSweep;

        ctx.fillStyle = b % 2 === 0 ? "rgba(19, 64, 102, 0.74)" : "rgba(14, 48, 82, 0.74)";
        ctx.strokeStyle = this.isAligned
          ? "rgba(110, 255, 200, 0.86)"
          : this.misalignedExposeTimer > 0
            ? "rgba(255, 130, 150, 0.68)"
            : "rgba(92, 230, 255, 0.54)";
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.moveTo(Math.cos(pinA) * outerRadius, Math.sin(pinA) * outerRadius);
        ctx.lineTo(Math.cos(shoulderA) * outerRadius, Math.sin(shoulderA) * outerRadius);
        ctx.lineTo(Math.cos(tipA) * innerRadius, Math.sin(tipA) * innerRadius);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Subtle mechanical bevel highlight along each shutter blade edge
        ctx.strokeStyle = "rgba(180, 248, 255, 0.24)";
        ctx.beginPath();
        ctx.moveTo(Math.cos(pinA) * (outerRadius - 1), Math.sin(pinA) * (outerRadius - 1));
        ctx.lineTo(Math.cos(tipA) * (innerRadius + 1), Math.sin(tipA) * (innerRadius + 1));
        ctx.stroke();
      }

      // Inner optical lens glow ring, rotating reflection glint & mechanical reticle core
      const corePulse = 0.72 + 0.28 * Math.sin(time * 6);
      ctx.strokeStyle = this.isAligned
        ? "rgba(140, 255, 220, 0.78)"
        : this.lightActive
          ? "rgba(120, 245, 255, 0.72)"
          : "rgba(92, 210, 255, 0.35)";
      ctx.globalAlpha = corePulse;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(2.5, innerRadius - 1), 0, TWO_PI);
      ctx.stroke();

      // Optical glass refraction arc rotating with aperture
      ctx.strokeStyle = "rgba(225, 252, 255, 0.42)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(2, innerRadius - 2.5), this.angle - 0.6, this.angle + 0.35);
      ctx.stroke();
      ctx.globalAlpha = 1;

      if (this.shutterTier === 2) {
        const subRadius = outerRadius - 7;
        const subInner = Math.max(3, innerRadius - 2);
        const subCount = 6;
        const subStep = (Math.PI * 2) / subCount;
        const subSweep = 0.28 + (1 - this.openAmount) * 0.44;
        for (let b = 0; b < subCount; b++) {
          const pinA = this.innerBladeRotation + b * subStep;
          const shoulderA = pinA + subStep * 0.85;
          const tipA = pinA - subSweep;

          ctx.strokeStyle = this.isAligned
            ? "rgba(180, 255, 235, 0.92)"
            : "rgba(148, 175, 255, 0.65)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(Math.cos(pinA) * subRadius, Math.sin(pinA) * subRadius);
          ctx.lineTo(Math.cos(tipA) * subInner, Math.sin(tipA) * subInner);
          ctx.lineTo(Math.cos(shoulderA) * subRadius, Math.sin(shoulderA) * subRadius);
          ctx.stroke();
        }
      }

      if (this.hasActiveTarget) {
        const minTargetA = this.targetLightAngle - this.alignTolerance;
        const maxTargetA = this.targetLightAngle + this.alignTolerance;

        if (!this.isAligned) {
          // Clear angular error span from current iris angle to nearest target tolerance edge
          const dirToTarget = -Math.sign(this.angleDiff);
          const edgeA = this.targetLightAngle + Math.sign(this.angleDiff) * this.alignTolerance;
          const spanDiff = normalizeAngle(edgeA - this.angle);
          ctx.save();
          ctx.strokeStyle = nearTarget
            ? "rgba(255, 209, 102, 0.78)"
            : `rgba(255, 107, 139, ${(0.55 + 0.35 * misalignPulse).toFixed(2)})`;
          ctx.lineWidth = this.misalignedExposeTimer > 0 ? 2.5 : 1.5;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.arc(0, 0, outerRadius + 4, this.angle, this.angle + spanDiff, spanDiff < 0);
          ctx.stroke();
          ctx.restore();

          // Tangent turn cue arrow at pointer tip showing shortest rotation direction
          const cueA = this.angle + dirToTarget * 0.19;
          const cx = Math.cos(cueA) * (outerRadius + 6);
          const cy = Math.sin(cueA) * (outerRadius + 6);
          ctx.fillStyle = nearTarget ? "#ffd166" : "#ff6b8b";
          ctx.fillRect(Math.round(cx - 1.5), Math.round(cy - 1.5), 3, 3);
        }

        const pulse = 0.72 + 0.28 * Math.sin(time * 5);
        ctx.strokeStyle = this.isAligned
          ? "rgba(110, 255, 200, 0.95)"
          : `rgba(255, 225, 130, ${(0.88 * pulse).toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, outerRadius + 4, minTargetA, maxTargetA);
        ctx.stroke();

        // Precision tolerance boundary detents
        for (const edgeA of [minTargetA, maxTargetA]) {
          const rIn = outerRadius + 1;
          const rOut = outerRadius + (this.isAligned ? 8 : 6);
          ctx.strokeStyle = this.isAligned ? "#6effc8" : "rgba(255, 225, 130, 0.85)";
          ctx.lineWidth = this.isAligned ? 2 : 1;
          ctx.beginPath();
          ctx.moveTo(Math.cos(edgeA) * rIn, Math.sin(edgeA) * rIn);
          ctx.lineTo(Math.cos(edgeA) * rOut, Math.sin(edgeA) * rOut);
          ctx.stroke();
        }

        const tx = Math.cos(this.targetLightAngle) * (outerRadius + 8);
        const ty = Math.sin(this.targetLightAngle) * (outerRadius + 8);
        ctx.fillStyle = this.isAligned ? "#6effc8" : "#ffe58f";
        ctx.fillRect(Math.round(tx - 2), Math.round(ty - 2), 4, 4);
      }

      const pointerColor = this.isAligned
        ? "#6effc8"
        : nearTarget
          ? "#ffd166"
          : this.hasActiveTarget
            ? "#ff7a99"
            : "#5ce6ff";
      const px1 = Math.cos(this.angle) * (innerRadius + 1);
      const py1 = Math.sin(this.angle) * (innerRadius + 1);
      const px2 = Math.cos(this.angle) * (outerRadius + 6);
      const py2 = Math.sin(this.angle) * (outerRadius + 6);
      ctx.strokeStyle = pointerColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px1, py1);
      ctx.lineTo(px2, py2);
      ctx.stroke();

      if (this.isAligned) {
        const lockPulse = 0.72 + 0.28 * Math.sin(time * 9);
        ctx.strokeStyle = `rgba(110, 255, 200, ${(0.72 + 0.25 * this.alignmentQuality * lockPulse).toFixed(2)})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, outerRadius + 1, 0, Math.PI * 2);
        ctx.stroke();

        // Precision lock tip jewel
        ctx.fillStyle = "#e8fff7";
        ctx.fillRect(Math.round(px2 - 1.5), Math.round(py2 - 1.5), 3, 3);
      } else if (this.misalignedExposeTimer > 0) {
        // Misfire rejection ring when exposing while misaligned
        ctx.strokeStyle = `rgba(255, 107, 139, ${(0.75 * misalignPulse).toFixed(2)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, outerRadius + 1, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Lock snap flash ring
      if (this.lockFlashTimer > 0) {
        const p = 1 - this.lockFlashTimer / 0.38;
        ctx.strokeStyle = `rgba(155, 255, 225, ${(1 - p).toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, outerRadius + 4 + p * 12, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  /**
   * Frozen silhouette target requiring precise aperture alignment + active light exposure.
   */
  class SilhouetteTarget {
    constructor(id, x, y, lightAngleDeg, captureDuration = 1.15, options = {}) {
      this.id = id;
      this.x = x;
      this.y = y;
      this.lightAngle = (lightAngleDeg * Math.PI) / 180;
      this.captureDuration = captureDuration;
      this.requiresRefraction = Boolean(options.requiresRefraction);
      this.linkedPrismId = options.linkedPrismId || null;
      this.reset();
    }

    reset() {
      this.captureProgress = 0;
      this.displayProgress = 0;
      this.captureElapsed = 0;
      this.captured = false;
      this.captureFlashTimer = 0;
      this.captureAnimProgress = 0;
      this.isReceivingBeam = false;
      this.refractionReady = !this.requiresRefraction;
    }

    getCenter() {
      return { x: this.x, y: this.y - 22 };
    }

    isPlayerInRange(player) {
      const pcx = player.x + player.width * 0.5;
      const pcy = player.y + player.height * 0.5;
      const tc = this.getCenter();
      return Math.hypot(pcx - tc.x, pcy - tc.y) <= CONFIG.SILHOUETTE_RANGE;
    }

    canCapture(player, aperture) {
      if (this.captured) return false;
      if (this.requiresRefraction && !this.refractionReady) return false;
      if (!aperture || !aperture.lightActive || !aperture.isAligned) return false;
      if (aperture.activeTargetId !== null && aperture.activeTargetId !== this.id) return false;
      return this.isPlayerInRange(player);
    }

    update(dt, player, aperture, particles) {
      this.captureFlashTimer = Math.max(0, this.captureFlashTimer - dt);
      if (this.captured) {
        this.isReceivingBeam = false;
        this.captureAnimProgress = Math.min(1, this.captureAnimProgress + dt / 0.55);
        this.displayProgress = 1;
        return false;
      }

      const inRange = this.isPlayerInRange(player);
      const receiving = this.canCapture(player, aperture);
      this.isReceivingBeam = receiving;

      if (receiving) {
        const exposeDt = aperture.lastExposeDt > 0 ? aperture.lastExposeDt : dt;
        const focusMult = 0.86 + 0.28 * (aperture.alignmentQuality || 0);
        this.captureElapsed = Math.min(this.captureDuration, this.captureElapsed + exposeDt * focusMult);
        this.captureProgress = Math.min(1, this.captureElapsed / this.captureDuration);

        if (Math.random() < 0.45) {
          const tc = this.getCenter();
          particles.spawnSnowBurst(
            tc.x + (Math.random() - 0.5) * 18,
            tc.y + (Math.random() - 0.5) * 20,
            1,
            24,
            -30,
            "#7bffdf"
          );
        }

        if (this.captureProgress >= 1 - 1e-6) {
          this.captured = true;
          this.isReceivingBeam = false;
          this.captureProgress = 1;
          this.displayProgress = 1;
          this.captureElapsed = this.captureDuration;
          this.captureFlashTimer = 1.25;
          this.captureAnimProgress = 0;
          const tc = this.getCenter();
          particles.spawnLightPulse(tc.x, tc.y, "#8cffda");
          particles.spawnSnowBurst(tc.x, tc.y, 18, 120, -90, "#9effea");
          particles.spawnFloatingText(tc.x, tc.y - 26, "SILHOUETTE CAPTURED!", "#8cffda");
          return true;
        }
      } else if (!inRange && this.captureProgress > 0) {
        // Leaving valid range clears stalled partial capture timer cleanly
        this.captureElapsed = Math.max(0, this.captureElapsed - dt * this.captureDuration * 0.45);
        this.captureProgress = Math.max(0, this.captureElapsed / this.captureDuration);
      } else if (this.captureProgress > 0) {
        this.captureElapsed = Math.max(0, this.captureElapsed - dt * this.captureDuration * 0.16);
        this.captureProgress = Math.max(0, this.captureElapsed / this.captureDuration);
      }

      this.displayProgress += (this.captureProgress - this.displayProgress) * (1 - Math.exp(-18 * dt));
      return false;
    }

    render(ctx, cameraX, player, aperture, time) {
      const sx = Math.round(this.x - cameraX);
      if (sx < -140 || sx > CONFIG.WIDTH + 140) return;
      const sy = Math.round(this.y);
      const centerY = sy - 22;

      const shaftLen = 175;
      const dx = Math.cos(this.lightAngle) * shaftLen;
      const dy = Math.sin(this.lightAngle) * shaftLen;

      if (this._gradCtx !== ctx) {
        this._gradCtx = ctx;
        const gradN = ctx.createLinearGradient(dx, dy, 0, 0);
        gradN.addColorStop(0, "rgba(255, 230, 145, 0.03)");
        gradN.addColorStop(0.7, "rgba(130, 238, 255, 0.15)");
        gradN.addColorStop(1, "rgba(130, 238, 255, 0.30)");
        this._shaftGradNorm = gradN;

        const gradC = ctx.createLinearGradient(dx, dy, 0, 0);
        gradC.addColorStop(0, "rgba(110, 255, 200, 0.05)");
        gradC.addColorStop(1, "rgba(110, 255, 200, 0.30)");
        this._shaftGradCap = gradC;
      }

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.translate(sx, centerY);
      ctx.strokeStyle = this.captured ? this._shaftGradCap : this._shaftGradNorm;
      ctx.lineWidth = 14 + Math.sin(time * 3.2) * 2;
      ctx.beginPath();
      ctx.moveTo(dx, dy);
      ctx.lineTo(0, 0);
      ctx.stroke();

      // Inner bright directional skylight filament
      ctx.strokeStyle = this.captured
        ? "rgba(165, 255, 225, 0.28)"
        : "rgba(255, 238, 175, 0.22)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(dx, dy);
      ctx.lineTo(0, 0);
      ctx.stroke();

      ctx.fillStyle = this.captured ? "rgba(135, 255, 215, 0.72)" : "rgba(255, 232, 160, 0.85)";
      const baseT = time * 0.55;
      for (let i = 0; i < 4; i++) {
        const t = (baseT + i * 0.25) % 1;
        const px = dx * (1 - t);
        const py = dy * (1 - t);
        ctx.fillRect(Math.round(px - 1), Math.round(py - 1), 2, 2);
      }
      ctx.restore();

      // Post-capture smooth floating lift & crystallization glow
      const liftY = this.captured
        ? -Math.round(Math.sin(Math.min(1, this.captureAnimProgress) * Math.PI * 0.5) * 3)
        : 0;

      // Sculpted hexagonal-bevel ice prism base
      ctx.fillStyle = "#0b2545";
      ctx.beginPath();
      ctx.moveTo(sx - 13, sy);
      ctx.lineTo(sx - 12, sy - 33);
      ctx.lineTo(sx, sy - 43);
      ctx.lineTo(sx + 12, sy - 33);
      ctx.lineTo(sx + 13, sy);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#164878";
      ctx.beginPath();
      ctx.moveTo(sx - 10, sy - 2);
      ctx.lineTo(sx - 9, sy - 32);
      ctx.lineTo(sx, sy - 40);
      ctx.lineTo(sx + 9, sy - 32);
      ctx.lineTo(sx + 10, sy - 2);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = this.captured
        ? `rgba(110, 255, 205, ${(0.24 + 0.16 * this.captureAnimProgress).toFixed(2)})`
        : "rgba(92, 230, 255, 0.18)";
      ctx.beginPath();
      ctx.moveTo(sx - 7, sy - 4);
      ctx.lineTo(sx - 7, sy - 31);
      ctx.lineTo(sx, sy - 37);
      ctx.lineTo(sx + 7, sy - 31);
      ctx.lineTo(sx + 7, sy - 4);
      ctx.closePath();
      ctx.fill();

      // Rising capture fill backdrop inside ice prism
      if (!this.captured && this.displayProgress > 0.01) {
        const fillH = Math.round(33 * this.displayProgress);
        ctx.fillStyle = "rgba(110, 255, 200, 0.3)";
        ctx.fillRect(sx - 7, sy - 4 - fillH, 14, fillH);
      }

      // Articulated silhouette encased in ice prism
      const figY = sy + liftY;
      ctx.fillStyle = this.captured ? "#c2ffec" : "#07162a";
      // Boots & legs
      ctx.beginPath();
      ctx.moveTo(sx - 4, figY - 5);
      ctx.lineTo(sx - 3, figY - 14);
      ctx.lineTo(sx - 0.5, figY - 14);
      ctx.lineTo(sx - 1, figY - 5);
      ctx.moveTo(sx + 0.5, figY - 14);
      ctx.lineTo(sx + 3, figY - 14);
      ctx.lineTo(sx + 4, figY - 5);
      ctx.lineTo(sx + 1, figY - 5);
      ctx.fill();
      // Parka torso
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(sx - 4.5, figY - 26, 9, 12, 2.5) : ctx.fillRect(sx - 4, figY - 26, 8, 12);
      ctx.fill();
      // Hooded head & visor glint
      ctx.beginPath();
      ctx.arc(sx, figY - 29, 3.8, 0, TWO_PI);
      ctx.fill();
      ctx.fillStyle = this.captured ? "#ffffff" : "#5ce6ff";
      ctx.fillRect(sx - 1.5, figY - 30, 3, 1.8);

      // Crystal refraction specular highlight
      ctx.strokeStyle = this.captured ? "rgba(220, 255, 245, 0.45)" : "rgba(180, 244, 255, 0.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sx - 8, sy - 30);
      ctx.lineTo(sx, sy - 39);
      ctx.lineTo(sx + 6, sy - 33);
      ctx.stroke();

      if (this.requiresRefraction && !this.refractionReady && !this.captured) {
        ctx.font = "bold 7px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = "#ffd166";
        ctx.fillText("NEEDS PRISM", sx, sy - 48);
        ctx.textAlign = "left";
      }

      // Resonance capture beam reaches ONLY the valid active target in range when aligned
      const inRange = this.isPlayerInRange(player);
      const validReceiving = this.canCapture(player, aperture);
      if (validReceiving) {
        const ac = aperture.getCenter(player);
        const ax = Math.round(ac.x - cameraX);
        const ay = Math.round(ac.y);
        const beamPulse = 0.8 + 0.2 * Math.sin(time * 16);
        ctx.save();
        ctx.globalCompositeOperation = "lighter";

        // Outer volumetric cyan beam halo
        ctx.strokeStyle = "rgba(82, 235, 255, 0.26)";
        ctx.lineWidth = 7 + beamPulse * 2;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(sx, centerY);
        ctx.stroke();

        // Mid mint-cyan resonance beam
        ctx.strokeStyle = "rgba(120, 255, 220, 0.78)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(sx, centerY);
        ctx.stroke();

        // Crisp bright laser core filament
        ctx.strokeStyle = "rgba(236, 255, 251, 0.92)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(sx, centerY);
        ctx.stroke();

        // Target impact bloom (cached gradient)
        ctx.save();
        ctx.translate(sx, centerY);
        ctx.scale(0.92 + beamPulse * 0.16, 0.92 + beamPulse * 0.16);
        ctx.fillStyle = getCachedRadialGlow(ctx, "silhouette_hit_bloom", 2, 22, [
          [0, "rgba(195, 255, 240, 0.72)"],
          [1, "rgba(110, 255, 200, 0)"],
        ]);
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, TWO_PI);
        ctx.fill();
        ctx.restore();

        // Helical capture light motes racing from iris to target core
        const dxB = sx - ax;
        const dyB = centerY - ay;
        const lenB = Math.hypot(dxB, dyB) || 1;
        const nxB = -dyB / lenB;
        const nyB = dxB / lenB;
        ctx.fillStyle = "#eafffa";
        for (let p = 0; p < 5; p++) {
          const pt = (time * 2.6 + p * 0.2) % 1;
          const swirl = Math.sin(pt * Math.PI * 3 + time * 10 + p) * 3.5 * (1 - pt * 0.65);
          const bx = ax + dxB * pt + nxB * swirl;
          const by = ay + dyB * pt + nyB * swirl;
          ctx.fillRect(Math.round(bx - 1), Math.round(by - 1), 2, 2);
        }
        ctx.restore();
      }

      if (!this.captured && inRange) {
        const exposingMisaligned = aperture.lightActive && !aperture.isAligned;
        ctx.strokeStyle = exposingMisaligned
          ? "rgba(255, 107, 139, 0.55)"
          : "rgba(92, 230, 255, 0.28)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sx, centerY, 20, 0, Math.PI * 2);
        ctx.stroke();

        if (this.displayProgress > 0.005) {
          ctx.strokeStyle = validReceiving ? "#6effc8" : "#ffd166";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(
            sx,
            centerY,
            20,
            -Math.PI * 0.5,
            -Math.PI * 0.5 + Math.PI * 2 * this.displayProgress
          );
          ctx.stroke();
        }
      } else if (!this.captured && aperture && aperture.activeTargetId === this.id) {
        // Subtle dotted focal-range boundary around active target when approaching
        ctx.save();
        ctx.strokeStyle = "rgba(110, 224, 255, 0.2)";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.arc(sx, centerY, CONFIG.SILHOUETTE_RANGE, -Math.PI * 0.85, -Math.PI * 0.15);
        ctx.stroke();
        ctx.restore();
      }

      if (this.captureFlashTimer > 0) {
        const p = Math.min(1, (1.25 - this.captureFlashTimer) / 1.25);
        const a = Math.max(0, 1 - p);
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = `rgba(140, 255, 220, ${a.toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sx, centerY, 22 + p * 28, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(92, 230, 255, ${(a * 0.55).toFixed(2)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(sx, centerY, 12 + p * 42, 0, Math.PI * 2);
        ctx.stroke();

        if (p < 0.55) {
          ctx.fillStyle = "#b8fff0";
          ctx.globalAlpha = (1 - p / 0.55) * 0.22;
          ctx.fillRect(sx - 3, centerY - 120, 6, 130);
        }
        ctx.restore();
      }
    }
  }

  /**
   * Records player path history and spawns a hazardous delayed shadow 3.0 seconds behind with afterimages.
   */
  class ShadowSystem {
    constructor() {
      this.reset(null);
    }

    reset(player = null, baseTime = 0) {
      this.originTime = Number.isFinite(baseTime) ? baseTime : 0;
      this.history = [];
      this.historyHead = 0;
      this.trailGhosts = [];
      this.ghostTimer = 0;
      this.active = false;
      this.paused = false;
      this.x = player ? player.x : 0;
      this.y = player ? player.y : 0;
      this.prevX = this.x;
      this.prevY = this.y;
      this.vx = player ? player.vx || 0 : 0;
      this.vy = player ? player.vy || 0 : 0;
      this.facing = player ? player.facing : 1;
      this.animState = player ? player.animState : "idle";
      this.animTimer = player ? player.animTimer : 0;
      this.width = 14;
      this.height = 24;
      this.distanceToPlayer = Infinity;
      this.warningLevel = "FORMING";
      this.timeUntilSpawn = CONFIG.SHADOW_DELAY;
      this.sampledTimestamp = this.originTime;
      this.measuredDelay = 0;

      if (player) {
        this.history.push({
          t: this.originTime,
          x: player.x,
          y: player.y,
          vx: player.vx || 0,
          vy: player.vy || 0,
          facing: player.facing,
          animState: player.animState,
          animTimer: player.animTimer,
        });
      }
    }

    setPaused(paused) {
      this.paused = Boolean(paused);
    }

    _sampleHistoryAt(targetTime) {
      const head = this.historyHead;
      const len = this.history.length - head;
      if (len <= 0) return null;
      const first = this.history[head];
      if (targetTime <= first.t || len === 1) {
        return { prev: first, next: first, alpha: 0 };
      }
      const last = this.history[this.history.length - 1];
      if (targetTime >= last.t) {
        return { prev: last, next: last, alpha: 0 };
      }

      // Binary search for exact bracketing timestamps [mid, mid + 1]
      let lo = head;
      let hi = this.history.length - 2;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (this.history[mid].t <= targetTime) {
          if (this.history[mid + 1].t >= targetTime) {
            const prev = this.history[mid];
            const next = this.history[mid + 1];
            const span = next.t - prev.t;
            const alpha = span > 1e-6 ? Math.max(0, Math.min(1, (targetTime - prev.t) / span)) : 0;
            return { prev, next, alpha };
          }
          lo = mid + 1;
        } else {
          hi = mid - 1;
        }
      }
      return { prev: last, next: last, alpha: 0 };
    }

    update(dt, elapsedTime, player) {
      if (this.paused || dt <= 0) return;

      const hadHistory = this.history.length - this.historyHead > 0;
      this.prevX = this.x;
      this.prevY = this.y;

      if (!hadHistory && elapsedTime > this.originTime) {
        this.history.push({
          t: this.originTime,
          x: player.x,
          y: player.y,
          vx: player.vx || 0,
          vy: player.vy || 0,
          facing: player.facing,
          animState: player.animState,
          animTimer: player.animTimer,
        });
      }

      const lastEntry = this.history[this.history.length - 1];
      if (lastEntry && Math.abs(elapsedTime - lastEntry.t) <= 1e-7) {
        lastEntry.x = player.x;
        lastEntry.y = player.y;
        lastEntry.vx = player.vx || 0;
        lastEntry.vy = player.vy || 0;
        lastEntry.facing = player.facing;
        lastEntry.animState = player.animState;
        lastEntry.animTimer = player.animTimer;
      } else if (!lastEntry || elapsedTime > lastEntry.t) {
        this.history.push({
          t: elapsedTime,
          x: player.x,
          y: player.y,
          vx: player.vx || 0,
          vy: player.vy || 0,
          facing: player.facing,
          animState: player.animState,
          animTimer: player.animTimer,
        });
      }

      const elapsedSinceOrigin = Math.max(0, elapsedTime - this.originTime);
      const targetTime = Math.max(this.originTime, elapsedTime - CONFIG.SHADOW_DELAY);
      // Advance circular read offset instead of O(n) shift() every tick; compact periodically
      const pruneBefore = targetTime - 0.75;
      while (this.history.length - this.historyHead > 2 && this.history[this.historyHead + 1].t <= pruneBefore) {
        this.historyHead++;
      }
      if (this.historyHead >= 120) {
        this.history = this.history.slice(this.historyHead);
        this.historyHead = 0;
      }

      if (elapsedSinceOrigin < CONFIG.SHADOW_DELAY) {
        const originSample = this.history[this.historyHead];
        this.active = false;
        this.timeUntilSpawn = Math.max(0, CONFIG.SHADOW_DELAY - elapsedSinceOrigin);
        this.warningLevel = "FORMING";
        this.distanceToPlayer = Infinity;
        this.sampledTimestamp = originSample.t;
        this.measuredDelay = elapsedSinceOrigin;
        this.x = originSample.x;
        this.y = originSample.y;
        this.facing = originSample.facing;
        this.animState = originSample.animState;
        this.animTimer = originSample.animTimer;
        if (!hadHistory) {
          this.prevX = this.x;
          this.prevY = this.y;
        }
        return;
      }

      this.active = true;
      this.timeUntilSpawn = 0;

      const sampled = this._sampleHistoryAt(targetTime);
      if (sampled) {
        const { prev, next, alpha } = sampled;
        this.sampledTimestamp = prev.t + (next.t - prev.t) * alpha;
        this.measuredDelay = elapsedTime - this.sampledTimestamp;
        this.x = prev.x + (next.x - prev.x) * alpha;
        this.y = prev.y + (next.y - prev.y) * alpha;
        this.vx = prev.vx + (next.vx - prev.vx) * alpha;
        this.vy = prev.vy + (next.vy - prev.vy) * alpha;
        this.facing = alpha > 0.5 ? next.facing : prev.facing;
        this.animState = alpha > 0.5 ? next.animState : prev.animState;
        this.animTimer = prev.animTimer + (next.animTimer - prev.animTimer) * alpha;
      }

      // Record dark spectral afterimages behind the active shadow
      this.ghostTimer += dt;
      if (this.ghostTimer >= 0.065) {
        this.ghostTimer = 0;
        this.trailGhosts.push({
          x: this.x,
          y: this.y,
          facing: this.facing,
          life: 0.32,
          maxLife: 0.32,
        });
        if (this.trailGhosts.length > 6) {
          this.trailGhosts.shift();
        }
      }
      for (let i = this.trailGhosts.length - 1; i >= 0; i--) {
        this.trailGhosts[i].life -= dt;
        if (this.trailGhosts[i].life <= 0) {
          const lastIdx = this.trailGhosts.length - 1;
          if (i !== lastIdx) this.trailGhosts[i] = this.trailGhosts[lastIdx];
          this.trailGhosts.pop();
        }
      }

      const pcx = player.x + player.width * 0.5;
      const pcy = player.y + player.height * 0.5;
      const scx = this.x + this.width * 0.5;
      const scy = this.y + this.height * 0.5;
      this.distanceToPlayer = Math.hypot(pcx - scx, pcy - scy);

      if (this.distanceToPlayer <= CONFIG.SHADOW_DANGER_DIST) {
        this.warningLevel = "DANGER";
      } else if (this.distanceToPlayer <= CONFIG.SHADOW_WARN_DIST) {
        this.warningLevel = "APPROACHING";
      } else {
        this.warningLevel = "CLEAR";
      }
    }

    checkCollision(player) {
      if (!this.active || this.paused) return false;
      const pad = 2.5;
      const aabbOverlap =
        player.x + pad < this.x + this.width - pad &&
        player.x + player.width - pad > this.x + pad &&
        player.y + pad < this.y + this.height - pad &&
        player.y + player.height - pad > this.y + pad;
      if (aabbOverlap) return true;

      const pcx = player.x + player.width * 0.5;
      const pcy = player.y + player.height * 0.5;
      const scx = this.x + this.width * 0.5;
      const scy = this.y + this.height * 0.5;
      return Math.hypot(pcx - scx, pcy - scy) <= 9.5;
    }

    render(ctx, cameraX, time, interpAlpha = 1) {
      const renderX = this.prevX + (this.x - this.prevX) * interpAlpha;
      const renderY = this.prevY + (this.y - this.prevY) * interpAlpha;
      const drawX = Math.round(renderX - cameraX);
      const drawY = Math.round(renderY);
      const centerX = drawX + Math.floor(this.width * 0.5);

      if (!this.active) {
        if (drawX < -32 || drawX > CONFIG.WIDTH + 32) return;
        const progress = Math.max(0, Math.min(1, 1 - this.timeUntilSpawn / CONFIG.SHADOW_DELAY));
        const pulse = 0.65 + 0.35 * Math.sin(time * 9);
        ctx.save();
        ctx.strokeStyle = `rgba(255, 92, 130, ${(0.55 + 0.3 * progress).toFixed(2)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(centerX, drawY + 12, 11, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * progress);
        ctx.stroke();

        // Swirling convergence wisps as 3.0s spawn approaches
        const wispR = Math.max(2, (1 - progress) * 14);
        ctx.fillStyle = "#ff5c82";
        ctx.globalAlpha = 0.5 * pulse;
        for (let k = 0; k < 3; k++) {
          const wa = time * 4 + (k * TWO_PI) / 3;
          const wx = centerX + Math.cos(wa) * wispR;
          const wy = drawY + 12 + Math.sin(wa) * wispR;
          ctx.fillRect(Math.round(wx - 1), Math.round(wy - 1), 2, 2);
        }

        ctx.fillStyle = "#140c26";
        ctx.globalAlpha = 0.35 + 0.45 * progress;
        ctx.fillRect(centerX - 4, drawY + 6, 8, 12);
        ctx.restore();
        return;
      }

      // Render fading afterimage ghosts with atmospheric drift (batched without string allocs)
      if (this.trailGhosts.length > 0) {
        for (let i = 0; i < this.trailGhosts.length; i++) {
          const ghost = this.trailGhosts[i];
          const gx = Math.round(ghost.x - cameraX);
          if (gx < -24 || gx > CONFIG.WIDTH + 24) continue;
          const ga = (ghost.life / ghost.maxLife) * 0.34;
          const gy = Math.round(ghost.y);
          ctx.globalAlpha = ga;
          ctx.fillStyle = "#8c1c52";
          ctx.fillRect(gx + 2, gy + 2, 10, 20);
          ctx.globalAlpha = ga * 0.55;
          ctx.fillStyle = "#ff4f7b";
          ctx.fillRect(gx + 4, gy + 4, 6, 4);
        }
        ctx.globalAlpha = 1;
      }

      if (drawX < -40 || drawX > CONFIG.WIDTH + 40) return;

      const auraPulse = this.warningLevel === "DANGER" ? 0.78 + 0.22 * Math.sin(time * 14) : 1;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = auraPulse;
      ctx.translate(centerX, drawY + 11);
      ctx.fillStyle = getCachedRadialGlow(ctx, "shadow_aura", 2, 23, [
        [0, "rgba(255, 70, 115, 0.38)"],
        [0.6, "rgba(130, 40, 180, 0.16)"],
        [1, "rgba(130, 40, 180, 0)"],
      ]);
      ctx.beginPath();
      ctx.arc(0, 0, 23, 0, TWO_PI);
      ctx.fill();

      // Subtle rising temporal abyssal wisps around active shadow
      ctx.fillStyle = "#ff4f7b";
      ctx.globalAlpha = 0.42 * auraPulse;
      for (let w = 0; w < 3; w++) {
        const wa = time * 4.5 + w * 2.1;
        const wx = Math.round(Math.cos(wa) * 8);
        const wy = Math.round(-2 - ((time * 18 + w * 8) % 16));
        ctx.fillRect(wx, wy, 2, 2);
      }
      ctx.restore();

      const runCycle = Math.floor(this.animTimer * 10) % 4;
      const bobY =
        this.animState === "idle"
          ? (Math.sin(time * 4) > 0.4 ? 1 : 0)
          : this.animState === "run"
            ? (runCycle % 2 === 1 ? -1 : 0)
            : 0;
      const airborne = this.animState === "jump" || this.animState === "fall";

      ctx.save();
      ctx.translate(centerX, drawY + this.height);
      ctx.scale(this.facing, 1);

      const top = -this.height + bobY;

      // Flowing smoky shadow tendrils reacting to movement & air state
      const speedFactor = Math.min(1, Math.abs(this.vx) / CONFIG.MOVE_SPEED);
      const scarfLift = this.animState === "fall" ? -2.2 : this.animState === "jump" ? 2.2 : 0;
      const scarfWave = Math.sin(this.animTimer * 12 + time * 4) * (1.5 + speedFactor);
      const trailWave = Math.cos(this.animTimer * 12 + time * 4 - 0.8) * (1.8 + speedFactor);
      ctx.fillStyle = "#5c173c";
      ctx.beginPath();
      ctx.moveTo(-4, top + 7);
      ctx.quadraticCurveTo(-11, top + 7 + scarfLift, -17, top + 9 + scarfLift + trailWave);
      ctx.quadraticCurveTo(-12, top + 12 + scarfLift + scarfWave, -4, top + 11);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#b02a69";
      ctx.beginPath();
      ctx.moveTo(-4, top + 8);
      ctx.quadraticCurveTo(-9, top + 8 + scarfLift, -14, top + 9 + scarfLift + scarfWave);
      ctx.quadraticCurveTo(-9, top + 10.5 + scarfLift + scarfWave * 0.5, -4, top + 10);
      ctx.closePath();
      ctx.fill();

      // Mirrored shadow legs reflecting run cycle and airborne jump tuck
      ctx.fillStyle = "#080614";
      if (this.animState === "run") {
        const phase = this.animTimer * 11;
        const lOff = Math.sin(phase) * 3.2;
        const rOff = -lOff;
        ctx.fillRect(-3 + lOff * 0.6, -6.5, 2.8, 6.5);
        ctx.fillRect(0.6 + rOff * 0.6, -6.5, 2.8, 6.5);
      } else if (airborne) {
        ctx.fillRect(-3.8, -8, 2.8, 5);
        ctx.fillRect(1, -7, 2.8, 4);
      } else {
        ctx.fillRect(-3.6, -6.5, 2.8, 6.5);
        ctx.fillRect(0.8, -6.5, 2.8, 6.5);
      }

      // Tapered shadow cloak & hooded silhouette
      ctx.beginPath();
      ctx.moveTo(-5.5, -6);
      ctx.lineTo(-4.8, top + 7.5);
      ctx.lineTo(4.6, top + 7.5);
      ctx.lineTo(5.2, -6);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0.2, top + 4.2, 4.8, 0, TWO_PI);
      ctx.fill();

      // Crimson rim & piercing shadow visor eyes
      ctx.strokeStyle = "#ff4f7b";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-4.8, top + 16);
      ctx.lineTo(-4.6, top + 7);
      ctx.quadraticCurveTo(-4, top + 0.5, 1, top);
      ctx.stroke();

      ctx.fillStyle = "#ff4f7b";
      ctx.fillRect(1.2, top + 3, 3.6, 2);
      ctx.fillStyle = "#ffd6e0";
      ctx.fillRect(2.2, top + 3.2, 1.8, 1.1);

      ctx.restore();

      if (this.warningLevel === "DANGER") {
        const blink = 0.65 + 0.35 * Math.sin(time * 16);
        ctx.fillStyle = `rgba(255, 92, 130, ${blink.toFixed(2)})`;
        ctx.fillRect(centerX - 3, drawY - 8, 6, 2);
        ctx.fillRect(centerX - 1, drawY - 6, 2, 2);
      }
    }

    renderProximityWarning(ctx, cameraX, time, cameraY = 0) {
      if (!this.active || (this.warningLevel !== "APPROACHING" && this.warningLevel !== "DANGER")) {
        return;
      }

      const isDanger = this.warningLevel === "DANGER";
      const pulse = 0.5 + 0.5 * Math.sin(time * (isDanger ? 14 : 7));
      const alpha = isDanger ? 0.28 * pulse : 0.12 * pulse;
      const sx = Math.round(this.x - cameraX);
      const leftSide = sx < CONFIG.WIDTH * 0.5;

      const leftAlpha = leftSide ? alpha : alpha * 0.35;
      const rightAlpha = !leftSide ? alpha : alpha * 0.35;

      ctx.fillStyle = `rgba(255, 56, 96, ${leftAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, isDanger ? 14 : 10, CONFIG.HEIGHT);
      ctx.fillStyle = `rgba(255, 56, 96, ${rightAlpha.toFixed(3)})`;
      ctx.fillRect(CONFIG.WIDTH - (isDanger ? 14 : 10), 0, isDanger ? 14 : 10, CONFIG.HEIGHT);

      if (sx < 0 || sx > CONFIG.WIDTH) {
        const distPx = Math.round(this.distanceToPlayer);
        const edgeX = sx < 0 ? 46 : CONFIG.WIDTH - 46;
        const edgeY = Math.max(68, Math.min(CONFIG.HEIGHT - 24, Math.round(this.y + 10 - cameraY)));
        ctx.fillStyle = isDanger ? "#ff5c7f" : "#ffd166";
        ctx.font = "bold 9px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillText(sx < 0 ? `< SHADOW ${distPx}px` : `SHADOW ${distPx}px >`, edgeX, edgeY);
        ctx.textAlign = "left";
      }
    }
  }

  /**
   * Safe ledge checkpoint pylon saving spawn position & captured silhouette state.
   */
  class CheckpointMarker {
    constructor(id, x, y, label = "CHECKPOINT") {
      this.id = id;
      this.x = x;
      this.y = y;
      this.label = label;
      this.reset();
    }

    reset() {
      this.activated = false;
      this.activationAnim = 0;
    }

    checkActivation(player, particles, audio) {
      if (this.activated || !player) return false;
      const pcx = player.x + player.width * 0.5;
      const pBottom = player.y + player.height;
      const inZone = Math.abs(pcx - this.x) <= 22 && Math.abs(pBottom - this.y) <= 28;
      if (!inZone) return false;

      this.activated = true;
      this.activationAnim = 1.0;
      if (particles) {
        particles.spawnLightPulse(this.x, this.y - 18, "#6effc8");
        particles.spawnSnowBurst(this.x, this.y - 14, 14, 85, -70, "#8cffda");
        particles.spawnFloatingText(this.x, this.y - 34, "CHECKPOINT SAVED!", "#6effc8");
      }
      if (audio) {
        audio.playAlignmentLock();
      }
      return true;
    }

    update(dt) {
      if (this.activationAnim > 0) {
        this.activationAnim = Math.max(0, this.activationAnim - dt * 1.4);
      }
    }

    render(ctx, cameraX, time) {
      const sx = Math.round(this.x - cameraX);
      if (sx < -40 || sx > CONFIG.WIDTH + 40) return;
      const sy = Math.round(this.y);
      const pulse = 0.72 + 0.28 * Math.sin(time * 4.5 + this.id);

      // Beveled base pedestal & tapered surveyor mast
      ctx.fillStyle = "#0e2d50";
      ctx.beginPath();
      ctx.moveTo(sx - 8, sy);
      ctx.lineTo(sx - 5, sy - 5);
      ctx.lineTo(sx + 5, sy - 5);
      ctx.lineTo(sx + 8, sy);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#1d5488";
      ctx.fillRect(sx - 1.5, sy - 25, 3, 20);
      // Lantern housing & snow cap
      ctx.fillStyle = "#12375e";
      ctx.fillRect(sx - 5, sy - 30, 10, 8);
      ctx.fillStyle = "#cceeff";
      ctx.fillRect(sx - 5, sy - 31, 10, 2);

      if (this.activated) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = pulse;
        ctx.translate(sx, sy - 25);
        ctx.fillStyle = getCachedRadialGlow(ctx, "checkpoint_glow", 1, 20, [
          [0, "rgba(110, 255, 200, 0.58)"],
          [1, "rgba(110, 255, 200, 0)"],
        ]);
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, TWO_PI);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = "#6effc8";
        ctx.beginPath();
        ctx.arc(sx, sy - 26, 3.2, 0, TWO_PI);
        ctx.fill();
        ctx.fillStyle = "#ecfff9";
        ctx.beginPath();
        ctx.arc(sx, sy - 26, 1.6, 0, TWO_PI);
        ctx.fill();

        if (this.activationAnim > 0) {
          const p = 1 - this.activationAnim;
          ctx.strokeStyle = `rgba(110, 255, 200, ${(1 - p).toFixed(2)})`;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(sx, sy - 25, 8 + p * 22, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = "rgba(92, 210, 255, 0.5)";
        ctx.beginPath();
        ctx.arc(sx, sy - 26, 2.5, 0, TWO_PI);
        ctx.fill();
        ctx.fillStyle = "#08182e";
        ctx.fillRect(sx - 1, sy - 27, 2, 2);
      }
    }
  }

  /**
   * Exit Aperture Portal: unlocks once all level silhouettes are captured.
   */
  class ExitPortal {
    constructor(x, y, options = {}) {
      this.x = x;
      this.y = y;
      this.width = 28;
      this.height = 44;
      this.requiresPrismSync = Boolean(options.requiresPrismSync);
      this.theme = options.theme || "ridge";
      this.prismSynced = !this.requiresPrismSync;
      this.unlocked = false;
    }

    getCenter() {
      return { x: this.x, y: this.y - 24 };
    }

    checkPlayerReached(player) {
      if (!this.unlocked) return false;
      const left = this.x - this.width * 0.5;
      const top = this.y - this.height;
      return (
        player.x < left + this.width &&
        player.x + player.width > left &&
        player.y < top + this.height &&
        player.y + player.height > top
      );
    }

    render(ctx, cameraX, time, remainingRequired = 0) {
      const sx = Math.round(this.x - cameraX);
      if (sx < -60 || sx > CONFIG.WIDTH + 60) return;
      const sy = Math.round(this.y);
      const cy = sy - 24;

      // Sculpted glacial stone archway pillars with snow-covered lintel
      ctx.fillStyle = "#0c2544";
      ctx.beginPath();
      ctx.moveTo(sx - 20, sy);
      ctx.lineTo(sx - 17, sy - 46);
      ctx.lineTo(sx - 11, sy - 48);
      ctx.lineTo(sx - 11, sy);
      ctx.moveTo(sx + 11, sy);
      ctx.lineTo(sx + 11, sy - 48);
      ctx.lineTo(sx + 17, sy - 46);
      ctx.lineTo(sx + 20, sy);
      ctx.fill();

      ctx.fillStyle = "#164472";
      ctx.beginPath();
      ctx.moveTo(sx - 22, sy - 44);
      ctx.lineTo(sx - 16, sy - 52);
      ctx.lineTo(sx + 16, sy - 52);
      ctx.lineTo(sx + 22, sy - 44);
      ctx.lineTo(sx + 14, sy - 41);
      ctx.lineTo(sx - 14, sy - 41);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#d9f6ff";
      ctx.beginPath();
      ctx.moveTo(sx - 18, sy - 50);
      ctx.quadraticCurveTo(sx, sy - 54, sx + 18, sy - 50);
      ctx.lineTo(sx + 14, sy - 48);
      ctx.lineTo(sx - 14, sy - 48);
      ctx.closePath();
      ctx.fill();

      if (this.unlocked) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.translate(sx, cy);
        ctx.fillStyle = getCachedRadialGlow(ctx, "portal_glow", 2, 34, [
          [0, "rgba(210, 255, 245, 0.9)"],
          [0.5, "rgba(72, 232, 255, 0.48)"],
          [1, "rgba(72, 232, 255, 0)"],
        ]);
        ctx.beginPath();
        ctx.arc(0, 0, 34, 0, TWO_PI);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = "#8cffda";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(sx, cy, 13.5, time * 2.5, time * 2.5 + Math.PI * 1.45);
        ctx.stroke();

        ctx.strokeStyle = "rgba(110, 235, 255, 0.72)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(sx, cy, 9.5, -time * 3.1, -time * 3.1 + Math.PI * 1.2);
        ctx.stroke();

        ctx.fillStyle = "#d9fff5";
        ctx.beginPath();
        ctx.arc(sx, cy, 5 + Math.sin(time * 5) * 1.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = "rgba(92, 160, 210, 0.42)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(sx, cy, 12, 0, Math.PI * 2);
        ctx.stroke();

        if (remainingRequired > 0) {
          ctx.font = "bold 7px Consolas, monospace";
          ctx.textAlign = "center";
          ctx.fillStyle = "#ffd166";
          ctx.fillText(`LOCKED (${remainingRequired} LEFT)`, sx, sy - 57);
          ctx.textAlign = "left";
        } else if (this.requiresPrismSync && !this.prismSynced) {
          ctx.font = "bold 7px Consolas, monospace";
          ctx.textAlign = "center";
          ctx.fillStyle = "#c4b5fd";
          ctx.fillText("LOCKED (SYNC PRISM #4)", sx, sy - 57);
          ctx.textAlign = "left";
        }
      }

      if (this.theme === "crown") {
        // Grand zenith crown spires & synchronization ring over final exit portal
        const crownCol = this.unlocked ? "#8cffda" : "#7be8ff";
        ctx.strokeStyle = crownCol;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(sx - 12, sy - 52);
        ctx.lineTo(sx - 7, sy - 64);
        ctx.lineTo(sx, sy - 56);
        ctx.lineTo(sx + 7, sy - 64);
        ctx.lineTo(sx + 12, sy - 52);
        ctx.stroke();
      }
    }
  }

  /**
   * Playable explorer character with fluid animations, multi-segment scarf, and moving-platform tracking.
   */
  class Player {
    constructor(spawnX, spawnY, audio) {
      this.audio = audio;
      this.spawnX = spawnX;
      this.spawnY = spawnY;
      this.width = 14;
      this.height = 24;
      this.worldWidth = 1600;
      this.crevasseY = CONFIG.WORLD_HEIGHT + 4;
      this.reset();
    }

    setSpawn(x, y, worldWidth, crevasseY = CONFIG.WORLD_HEIGHT + 4) {
      this.spawnX = x;
      this.spawnY = y;
      this.worldWidth = worldWidth;
      this.crevasseY = crevasseY;
      this.reset();
    }

    reset() {
      this.x = this.spawnX;
      this.y = this.spawnY;
      this.prevX = this.spawnX;
      this.prevY = this.spawnY;
      this.vx = 0;
      this.vy = 0;
      this.facing = 1;
      this.onGround = true;
      this.standingPlatform = null;
      this.airTime = 0;
      this.coyoteTimer = CONFIG.COYOTE_TIME;
      this.canCoyoteJump = true;
      this.jumpBufferTimer = 0;
      this.jumpCutApplied = false;
      this.animState = "idle";
      this.animTimer = 0;
      this.stepParticleTimer = 0;
      this.landSquashTimer = 0;
      this.jumpStretchTimer = 0;
      this.damageFlashTimer = 0;
      this.fellInCrevasse = false;
    }

    triggerDamageFlash() {
      this.damageFlashTimer = 0.65;
    }

    queueJumpInput(input) {
      if (input.consumePressed("Space")) {
        this.jumpBufferTimer = CONFIG.JUMP_BUFFER_TIME;
      }
    }

    update(dt, input, solidPlatforms, particles, windZones = null) {
      const wasOnGround = this.onGround;
      this.prevX = this.x;
      this.prevY = this.y;

      const xBefore = this.x;
      const yBefore = this.y;

      if (this.onGround && this.standingPlatform && this.standingPlatform.isSolid()) {
        this.x += this.standingPlatform.deltaX || 0;
        this.y += this.standingPlatform.deltaY || 0;
      }

      const moveInput = input.getHorizontalAxis();
      if (moveInput !== 0) {
        this.facing = moveInput;
      }

      // Responsive ground/air acceleration with crisp turnaround boost & smooth deceleration
      const isReversing = moveInput !== 0 && this.vx !== 0 && Math.sign(this.vx) !== moveInput;
      const accel = this.onGround
        ? (isReversing ? CONFIG.GROUND_TURN_ACCEL : CONFIG.GROUND_ACCEL)
        : (isReversing ? CONFIG.AIR_TURN_ACCEL : CONFIG.AIR_ACCEL);
      const drag = this.onGround ? CONFIG.GROUND_FRICTION : CONFIG.AIR_DRAG;

      if (moveInput !== 0) {
        this.vx += moveInput * accel * dt;
        if (Math.abs(this.vx) > CONFIG.MOVE_SPEED) {
          this.vx = Math.sign(this.vx) * CONFIG.MOVE_SPEED;
        }
      } else {
        const drop = drag * dt;
        if (Math.abs(this.vx) <= drop) {
          this.vx = 0;
        } else {
          this.vx -= Math.sign(this.vx) * drop;
        }
      }

      // Coyote time & air time tracking (only reusable after touching ground)
      if (this.onGround) {
        this.coyoteTimer = CONFIG.COYOTE_TIME;
        this.canCoyoteJump = true;
        this.airTime = 0;
      } else {
        this.airTime += dt;
        this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
      }

      if (input.consumePressed("Space")) {
        this.jumpBufferTimer = CONFIG.JUMP_BUFFER_TIME;
      }

      // Reliable jump execution (prevents unintended repeated jumps via canCoyoteJump & buffer clear)
      if (this.jumpBufferTimer > 0 && (this.onGround || (this.canCoyoteJump && this.coyoteTimer > 0))) {
        this.vy = CONFIG.JUMP_VELOCITY;
        this.onGround = false;
        this.standingPlatform = null;
        this.coyoteTimer = 0;
        this.canCoyoteJump = false;
        this.jumpBufferTimer = 0;
        this.jumpCutApplied = false;
        this.jumpStretchTimer = 0.14;
        this.landSquashTimer = 0;
        particles.spawnSnowBurst(this.x + this.width * 0.5, this.y + this.height, 9, 80, -70);
        if (this.audio) this.audio.playJump();
      } else {
        this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
      }

      // Responsive variable jump-height control (applied once per jump on early Space release)
      if (!input.isDown("Space") && !this.jumpCutApplied && this.vy < CONFIG.JUMP_MIN_CUT_VY) {
        this.vy *= CONFIG.JUMP_CUT_MULTIPLIER;
        this.jumpCutApplied = true;
      }

      // Refined gravity curve: lighter near apex for air control, crisper descent, trapezoidal integration
      let gravityMult = 1.0;
      if (!this.onGround) {
        if (Math.abs(this.vy) < CONFIG.APEX_SPEED_THRESHOLD) {
          gravityMult = CONFIG.APEX_GRAVITY_MULT;
        } else if (this.vy > 0) {
          gravityMult = CONFIG.FALL_GRAVITY_MULT;
        }
      }

      const prevVy = this.vy;
      let windForceX = 0;
      let windForceY = 0;
      if (windZones && windZones.length > 0) {
        for (let i = 0; i < windZones.length; i++) {
          const wz = windZones[i];
          if (wz.state === "ACTIVE" && wz.containsPlayer(this)) {
            const mult = wz.strength * (this.onGround ? 0.25 : 1.0);
            windForceX += wz.forceX * mult;
            windForceY += wz.forceY * (this.onGround ? 0 : wz.strength);
          }
        }
      }
      if (windForceX !== 0) {
        const maxWindVx = CONFIG.MOVE_SPEED * 1.38;
        this.vx = Math.max(-maxWindVx, Math.min(maxWindVx, this.vx + windForceX * dt));
      }
      this.vy = Math.min(CONFIG.MAX_FALL_SPEED, this.vy + (CONFIG.GRAVITY * gravityMult + windForceY) * dt);

      this.x += this.vx * dt;
      this._clampToWorldBounds();

      const netDx = this.x - xBefore;
      for (const plat of solidPlatforms) {
        if (!plat.isSolid()) continue;
        if (this._overlaps(plat)) {
          if (netDx > 0) {
            this.x = plat.x - this.width;
            this.vx = 0;
          } else if (netDx < 0) {
            this.x = plat.x + plat.width;
            this.vx = 0;
          } else if (plat.deltaX > 0) {
            this.x = plat.x + plat.width;
            this.vx = 0;
          } else if (plat.deltaX < 0) {
            this.x = plat.x - this.width;
            this.vx = 0;
          }
        }
      }

      this.y += (prevVy + this.vy) * 0.5 * dt;
      this.onGround = false;
      this.standingPlatform = null;

      for (const plat of solidPlatforms) {
        if (!plat.isSolid()) continue;
        const overlapsX = this.x < plat.x + plat.width && this.x + this.width > plat.x;
        if (!overlapsX) continue;

        const platPrevY = plat.prevY !== undefined ? plat.prevY : plat.y;
        const dySlack = Math.max(6, Math.abs(plat.deltaY || 0) + 6);
        const sweptDown =
          this.vy >= 0 &&
          yBefore + this.height <= platPrevY + dySlack &&
          this.y + this.height >= plat.y;
        const overlapsBox = this.y < plat.y + plat.height && this.y + this.height > plat.y;

        if (sweptDown) {
          this.y = plat.y - this.height;
          this.vy = 0;
          this.onGround = true;
          this.standingPlatform = plat;
          if (typeof plat.notifyPlayerStanding === "function") {
            plat.notifyPlayerStanding();
          }
        } else if (overlapsBox) {
          if (this.vy < 0 && yBefore >= plat.y + plat.height - 6) {
            // Corner forgiveness when clipping <= 4px on upward jump past bridge/ledge corners
            const penLeft = this.x + this.width - plat.x;
            const penRight = plat.x + plat.width - this.x;
            if (penLeft > 0 && penLeft <= 4) {
              this.x = plat.x - this.width;
            } else if (penRight > 0 && penRight <= 4) {
              this.x = plat.x + plat.width;
            } else {
              this.y = plat.y + plat.height;
              this.vy = 0;
            }
          } else {
            // Side-grazing wall: push horizontally only if horizontal overlap is shallower than vertical
            const minX = Math.min(this.x + this.width - plat.x, plat.x + plat.width - this.x);
            const minY = Math.min(this.y + this.height - plat.y, plat.y + plat.height - this.y);
            if (minX < minY) {
              this._pushOutHorizontally(plat);
              this.vx = 0;
            }
          }
        }
      }

      // Final anti-trap depenetration safety pass
      this._resolveRemainingOverlap(solidPlatforms);
      this._clampToWorldBounds();

      if (!wasOnGround && this.onGround && this.airTime >= 0.045) {
        this.landSquashTimer = 0.14;
        this.jumpStretchTimer = 0;
        const burstCount = Math.min(12, 6 + Math.round(this.airTime * 10));
        particles.spawnSnowBurst(this.x + this.width * 0.5, this.y + this.height, burstCount, 75, -48);
        if (this.audio) this.audio.playLand();
      }

      if (!this.onGround && this.y >= this.crevasseY) {
        this.fellInCrevasse = true;
      }

      if (this.onGround && Math.abs(this.vx) > 55) {
        this.stepParticleTimer -= dt;
        if (this.stepParticleTimer <= 0) {
          this.stepParticleTimer = 0.14;
          particles.spawnSnowBurst(this.x + this.width * 0.5, this.y + this.height, 2, 30, -35);
        }
      } else {
        this.stepParticleTimer = 0.04;
      }

      this.landSquashTimer = Math.max(0, this.landSquashTimer - dt);
      this.jumpStretchTimer = Math.max(0, this.jumpStretchTimer - dt);
      this._updateAnimation(dt);
    }

    _clampToWorldBounds() {
      if (this.x < 8) {
        this.x = 8;
        if (this.vx < 0) this.vx = 0;
      } else if (this.x + this.width > this.worldWidth - 8) {
        this.x = this.worldWidth - 8 - this.width;
        if (this.vx > 0) this.vx = 0;
      }
    }

    _pushOutHorizontally(plat) {
      const penLeft = this.x + this.width - plat.x;
      const penRight = plat.x + plat.width - this.x;
      if (penLeft <= penRight) {
        this.x = plat.x - this.width;
      } else {
        this.x = plat.x + plat.width;
      }
    }

    _resolveRemainingOverlap(solidPlatforms) {
      for (const plat of solidPlatforms) {
        if (!plat.isSolid() || !this._overlaps(plat)) continue;
        const penLeft = this.x + this.width - plat.x;
        const penRight = plat.x + plat.width - this.x;
        const penTop = this.y + this.height - plat.y;
        const penBottom = plat.y + plat.height - this.y;
        const minX = Math.min(penLeft, penRight);
        const minY = Math.min(penTop, penBottom);

        if (minY <= minX) {
          if (penTop <= penBottom) {
            this.y = plat.y - this.height;
            if (this.vy > 0) this.vy = 0;
            this.onGround = true;
            this.standingPlatform = plat;
          } else {
            this.y = plat.y + plat.height;
            if (this.vy < 0) this.vy = 0;
          }
        } else {
          this._pushOutHorizontally(plat);
          this.vx = 0;
        }
      }
    }

    _overlaps(rect) {
      return (
        this.x < rect.x + rect.width &&
        this.x + this.width > rect.x &&
        this.y < rect.y + rect.height &&
        this.y + this.height > rect.y
      );
    }

    _updateAnimation(dt) {
      this.animTimer += dt;
      if (!this.onGround) {
        this.animState = this.vy < 0 ? "jump" : "fall";
      } else if (Math.abs(this.vx) > 16) {
        this.animState = "run";
      } else {
        this.animState = "idle";
      }
    }

    render(ctx, cameraX, time, interpAlpha = 1) {
      const renderX = this.prevX + (this.x - this.prevX) * interpAlpha;
      const renderY = this.prevY + (this.y - this.prevY) * interpAlpha;
      const drawX = Math.round(renderX - cameraX);
      const drawY = Math.round(renderY);
      const centerX = drawX + Math.floor(this.width * 0.5);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.translate(centerX, drawY + 8);
      ctx.fillStyle = getCachedRadialGlow(ctx, "player_aura", 2, 22, [
        [0, "rgba(105, 240, 255, 0.25)"],
        [1, "rgba(105, 240, 255, 0)"],
      ]);
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, TWO_PI);
      ctx.fill();
      ctx.restore();

      const runCycle = Math.floor(this.animTimer * 14) % 8;
      const runPhase = this.animTimer * 14;
      const bobY =
        this.animState === "idle"
          ? Math.sin(time * 3.5) * 0.65
          : this.animState === "run"
            ? (Math.abs(Math.sin(runPhase * 0.5)) * -1.4)
            : 0;

      // Ground contact shadow beneath feet
      if (this.onGround) {
        ctx.fillStyle = "rgba(4, 14, 32, 0.45)";
        ctx.fillRect(centerX - 6, drawY + this.height - 1, 12, 2);
      }

      // Smooth squash-and-stretch + subtle velocity lean
      const landNorm = this.landSquashTimer > 0 ? this.landSquashTimer / 0.14 : 0;
      const stretchNorm = this.jumpStretchTimer > 0 ? this.jumpStretchTimer / 0.14 : 0;
      const scaleY = 1 - landNorm * 0.14 + stretchNorm * 0.13;
      const scaleX = 1 + landNorm * 0.14 - stretchNorm * 0.1;
      const leanAngle = this.onGround
        ? (this.vx / CONFIG.MOVE_SPEED) * 0.055 * this.facing
        : Math.max(-0.08, Math.min(0.08, (this.vy / CONFIG.MAX_FALL_SPEED) * -0.05));

      ctx.save();
      ctx.translate(centerX, drawY + this.height);
      ctx.scale(this.facing * scaleX, scaleY);
      if (Math.abs(leanAngle) > 0.005) {
        ctx.rotate(leanAngle);
      }

      const top = -this.height + Math.round(bobY);

      // Multi-segment curved wind-whipped expedition scarf
      const speedFactor = Math.min(1, Math.abs(this.vx) / CONFIG.MOVE_SPEED);
      const scarfLift = this.animState === "fall" ? -3.5 : this.animState === "jump" ? 3 : 0;
      const wave1 = Math.sin(this.animTimer * 13) * (1.2 + speedFactor * 1.4);
      const wave2 = Math.cos(this.animTimer * 13 - 0.9) * (1.5 + speedFactor * 1.6);
      ctx.strokeStyle = "#3ad5f7";
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-2, top + 9);
      ctx.quadraticCurveTo(-9, top + 8 + scarfLift + wave1, -15, top + 10 + scarfLift + wave2);
      ctx.stroke();
      ctx.strokeStyle = "#8cf0ff";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-3, top + 8.5);
      ctx.quadraticCurveTo(-9, top + 7.5 + scarfLift + wave1, -14, top + 9.5 + scarfLift + wave2);
      ctx.stroke();

      // Insulated utility backpack with optical power cell
      ctx.fillStyle = "#0e2b4b";
      ctx.fillRect(-7, top + 9, 4, 7);
      ctx.fillStyle = "#56e4ff";
      ctx.fillRect(-6, top + 11, 2, 3);

      // Articulated legs & insulated arctic boots
      ctx.fillStyle = "#0f2e52";
      if (this.animState === "run") {
        const stride = Math.sin(runPhase * 0.785) * 2.8;
        const leftLift = stride < 0 ? 1.2 : 0;
        const rightLift = stride > 0 ? 1.2 : 0;
        ctx.fillRect(-4 + stride, -6 - leftLift, 3.2, 6);
        ctx.fillRect(1 - stride, -6 - rightLift, 3.2, 6);
        ctx.fillStyle = "#52d6f4";
        ctx.fillRect(-4 + stride, -2.2 - leftLift, 3.6, 2.2);
        ctx.fillRect(1 - stride, -2.2 - rightLift, 3.6, 2.2);
      } else if (this.animState === "jump") {
        const tucked = this.vy < -90;
        ctx.fillRect(-4, tucked ? -8 : -7, 3.2, 5);
        ctx.fillRect(1, tucked ? -5.5 : -6, 3.2, 4.5);
        ctx.fillStyle = "#52d6f4";
        ctx.fillRect(-4, tucked ? -4 : -3, 3.5, 1.5);
        ctx.fillRect(1, tucked ? -2.5 : -3, 3.5, 1.5);
      } else if (this.animState === "fall") {
        ctx.fillRect(-5, -6, 3.2, 5);
        ctx.fillRect(2, -6, 3.2, 5);
        ctx.fillStyle = "#52d6f4";
        ctx.fillRect(-5, -2.2, 3.6, 1.8);
        ctx.fillRect(2, -2.2, 3.6, 1.8);
      } else {
        ctx.fillRect(-4, -6, 3.2, 6);
        ctx.fillRect(1, -6, 3.2, 6);
        ctx.fillStyle = "#52d6f4";
        ctx.fillRect(-4, -2.2, 3.6, 2.2);
        ctx.fillRect(1, -2.2, 3.6, 2.2);
      }

      // Sculpted expedition parka torso
      ctx.fillStyle = "#153d68";
      ctx.beginPath();
      ctx.moveTo(-5, top + 8);
      ctx.lineTo(4.5, top + 8);
      ctx.lineTo(5.5, top + 18);
      ctx.lineTo(-5.5, top + 18);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#296ca6";
      ctx.beginPath();
      ctx.moveTo(-3.5, top + 9);
      ctx.lineTo(3.5, top + 9);
      ctx.lineTo(4, top + 16);
      ctx.lineTo(-4, top + 16);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#a8f6ff";
      ctx.fillRect(0.5, top + 10.5, 2, 2.5);

      const armSwing =
        this.animState === "run"
          ? Math.cos(runPhase * 0.785) * 1.8
          : this.animState === "jump"
            ? -1.2
            : this.animState === "fall"
              ? 1.2
              : 0;
      const armY = this.animState === "jump" ? -2 : this.animState === "fall" ? -1 : 0;
      ctx.fillStyle = "#1f598d";
      ctx.fillRect(1.5 + armSwing, top + 9.5 + armY, 3, 6);
      ctx.fillStyle = "#68e6ff";
      ctx.fillRect(1.8 + armSwing, top + 14.5 + armY, 2.8, 1.5);

      // Rounded insulated arctic hood & reflective visor
      ctx.fillStyle = "#143b63";
      ctx.beginPath();
      ctx.arc(0, top + 4.5, 5.2, 0, TWO_PI);
      ctx.fill();
      ctx.fillStyle = "#2d72ad";
      ctx.beginPath();
      ctx.arc(0, top + 4.5, 4.1, 0, TWO_PI);
      ctx.fill();

      ctx.fillStyle = "#5ee6ff";
      ctx.beginPath();
      ctx.moveTo(0, top + 2.5);
      ctx.lineTo(5, top + 3);
      ctx.lineTo(4.5, top + 6);
      ctx.lineTo(0, top + 5.6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ebfeff";
      ctx.fillRect(2, top + 3.1, 2.6, 1.5);

      // Collar frost trim
      ctx.fillStyle = "#76edff";
      ctx.fillRect(-4.5, top + 7.5, 9, 1.6);

      // Hurt / defeat crimson-frost feedback overlay
      if (this.damageFlashTimer > 0) {
        const hitAlpha = Math.min(0.85, (this.damageFlashTimer / 0.65) * 0.75);
        ctx.fillStyle = `rgba(255, 79, 123, ${hitAlpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(0, -12, 13, 0, TWO_PI);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  /**
   * Smooth horizontal & vertical camera with dead-zone, damped lookahead, and strict world clamping.
   */
  class Camera {
    constructor() {
      this.x = 0;
      this.y = 0;
      this.prevX = 0;
      this.prevY = 0;
      this.lastX = 0;
      this.lookAheadX = 32;
      this.worldWidth = 1600;
      this.minY = -24;
      this.maxY = 12;
    }

    setWorldWidth(width) {
      this.worldWidth = width;
      this.x = this._clampX(this.x);
      this.prevX = this.x;
      this.lastX = this.x;
    }

    setVerticalBounds(minY = -24, maxY = 12) {
      this.minY = minY;
      this.maxY = maxY;
      this.y = this._clampY(this.y);
      this.prevY = this.y;
    }

    getMaxX() {
      return Math.max(0, this.worldWidth - CONFIG.WIDTH);
    }

    reset(targetX, targetY = 264) {
      this.lookAheadX = 32;
      this.x = this._clampX(targetX - CONFIG.WIDTH * 0.35);
      const yFactor = this.maxY > 24 ? 0.92 : 0.2;
      this.y = this._clampY((targetY - 195) * yFactor);
      this.prevX = this.x;
      this.prevY = this.y;
      this.lastX = this.x;
    }

    update(dt, player) {
      this.prevX = this.x;
      this.prevY = this.y;
      this.lastX = this.x;

      // Damped velocity-aware lookahead prevents sudden camera lurches on quick direction taps
      const movingFast = Math.abs(player.vx) > 25;
      const targetLookAhead = player.facing * (movingFast ? 46 : 24);
      const lookBlend = 1 - Math.exp(-4.2 * dt);
      this.lookAheadX += (targetLookAhead - this.lookAheadX) * lookBlend;

      const focusX = player.x + player.width * 0.5 + this.lookAheadX;
      const anchorX = this.x + CONFIG.WIDTH * 0.42;
      const deadZoneHalf = 14;
      let targetCamX = this.x;

      if (focusX > anchorX + deadZoneHalf) {
        targetCamX = focusX - deadZoneHalf - CONFIG.WIDTH * 0.42;
      } else if (focusX < anchorX - deadZoneHalf) {
        targetCamX = focusX + deadZoneHalf - CONFIG.WIDTH * 0.42;
      }

      const clampedTargetX = this._clampX(targetCamX);
      const blendX = 1 - Math.exp(-8.0 * dt);
      this.x += (clampedTargetX - this.x) * blendX;

      // Keep player comfortably inside visible screen region even during rapid jumps/dashing
      const minVisibleX = 96;
      const maxVisibleX = CONFIG.WIDTH - 120;
      const screenPlayerX = player.x - this.x;
      if (screenPlayerX < minVisibleX) {
        this.x = this._clampX(player.x - minVisibleX);
      } else if (screenPlayerX > maxVisibleX) {
        this.x = this._clampX(player.x - maxVisibleX);
      }

      // Subtle vertical framing on standard levels; deep chasm tracking on vertical levels
      const yFactor = this.maxY > 24 ? 0.92 : 0.22;
      const anchorY = this.maxY > 24 ? 190 : 210;
      const targetCamY = this._clampY((player.y - anchorY) * yFactor);
      const blendY = 1 - Math.exp(-(this.maxY > 24 ? 6.0 : 5.5) * dt);
      this.y += (targetCamY - this.y) * blendY;
    }

    getInterpolatedX(alpha = 1) {
      return this._clampX(this.prevX + (this.x - this.prevX) * alpha);
    }

    getInterpolatedY(alpha = 1) {
      return this._clampY(this.prevY + (this.y - this.prevY) * alpha);
    }

    getDeltaX() {
      return this.x - this.lastX;
    }

    _clampX(val) {
      return Math.max(0, Math.min(this.getMaxX(), val));
    }

    _clampY(val) {
      return Math.max(this.minY, Math.min(this.maxY, val));
    }
  }

  /**
   * Main game controller: orchestrates menus, level intros, gameplay, audio, transitions, and QA-ready states.
   */
  class GlacierApertureGame {
    constructor() {
      this.canvas = document.getElementById("game-canvas");
      this.ctx = this.canvas.getContext("2d");
      this.ctx.imageSmoothingEnabled = true;

      this.ui = {
        gameShell: document.getElementById("game-shell"),
        stageContainer: document.getElementById("stage-container"),
        orientationBanner: document.getElementById("orientation-banner"),
        btnDismissOrientation: document.getElementById("btn-dismiss-orientation"),
        hud: document.getElementById("hud"),
        hudLevel: document.getElementById("hud-level"),
        hudPlayerStatus: document.getElementById("hud-player-status"),
        hudExposurePill: document.getElementById("hud-exposure-pill"),
        hudExposure: document.getElementById("hud-exposure"),
        hudExposureBar: document.getElementById("hud-exposure-bar"),
        hudAlignmentPill: document.getElementById("hud-alignment-pill"),
        hudAlignment: document.getElementById("hud-alignment"),
        hudSilhouettes: document.getElementById("hud-silhouettes"),
        hudSilhouettePips: document.getElementById("hud-silhouette-pips"),
        hudSilhouetteBar: document.getElementById("hud-silhouette-bar"),
        hudShadowBox: document.getElementById("hud-shadow-box"),
        hudShadow: document.getElementById("hud-shadow"),
        hudTimer: document.getElementById("hud-timer"),
        hudObjective: document.getElementById("hud-objective"),
        hudFeedback: document.getElementById("hud-feedback"),
        hudFeedbackText: document.getElementById("hud-feedback-text"),
        touchControls: document.getElementById("touch-controls"),
        touchLeft: document.getElementById("touch-left"),
        touchRight: document.getElementById("touch-right"),
        touchJump: document.getElementById("touch-jump"),
        touchRotCcw: document.getElementById("touch-rot-ccw"),
        touchRotCw: document.getElementById("touch-rot-cw"),
        touchExpose: document.getElementById("touch-expose"),
        touchInteract: document.getElementById("touch-interact"),
        homeOverlay: document.getElementById("home-overlay"),
        btnPlayNow: document.getElementById("btn-play-now"),
        btnBackHome: document.getElementById("btn-back-home"),
        homeStatLevels: document.getElementById("home-stat-levels"),
        homeStatCleared: document.getElementById("home-stat-cleared"),
        homeStatCaptures: document.getElementById("home-stat-captures"),
        homeStatAchievements: document.getElementById("home-stat-achievements"),
        homeStatAchBar: document.getElementById("home-stat-ach-bar"),
        homeStatRewards: document.getElementById("home-stat-rewards"),
        menuOverlay: document.getElementById("menu-overlay"),
        levelSelectOverlay: document.getElementById("level-select-overlay"),
        instructionsOverlay: document.getElementById("instructions-overlay"),
        settingsOverlay: document.getElementById("settings-overlay"),
        levelIntroOverlay: document.getElementById("level-intro-overlay"),
        levelIntroEyebrow: document.getElementById("level-intro-eyebrow"),
        levelIntroTitle: document.getElementById("level-intro-title"),
        levelIntroDesc: document.getElementById("level-intro-desc"),
        introSilhouettes: document.getElementById("intro-silhouettes"),
        introExposure: document.getElementById("intro-exposure"),
        introTolerance: document.getElementById("intro-tolerance"),
        introCornices: document.getElementById("intro-cornices"),
        introTip: document.getElementById("intro-tip"),
        pauseOverlay: document.getElementById("pause-overlay"),
        pauseSector: document.getElementById("pause-sector"),
        pauseSilhouettes: document.getElementById("pause-silhouettes"),
        pauseExposure: document.getElementById("pause-exposure"),
        pauseCheckpoint: document.getElementById("pause-checkpoint"),
        failOverlay: document.getElementById("fail-overlay"),
        failTitle: document.getElementById("fail-title"),
        failReason: document.getElementById("fail-reason"),
        failSilhouettes: document.getElementById("fail-silhouettes"),
        failTime: document.getElementById("fail-time"),
        failCheckpointNote: document.getElementById("fail-checkpoint-note"),
        victoryOverlay: document.getElementById("victory-overlay"),
        victoryTime: document.getElementById("victory-time"),
        victorySilhouettes: document.getElementById("victory-silhouettes"),
        victoryExposure: document.getElementById("victory-exposure"),
        finalVictoryOverlay: document.getElementById("final-victory-overlay"),
        finalTime: document.getElementById("final-time"),
        finalSilhouettes: document.getElementById("final-silhouettes"),
        finalExposure: document.getElementById("final-exposure"),
        finalNote: document.getElementById("final-note"),
        finalRewardBanner: document.getElementById("final-reward-banner"),
        menuProgSectors: document.getElementById("menu-prog-sectors"),
        menuProgCaptures: document.getElementById("menu-prog-captures"),
        menuProgBadges: document.getElementById("menu-prog-badges"),
        menuRewardBadge: document.getElementById("menu-reward-badge"),
        lvl1Record: document.getElementById("lvl1-record"),
        lvl2Record: document.getElementById("lvl2-record"),
        achievementsOverlay: document.getElementById("achievements-overlay"),
        btnAchievements: document.getElementById("btn-achievements"),
        btnAchievementsBack: document.getElementById("btn-achievements-back"),
        achStatSectors: document.getElementById("ach-stat-sectors"),
        achStatCaptures: document.getElementById("ach-stat-captures"),
        achStatBest1: document.getElementById("ach-stat-best1"),
        achStatBest2: document.getElementById("ach-stat-best2"),
        achStatUnlocked: document.getElementById("ach-stat-unlocked"),
        achSectorTimes: document.getElementById("ach-sector-times"),
        achCompletionPct: document.getElementById("ach-completion-pct"),
        achCompletionBar: document.getElementById("ach-completion-bar"),
        achRewardCard: document.getElementById("ach-reward-card"),
        achRewardPrismSlot: document.getElementById("ach-reward-prism-slot"),
        achRewardStatus: document.getElementById("ach-reward-status"),
        achRewardDesc: document.getElementById("ach-reward-desc"),
        achRewardTime: document.getElementById("ach-reward-time"),
        achCrownCard: document.getElementById("ach-crown-card"),
        achCrownSlot: document.getElementById("ach-crown-slot"),
        achCrownStatus: document.getElementById("ach-crown-status"),
        achCrownDesc: document.getElementById("ach-crown-desc"),
        achCrownTime: document.getElementById("ach-crown-time"),
        achRecentWrap: document.getElementById("ach-recent-wrap"),
        achRecentList: document.getElementById("ach-recent-list"),
        achievementsList: document.getElementById("achievements-list"),
        menuAchUnread: document.getElementById("menu-ach-unread"),
        awardInspectorOverlay: document.getElementById("award-inspector-overlay"),
        inspectorRarity: document.getElementById("inspector-rarity"),
        inspectorCategory: document.getElementById("inspector-category"),
        inspectorMedalStage: document.getElementById("inspector-medal-stage"),
        inspectorStatus: document.getElementById("inspector-status"),
        inspectorTitle: document.getElementById("inspector-title"),
        inspectorDesc: document.getElementById("inspector-desc"),
        inspectorCondition: document.getElementById("inspector-condition"),
        inspectorTimestamp: document.getElementById("inspector-timestamp"),
        inspectorProgressLabel: document.getElementById("inspector-progress-label"),
        inspectorProgressBar: document.getElementById("inspector-progress-bar"),
        btnInspectorClose: document.getElementById("btn-inspector-close"),
        btnResetProgress: document.getElementById("btn-reset-progress"),
        resetConfirmBox: document.getElementById("reset-confirm-box"),
        btnResetConfirm: document.getElementById("btn-reset-confirm"),
        btnResetCancel: document.getElementById("btn-reset-cancel"),
        resetStatusMsg: document.getElementById("reset-status-msg"),
        btnAchReset: document.getElementById("btn-ach-reset"),
        achResetConfirmBox: document.getElementById("ach-reset-confirm-box"),
        btnAchResetConfirm: document.getElementById("btn-ach-reset-confirm"),
        btnAchResetCancel: document.getElementById("btn-ach-reset-cancel"),
        achResetStatusMsg: document.getElementById("ach-reset-status-msg"),
        achievementToast: document.getElementById("achievement-toast"),
        achToastMedal: document.getElementById("ach-toast-medal"),
        achToastEyebrow: document.getElementById("ach-toast-eyebrow"),
        achToastRarity: document.getElementById("ach-toast-rarity"),
        achToastTitle: document.getElementById("ach-toast-title"),
        achToastDesc: document.getElementById("ach-toast-desc"),
        btnAchSfxToggle: document.getElementById("btn-ach-sfx-toggle"),
        btnStart: document.getElementById("btn-start"),
        btnLevelSelect: document.getElementById("btn-level-select"),
        levelSelectSummary: document.getElementById("level-select-summary"),
        levelCardsGrid: document.getElementById("level-cards-grid"),
        btnInstructions: document.getElementById("btn-instructions"),
        btnSettings: document.getElementById("btn-settings"),
        btnMenuAudio: document.getElementById("btn-menu-audio"),
        menuAudioLabel: document.getElementById("menu-audio-label"),
        btnMenuFullscreen: document.getElementById("btn-menu-fullscreen"),
        menuFullscreenLabel: document.getElementById("menu-fullscreen-label"),
        btnLevel1: document.getElementById("btn-level-1"),
        btnLevel2: document.getElementById("btn-level-2"),
        btnLevelSelectBack: document.getElementById("btn-level-select-back"),
        btnInstructionsBack: document.getElementById("btn-instructions-back"),
        btnInstructionsStart: document.getElementById("btn-instructions-start"),
        sliderMasterVol: document.getElementById("slider-master-vol"),
        valMasterVol: document.getElementById("val-master-vol"),
        sliderSfxVol: document.getElementById("slider-sfx-vol"),
        valSfxVol: document.getElementById("val-sfx-vol"),
        sliderMusicVol: document.getElementById("slider-music-vol"),
        valMusicVol: document.getElementById("val-music-vol"),
        btnQualityHigh: document.getElementById("btn-quality-high"),
        btnQualityBalanced: document.getElementById("btn-quality-balanced"),
        btnSettingsFullscreen: document.getElementById("btn-settings-fullscreen"),
        btnSettingsBack: document.getElementById("btn-settings-back"),
        btnIntroMenu: document.getElementById("btn-intro-menu"),
        btnIntroBegin: document.getElementById("btn-intro-begin"),
        btnHudAudio: document.getElementById("btn-hud-audio"),
        btnHudPause: document.getElementById("btn-hud-pause"),
        btnResume: document.getElementById("btn-resume"),
        btnRestart: document.getElementById("btn-restart"),
        btnPauseSettings: document.getElementById("btn-pause-settings"),
        btnMainMenu: document.getElementById("btn-main-menu"),
        btnFailRetry: document.getElementById("btn-fail-retry"),
        btnFailRestartFull: document.getElementById("btn-fail-restart-full"),
        btnFailMenu: document.getElementById("btn-fail-menu"),
        victoryEyebrow: document.getElementById("victory-eyebrow"),
        victoryTitle: document.getElementById("victory-title"),
        btnNextLevel: document.getElementById("btn-next-level"),
        btnVictoryReplay: document.getElementById("btn-victory-replay"),
        btnVictoryMenu: document.getElementById("btn-victory-menu"),
        victoryNote: document.getElementById("victory-note"),
        finalTimeLabel: document.getElementById("final-time-label"),
        btnFinalReplayAll: document.getElementById("btn-final-replay-all"),
        btnFinalReplayL2: document.getElementById("btn-final-replay-l2"),
        btnFinalMenu: document.getElementById("btn-final-menu"),
      };

      this.audio = new AudioSystem();
      this.progression = new ProgressionManager();
      this.input = new InputManager(
        this.canvas,
        () => this.audio.unlock(),
        () => this.state === GAME_STATES.PLAYING
      );
      this.environment = new GlacierEnvironment();
      this.particles = new ParticleSystem();
      this.camera = new Camera();
      this.aperture = new ApertureSystem(this.audio);
      this.shadow = new ShadowSystem();
      this.player = new Player(48, 264, this.audio);

      this.currentLevel = 1;
      this.levelConfig = LEVEL_CONFIGS[1];
      this.platforms = [];
      this.cornices = [];
      this.solidPlatforms = [];
      this.beacons = [];
      this.checkpoints = [];
      this.silhouettes = [];
      this.crystalPrisms = [];
      this.crystalObstacles = [];
      this.crystalBlockers = [];
      this.movingPlatforms = [];
      this.windZones = [];
      this.hazards = [];
      this.exitPortal = null;
      this.tutorialSigns = [];
      this.activeCheckpoint = null;
      this.checkpointRespawnAllowed = false;
      this.checkpointRetryCount = 0;
      this._prismDiagCooldown = 0;
      this._achievementQueue = [];
      this._achievementToastTimer = 0;
      this._activeToastItem = null;
      this._inspectorOpen = false;
      this._inspectorReturnFocus = null;
      this._inspectorPausedGame = false;
      this.achSfxEnabled = true;

      this.state = GAME_STATES.HOME;
      this.settingsReturnState = GAME_STATES.MENU;
      this.graphicsQuality = "high";
      this.feedbackTimer = 0;
      this._hudCache = {};
      this.elapsedPlayTime = 0;
      this.ambientTime = 0;
      this.levelBannerTimer = 0;
      this.transitionAlpha = 0;
      this.physicsAccumulator = 0;
      this.interpAlpha = 1;
      this.lastTimestamp = 0;
      this.canvasScaleX = 1;
      this.canvasScaleY = 1;
      this.isPortrait = false;
      this._orientationDismissed = false;
      this._listeners = [];
      this._orientationTimer = null;
      this._destroyed = false;
      this._boundLoop = (ts) => this._loop(ts);

      this._bindUIEvents();
      this._loadSavedSettings();
      this._handleResize();
      this._syncAudioUI();
      this._syncFullscreenUI();
      this._syncProgressionUI();

      const handleViewportChange = () => this._handleResize();
      const handleOrientationChange = () => {
        this._handleResize();
        if (this._orientationTimer !== null) {
          clearTimeout(this._orientationTimer);
        }
        this._orientationTimer = setTimeout(() => {
          this._orientationTimer = null;
          if (!this._destroyed) this._handleResize();
        }, 120);
      };

      this._listen(window, "resize", handleViewportChange);
      this._listen(window, "orientationchange", handleOrientationChange);
      if (window.screen && window.screen.orientation && typeof window.screen.orientation.addEventListener === "function") {
        this._listen(window.screen.orientation, "change", handleOrientationChange);
      }
      if (window.visualViewport && typeof window.visualViewport.addEventListener === "function") {
        this._listen(window.visualViewport, "resize", handleViewportChange);
      }
      this._listen(document, "fullscreenchange", () => {
        this._syncFullscreenUI();
        handleViewportChange();
      });
      this._listen(document, "webkitfullscreenchange", () => {
        this._syncFullscreenUI();
        handleViewportChange();
      });
      if (typeof ResizeObserver === "function" && this.ui.gameShell) {
        this._resizeObserver = new ResizeObserver(handleViewportChange);
        this._resizeObserver.observe(this.ui.gameShell);
      }

      // Prevent unwanted pinch/double-tap browser zoom on mobile during gameplay
      const blockPinchDuringPlay = (ev) => {
        if (this.state === GAME_STATES.PLAYING) {
          ev.preventDefault();
        }
      };
      this._listen(document, "gesturestart", blockPinchDuringPlay, { passive: false });
      this._listen(document, "gesturechange", blockPinchDuringPlay, { passive: false });

      this.loadLevel(1);
      this.setState(GAME_STATES.HOME);
      this._rafId = requestAnimationFrame(this._boundLoop);
    }

    _listen(target, type, handler, opts) {
      if (!target || typeof target.addEventListener !== "function") return;
      target.addEventListener(type, handler, opts);
      this._listeners.push({ target, type, handler, opts });
    }

    destroy() {
      if (this._destroyed) return;
      this._destroyed = true;
      if (this._rafId !== null && typeof cancelAnimationFrame === "function") {
        cancelAnimationFrame(this._rafId);
        this._rafId = null;
      }
      if (this._orientationTimer !== null) {
        clearTimeout(this._orientationTimer);
        this._orientationTimer = null;
      }
      if (this._resizeObserver && typeof this._resizeObserver.disconnect === "function") {
        this._resizeObserver.disconnect();
        this._resizeObserver = null;
      }
      for (const entry of this._listeners) {
        if (entry.target && typeof entry.target.removeEventListener === "function") {
          entry.target.removeEventListener(entry.type, entry.handler, entry.opts);
        }
      }
      this._listeners = [];
      this.input.destroy();
      this.audio.destroy();
    }

    loadLevel(levelId) {
      const cfg = LEVEL_CONFIGS[levelId] || LEVEL_CONFIGS[1];
      this.currentLevel = cfg.id;
      this.levelConfig = cfg;

      this.camera.setWorldWidth(cfg.worldWidth);
      this.camera.setVerticalBounds(
        cfg.cameraMinY !== undefined ? cfg.cameraMinY : -24,
        cfg.cameraMaxY !== undefined ? cfg.cameraMaxY : 12
      );
      this.particles.setWorldWidth(cfg.worldWidth);
      this.aperture.configure(cfg);
      this.player.setSpawn(cfg.spawnX, cfg.spawnY, cfg.worldWidth, cfg.crevasseY || CONFIG.WORLD_HEIGHT + 4);

      this.crystalPrisms = [];
      this.crystalObstacles = [];
      this.crystalBlockers = [];
      this.movingPlatforms = [];
      this.windZones = [];

      if (cfg.id === 1) {
        this._setupLevelOne(cfg);
      } else if (cfg.id === 2) {
        this._setupLevelTwo(cfg);
      } else {
        this._setupConfiguredLevel(cfg);
      }

      this.crystalBlockers = this.crystalObstacles.filter((o) => o.isSolid());
      this.solidPlatforms = [
        ...this.platforms,
        ...this.movingPlatforms,
        ...this.cornices.filter((c) => c.kind === "platform"),
        ...this.crystalBlockers,
      ];

      if (this.ui.touchInteract) {
        this.ui.touchInteract.classList.toggle("hidden", this.crystalPrisms.length === 0);
      }

      this._buildSilhouettePips();
      this.resetRun();
    }

    _setupConfiguredLevel(cfg) {
      const layout = cfg.layout;
      if (!layout) return;

      this.platforms = layout.platforms.map(
        (p) => new Platform(p.x, p.y, p.width, p.height, p.variant || "ice")
      );
      this.movingPlatforms = Array.isArray(layout.movingPlatforms)
        ? layout.movingPlatforms.map((mp) => new MovingPlatform(mp))
        : [];
      this.windZones = Array.isArray(layout.windZones)
        ? layout.windZones.map((wz) => new WindZone(wz))
        : [];
      this.cornices = layout.cornices.map((c) => new SnowCornice(c));
      this.beacons = layout.beacons.map((b) => new CrystalBeacon(b.x, b.y, b.scale || 1));
      this.crystalObstacles = Array.isArray(layout.crystalObstacles)
        ? layout.crystalObstacles.map((o) => new CrystalObstacle(o))
        : [];
      this.crystalPrisms = Array.isArray(layout.crystalPrisms)
        ? layout.crystalPrisms.map((p) => new CrystalPrism(p))
        : [];
      this.silhouettes = layout.silhouettes.map(
        (s) =>
          new SilhouetteTarget(s.id, s.x, s.y, s.lightAngleDeg, cfg.captureDuration, {
            requiresRefraction: Boolean(s.requiresRefraction),
            linkedPrismId: s.linkedPrismId || null,
          })
      );
      this.checkpoints = layout.checkpoints.map(
        (cp) => new CheckpointMarker(cp.id, cp.x, cp.y, cp.label)
      );
      this.exitPortal = new ExitPortal(layout.exitPortal.x, layout.exitPortal.y, {
        requiresPrismSync: Boolean(layout.exitPortal.requiresPrismSync),
        theme: layout.exitPortal.theme || cfg.theme || "ridge",
      });
      this.tutorialSigns = layout.tutorialSigns ? layout.tutorialSigns.slice() : [];
    }

    _buildSilhouettePips() {
      const container = this.ui.hudSilhouettePips;
      if (!container || typeof document.createElement !== "function") return;
      container.textContent = "";
      this._silhouettePipEls = [];
      for (let i = 0; i < this.silhouettes.length; i++) {
        const pip = document.createElement("span");
        pip.className = "hud-pip";
        container.appendChild(pip);
        this._silhouettePipEls.push(pip);
      }
    }

    _setupLevelOne(cfg) {
      this.platforms = [
        new Platform(0, 288, 220, 72, "ice"),
        new Platform(268, 258, 170, 102, "ice"),
        new Platform(480, 232, 220, 128, "ice"),
        new Platform(744, 204, 150, 22, "bridge"),
        new Platform(940, 244, 210, 116, "ice"),
        new Platform(1192, 214, 120, 22, "bridge"),
        new Platform(1352, 188, 248, 172, "ice"),
      ];

      this.cornices = [
        new SnowCornice({ x: 268, y: 258, width: 34, active: false }),
        new SnowCornice({ x: 940, y: 244, width: 38, active: false }),
      ];

      this.beacons = [
        new CrystalBeacon(168, 288, 0.95),
        new CrystalBeacon(356, 258, 0.9),
        new CrystalBeacon(818, 204, 0.85),
        new CrystalBeacon(1252, 214, 0.9),
        new CrystalBeacon(1412, 188, 1.1),
      ];

      this.silhouettes = [
        new SilhouetteTarget(1, 610, 232, -55, cfg.captureDuration),
        new SilhouetteTarget(2, 1054, 244, -125, cfg.captureDuration),
      ];

      this.checkpoints = [
        new CheckpointMarker(1, 648, 232, "RIDGE RELAY"),
        new CheckpointMarker(2, 1094, 244, "BRIDGE APPROACH"),
      ];

      this.exitPortal = new ExitPortal(1496, 188);

      this.tutorialSigns = [
        { x: 118, y: 175, line1: "01 // MOVEMENT", line2: "A/D or ARROWS to Move • SPACE to Jump" },
        { x: 585, y: 132, line1: "02 // APERTURE CAPTURE", line2: "Q/E or MOUSE to Align • F or HOLD CLICK to Expose" },
        { x: 1030, y: 145, line1: "03 // DELAYED SHADOW", line2: "Shadow mirrors you 3.0s behind • Stay ahead!" },
        { x: 1475, y: 108, line1: "04 // EXIT APERTURE", line2: "Capture all sector silhouettes to unlock portal" },
      ];
    }

    _setupLevelTwo(cfg) {
      this.platforms = [
        new Platform(0, 288, 185, 72, "ice"),
        new Platform(235, 262, 86, 18, "bridge"),
        new Platform(372, 236, 175, 124, "ice"),
        new Platform(760, 244, 150, 116, "ice"),
        new Platform(960, 218, 76, 18, "bridge"),
        new Platform(1086, 252, 190, 108, "ice"),
        new Platform(1462, 204, 134, 20, "bridge"),
        new Platform(1638, 230, 220, 130, "ice"),
        new Platform(1900, 202, 76, 18, "bridge"),
        new Platform(2020, 180, 380, 180, "ice"),
      ];

      this.cornices = [
        new SnowCornice({
          x: 256, y: 104, width: 42, height: 13, active: true, kind: "overhead",
          moveRange: 26, moveSpeed: 1.25, phaseOffset: 0.2, cycleDuration: 2.3, warningDuration: 1.25, reformDuration: 1.5,
        }),
        new SnowCornice({
          x: 432, y: 86, width: 46, height: 14, active: true, kind: "overhead",
          moveRange: 34, moveSpeed: 1.4, phaseOffset: 1.1, cycleDuration: 2.1, warningDuration: 1.15, reformDuration: 1.5,
        }),
        new SnowCornice({
          x: 598, y: 214, width: 78, height: 16, active: true, kind: "platform",
          moveRange: 24, moveSpeed: 1.2, phaseOffset: 0.0, cycleDuration: 0, warningDuration: 1.05, reformDuration: 1.9,
        }),
        new SnowCornice({
          x: 805, y: 92, width: 46, height: 14, active: true, kind: "overhead",
          moveRange: 36, moveSpeed: 1.55, phaseOffset: 0.7, cycleDuration: 1.9, warningDuration: 1.0, reformDuration: 1.4,
        }),
        new SnowCornice({
          x: 1152, y: 96, width: 48, height: 14, active: true, kind: "overhead",
          moveRange: 38, moveSpeed: 1.65, phaseOffset: 2.0, cycleDuration: 1.75, warningDuration: 0.95, reformDuration: 1.35,
        }),
        new SnowCornice({
          x: 1326, y: 224, width: 74, height: 16, active: true, kind: "platform",
          moveRange: 24, moveSpeed: 1.35, phaseOffset: 1.4, cycleDuration: 0, warningDuration: 0.9, reformDuration: 1.9,
        }),
        new SnowCornice({
          x: 1715, y: 82, width: 52, height: 14, active: true, kind: "overhead",
          moveRange: 44, moveSpeed: 1.85, phaseOffset: 0.5, cycleDuration: 1.55, warningDuration: 0.85, reformDuration: 1.3,
        }),
        new SnowCornice({
          x: 1918, y: 72, width: 40, height: 13, active: true, kind: "overhead",
          moveRange: 24, moveSpeed: 1.95, phaseOffset: 1.7, cycleDuration: 1.45, warningDuration: 0.85, reformDuration: 1.25,
        }),
      ];

      this.beacons = [
        new CrystalBeacon(142, 288, 0.95),
        new CrystalBeacon(402, 236, 0.95),
        new CrystalBeacon(845, 244, 0.9),
        new CrystalBeacon(1122, 252, 0.95),
        new CrystalBeacon(1528, 204, 0.85),
        new CrystalBeacon(1820, 230, 1.0),
        new CrystalBeacon(2120, 180, 1.2),
      ];

      this.silhouettes = [
        new SilhouetteTarget(1, 472, 236, -42, cfg.captureDuration),
        new SilhouetteTarget(2, 1188, 252, -138, cfg.captureDuration),
        new SilhouetteTarget(3, 1756, 230, -72, cfg.captureDuration),
      ];

      this.checkpoints = [
        new CheckpointMarker(1, 506, 236, "SECTOR ALPHA"),
        new CheckpointMarker(2, 1228, 252, "ICEFIELD CENTRAL"),
        new CheckpointMarker(3, 1808, 230, "SUMMIT GATE"),
      ];

      this.exitPortal = new ExitPortal(2280, 180);

      this.tutorialSigns = [
        { x: 96, y: 175, line1: "SECTOR 02 // ALPINE ICEFIELD", line2: "Watch moving cornices & narrow ice bridges" },
        { x: 636, y: 126, line1: "UNSTABLE CORNICE BRIDGE", line2: "Moving ledges crack & drop after stepping on them" },
        { x: 1755, y: 120, line1: "PRECISION IRIS (±9°)", line2: "Tighter exposure budget (4.8s) • Capture all 3!" },
      ];
    }

    _bindUIEvents() {
      let lastUiActionAt = -1000;
      const unlockAnd = (fn, { debounceMs = 160, blurOnClick = true } = {}) => (event) => {
        if (debounceMs > 0) {
          const now = performance.now();
          if (now - lastUiActionAt < debounceMs) return;
          lastUiActionAt = now;
        }
        this.audio.unlock();
        if (event && event.currentTarget !== this.ui.btnMute) {
          this.audio.playUiClick();
        }
        if (
          blurOnClick &&
          event &&
          event.currentTarget instanceof HTMLElement &&
          (event.detail > 0 || this.state === GAME_STATES.PLAYING)
        ) {
          event.currentTarget.blur();
        }
        fn();
      };

      // Page 01 Profile Homepage & Back-to-Home Navigation (preserves saved state & audio)
      if (this.ui.btnPlayNow) {
        this._listen(this.ui.btnPlayNow, "click", unlockAnd(() => {
          if (this.state !== GAME_STATES.HOME) return;
          this.transitionAlpha = 0.45;
          this._syncProgressionUI();
          this.setState(GAME_STATES.MENU);
        }));
      }
      if (this.ui.btnBackHome) {
        this._listen(this.ui.btnBackHome, "click", unlockAnd(() => {
          if (this.state !== GAME_STATES.MENU) return;
          this.transitionAlpha = 0.45;
          this._syncProgressionUI();
          this.setState(GAME_STATES.HOME);
        }));
      }

      // Main Menu & Level Select
      this._listen(this.ui.btnStart, "click", unlockAnd(() => this.showLevelIntro(1)));
      this._listen(this.ui.btnLevelSelect, "click", unlockAnd(() => this.setState(GAME_STATES.LEVEL_SELECT)));
      if (this.ui.btnAchievements) {
        this._listen(this.ui.btnAchievements, "click", unlockAnd(() => {
          if (this.ui.achResetConfirmBox) this.ui.achResetConfirmBox.classList.add("hidden");
          if (this.ui.achResetStatusMsg) this.ui.achResetStatusMsg.classList.add("hidden");
          this.setState(GAME_STATES.ACHIEVEMENTS);
          this._syncProgressionUI();
        }));
      }
      if (this.ui.btnAchievementsBack) {
        this._listen(this.ui.btnAchievementsBack, "click", unlockAnd(() => {
          this.progression.markAllSeen();
          this._syncProgressionUI();
          this.setState(GAME_STATES.MENU);
        }));
      }
      if (this.ui.achRewardCard) {
        this._listen(this.ui.achRewardCard, "click", unlockAnd(() => {
          this.openAwardInspector(AURORA_PRISM_META, this.ui.achRewardCard);
        }));
      }
      if (this.ui.achCrownCard) {
        this._listen(this.ui.achCrownCard, "click", unlockAnd(() => {
          this.openAwardInspector(FIVE_HORIZON_META, this.ui.achCrownCard);
        }));
      }
      if (this.ui.achievementToast) {
        this._listen(this.ui.achievementToast, "click", unlockAnd(() => {
          if (!this._activeToastItem) return;
          const item = this._activeToastItem;
          this._achievementToastTimer = 0;
          this._showNextAchievementToast();
          if (this.state === GAME_STATES.PLAYING) {
            this._inspectorPausedGame = true;
            this.setState(GAME_STATES.PAUSED);
          } else {
            this._inspectorPausedGame = false;
          }
          this.openAwardInspector(item, this.ui.btnAchievements || this.ui.btnResume);
        }, { debounceMs: 0 }));
      }
      if (this.ui.btnInspectorClose) {
        this._listen(this.ui.btnInspectorClose, "click", unlockAnd(() => this.closeAwardInspector(), { debounceMs: 0 }));
      }
      if (this.ui.btnAchSfxToggle) {
        this._listen(this.ui.btnAchSfxToggle, "click", unlockAnd(() => {
          this.achSfxEnabled = !this.achSfxEnabled;
          this._syncAchSfxUI();
          this._saveSettings();
        }, { debounceMs: 0 }));
      }
      for (const lvlId of LEVEL_IDS) {
        const cardBtn = document.getElementById(`btn-level-${lvlId}`);
        if (cardBtn) {
          this._listen(cardBtn, "click", unlockAnd(() => this.showLevelIntro(lvlId)));
        }
      }
      this._listen(this.ui.btnLevelSelectBack, "click", unlockAnd(() => this.setState(GAME_STATES.MENU)));

      // Instructions / How To Play
      this._listen(this.ui.btnInstructions, "click", unlockAnd(() => this.setState(GAME_STATES.INSTRUCTIONS)));
      this._listen(this.ui.btnInstructionsBack, "click", unlockAnd(() => this.setState(GAME_STATES.MENU)));
      this._listen(this.ui.btnInstructionsStart, "click", unlockAnd(() => this.showLevelIntro(1)));

      // Settings & Audio Controls
      this._listen(this.ui.btnSettings, "click", unlockAnd(() => this.openSettings(GAME_STATES.MENU)));
      this._listen(this.ui.btnPauseSettings, "click", unlockAnd(() => this.openSettings(GAME_STATES.PAUSED)));
      this._listen(this.ui.btnSettingsBack, "click", unlockAnd(() => this.setState(this.settingsReturnState)));

      this._listen(this.ui.sliderMasterVol, "input", () => {
        this.audio.unlock();
        const pct = Number(this.ui.sliderMasterVol.value);
        this.ui.valMasterVol.textContent = `${pct}%`;
        this.audio.setMasterVolume(pct / 100);
        this._saveSettings();
      });
      this._listen(this.ui.sliderSfxVol, "input", () => {
        this.audio.unlock();
        const pct = Number(this.ui.sliderSfxVol.value);
        this.ui.valSfxVol.textContent = `${pct}%`;
        this.audio.setSfxVolume(pct / 100);
        this._saveSettings();
      });
      this._listen(this.ui.sliderMusicVol, "input", () => {
        this.audio.unlock();
        const pct = Number(this.ui.sliderMusicVol.value);
        this.ui.valMusicVol.textContent = `${pct}%`;
        this.audio.setMusicVolume(pct / 100);
        this._saveSettings();
      });

      this._listen(this.ui.btnQualityHigh, "click", unlockAnd(() => this._setGraphicsQuality("high", true), { debounceMs: 0 }));
      this._listen(this.ui.btnQualityBalanced, "click", unlockAnd(() => this._setGraphicsQuality("balanced", true), { debounceMs: 0 }));

      // Audio & Fullscreen quick toggles
      this._listen(this.ui.btnHudAudio, "click", unlockAnd(() => {
        this._toggleMuteUI();
        if (this.ui.btnHudAudio instanceof HTMLElement) this.ui.btnHudAudio.blur();
      }, { debounceMs: 0 }));
      this._listen(this.ui.btnMenuAudio, "click", unlockAnd(() => this._toggleMuteUI(), { debounceMs: 0 }));
      this._listen(this.ui.btnMenuFullscreen, "click", unlockAnd(() => this._toggleFullscreen()));
      this._listen(this.ui.btnSettingsFullscreen, "click", unlockAnd(() => this._toggleFullscreen()));

      if (this.ui.btnResetProgress) {
        this._listen(this.ui.btnResetProgress, "click", unlockAnd(() => {
          if (this.ui.resetStatusMsg) this.ui.resetStatusMsg.classList.add("hidden");
          if (this.ui.resetConfirmBox) {
            this.ui.resetConfirmBox.classList.remove("hidden");
            if (this.ui.btnResetCancel && typeof this.ui.btnResetCancel.focus === "function") {
              this.ui.btnResetCancel.focus();
            }
          }
        }, { debounceMs: 0, blurOnClick: false }));
      }
      if (this.ui.btnResetCancel) {
        this._listen(this.ui.btnResetCancel, "click", unlockAnd(() => {
          if (this.ui.resetConfirmBox) this.ui.resetConfirmBox.classList.add("hidden");
          if (this.ui.btnResetProgress && typeof this.ui.btnResetProgress.focus === "function") {
            this.ui.btnResetProgress.focus();
          }
        }, { debounceMs: 0, blurOnClick: false }));
      }
      if (this.ui.btnResetConfirm) {
        this._listen(this.ui.btnResetConfirm, "click", unlockAnd(() => {
          this._performProgressReset("settings");
        }, { debounceMs: 0, blurOnClick: false }));
      }
      if (this.ui.btnAchReset) {
        this._listen(this.ui.btnAchReset, "click", unlockAnd(() => {
          if (this.ui.achResetStatusMsg) this.ui.achResetStatusMsg.classList.add("hidden");
          if (this.ui.achResetConfirmBox) {
            this.ui.achResetConfirmBox.classList.remove("hidden");
            if (this.ui.btnAchResetCancel && typeof this.ui.btnAchResetCancel.focus === "function") {
              this.ui.btnAchResetCancel.focus();
            }
          }
        }, { debounceMs: 0, blurOnClick: false }));
      }
      if (this.ui.btnAchResetCancel) {
        this._listen(this.ui.btnAchResetCancel, "click", unlockAnd(() => {
          if (this.ui.achResetConfirmBox) this.ui.achResetConfirmBox.classList.add("hidden");
          if (this.ui.btnAchReset && typeof this.ui.btnAchReset.focus === "function") {
            this.ui.btnAchReset.focus();
          }
        }, { debounceMs: 0, blurOnClick: false }));
      }
      if (this.ui.btnAchResetConfirm) {
        this._listen(this.ui.btnAchResetConfirm, "click", unlockAnd(() => {
          this._performProgressReset("archive");
        }, { debounceMs: 0, blurOnClick: false }));
      }

      // Level Intro, Pause, Fail, Victory
      this._listen(this.ui.btnIntroMenu, "click", unlockAnd(() => this.returnToMenu()));
      this._listen(this.ui.btnIntroBegin, "click", unlockAnd(() => this.beginLoadedLevel()));

      this._listen(this.ui.btnHudPause, "click", unlockAnd(() => {
        if (this.ui.btnHudPause instanceof HTMLElement) this.ui.btnHudPause.blur();
        if (this.state === GAME_STATES.PLAYING) {
          this.setState(GAME_STATES.PAUSED);
        }
      }));
      this._listen(this.ui.btnResume, "click", unlockAnd(() => {
        if (this.state === GAME_STATES.PAUSED) {
          this.setState(GAME_STATES.PLAYING);
        }
      }));

      this._listen(this.ui.btnRestart, "click", unlockAnd(() => this.restartCurrentLevel()));
      this._listen(this.ui.btnMainMenu, "click", unlockAnd(() => this.returnToMenu()));
      this._listen(this.ui.btnFailRetry, "click", unlockAnd(() => {
        if (this.checkpointRespawnAllowed && this.activeCheckpoint) {
          this.retryFromCheckpoint();
        } else {
          this.restartCurrentLevel();
        }
      }));
      if (this.ui.btnFailRestartFull) {
        this._listen(this.ui.btnFailRestartFull, "click", unlockAnd(() => this.restartCurrentLevel()));
      }
      this._listen(this.ui.btnFailMenu, "click", unlockAnd(() => this.returnToMenu()));
      this._listen(
        this.ui.btnNextLevel,
        "click",
        unlockAnd(() => this.showLevelIntro(Math.min(TOTAL_LEVELS, this.currentLevel + 1)))
      );
      this._listen(this.ui.btnVictoryReplay, "click", unlockAnd(() => this.restartCurrentLevel()));
      this._listen(this.ui.btnVictoryMenu, "click", unlockAnd(() => this.returnToMenu()));
      this._listen(this.ui.btnFinalReplayAll, "click", unlockAnd(() => this.showLevelIntro(1)));
      this._listen(this.ui.btnFinalReplayL2, "click", unlockAnd(() => this.showLevelIntro(TOTAL_LEVELS)));
      if (this.ui.btnFinalMenu) {
        this._listen(this.ui.btnFinalMenu, "click", unlockAnd(() => this.returnToMenu()));
      }
      if (this.ui.btnDismissOrientation) {
        this._listen(this.ui.btnDismissOrientation, "click", unlockAnd(() => {
          this._orientationDismissed = true;
          this._handleResize();
        }, { debounceMs: 0 }));
      }

      // Multi-touch pointer controls binding (tracks per-pointerId to avoid stuck buttons or mouse ghosts)
      const activeTouchPointers = new Map();
      const touchButtons = {
        left: this.ui.touchLeft,
        right: this.ui.touchRight,
        jump: this.ui.touchJump,
        rotCcw: this.ui.touchRotCcw,
        rotCw: this.ui.touchRotCw,
        expose: this.ui.touchExpose,
        interact: this.ui.touchInteract,
      };
      this._touchButtons = touchButtons;

      const recomputeTouchAction = (action, isTouchOrigin = true) => {
        let held = false;
        for (const a of activeTouchPointers.values()) {
          if (a === action) {
            held = true;
            break;
          }
        }
        const btn = touchButtons[action];
        if (btn) btn.classList.toggle("is-active", held);
        this.input.setTouchControl(action, held, isTouchOrigin);
      };

      const releasePointer = (pointerId) => {
        if (!activeTouchPointers.has(pointerId)) return;
        const action = activeTouchPointers.get(pointerId);
        activeTouchPointers.delete(pointerId);
        recomputeTouchAction(action, false);
      };

      const clearAllTouchPointers = () => {
        if (activeTouchPointers.size === 0) return;
        activeTouchPointers.clear();
        for (const [action, btn] of Object.entries(touchButtons)) {
          if (btn) btn.classList.remove("is-active");
          this.input.setTouchControl(action, false, false);
        }
      };

      if (this.input.touchDetected && this.ui.gameShell) {
        this.ui.gameShell.classList.add("touch-enabled");
      }

      const revealTouchUI = () => {
        if (this.ui.gameShell && !this.ui.gameShell.classList.contains("touch-enabled")) {
          this.ui.gameShell.classList.add("touch-enabled");
        }
      };

      if (this.ui.touchControls) {
        const stopTouchGesture = (ev) => {
          ev.preventDefault();
          revealTouchUI();
        };
        this._listen(this.ui.touchControls, "touchstart", stopTouchGesture, { passive: false });
        this._listen(this.ui.touchControls, "touchmove", stopTouchGesture, { passive: false });
        this._listen(this.ui.touchControls, "contextmenu", (ev) => ev.preventDefault());
      }

      const bindTouchHold = (el, action) => {
        if (!el) return;
        this._listen(el, "pointerdown", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          this.audio.unlock();
          const isTouch = ev.pointerType !== "mouse";
          if (ev.pointerType === "touch" || ev.pointerType === "pen") {
            revealTouchUI();
          }
          const pid = ev.pointerId !== undefined ? ev.pointerId : "primary";
          activeTouchPointers.set(pid, action);
          if (typeof el.setPointerCapture === "function" && ev.pointerId !== undefined) {
            try {
              el.setPointerCapture(ev.pointerId);
            } catch (_err) {
              // Ignore synthetic pointer events without active capture
            }
          }
          recomputeTouchAction(action, isTouch);
        });

        const endPointer = (ev) => {
          if (ev) {
            ev.preventDefault();
            ev.stopPropagation();
          }
          const pid = ev && ev.pointerId !== undefined ? ev.pointerId : "primary";
          releasePointer(pid);
        };

        this._listen(el, "pointerup", endPointer);
        this._listen(el, "pointercancel", endPointer);
        this._listen(el, "lostpointercapture", endPointer);
      };

      this._listen(window, "pointerup", (ev) => {
        if (ev && ev.pointerId !== undefined) releasePointer(ev.pointerId);
      });
      this._listen(window, "pointercancel", (ev) => {
        if (ev && ev.pointerId !== undefined) releasePointer(ev.pointerId);
        else clearAllTouchPointers();
      });
      this._listen(window, "blur", clearAllTouchPointers);
      this._listen(document, "visibilitychange", () => {
        if (document.hidden) clearAllTouchPointers();
        this.audio.onAppVisibilityChange(document.hidden);
      });
      this._listen(window, "focus", () => this.audio.resumeIfNeeded());
      this._listen(window, "pageshow", () => this.audio.resumeIfNeeded());
      this._clearAllTouchPointers = clearAllTouchPointers;

      bindTouchHold(this.ui.touchLeft, "left");
      bindTouchHold(this.ui.touchRight, "right");
      bindTouchHold(this.ui.touchJump, "jump");
      bindTouchHold(this.ui.touchRotCcw, "rotCcw");
      bindTouchHold(this.ui.touchRotCw, "rotCw");
      bindTouchHold(this.ui.touchExpose, "expose");
      bindTouchHold(this.ui.touchInteract, "interact");
    }

    _performProgressReset(source = "settings") {
      this.progression.reset();
      this._achievementQueue = [];
      this._achievementToastTimer = 0;
      this._activeToastItem = null;
      this.closeAwardInspector();
      if (this.ui.achievementToast) {
        this.ui.achievementToast.classList.add("hidden");
        this.ui.achievementToast.classList.remove("is-legendary");
        this.ui.achievementToast.setAttribute("aria-hidden", "true");
      }
      if (this.ui.resetConfirmBox) this.ui.resetConfirmBox.classList.add("hidden");
      if (this.ui.achResetConfirmBox) this.ui.achResetConfirmBox.classList.add("hidden");

      const statusText = "All saved records, achievements & Aurora Prism Core reward cleared.";
      if (source === "archive") {
        if (this.ui.achResetStatusMsg) {
          this.ui.achResetStatusMsg.textContent = statusText;
          this.ui.achResetStatusMsg.classList.remove("hidden");
        }
        if (this.ui.btnAchReset && typeof this.ui.btnAchReset.focus === "function") {
          this.ui.btnAchReset.focus();
        }
      } else {
        if (this.ui.resetStatusMsg) {
          this.ui.resetStatusMsg.textContent = statusText;
          this.ui.resetStatusMsg.classList.remove("hidden");
        }
        if (this.ui.btnResetProgress && typeof this.ui.btnResetProgress.focus === "function") {
          this.ui.btnResetProgress.focus();
        }
      }
      this._syncProgressionUI();
    }

    openSettings(returnState) {
      this.settingsReturnState = returnState;
      if (this.ui.resetConfirmBox) this.ui.resetConfirmBox.classList.add("hidden");
      if (this.ui.resetStatusMsg) this.ui.resetStatusMsg.classList.add("hidden");
      this.setState(GAME_STATES.SETTINGS);
    }

    _syncProgressionUI() {
      const d = this.progression.data;
      const clearedCount = this.progression.getCompletedSectorCount();
      const achCount = this.progression.getUnlockedAchievementCount();
      const totalAch = ACHIEVEMENTS_CATALOG.length;

      if (this.ui.menuProgSectors) {
        this.ui.menuProgSectors.textContent = `SECTORS: ${clearedCount}/${TOTAL_LEVELS}`;
      }
      if (this.ui.menuProgCaptures) {
        this.ui.menuProgCaptures.textContent = `CAPTURES: ${d.totalSilhouettesCaptured}`;
      }
      if (this.ui.menuProgBadges) {
        this.ui.menuProgBadges.textContent = `BADGES: ${achCount}/${totalAch}`;
      }
      if (this.ui.menuRewardBadge) {
        this.ui.menuRewardBadge.classList.toggle("hidden", !d.rewardUnlocked);
      }

      const fmtBest = (lvl) =>
        d.bestTimes[lvl] !== null ? this._formatTime(d.bestTimes[lvl]) : "--:--.-";

      for (const id of LEVEL_IDS) {
        const recordEl = document.getElementById(`lvl${id}-record`);
        const cardEl = document.getElementById(`btn-level-${id}`);
        const done = Boolean(d.completedLevels[id]);
        const clears = d.completionsCount[id] || 0;
        if (recordEl) {
          recordEl.textContent = done
            ? `CLEARED • BEST ${fmtBest(id)} • ${clears}x`
            : `UNCOMPLETED • BEST --:--.-`;
          recordEl.classList.toggle("is-cleared", done);
        }
        if (cardEl) {
          cardEl.classList.toggle("is-completed", done);
        }
      }
      if (this.ui.levelSelectSummary) {
        this.ui.levelSelectSummary.textContent = `${clearedCount} / ${TOTAL_LEVELS} SECTORS CLEARED`;
      }

      if (this.ui.achStatSectors) this.ui.achStatSectors.textContent = `${clearedCount} / ${TOTAL_LEVELS}`;
      if (this.ui.achStatCaptures) this.ui.achStatCaptures.textContent = String(d.totalSilhouettesCaptured);
      if (this.ui.achStatBest1) this.ui.achStatBest1.textContent = fmtBest(1);
      if (this.ui.achStatBest2) this.ui.achStatBest2.textContent = fmtBest(2);
      if (this.ui.achStatUnlocked) this.ui.achStatUnlocked.textContent = `${achCount} / ${totalAch}`;

      if (this.ui.achSectorTimes && typeof document.createElement === "function") {
        this.ui.achSectorTimes.textContent = "";
        for (const id of LEVEL_IDS) {
          const done = Boolean(d.completedLevels[id]);
          const chip = document.createElement("span");
          chip.className = `sector-time-chip${done ? " is-cleared" : ""}`;
          chip.textContent = done ? `S0${id}: ${fmtBest(id)}` : `S0${id}: --:--.-`;
          this.ui.achSectorTimes.appendChild(chip);
        }
      }

      const pct = this.progression.getCompletionPercentage();
      if (this.ui.achCompletionPct) this.ui.achCompletionPct.textContent = `${pct}%`;
      if (this.ui.achCompletionBar) {
        this.ui.achCompletionBar.style.width = `${pct}%`;
        if (typeof this.ui.achCompletionBar.setAttribute === "function") {
          this.ui.achCompletionBar.setAttribute("aria-valuenow", String(pct));
        }
      }

      if (this.ui.homeStatLevels) {
        this.ui.homeStatLevels.textContent = `${TOTAL_LEVELS} SECTORS (01–0${TOTAL_LEVELS})`;
      }
      if (this.ui.homeStatCleared) {
        this.ui.homeStatCleared.textContent = `${clearedCount} / ${TOTAL_LEVELS}`;
      }
      if (this.ui.homeStatCaptures) {
        this.ui.homeStatCaptures.textContent = String(d.totalSilhouettesCaptured);
      }
      if (this.ui.homeStatAchievements) {
        this.ui.homeStatAchievements.textContent = `${achCount} / ${totalAch}`;
      }
      if (this.ui.homeStatAchBar) {
        this.ui.homeStatAchBar.style.width = `${pct}%`;
        if (typeof this.ui.homeStatAchBar.setAttribute === "function") {
          this.ui.homeStatAchBar.setAttribute("aria-valuenow", String(pct));
        }
      }
      if (this.ui.homeStatRewards) {
        this.ui.homeStatRewards.textContent = d.crownMasterUnlocked
          ? "PRISM CORE + HORIZON CROWN"
          : d.rewardUnlocked
            ? "AURORA PRISM CORE"
            : "LOCKED";
      }

      const unread = this.progression.getUnreadCount();
      if (this.ui.menuAchUnread) {
        this.ui.menuAchUnread.classList.toggle("hidden", unread === 0);
      }

      if (this.ui.achRewardCard) {
        this.ui.achRewardCard.classList.toggle("is-unlocked", d.rewardUnlocked);
      }
      if (this.ui.achRewardPrismSlot) {
        this.ui.achRewardPrismSlot.innerHTML = getAwardSvgMarkup("aurora_prism", d.rewardUnlocked);
      }
      if (this.ui.achRewardStatus) {
        this.ui.achRewardStatus.textContent = d.rewardUnlocked ? "UNLOCKED" : "LOCKED";
        this.ui.achRewardStatus.classList.toggle("badge-cyan", d.rewardUnlocked);
      }
      if (this.ui.achRewardDesc) {
        this.ui.achRewardDesc.textContent = d.rewardUnlocked
          ? "Aurora Prism Core active! Your iris emits an aurora cosmic halo across all sectors."
          : "Complete Sectors 01 & 02 to unlock the cosmetic Aurora Prism halo on your iris.";
      }
      if (this.ui.achRewardTime) {
        const dualCount = (d.completedLevels[1] ? 1 : 0) + (d.completedLevels[2] ? 1 : 0);
        this.ui.achRewardTime.textContent = d.rewardUnlocked && d.rewardUnlockedAt
          ? `Unlocked ${this._formatAwardDate(d.rewardUnlockedAt)} • Tap to inspect artifact`
          : `Progress: ${dualCount} / 2 core sectors cleared • Tap to inspect`;
      }

      if (this.ui.achCrownCard) {
        this.ui.achCrownCard.classList.toggle("is-unlocked", Boolean(d.crownMasterUnlocked));
      }
      if (this.ui.achCrownSlot) {
        this.ui.achCrownSlot.innerHTML = getAwardSvgMarkup("five_horizon_crown", Boolean(d.crownMasterUnlocked));
      }
      if (this.ui.achCrownStatus) {
        this.ui.achCrownStatus.textContent = d.crownMasterUnlocked ? "UNLOCKED" : "LOCKED";
        this.ui.achCrownStatus.classList.toggle("badge-emerald", Boolean(d.crownMasterUnlocked));
      }
      if (this.ui.achCrownDesc) {
        this.ui.achCrownDesc.textContent = d.crownMasterUnlocked
          ? "Five Horizon Crown earned! A golden-emerald zenith halo shines around your iris."
          : `Verify completion of all ${TOTAL_LEVELS} sectors (01–05) to earn the ultimate zenith aura.`;
      }
      if (this.ui.achCrownTime) {
        this.ui.achCrownTime.textContent = d.crownMasterUnlocked && d.crownMasterUnlockedAt
          ? `Unlocked ${this._formatAwardDate(d.crownMasterUnlockedAt)} • Tap to inspect reward`
          : `Progress: ${clearedCount} / ${TOTAL_LEVELS} sectors cleared • Tap to inspect`;
      }

      if (this.ui.finalRewardBanner) {
        this.ui.finalRewardBanner.classList.toggle("hidden", !(d.crownMasterUnlocked || d.rewardUnlocked));
      }

      this._renderRecentUnlocks();
      this._renderAchievementsList();
    }

    _formatAwardDate(ts) {
      if (!ts || typeof ts !== "number" || !Number.isFinite(ts)) return "Not yet earned";
      try {
        return new Date(ts).toLocaleString(undefined, {
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });
      } catch (_err) {
        return new Date(ts).toISOString().slice(0, 16).replace("T", " ");
      }
    }

    _renderRecentUnlocks() {
      const wrap = this.ui.achRecentWrap;
      const list = this.ui.achRecentList;
      if (!wrap || !list || typeof document.createElement !== "function") return;
      const recent = this.progression.data.recentUnlocks || [];
      if (recent.length === 0) {
        wrap.classList.add("hidden");
        list.textContent = "";
        return;
      }
      wrap.classList.remove("hidden");
      list.textContent = "";
      for (const entry of recent) {
        const meta = ACHIEVEMENTS_CATALOG.find((a) => a.id === entry.id);
        if (!meta) continue;
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "recent-chip";
        const iconSpan = document.createElement("span");
        iconSpan.className = "recent-chip-svg";
        iconSpan.setAttribute("aria-hidden", "true");
        iconSpan.innerHTML = getAwardSvgMarkup(meta.id, true);
        const label = document.createElement("span");
        label.textContent = meta.title;
        chip.appendChild(iconSpan);
        chip.appendChild(label);
        chip.addEventListener("click", () => this.openAwardInspector(meta, chip));
        list.appendChild(chip);
      }
    }

    _renderAchievementsList() {
      const listEl = this.ui.achievementsList;
      if (!listEl || typeof document.createElement !== "function") return;
      listEl.textContent = "";
      const unlocked = this.progression.data.achievements;
      const seen = this.progression.data.seenAchievements || {};

      for (const ach of ACHIEVEMENTS_CATALOG) {
        const isUnlocked = Boolean(unlocked[ach.id]);
        const isNew = isUnlocked && !seen[ach.id];
        const rarityLower = (ach.rarity || "COMMON").toLowerCase();
        const prog = getAchievementProgress(ach.id, this.progression.data);

        const card = document.createElement("button");
        card.type = "button";
        card.className = `ach-card rarity-${rarityLower}${isUnlocked ? " is-unlocked" : ""}`;
        card.setAttribute("aria-label", `${ach.title} (${ach.rarity}, ${isUnlocked ? "Unlocked" : "Locked"})`);

        const icon = document.createElement("span");
        icon.className = "ach-medal-slot";
        icon.setAttribute("aria-hidden", "true");
        icon.innerHTML = getAwardSvgMarkup(ach.id, isUnlocked);

        const info = document.createElement("span");
        info.className = "ach-info";

        const titleRow = document.createElement("span");
        titleRow.className = "ach-title-row";

        const title = document.createElement("span");
        title.className = "ach-title";
        title.textContent = isUnlocked ? `${ach.title} ✓` : ach.title;
        titleRow.appendChild(title);

        if (isNew) {
          const newBadge = document.createElement("span");
          newBadge.className = "ach-new-pip";
          newBadge.textContent = "NEW";
          titleRow.appendChild(newBadge);
        } else {
          const rPill = document.createElement("span");
          rPill.className = `rarity-pill rarity-${rarityLower}`;
          rPill.textContent = ach.rarity || "COMMON";
          titleRow.appendChild(rPill);
        }

        const desc = document.createElement("span");
        desc.className = "ach-desc";
        desc.textContent = ach.desc;

        const progWrap = document.createElement("span");
        progWrap.className = "ach-card-progress";
        const track = document.createElement("span");
        track.className = "ach-mini-track";
        const fill = document.createElement("span");
        fill.className = "ach-mini-fill";
        fill.style.width = `${Math.max(0, Math.min(100, prog.pct))}%`;
        track.appendChild(fill);
        const progLabel = document.createElement("span");
        progLabel.className = "ach-mini-label";
        progLabel.textContent = prog.label;
        progWrap.appendChild(track);
        progWrap.appendChild(progLabel);

        info.appendChild(titleRow);
        info.appendChild(desc);
        info.appendChild(progWrap);
        card.appendChild(icon);
        card.appendChild(info);
        card.addEventListener("click", () => {
          if (isUnlocked && !this.progression.data.seenAchievements[ach.id]) {
            this.progression.data.seenAchievements[ach.id] = true;
            this.progression.save();
          }
          this.openAwardInspector(ach, card);
          this._syncProgressionUI();
        });
        listEl.appendChild(card);
      }
    }

    openAwardInspector(meta, returnFocusEl = null) {
      if (!meta || !this.ui.awardInspectorOverlay) return;
      const isPrismSpecial = meta.id === "aurora_prism";
      const isCrownSpecial = meta.id === "five_horizon_crown";
      const isSpecial = isPrismSpecial || isCrownSpecial;
      const d = this.progression.data;
      const isUnlocked = isPrismSpecial
        ? Boolean(d.rewardUnlocked)
        : isCrownSpecial
          ? Boolean(d.crownMasterUnlocked)
          : Boolean(d.achievements[meta.id]);
      const earnedTs = isPrismSpecial
        ? d.rewardUnlockedAt
        : isCrownSpecial
          ? d.crownMasterUnlockedAt
          : d.achievements[meta.id];
      const prog = getAchievementProgress(meta.id, d);
      const rarity = meta.rarity || "COMMON";
      const rarityLower = rarity.toLowerCase();

      if (!isSpecial && isUnlocked && !d.seenAchievements[meta.id]) {
        d.seenAchievements[meta.id] = true;
        this.progression.save();
      }

      if (this.ui.inspectorRarity) {
        this.ui.inspectorRarity.className = `rarity-pill rarity-${rarityLower}`;
        this.ui.inspectorRarity.textContent = rarity;
      }
      if (this.ui.inspectorCategory) {
        this.ui.inspectorCategory.textContent = meta.category || "EXPEDITION";
      }
      if (this.ui.inspectorMedalStage) {
        this.ui.inspectorMedalStage.innerHTML = getAwardSvgMarkup(meta.id, isUnlocked);
      }
      if (this.ui.inspectorStatus) {
        this.ui.inspectorStatus.textContent = isUnlocked ? "UNLOCKED" : "LOCKED";
        this.ui.inspectorStatus.classList.toggle("is-unlocked", isUnlocked);
      }
      if (this.ui.inspectorTitle) this.ui.inspectorTitle.textContent = meta.title;
      if (this.ui.inspectorDesc) this.ui.inspectorDesc.textContent = meta.desc;
      if (this.ui.inspectorCondition) this.ui.inspectorCondition.textContent = meta.conditionText || meta.desc;
      if (this.ui.inspectorTimestamp) {
        this.ui.inspectorTimestamp.textContent = isUnlocked ? this._formatAwardDate(earnedTs) : "Not yet earned";
      }
      if (this.ui.inspectorProgressLabel) this.ui.inspectorProgressLabel.textContent = prog.label;
      if (this.ui.inspectorProgressBar) {
        this.ui.inspectorProgressBar.style.width = `${Math.max(0, Math.min(100, prog.pct))}%`;
      }

      this._inspectorReturnFocus = returnFocusEl || document.activeElement;
      this._inspectorOpen = true;
      this.ui.awardInspectorOverlay.classList.remove("hidden");
      this.ui.awardInspectorOverlay.setAttribute("aria-hidden", "false");
      if (this.ui.btnInspectorClose && typeof this.ui.btnInspectorClose.focus === "function") {
        this.ui.btnInspectorClose.focus();
      }
    }

    closeAwardInspector() {
      if (!this._inspectorOpen || !this.ui.awardInspectorOverlay) return;
      this._inspectorOpen = false;
      this.ui.awardInspectorOverlay.classList.add("hidden");
      this.ui.awardInspectorOverlay.setAttribute("aria-hidden", "true");
      if (this._inspectorPausedGame) {
        this._inspectorPausedGame = false;
      } else if (this._inspectorReturnFocus && typeof this._inspectorReturnFocus.focus === "function") {
        this._inspectorReturnFocus.focus();
      }
      this._inspectorReturnFocus = null;
    }

    _queueAchievements(list) {
      if (!list || list.length === 0) return;
      for (const item of list) {
        const dupQueued = this._achievementQueue.some((q) => q.id === item.id);
        const dupActive = this._activeToastItem && this._activeToastItem.id === item.id;
        if (!dupQueued && !dupActive) {
          this._achievementQueue.push(item);
        }
      }
      if (this._achievementToastTimer <= 0) {
        this._showNextAchievementToast();
      }
    }

    _showNextAchievementToast() {
      if (this._achievementQueue.length === 0) {
        this._achievementToastTimer = 0;
        this._activeToastItem = null;
        if (this.ui.achievementToast) {
          this.ui.achievementToast.classList.add("hidden");
          this.ui.achievementToast.classList.remove("is-legendary");
          this.ui.achievementToast.setAttribute("aria-hidden", "true");
        }
        return;
      }
      const next = this._achievementQueue.shift();
      this._activeToastItem = next;
      const isLegend = next.rarity === "LEGENDARY" || Boolean(next.isSpecialReward);
      this._achievementToastTimer = isLegend ? 4.4 : 3.5;

      if (this.ui.achToastMedal) {
        this.ui.achToastMedal.innerHTML = getAwardSvgMarkup(next.id, true);
      }
      if (this.ui.achToastEyebrow) {
        this.ui.achToastEyebrow.textContent = next.isSpecialReward ? "SPECIAL ARTIFACT UNLOCKED" : "AWARD UNLOCKED";
      }
      if (this.ui.achToastRarity) {
        const r = next.rarity || "COMMON";
        this.ui.achToastRarity.className = `rarity-pill rarity-${r.toLowerCase()}`;
        this.ui.achToastRarity.textContent = r;
      }
      if (this.ui.achToastTitle) this.ui.achToastTitle.textContent = next.title;
      if (this.ui.achToastDesc) this.ui.achToastDesc.textContent = next.desc;
      if (this.ui.achievementToast) {
        this.ui.achievementToast.classList.toggle("is-legendary", isLegend);
        this.ui.achievementToast.classList.remove("hidden");
        this.ui.achievementToast.setAttribute("aria-hidden", "false");
      }
      if (this.audio && this.achSfxEnabled) {
        this.audio.playAchievementAward(isLegend);
      }
    }

    _updateAchievementToast(dt) {
      if (this._achievementToastTimer > 0) {
        this._achievementToastTimer = Math.max(0, this._achievementToastTimer - dt);
        if (this._achievementToastTimer === 0) {
          this._showNextAchievementToast();
        }
      }
    }

    _loadSavedSettings() {
      const ls = this.progression && typeof this.progression._getStorage === "function"
        ? this.progression._getStorage()
        : null;
      if (!ls) return;
      try {
        const raw = ls.getItem("glacier_aperture_settings_v1");
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") return;

        const clampPct = (v, fallback) => {
          const n = Number(v);
          return Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : fallback;
        };

        const mPct = clampPct(parsed.masterVol, 100);
        const sPct = clampPct(parsed.sfxVol, 100);
        const aPct = clampPct(parsed.musicVol, 100);
        if (this.ui.sliderMasterVol) this.ui.sliderMasterVol.value = String(mPct);
        if (this.ui.valMasterVol) this.ui.valMasterVol.textContent = `${mPct}%`;
        this.audio.setMasterVolume(mPct / 100);

        if (this.ui.sliderSfxVol) this.ui.sliderSfxVol.value = String(sPct);
        if (this.ui.valSfxVol) this.ui.valSfxVol.textContent = `${sPct}%`;
        this.audio.setSfxVolume(sPct / 100);

        if (this.ui.sliderMusicVol) this.ui.sliderMusicVol.value = String(aPct);
        if (this.ui.valMusicVol) this.ui.valMusicVol.textContent = `${aPct}%`;
        this.audio.setMusicVolume(aPct / 100);

        if (parsed.graphicsQuality === "balanced" || parsed.graphicsQuality === "high") {
          this._setGraphicsQuality(parsed.graphicsQuality, false);
        }
        if (typeof parsed.muted === "boolean" && parsed.muted !== this.audio.muted) {
          this.audio.toggleMute();
        }
        if (typeof parsed.achSfxEnabled === "boolean") {
          this.achSfxEnabled = parsed.achSfxEnabled;
        }
        this._syncAchSfxUI();
      } catch (_err) {
        // Ignore malformed or restricted settings storage
      }
    }

    _syncAchSfxUI() {
      if (this.ui.btnAchSfxToggle) {
        this.ui.btnAchSfxToggle.textContent = this.achSfxEnabled ? "Chimes: ON" : "Chimes: OFF";
        this.ui.btnAchSfxToggle.setAttribute("aria-pressed", String(Boolean(this.achSfxEnabled)));
      }
    }

    _saveSettings() {
      const ls = this.progression && typeof this.progression._getStorage === "function"
        ? this.progression._getStorage()
        : null;
      if (!ls) return;
      try {
        const payload = {
          masterVol: this.ui.sliderMasterVol ? Number(this.ui.sliderMasterVol.value) : 100,
          sfxVol: this.ui.sliderSfxVol ? Number(this.ui.sliderSfxVol.value) : 100,
          musicVol: this.ui.sliderMusicVol ? Number(this.ui.sliderMusicVol.value) : 100,
          graphicsQuality: this.graphicsQuality,
          muted: Boolean(this.audio.muted),
          achSfxEnabled: Boolean(this.achSfxEnabled),
        };
        ls.setItem("glacier_aperture_settings_v1", JSON.stringify(payload));
      } catch (_err) {
        // Ignore storage quota errors cleanly
      }
    }

    _setGraphicsQuality(quality, persist = true) {
      this.graphicsQuality = quality === "balanced" ? "balanced" : "high";
      this.ui.btnQualityHigh.classList.toggle("active", this.graphicsQuality === "high");
      this.ui.btnQualityBalanced.classList.toggle("active", this.graphicsQuality === "balanced");
      if (persist) {
        this._saveSettings();
      }
    }

    _toggleFullscreen() {
      try {
        const fsElement = document.fullscreenElement || document.webkitFullscreenElement;
        if (!fsElement) {
          const target = this.ui.gameShell || this.ui.stageContainer || document.documentElement;
          const req =
            target &&
            (target.requestFullscreen || target.webkitRequestFullscreen);
          if (typeof req === "function") {
            const p = req.call(target);
            if (p && typeof p.catch === "function") p.catch(() => {});
          }
        } else {
          const exit = document.exitFullscreen || document.webkitExitFullscreen;
          if (typeof exit === "function") {
            const p = exit.call(document);
            if (p && typeof p.catch === "function") p.catch(() => {});
          }
        }
      } catch (_err) {
        // Ignore fullscreen blocks in embedded/headless environments
      }
      this._syncFullscreenUI();
      this._handleResize();
    }

    _syncFullscreenUI() {
      const active = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      if (this.ui.menuFullscreenLabel) {
        this.ui.menuFullscreenLabel.textContent = active ? "EXIT FULLSCREEN" : "FULLSCREEN";
      }
      if (this.ui.btnSettingsFullscreen) {
        this.ui.btnSettingsFullscreen.textContent = active ? "Exit Fullscreen" : "Enter Fullscreen";
      }
    }

    _toggleMuteUI() {
      this.audio.toggleMute();
      this._syncAudioUI();
      this._saveSettings();
    }

    _syncAudioUI() {
      const muted = this.audio.muted;
      this.ui.btnHudAudio.textContent = muted ? "SFX: OFF" : "SFX: ON";
      if (this.ui.menuAudioLabel) {
        this.ui.menuAudioLabel.textContent = muted ? "AUDIO: OFF" : "AUDIO: ON";
      }
      if (this.ui.btnMenuAudio) {
        this.ui.btnMenuAudio.classList.toggle("is-muted", muted);
      }
    }

    showFeedback(message, duration = 2.0, tone = "capture") {
      this.feedbackTimer = duration;
      if (this.ui.hudFeedbackText && this.ui.hudFeedback) {
        this.ui.hudFeedbackText.textContent = message;
        this.ui.hudFeedback.classList.remove("hidden", "is-checkpoint", "is-capture", "is-alert");
        if (tone === "checkpoint") {
          this.ui.hudFeedback.classList.add("is-checkpoint");
        } else if (tone === "alert") {
          this.ui.hudFeedback.classList.add("is-alert");
        } else {
          this.ui.hudFeedback.classList.add("is-capture");
        }
      }
    }

    _handleResize() {
      const aspect = CONFIG.WIDTH / CONFIG.HEIGHT;
      const vv = window.visualViewport;
      const winW = Math.max(
        280,
        Math.round(vv && vv.width > 0 ? vv.width : Number(window.innerWidth) || 1280)
      );
      const winH = Math.max(
        220,
        Math.round(vv && vv.height > 0 ? vv.height : Number(window.innerHeight) || 720)
      );
      const isFullscreen = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      const maxStageW = isFullscreen ? winW : 1760;

      const wasPortrait = this.isPortrait;
      const isPortrait = winH > winW;
      this.isPortrait = isPortrait;
      if (wasPortrait !== isPortrait && typeof this._clearAllTouchPointers === "function") {
        this._clearAllTouchPointers();
      }

      if (this.ui && this.ui.gameShell) {
        this.ui.gameShell.classList.toggle("is-portrait", isPortrait);
      }

      // Suggest landscape gently when constrained in portrait on touch devices without blocking browser access
      const showOrientationHint =
        Boolean(this.input && this.input.touchDetected) &&
        isPortrait &&
        !this._orientationDismissed &&
        winW < 768;
      if (this.ui && this.ui.orientationBanner) {
        this.ui.orientationBanner.classList.toggle("hidden", !showOrientationHint);
        this.ui.orientationBanner.setAttribute("aria-hidden", String(!showOrientationHint));
      }

      const shellEl = this.ui && this.ui.gameShell;
      const shellRect = shellEl && typeof shellEl.getBoundingClientRect === "function"
        ? shellEl.getBoundingClientRect()
        : null;
      const availBaseW = shellRect && shellRect.width > 0 ? Math.min(winW, shellRect.width) : winW;
      const availBaseH = shellRect && shellRect.height > 0 ? Math.min(winH, shellRect.height) : winH;

      const pad = winW <= 820 ? 10 : isFullscreen ? 16 : 24;
      const hudVisible = this.ui && this.ui.hud && !this.ui.hud.classList.contains("hidden");
      let hudH = 0;
      if (hudVisible && typeof this.ui.hud.getBoundingClientRect === "function") {
        const hudRect = this.ui.hud.getBoundingClientRect();
        hudH = hudRect && hudRect.height > 0 ? hudRect.height + 6 : 52;
      }

      let bannerH = 0;
      if (showOrientationHint && typeof this.ui.orientationBanner.getBoundingClientRect === "function") {
        const bRect = this.ui.orientationBanner.getBoundingClientRect();
        bannerH = bRect && bRect.height > 0 ? bRect.height + 6 : 44;
      }

      let portraitTouchH = 0;
      const touchVisible =
        this.ui &&
        this.ui.touchControls &&
        !this.ui.touchControls.classList.contains("hidden");
      if (touchVisible && isPortrait && typeof this.ui.touchControls.getBoundingClientRect === "function") {
        const tRect = this.ui.touchControls.getBoundingClientRect();
        portraitTouchH = tRect && tRect.height > 0 ? tRect.height + 8 : 66;
      }

      const maxW = Math.max(260, Math.min(maxStageW, availBaseW - pad));
      const maxH = Math.max(146, availBaseH - pad - hudH - bannerH - portraitTouchH);

      let stageW = maxW;
      let stageH = stageW / aspect;
      if (stageH > maxH) {
        stageH = maxH;
        stageW = stageH * aspect;
      }

      stageW = Math.floor(stageW);
      stageH = Math.round(stageW / aspect);

      if (this.ui && this.ui.stageContainer && this.ui.stageContainer.style) {
        this.ui.stageContainer.style.width = `${stageW}px`;
        this.ui.stageContainer.style.height = `${stageH}px`;
      }
      if (this.ui && this.ui.hud && this.ui.hud.style) {
        this.ui.hud.style.width = `${stageW}px`;
      }

      const canvasRect =
        this.canvas && typeof this.canvas.getBoundingClientRect === "function"
          ? this.canvas.getBoundingClientRect()
          : null;
      const cssW = canvasRect && canvasRect.width > 0 ? canvasRect.width : stageW;
      const maxDpr = (this.input && this.input.touchDetected) || winW < 900 ? 2 : 2.5;
      const dpr = Math.max(1, Math.min(maxDpr, Number(window.devicePixelRatio) || 1));

      const bufferW = Math.max(CONFIG.WIDTH, Math.min(2560, Math.round(cssW * dpr)));
      const bufferH = Math.max(CONFIG.HEIGHT, Math.round((bufferW * CONFIG.HEIGHT) / CONFIG.WIDTH));

      if (this.canvas.width !== bufferW || this.canvas.height !== bufferH) {
        this.canvas.width = bufferW;
        this.canvas.height = bufferH;
      }

      this.canvasScaleX = this.canvas.width / CONFIG.WIDTH;
      this.canvasScaleY = this.canvas.height / CONFIG.HEIGHT;
      this.ctx.imageSmoothingEnabled = true;
      if (this.input && typeof this.input.syncMouseOnResize === "function") {
        this.input.syncMouseOnResize();
      }
    }

    setState(nextState) {
      this.state = nextState;

      if (this.ui.homeOverlay) {
        this.ui.homeOverlay.classList.toggle("hidden", nextState !== GAME_STATES.HOME);
        this.ui.homeOverlay.setAttribute("aria-hidden", String(nextState !== GAME_STATES.HOME));
      }
      this.ui.menuOverlay.classList.toggle("hidden", nextState !== GAME_STATES.MENU);
      this.ui.levelSelectOverlay.classList.toggle("hidden", nextState !== GAME_STATES.LEVEL_SELECT);
      if (this.ui.achievementsOverlay) {
        this.ui.achievementsOverlay.classList.toggle("hidden", nextState !== GAME_STATES.ACHIEVEMENTS);
      }
      this.ui.instructionsOverlay.classList.toggle("hidden", nextState !== GAME_STATES.INSTRUCTIONS);
      this.ui.settingsOverlay.classList.toggle("hidden", nextState !== GAME_STATES.SETTINGS);
      this.ui.levelIntroOverlay.classList.toggle("hidden", nextState !== GAME_STATES.LEVEL_INTRO);
      this.ui.pauseOverlay.classList.toggle("hidden", nextState !== GAME_STATES.PAUSED);
      this.ui.failOverlay.classList.toggle("hidden", nextState !== GAME_STATES.FAILED);
      this.ui.victoryOverlay.classList.toggle("hidden", nextState !== GAME_STATES.VICTORY);
      this.ui.finalVictoryOverlay.classList.toggle("hidden", nextState !== GAME_STATES.FINAL_VICTORY);

      const showHud =
        nextState === GAME_STATES.PLAYING ||
        nextState === GAME_STATES.PAUSED ||
        nextState === GAME_STATES.FAILED ||
        nextState === GAME_STATES.VICTORY ||
        nextState === GAME_STATES.FINAL_VICTORY ||
        (nextState === GAME_STATES.SETTINGS && this.settingsReturnState === GAME_STATES.PAUSED);
      this.ui.hud.classList.toggle("hidden", !showHud);
      this.ui.hud.setAttribute("aria-hidden", String(!showHud));

      const showTouch = nextState === GAME_STATES.PLAYING;
      this.ui.touchControls.classList.toggle("hidden", !showTouch);
      this.ui.touchControls.setAttribute("aria-hidden", String(!showTouch));

      this.ui.menuOverlay.setAttribute("aria-hidden", String(nextState !== GAME_STATES.MENU));
      this.ui.levelSelectOverlay.setAttribute("aria-hidden", String(nextState !== GAME_STATES.LEVEL_SELECT));
      if (this.ui.achievementsOverlay) {
        this.ui.achievementsOverlay.setAttribute("aria-hidden", String(nextState !== GAME_STATES.ACHIEVEMENTS));
      }
      this.ui.instructionsOverlay.setAttribute("aria-hidden", String(nextState !== GAME_STATES.INSTRUCTIONS));
      this.ui.settingsOverlay.setAttribute("aria-hidden", String(nextState !== GAME_STATES.SETTINGS));
      this.ui.levelIntroOverlay.setAttribute("aria-hidden", String(nextState !== GAME_STATES.LEVEL_INTRO));
      this.ui.pauseOverlay.setAttribute("aria-hidden", String(nextState !== GAME_STATES.PAUSED));
      this.ui.failOverlay.setAttribute("aria-hidden", String(nextState !== GAME_STATES.FAILED));
      this.ui.victoryOverlay.setAttribute("aria-hidden", String(nextState !== GAME_STATES.VICTORY));
      this.ui.finalVictoryOverlay.setAttribute("aria-hidden", String(nextState !== GAME_STATES.FINAL_VICTORY));

      if (nextState !== GAME_STATES.PLAYING) {
        if (typeof this._clearAllTouchPointers === "function") {
          this._clearAllTouchPointers();
        }
        this.input.clearAll();
        for (const btn of [
          this.ui.touchLeft,
          this.ui.touchRight,
          this.ui.touchJump,
          this.ui.touchRotCcw,
          this.ui.touchRotCw,
          this.ui.touchExpose,
          this.ui.touchInteract,
        ]) {
          if (btn) btn.classList.remove("is-active");
        }
      } else {
        this.input.clearPressed();
      }

      this.aperture.setLocked(nextState !== GAME_STATES.PLAYING);
      this.shadow.setPaused(nextState !== GAME_STATES.PLAYING);

      if (nextState === GAME_STATES.PAUSED) {
        this._syncPauseSummary();
        this._updateHud();
      }

      this.audio.setAmbienceContext(
        nextState === GAME_STATES.PLAYING,
        this.currentLevel,
        this.shadow ? this.shadow.warningLevel : "CLEAR"
      );
      this._handleResize();

      if (nextState === GAME_STATES.PLAYING) {
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
      } else {
        this._focusOverlayPrimary(nextState);
      }
    }

    _syncPauseSummary() {
      let capturedCount = 0;
      for (let i = 0; i < this.silhouettes.length; i++) {
        if (this.silhouettes[i].captured) capturedCount++;
      }
      if (this.ui.pauseSector) {
        this.ui.pauseSector.textContent = `${String(this.levelConfig.id).padStart(2, "0")} // ${this.levelConfig.introTitle}`;
      }
      if (this.ui.pauseSilhouettes) {
        this.ui.pauseSilhouettes.textContent = `${capturedCount} / ${this.silhouettes.length}`;
      }
      if (this.ui.pauseExposure) {
        this.ui.pauseExposure.textContent = `${this.aperture.exposureRemaining.toFixed(1)}s`;
      }
      if (this.ui.pauseCheckpoint) {
        this.ui.pauseCheckpoint.textContent = this.activeCheckpoint
          ? this.activeCheckpoint.label
          : "LEVEL START";
      }
    }

    _focusOverlayPrimary(state) {
      const targetMap = {
        [GAME_STATES.HOME]: this.ui.btnPlayNow,
        [GAME_STATES.MENU]: this.ui.btnStart,
        [GAME_STATES.LEVEL_SELECT]: this.ui.btnLevel1,
        [GAME_STATES.ACHIEVEMENTS]: this.ui.btnAchievementsBack,
        [GAME_STATES.INSTRUCTIONS]: this.ui.btnInstructionsStart,
        [GAME_STATES.SETTINGS]: this.ui.sliderMasterVol,
        [GAME_STATES.LEVEL_INTRO]: this.ui.btnIntroBegin,
        [GAME_STATES.PAUSED]: this.ui.btnResume,
        [GAME_STATES.FAILED]: this.ui.btnFailRetry,
        [GAME_STATES.VICTORY]: this.ui.btnNextLevel,
        [GAME_STATES.FINAL_VICTORY]: this.ui.btnFinalReplayAll,
      };
      const el = targetMap[state];
      if (el && typeof el.focus === "function") {
        try {
          el.focus({ preventScroll: true });
        } catch (_err) {
          el.focus();
        }
      }
    }

    showLevelIntro(levelId) {
      this.loadLevel(levelId);
      const cfg = this.levelConfig;
      this.ui.levelIntroEyebrow.textContent = cfg.introEyebrow;
      this.ui.levelIntroTitle.textContent = cfg.introTitle;
      this.ui.levelIntroDesc.textContent = cfg.introDesc;
      this.ui.introSilhouettes.textContent = String(this.silhouettes.length);
      this.ui.introExposure.textContent = `${cfg.exposureMax.toFixed(1)}s`;
      if (this.ui.introTolerance) {
        const tierLabel = cfg.shutterTier === 2 ? "DUAL" : "WIDE";
        this.ui.introTolerance.textContent = `±${cfg.alignToleranceDeg}° ${tierLabel}`;
      }
      this.ui.introCornices.textContent = cfg.introCornices;
      if (this.ui.introTip) {
        this.ui.introTip.textContent = cfg.introTip;
      }
      this.setState(GAME_STATES.LEVEL_INTRO);
    }

    beginLoadedLevel() {
      this.resetRun();
      this.transitionAlpha = 0.85;
      this.audio.playTransition(true);
      this.showFeedback(`SECTOR 0${this.currentLevel} ACTIVE`, 2.2);
      this.setState(GAME_STATES.PLAYING);
    }

    resetRun() {
      this.elapsedPlayTime = 0;
      this.physicsAccumulator = 0;
      this.interpAlpha = 1;
      this.levelBannerTimer = 2.4;
      this.feedbackTimer = 0;
      this._hudCache = {};
      this.activeCheckpoint = null;
      this.checkpointRespawnAllowed = false;
      this.checkpointRetryCount = 0;
      if (this.ui.hudFeedback) {
        this.ui.hudFeedback.classList.add("hidden");
      }
      this.player.setSpawn(
        this.levelConfig.spawnX,
        this.levelConfig.spawnY,
        this.levelConfig.worldWidth,
        this.levelConfig.crevasseY || CONFIG.WORLD_HEIGHT + 4
      );
      this.player.reset();
      this.aperture.reset();
      this.shadow.reset(this.player);
      this.hazards = [];
      this.particles.clearDynamic();
      for (const mp of this.movingPlatforms) {
        mp.reset();
      }
      for (const wz of this.windZones) {
        wz.reset();
      }
      for (const c of this.cornices) {
        c.reset();
      }
      for (const cp of this.checkpoints) {
        cp.reset();
      }
      for (const obs of this.crystalObstacles) {
        obs.reset();
      }
      for (const s of this.silhouettes) {
        s.reset();
      }
      this._syncPrismsAndSilhouettes();
      this._prismDiagCooldown = 0;
      if (this.exitPortal) {
        this.exitPortal.unlocked = false;
      }
      this.camera.reset(this.player.x, this.player.y);
      this._updateHud();
    }

    _getPrismTarget(prism) {
      if (!prism) return null;
      if (prism.targetPortal) return this.exitPortal;
      for (let i = 0; i < this.silhouettes.length; i++) {
        if (this.silhouettes[i].id === prism.targetSilhouetteId) {
          return this.silhouettes[i];
        }
      }
      return null;
    }

    _syncPrismsAndSilhouettes() {
      for (let i = 0; i < this.crystalPrisms.length; i++) {
        const prism = this.crystalPrisms[i];
        const targetObj = this._getPrismTarget(prism);
        prism.evaluateBeam(targetObj, this.crystalBlockers, this.solidPlatforms, this.crystalPrisms);
        if (targetObj && !prism.targetPortal && targetObj.requiresRefraction) {
          targetObj.refractionReady = prism.isAlignedToTarget;
        }
      }
    }

    _saveCheckpointSnapshot(cp) {
      const capturedIds = new Set();
      for (const s of this.silhouettes) {
        if (s.captured) capturedIds.add(s.id);
      }
      this.activeCheckpoint = {
        id: cp.id,
        label: cp.label,
        spawnX: Math.round(cp.x - this.player.width * 0.5),
        spawnY: cp.y - this.player.height,
        capturedIds,
        exposureRemaining: this.aperture.exposureRemaining,
        elapsedPlayTime: this.elapsedPlayTime,
      };
    }

    retryFromCheckpoint() {
      if (!this.activeCheckpoint) {
        this.restartCurrentLevel();
        return;
      }
      const cp = this.activeCheckpoint;
      this.checkpointRetryCount += 1;
      this.physicsAccumulator = 0;
      this.interpAlpha = 1;
      this.levelBannerTimer = 0;
      this.elapsedPlayTime = cp.elapsedPlayTime;
      this._hudCache = {};

      this.player.setSpawn(
        cp.spawnX,
        cp.spawnY,
        this.levelConfig.worldWidth,
        this.levelConfig.crevasseY || CONFIG.WORLD_HEIGHT + 4
      );
      this.aperture.reset();
      this.aperture.exposureRemaining = cp.exposureRemaining;
      this.shadow.reset(this.player, cp.elapsedPlayTime);
      this.hazards = [];
      this.particles.clearDynamic();

      for (const mp of this.movingPlatforms) {
        mp.reset();
      }
      for (const wz of this.windZones) {
        wz.reset();
      }
      for (const c of this.cornices) {
        c.reset();
      }
      for (const obs of this.crystalObstacles) {
        obs.reset();
      }
      for (const marker of this.checkpoints) {
        marker.activated = marker.id <= cp.id;
        marker.activationAnim = marker.id === cp.id ? 0.65 : 0;
      }
      for (const s of this.silhouettes) {
        if (cp.capturedIds.has(s.id)) {
          s.captured = true;
          s.captureProgress = 1;
          s.displayProgress = 1;
          s.captureElapsed = s.captureDuration;
          s.captureAnimProgress = 1;
          s.captureFlashTimer = 0;
          s.isReceivingBeam = false;
          s.refractionReady = true;
        } else {
          s.reset();
        }
      }
      for (const prism of this.crystalPrisms) {
        if (!prism.targetPortal && cp.capturedIds.has(prism.targetSilhouetteId)) {
          prism.forceAligned();
        } else {
          prism.reset();
        }
      }
      this._syncPrismsAndSilhouettes();
      this._prismDiagCooldown = 0;

      if (this.exitPortal) {
        const allSil = this.silhouettes.length > 0 && this.silhouettes.every((s) => s.captured);
        let synced = true;
        if (this.exitPortal.requiresPrismSync) {
          const portalPrisms = this.crystalPrisms.filter((p) => p.targetPortal);
          synced = portalPrisms.length > 0 && portalPrisms.every((p) => p.isAlignedToTarget);
        }
        this.exitPortal.prismSynced = synced;
        this.exitPortal.unlocked = allSil && synced;
      }

      this.camera.reset(this.player.x, this.player.y);
      this.transitionAlpha = 0.72;
      this.audio.playTransition(true);
      this.particles.spawnSnowBurst(this.player.x + 7, this.player.y + 12, 14, 95, -80, "#8cffda");
      this.showFeedback(`CHECKPOINT RESPAWN // ${cp.label}`, 2.2);
      this.setState(GAME_STATES.PLAYING);
      this._updateHud();
    }

    restartCurrentLevel() {
      this.resetRun();
      this.transitionAlpha = 0.78;
      this.audio.playTransition(true);
      this.particles.spawnSnowBurst(this.player.x + 7, this.player.y + 12, 14, 95, -80);
      this.showFeedback(`SECTOR 0${this.currentLevel} RESTARTED`, 1.8);
      this.setState(GAME_STATES.PLAYING);
    }

    returnToMenu() {
      this.loadLevel(1);
      this.transitionAlpha = 0.65;
      this.setState(GAME_STATES.MENU);
    }

    _triggerFail(title, reason) {
      if (this.player) {
        this.player.triggerDamageFlash();
      }
      this.aperture.closeShutter(true);
      this.ui.failTitle.textContent = title;
      this.ui.failReason.textContent = reason;

      const cp = this.activeCheckpoint;
      const uncapturedLeft = this.silhouettes.some((s) => !cp || !cp.capturedIds.has(s.id));
      const canUseCheckpoint =
        Boolean(cp) &&
        title !== "EXPOSURE DEPLETED" &&
        (!uncapturedLeft || cp.exposureRemaining >= 0.85);
      this.checkpointRespawnAllowed = canUseCheckpoint;

      let capturedNow = 0;
      for (let i = 0; i < this.silhouettes.length; i++) {
        if (this.silhouettes[i].captured) capturedNow++;
      }
      if (this.ui.failSilhouettes) {
        this.ui.failSilhouettes.textContent = `${capturedNow} / ${this.silhouettes.length}`;
      }
      if (this.ui.failTime) {
        this.ui.failTime.textContent = this._formatTime(this.elapsedPlayTime);
      }
      if (this.ui.failCheckpointNote) {
        this.ui.failCheckpointNote.textContent = canUseCheckpoint ? cp.label : "LEVEL START";
      }

      if (canUseCheckpoint) {
        this.ui.btnFailRetry.textContent = `Retry Checkpoint (${cp.label}) [R]`;
        if (this.ui.btnFailRestartFull) {
          this.ui.btnFailRestartFull.classList.remove("hidden");
        }
      } else {
        this.ui.btnFailRetry.textContent = `Retry Level ${this.currentLevel} [R]`;
        if (this.ui.btnFailRestartFull) {
          this.ui.btnFailRestartFull.classList.add("hidden");
        }
      }

      this._updateHud();
      this.setState(GAME_STATES.FAILED);
    }

    _triggerLevelComplete() {
      const allCaptured =
        this.silhouettes.length > 0 && this.silhouettes.every((s) => s.captured);
      if (!allCaptured) return;

      this.aperture.closeShutter(true);
      const captured = this.silhouettes.length;
      const total = this.silhouettes.length;
      const timeSec = this.elapsedPlayTime;
      const exposureLeft = this.aperture.exposureRemaining;
      const timeStr = this._formatTime(timeSec);
      const expStr = `${exposureLeft.toFixed(1)}s`;
      const progResult = this.progression.recordLevelCompletion(
        this.currentLevel,
        timeSec,
        exposureLeft,
        this.checkpointRetryCount
      );
      const awardQueue = [...progResult.newlyUnlocked];
      if (progResult.rewardJustUnlocked) {
        awardQueue.push({
          ...AURORA_PRISM_META,
          unlockedAt: this.progression.data.rewardUnlockedAt,
          isSpecialReward: true,
        });
        this.showFeedback("SECTORS 01 & 02 CLEARED // AURORA PRISM CORE UNLOCKED!", 3.2, "checkpoint");
      }
      if (progResult.crownJustUnlocked) {
        awardQueue.push({
          ...FIVE_HORIZON_META,
          unlockedAt: this.progression.data.crownMasterUnlockedAt,
          isSpecialReward: true,
        });
        this.showFeedback("ALL 5 SECTORS CONQUERED // FIVE HORIZON CROWN UNLOCKED!", 3.6, "checkpoint");
      }
      this._syncProgressionUI();
      this._queueAchievements(awardQueue);

      this.transitionAlpha = this.currentLevel >= TOTAL_LEVELS ? 0.72 : 0.45;
      this._updateHud();

      const bestBadge = progResult.isNewBest ? " (NEW BEST!)" : "";

      if (this.currentLevel < TOTAL_LEVELS) {
        const nextLevelId = this.currentLevel + 1;
        const nextCfg = LEVEL_CONFIGS[nextLevelId];
        this.audio.playVictory(false);
        if (this.ui.victoryEyebrow) {
          this.ui.victoryEyebrow.textContent = `${this.levelConfig.sectorTag} // APERTURE STABILIZED`;
        }
        if (this.ui.victoryTitle) {
          this.ui.victoryTitle.textContent = `LEVEL ${this.currentLevel} COMPLETE`;
        }
        if (this.ui.btnNextLevel && nextCfg) {
          this.ui.btnNextLevel.textContent = `Continue to Level ${nextLevelId}: ${nextCfg.introTitle}`;
        }
        this.ui.victoryTime.textContent = `${timeStr}${bestBadge}`;
        this.ui.victorySilhouettes.textContent = `${captured} / ${total}`;
        this.ui.victoryExposure.textContent = expStr;
        if (this.ui.victoryNote) {
          this.ui.victoryNote.textContent =
            this.checkpointRetryCount === 0
              ? `Clean sweep — zero falls! Proceed to Sector 0${nextLevelId} (${nextCfg.introTitle}). Total captures: ${this.progression.data.totalSilhouettesCaptured}.`
              : `All silhouettes captured (${this.checkpointRetryCount} checkpoint recovery). Proceed to ${nextCfg.introTitle}.`;
        }
        this.setState(GAME_STATES.VICTORY);
      } else {
        this.audio.playVictory(true);
        if (this.exitPortal) {
          this.particles.spawnLightPulse(this.exitPortal.x, this.exitPortal.y - 24, "#8cffda");
          this.particles.spawnSnowBurst(this.exitPortal.x, this.exitPortal.y - 24, 28, 150, -110, "#9effea");
        }
        const clearedSectors = this.progression.getCompletedSectorCount();
        const allFiveCleared = clearedSectors === TOTAL_LEVELS;
        if (this.ui.finalTimeLabel) {
          this.ui.finalTimeLabel.textContent = `LEVEL ${TOTAL_LEVELS} TIME`;
        }
        this.ui.finalTime.textContent = `${timeStr}${bestBadge}`;
        this.ui.finalSilhouettes.textContent = `${captured} / ${total} • ${clearedSectors}/${TOTAL_LEVELS} SECTORS`;
        this.ui.finalExposure.textContent = expStr;
        if (this.ui.finalNote) {
          this.ui.finalNote.textContent = allFiveCleared
            ? `Grand Expedition Complete! All 5 glacial sectors conquered with ${this.progression.data.totalSilhouettesCaptured} total silhouette captures.`
            : `Aurora Crown summit conquered (${clearedSectors}/${TOTAL_LEVELS} total sectors cleared). Finish any remaining sector to earn the Five Horizon Crown!`;
        }
        if (this.ui.finalRewardBanner) {
          const titleEl = this.ui.finalRewardBanner.querySelector
            ? this.ui.finalRewardBanner.querySelector(".reward-title")
            : null;
          const descEl = this.ui.finalRewardBanner.querySelector
            ? this.ui.finalRewardBanner.querySelector(".reward-desc")
            : null;
          const showMilestone = Boolean(this.progression.data.crownMasterUnlocked || this.progression.data.rewardUnlocked);
          this.ui.finalRewardBanner.classList.toggle("hidden", !showMilestone);
          if (this.progression.data.crownMasterUnlocked) {
            if (titleEl) titleEl.textContent = "5-SECTOR MILESTONE // FIVE HORIZON CROWN + AURORA PRISM CORE";
            if (descEl) descEl.textContent = `All 5 glacial sectors mastered (${this.progression.data.totalSilhouettesCaptured} lifetime captures) — Five Horizon Crown permanently recorded!`;
          } else if (this.progression.data.rewardUnlocked) {
            if (titleEl) titleEl.textContent = "REWARD ACTIVE // AURORA PRISM CORE";
            if (descEl) descEl.textContent = `Summit finale complete (${clearedSectors}/${TOTAL_LEVELS} sectors cleared) — Aurora Prism Core active!`;
          }
        }
        this.setState(GAME_STATES.FINAL_VICTORY);
      }
    }

    _getNearestUncapturedSilhouette() {
      let best = null;
      let bestDist = Infinity;
      const pcx = this.player.x + this.player.width * 0.5;
      const pcy = this.player.y + this.player.height * 0.5;

      for (const s of this.silhouettes) {
        if (s.captured) continue;
        const c = s.getCenter();
        const d = Math.hypot(pcx - c.x, pcy - c.y);
        if (d < bestDist) {
          bestDist = d;
          best = s;
        }
      }
      return best;
    }

    _loop(timestamp) {
      if (this._destroyed) return;
      if (!Number.isFinite(timestamp)) {
        this._rafId = requestAnimationFrame(this._boundLoop);
        return;
      }
      if (this.lastTimestamp === 0) {
        this.lastTimestamp = timestamp;
      }
      const rawDt = (timestamp - this.lastTimestamp) / 1000;
      this.lastTimestamp = timestamp;
      // Discard massive resume gaps (tab sleep) to prevent simulation & shadow jumps
      const dt = rawDt > 0 && rawDt <= 0.25 ? Math.min(CONFIG.MAX_DT, rawDt) : 0;

      this.update(dt);
      this._updateAchievementToast(dt);
      this.render();
      this.input.endFrame();

      this._rafId = requestAnimationFrame(this._boundLoop);
    }

    update(dt) {
      if (this.player && this.player.damageFlashTimer > 0) {
        this.player.damageFlashTimer = Math.max(0, this.player.damageFlashTimer - dt);
      }
      if (this.input.consumePressed("KeyM")) {
        this._toggleMuteUI();
      }

      if (this.state === GAME_STATES.LEVEL_INTRO) {
        const focusedInteractive =
          document.activeElement &&
          (document.activeElement.tagName === "BUTTON" ||
            document.activeElement.tagName === "INPUT" ||
            document.activeElement.tagName === "SELECT" ||
            document.activeElement.tagName === "TEXTAREA");
        if (
          !focusedInteractive &&
          (this.input.consumePressed("Space") || this.input.consumePressed("Enter"))
        ) {
          this.beginLoadedLevel();
          return;
        }
        if (this.input.consumePressed("Escape")) {
          this.returnToMenu();
          return;
        }
      }

      if (this.input.consumePressed("Escape")) {
        if (this._inspectorOpen) {
          this.closeAwardInspector();
          return;
        }
        if (this.state === GAME_STATES.PLAYING) {
          this.setState(GAME_STATES.PAUSED);
          return;
        } else if (this.state === GAME_STATES.PAUSED) {
          this.setState(GAME_STATES.PLAYING);
          return;
        } else if (
          this.state === GAME_STATES.INSTRUCTIONS ||
          this.state === GAME_STATES.LEVEL_SELECT
        ) {
          this.setState(GAME_STATES.MENU);
          return;
        } else if (this.state === GAME_STATES.ACHIEVEMENTS) {
          this.progression.markAllSeen();
          this._syncProgressionUI();
          this.setState(GAME_STATES.MENU);
          return;
        } else if (this.state === GAME_STATES.SETTINGS) {
          this.setState(this.settingsReturnState);
          return;
        }
      }

      if (
        this.input.consumePressed("KeyR") &&
        (this.state === GAME_STATES.PLAYING ||
          this.state === GAME_STATES.PAUSED ||
          this.state === GAME_STATES.FAILED ||
          this.state === GAME_STATES.VICTORY ||
          this.state === GAME_STATES.FINAL_VICTORY)
      ) {
        if (this.state === GAME_STATES.FAILED && this.checkpointRespawnAllowed && this.activeCheckpoint) {
          this.retryFromCheckpoint();
        } else {
          this.restartCurrentLevel();
        }
        return;
      }

      if (this.input.mouse.justClicked && this.state !== GAME_STATES.PLAYING) {
        this.particles.spawnLightPulse(this.input.mouse.x + this.camera.x, this.input.mouse.y + this.camera.y);
      }

      if (
        this.state === GAME_STATES.PAUSED ||
        this.state === GAME_STATES.FAILED ||
        this.state === GAME_STATES.VICTORY ||
        this.state === GAME_STATES.FINAL_VICTORY ||
        (this.state === GAME_STATES.SETTINGS && this.settingsReturnState === GAME_STATES.PAUSED)
      ) {
        return;
      }

      this.ambientTime += dt;
      this.transitionAlpha = Math.max(0, this.transitionAlpha - dt * 1.9);

      if (this.feedbackTimer > 0) {
        this.feedbackTimer = Math.max(0, this.feedbackTimer - dt);
        if (this.feedbackTimer === 0 && this.ui.hudFeedback) {
          this.ui.hudFeedback.classList.add("hidden");
        }
      }

      if (this.state === GAME_STATES.PLAYING) {
        // Latch edge inputs before fixed-step physics so fast/slow frame rates never drop or double-fire
        this.player.queueJumpInput(this.input);

        // Crystal prism tuning via [W], [ArrowUp], [G], Touch interact, or clicking directly on a prism
        let interactedWithPrism = false;
        if (this.crystalPrisms.length > 0) {
          const clickInteract = this.input.mouse.justClicked;
          if (clickInteract) {
            const worldMx = this.input.mouse.x + this.camera.x;
            const worldMy = this.input.mouse.y + this.camera.y;
            let clickedPrism = null;
            let bestClickDist = 30;
            for (const prism of this.crystalPrisms) {
              if (!prism.isPlayerNear(this.player, 145)) continue;
              const pc = prism.getCenter();
              const d = Math.hypot(worldMx - pc.x, worldMy - pc.y);
              if (d <= bestClickDist) {
                bestClickDist = d;
                clickedPrism = prism;
              }
            }
            if (clickedPrism) {
              const targetObj = this._getPrismTarget(clickedPrism);
              clickedPrism.rotateStep(targetObj, this.crystalBlockers, this.solidPlatforms, this.particles, this.audio, this.crystalPrisms);
              this._syncPrismsAndSilhouettes();
              this.input.mouse.justClicked = false;
              this.input.mouse.isDown = false;
              this.aperture.closeShutter(false);
              interactedWithPrism = true;
            }
          }

          const keyInteract =
            this.input.consumePressed("KeyG") ||
            this.input.consumePressed("KeyW") ||
            this.input.consumePressed("ArrowUp");
          if (keyInteract && !interactedWithPrism) {
            let nearestPrism = null;
            let bestDist = Infinity;
            const pcx = this.player.x + this.player.width * 0.5;
            const pcy = this.player.y + this.player.height * 0.5;
            for (const prism of this.crystalPrisms) {
              if (!prism.isPlayerNear(this.player, 68)) continue;
              const c = prism.getCenter();
              const d = Math.hypot(pcx - c.x, pcy - c.y);
              if (d < bestDist) {
                bestDist = d;
                nearestPrism = prism;
              }
            }
            if (nearestPrism) {
              const targetObj = this._getPrismTarget(nearestPrism);
              nearestPrism.rotateStep(targetObj, this.crystalBlockers, this.solidPlatforms, this.particles, this.audio, this.crystalPrisms);
              this._syncPrismsAndSilhouettes();
            }
          }
        }

        if (this.input.consumePressed("KeyF")) {
          this.aperture.queueExposureToggle();
        }
        if (this.input.mouse.inCanvas && (this.input.mouse.movedThisFrame || this.input.mouse.justClicked)) {
          this.aperture.aimMode = "mouse";
        }

        const prevCamX = this.camera.x;
        this.levelBannerTimer = Math.max(0, this.levelBannerTimer - dt);
        this._prismDiagCooldown = Math.max(0, this._prismDiagCooldown - dt);
        this.physicsAccumulator += dt;
        let subSteps = 0;

        while (this.physicsAccumulator >= CONFIG.FIXED_DT - 1e-6 && subSteps < CONFIG.MAX_SUB_STEPS) {
          subSteps++;
          const stepDt = CONFIG.FIXED_DT;
          this.physicsAccumulator = Math.max(0, this.physicsAccumulator - stepDt);
          this.elapsedPlayTime += stepDt;

          for (let i = 0; i < this.movingPlatforms.length; i++) {
            this.movingPlatforms[i].update(stepDt);
          }

          for (let i = 0; i < this.windZones.length; i++) {
            this.windZones[i].update(stepDt);
          }

          for (let i = 0; i < this.cornices.length; i++) {
            this.cornices[i].update(stepDt, this.elapsedPlayTime, this.hazards, this.particles, this.player, this.audio);
          }

          for (let i = 0; i < this.crystalObstacles.length; i++) {
            const obs = this.crystalObstacles[i];
            obs.update(stepDt, this.player, this.audio, this.particles);
            if (obs.overlapsHazard(this.player)) {
              this.audio.playCrash();
              this.particles.spawnSnowBurst(
                this.player.x + 7,
                this.player.y + 8,
                16,
                110,
                -80,
                "#ff5c9e"
              );
              this._triggerFail(
                "SHATTERED BY CRYSTAL BEAM",
                "Avoid pulsing cavern crystal beams—move during the amber charge warning."
              );
              return;
            }
          }

          for (let i = 0; i < this.crystalPrisms.length; i++) {
            const prism = this.crystalPrisms[i];
            const targetObj = this._getPrismTarget(prism);
            prism.update(stepDt, targetObj, this.crystalBlockers, this.solidPlatforms, this.crystalPrisms);
            if (targetObj && !prism.targetPortal && targetObj.requiresRefraction) {
              targetObj.refractionReady = prism.isAlignedToTarget;
            }
          }

          const hazardMaxY = (this.levelConfig.crevasseY || CONFIG.WORLD_HEIGHT) + 12;
          for (let i = this.hazards.length - 1; i >= 0; i--) {
            const hazard = this.hazards[i];
            hazard.update(stepDt, this.solidPlatforms, this.particles, hazardMaxY);
            if (hazard.dead) {
              const lastIdx = this.hazards.length - 1;
              if (i !== lastIdx) this.hazards[i] = this.hazards[lastIdx];
              this.hazards.pop();
              continue;
            }
            if (hazard.overlapsPlayer(this.player)) {
              this.audio.playCrash();
              this.particles.spawnSnowBurst(
                this.player.x + 7,
                this.player.y + 8,
                16,
                110,
                -80,
                "#ffd166"
              );
              this._triggerFail(
                "CRUSHED BY CORNICE ICE",
                "Watch for shaking fracture warnings and avoid falling snow and ice shards."
              );
              return;
            }
          }

          this.player.update(stepDt, this.input, this.solidPlatforms, this.particles, this.windZones);
          if (this.player.fellInCrevasse) {
            this.audio.playCrash();
            this._triggerFail("CREVASSE FALL", "You slipped into a glacial fissure. Press R or Retry.");
            return;
          }

          this.camera.update(stepDt, this.player);

          const activeTarget = this._getNearestUncapturedSilhouette();
          this.aperture.update(stepDt, this.input, this.player, this.camera.x, activeTarget, this.camera.y);
          if (this.aperture.pendingDiagnostic) {
            this.showFeedback(this.aperture.pendingDiagnostic, 1.5);
            this.aperture.pendingDiagnostic = null;
          } else if (
            activeTarget &&
            activeTarget.requiresRefraction &&
            !activeTarget.refractionReady &&
            this.aperture.lightActive &&
            activeTarget.isPlayerInRange(this.player) &&
            this._prismDiagCooldown <= 0
          ) {
            this._prismDiagCooldown = 1.4;
            const linkedPrism = this.crystalPrisms.find((p) => p.targetSilhouetteId === activeTarget.id);
            const msg =
              linkedPrism && linkedPrism.state === "BLOCKED"
                ? "BEAM BLOCKED // WAIT FOR SHUTTER GATE TO CLEAR"
                : "NEEDS PRISM // TUNE CRYSTAL PRISM [W/G/CLICK]";
            this.showFeedback(msg, 1.5);
          }

          for (const cp of this.checkpoints) {
            cp.update(stepDt);
            if (cp.checkActivation(this.player, this.particles, this.audio)) {
              this._saveCheckpointSnapshot(cp);
              this.showFeedback(`CHECKPOINT SAVED // ${cp.label}`, 2.5, "checkpoint");
            }
          }

          for (let i = 0; i < this.silhouettes.length; i++) {
            const s = this.silhouettes[i];
            const justCaptured = s.update(stepDt, this.player, this.aperture, this.particles);
            if (justCaptured) {
              this.aperture.closeShutter(true);
              this.audio.playCapture();
              const unlockedAch = this.progression.recordSilhouetteCapture();
              this._syncProgressionUI();
              this._queueAchievements(unlockedAch);
              // Sync checkpoint progress if captured alongside the active checkpoint ledge
              if (this.activeCheckpoint && s.x <= this.activeCheckpoint.spawnX + 64) {
                this.activeCheckpoint.capturedIds.add(s.id);
                this.activeCheckpoint.exposureRemaining = this.aperture.exposureRemaining;
              }
              let nowCaptured = 0;
              for (let k = 0; k < this.silhouettes.length; k++) {
                if (this.silhouettes[k].captured) nowCaptured++;
              }
              if (nowCaptured === this.silhouettes.length) {
                this.showFeedback("ALL SILHOUETTES CAPTURED // PORTAL UNLOCKED", 2.8, "checkpoint");
              } else {
                this.showFeedback(`SILHOUETTE ${nowCaptured}/${this.silhouettes.length} CAPTURED`, 2.3, "capture");
              }
            }
          }

          let capturedCount = 0;
          for (let i = 0; i < this.silhouettes.length; i++) {
            if (this.silhouettes[i].captured) capturedCount++;
          }
          const allSilDone = this.silhouettes.length > 0 && capturedCount === this.silhouettes.length;
          let portalPrismSynced = true;
          if (this.exitPortal.requiresPrismSync) {
            const portalPrisms = this.crystalPrisms.filter((p) => p.targetPortal);
            portalPrismSynced = portalPrisms.length > 0 && portalPrisms.every((p) => p.isAlignedToTarget);
          }
          this.exitPortal.prismSynced = portalPrismSynced;
          this.exitPortal.unlocked = allSilDone && portalPrismSynced;

          if (!allSilDone && this.aperture.exposureRemaining <= 0) {
            this.aperture.closeShutter(true);
            this.audio.playCrash();
            this._triggerFail(
              "EXPOSURE DEPLETED",
              "Light exposure timer reached 0.0s before all silhouettes were captured."
            );
            return;
          }

          this.shadow.update(stepDt, this.elapsedPlayTime, this.player);
          if (
            this.shadow.active &&
            (this.shadow.warningLevel === "APPROACHING" || this.shadow.warningLevel === "DANGER")
          ) {
            this.audio.playShadowWarning(this.shadow.warningLevel);
          }
          if (this.shadow.warningLevel !== this.audio.shadowWarningState) {
            this.audio.setAmbienceContext(true, this.currentLevel, this.shadow.warningLevel);
          }
          if (this.shadow.checkCollision(this.player)) {
            this.audio.playShadowCatch();
            this.particles.spawnSnowBurst(
              this.player.x + 7,
              this.player.y + 12,
              18,
              120,
              -90,
              "#ff5c7f"
            );
            this._triggerFail(
              "SHADOW INTERCEPTION",
              "Your 3-second delayed shadow caught up with you on the icefield."
            );
            return;
          }

          if (this.exitPortal.checkPlayerReached(this.player)) {
            this._triggerLevelComplete();
            return;
          }
        }
        if (subSteps >= CONFIG.MAX_SUB_STEPS) {
          this.physicsAccumulator = Math.min(this.physicsAccumulator, CONFIG.FIXED_DT * 0.99);
        }

        this.interpAlpha = this.physicsAccumulator / CONFIG.FIXED_DT;
        this.particles.update(
          dt,
          this.ambientTime,
          this.camera.x - prevCamX,
          this.levelConfig.snowDensity || 1.0
        );
        this._updateHud();
      } else {
        const driftX = (Math.sin(this.ambientTime * 0.16) * 0.5 + 0.5) * Math.min(140, this.camera.getMaxX());
        const prev = this.camera.x;
        this.camera.x = driftX;
        this.camera.prevX = driftX;
        this.camera.y = 0;
        this.camera.prevY = 0;
        this.particles.update(dt, this.ambientTime, this.camera.x - prev, 1.0);
      }
    }

    _setHudText(key, el, val) {
      if (this._hudCache[key] !== val) {
        this._hudCache[key] = val;
        el.textContent = val;
      }
    }

    _updateHud() {
      let capturedCount = 0;
      const totalCount = this.silhouettes.length;
      for (let i = 0; i < totalCount; i++) {
        if (this.silhouettes[i].captured) capturedCount++;
      }

      this._setHudText("level", this.ui.hudLevel, this.levelConfig.hudLabel);
      this._setHudText("timer", this.ui.hudTimer, this._formatTime(this.elapsedPlayTime));
      this._setHudText("silhouettes", this.ui.hudSilhouettes, `${capturedCount} / ${totalCount}`);

      if (this._silhouettePipEls && this._silhouettePipEls.length === totalCount) {
        for (let i = 0; i < totalCount; i++) {
          const s = this.silhouettes[i];
          const pip = this._silhouettePipEls[i];
          pip.classList.toggle("is-captured", s.captured);
          pip.classList.toggle("is-charging", !s.captured && s.isReceivingBeam);
        }
      }

      const statusLabel = this.state === GAME_STATES.PAUSED ? "PAUSED" : this.player.animState.toUpperCase();
      this._setHudText("playerStatus", this.ui.hudPlayerStatus, statusLabel);

      const expRem = this.aperture.exposureRemaining;
      const expPct = Math.max(0, Math.min(100, (expRem / this.aperture.exposureMax) * 100));
      const expWidth = `${expPct.toFixed(1)}%`;
      if (this._hudCache.expWidth !== expWidth) {
        this._hudCache.expWidth = expWidth;
        this.ui.hudExposureBar.style.width = expWidth;
        if (typeof this.ui.hudExposureBar.setAttribute === "function") {
          this.ui.hudExposureBar.setAttribute("aria-valuenow", String(Math.round(expPct)));
        }
      }
      const isCritExp = expRem <= 1.2;
      const isWarnExp = !isCritExp && expRem <= 2.2;
      this.ui.hudExposureBar.classList.toggle("fill-danger", isCritExp);
      this.ui.hudExposureBar.classList.toggle("fill-warning", isWarnExp);
      if (this.ui.hudExposurePill) {
        this.ui.hudExposurePill.classList.toggle("is-exposing", this.aperture.lightActive);
        this.ui.hudExposurePill.classList.toggle("status-danger", isCritExp);
        this.ui.hudExposurePill.classList.toggle("status-warning", isWarnExp && !this.aperture.lightActive);
      }

      const silPct = totalCount > 0 ? Math.round((capturedCount / totalCount) * 100) : 0;
      const silWidth = `${silPct}%`;
      if (this._hudCache.silWidth !== silWidth) {
        this._hudCache.silWidth = silWidth;
        this.ui.hudSilhouetteBar.style.width = silWidth;
        if (typeof this.ui.hudSilhouetteBar.setAttribute === "function") {
          this.ui.hudSilhouetteBar.setAttribute("aria-valuenow", String(silPct));
        }
      }

      const expText = this.aperture.lightActive
        ? `${expRem.toFixed(1)}s LIVE`
        : `${expRem.toFixed(1)}s`;
      this._setHudText("exposure", this.ui.hudExposure, expText);
      this.ui.hudExposure.classList.toggle("status-danger", isCritExp);
      this.ui.hudExposure.classList.toggle("status-warning", isWarnExp);
      this.ui.hudExposure.classList.toggle(
        "status-aligned",
        this.aperture.lightActive && expRem > 2.2
      );

      if (this.ui.hudAlignmentPill) {
        this.ui.hudAlignmentPill.classList.remove("is-aligned", "is-near", "is-misaligned");
      }
      if (!this.aperture.hasActiveTarget) {
        this._setHudText("alignment", this.ui.hudAlignment, "READY");
        this.ui.hudAlignment.classList.add("status-aligned");
        this.ui.hudAlignment.classList.remove("status-warning");
        if (this.ui.hudAlignmentPill) this.ui.hudAlignmentPill.classList.add("is-aligned");
      } else if (this.aperture.isAligned) {
        const sharpPct = Math.round((this.aperture.sharpness || 0.85) * 100);
        const label = this.aperture.hasTargetInRange
          ? `SHARP ${sharpPct}% (±${this.levelConfig.alignToleranceDeg}°)`
          : `LOCKED (±${this.levelConfig.alignToleranceDeg}°)`;
        this._setHudText("alignment", this.ui.hudAlignment, label);
        this.ui.hudAlignment.classList.add("status-aligned");
        this.ui.hudAlignment.classList.remove("status-warning");
        if (this.ui.hudAlignmentPill) this.ui.hudAlignmentPill.classList.add("is-aligned");
      } else {
        const deg = Math.round((this.aperture.angleDiff * 180) / Math.PI);
        const sign = deg > 0 ? "+" : "";
        const turnCue = deg > 0 ? "↺" : "↻";
        const nearBand = Math.abs(deg) <= this.levelConfig.alignToleranceDeg * 2.2;
        const prefix = this.aperture.lightActive
          ? "MISALIGNED"
          : nearBand
            ? "NEAR"
            : "OFF";
        this._setHudText("alignment", this.ui.hudAlignment, `${prefix} ${sign}${deg}° ${turnCue}`);
        this.ui.hudAlignment.classList.remove("status-aligned");
        this.ui.hudAlignment.classList.toggle("status-warning", this.aperture.lightActive || nearBand);
        if (this.ui.hudAlignmentPill) {
          if (this.aperture.lightActive) {
            this.ui.hudAlignmentPill.classList.add("is-misaligned");
          } else if (nearBand) {
            this.ui.hudAlignmentPill.classList.add("is-near");
          }
        }
      }

      this.ui.hudShadowBox.classList.remove("status-warning", "status-danger");
      if (!this.shadow.active) {
        this._setHudText("shadow", this.ui.hudShadow, `IN ${this.shadow.timeUntilSpawn.toFixed(1)}s`);
      } else if (this.shadow.warningLevel === "DANGER") {
        this._setHudText("shadow", this.ui.hudShadow, `DANGER (${Math.round(this.shadow.distanceToPlayer)}px)!`);
        this.ui.hudShadowBox.classList.add("status-danger");
      } else if (this.shadow.warningLevel === "APPROACHING") {
        this._setHudText("shadow", this.ui.hudShadow, `CLOSE (${Math.round(this.shadow.distanceToPlayer)}px)`);
        this.ui.hudShadowBox.classList.add("status-warning");
      } else {
        this._setHudText("shadow", this.ui.hudShadow, "TRACKING");
      }

      const touchMode = Boolean(this.input && this.input.touchDetected);
      const rotHint = touchMode ? "ROT L/R" : "Q/E or Mouse";
      const lightHint = touchMode ? "hold LIGHT" : "press [F] or hold [Click]";
      const prismHint = touchMode ? "TUNE ◈" : "[W/↑/G] or Click Prism";

      const nearest = this._getNearestUncapturedSilhouette();
      let objectiveText = "";
      if (this.exitPortal && this.exitPortal.unlocked) {
        const exitMsg =
          this.currentLevel >= TOTAL_LEVELS
            ? "Reach the Aurora Crown Summit Portal →"
            : "Enter the glowing Exit Aperture ahead →";
        objectiveText = `All silhouettes captured (${capturedCount}/${totalCount})! ${exitMsg}`;
      } else if (
        this.silhouettes.length > 0 &&
        capturedCount === totalCount &&
        this.exitPortal &&
        this.exitPortal.requiresPrismSync
      ) {
        objectiveText = `All silhouettes captured! Synchronize Final Prism #4 (${prismHint}) into the Aurora Portal past the shutter.`;
      } else if (
        nearest &&
        nearest.requiresRefraction &&
        !nearest.refractionReady &&
        (nearest.isPlayerInRange(this.player) || Math.abs(nearest.x - this.player.x) < 170)
      ) {
        const linkedPrism = this.crystalPrisms.find((p) => p.targetSilhouetteId === nearest.id);
        if (linkedPrism && linkedPrism.state === "BLOCKED") {
          objectiveText = `Beam blocked for Silhouette #${nearest.id} — wait for the crystal shutter gate to rise.`;
        } else {
          objectiveText = `Refract cavern light first! Use ${prismHint} until the crystal beam locks onto Silhouette #${nearest.id}.`;
        }
      } else if (nearest && nearest.isPlayerInRange(this.player)) {
        if (!this.aperture.isAligned) {
          objectiveText = this.aperture.lightActive
            ? `Misaligned beam! Rotate [${rotHint}] into the yellow skylight arc.`
            : `Rotate iris [${rotHint}] into the yellow skylight arc.`;
        } else if (nearest.captureProgress > 0 && this.aperture.lightActive) {
          const pct = Math.round(nearest.captureProgress * 100);
          objectiveText = `Capturing Silhouette #${nearest.id}... ${pct}% — hold steady!`;
        } else {
          objectiveText = `Iris locked! ${lightHint[0].toUpperCase()}${lightHint.slice(1)} to capture.`;
        }
      } else if (nearest) {
        const dirCue = nearest.x >= this.player.x ? "ahead →" : "← behind";
        const distM = Math.max(1, Math.round(Math.abs(nearest.x - this.player.x) / 10));
        const hazardTip = this.levelConfig.hazardTip || "Outrun your 3s shadow.";
        objectiveText = `Objective ${capturedCount}/${totalCount}: Reach Silhouette #${nearest.id} (${distM}m ${dirCue}) • ${hazardTip}`;
      }
      this._setHudText("objective", this.ui.hudObjective, objectiveText);
    }

    _formatTime(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      const tenths = Math.floor((seconds * 10) % 10);
      return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${tenths}`;
    }

    render() {
      const ctx = this.ctx;
      const alpha = this.state === GAME_STATES.PLAYING ? this.interpAlpha : 1;
      const camX = Math.round(this.camera.getInterpolatedX(alpha));
      const camY = Math.round(this.camera.getInterpolatedY(alpha));

      if (typeof ctx.setTransform === "function") {
        ctx.setTransform(this.canvasScaleX || 1, 0, 0, this.canvasScaleY || 1, 0, 0);
      }
      ctx.imageSmoothingEnabled = true;
      ctx.clearRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

      // Screen-anchored sky, stars, aurora & parallax mountains
      this.environment.renderBackground(ctx, camX, this.ambientTime, this.levelConfig.theme, this.graphicsQuality, camY);

      // World-space pass (all world objects share identical camX & camY offsets)
      ctx.save();
      ctx.translate(0, -camY);
      this._renderTutorialSigns(ctx, camX);

      for (const wz of this.windZones) {
        wz.render(ctx, camX, this.ambientTime);
      }

      for (const beacon of this.beacons) {
        beacon.render(ctx, camX, this.ambientTime);
      }

      for (const cp of this.checkpoints) {
        cp.render(ctx, camX, this.ambientTime);
      }

      for (const platform of this.platforms) {
        platform.render(ctx, camX, this.ambientTime);
      }

      for (const mp of this.movingPlatforms) {
        mp.render(ctx, camX, this.ambientTime, alpha);
      }

      for (const cornice of this.cornices) {
        cornice.render(ctx, camX, this.ambientTime, alpha);
      }

      for (const hazard of this.hazards) {
        hazard.render(ctx, camX, alpha);
      }

      const showTouchHint = Boolean(this.input && this.input.touchDetected);
      for (const obs of this.crystalObstacles) {
        obs.render(ctx, camX, this.ambientTime, alpha);
      }

      for (const prism of this.crystalPrisms) {
        prism.render(ctx, camX, this.ambientTime, this.player, showTouchHint);
      }

      let remainingSilhouettes = 0;
      for (let i = 0; i < this.silhouettes.length; i++) {
        if (!this.silhouettes[i].captured) remainingSilhouettes++;
      }
      this.exitPortal.render(ctx, camX, this.ambientTime, remainingSilhouettes);

      for (const silhouette of this.silhouettes) {
        silhouette.render(ctx, camX, this.player, this.aperture, this.ambientTime);
      }

      const showEntities =
        this.state === GAME_STATES.PLAYING ||
        this.state === GAME_STATES.PAUSED ||
        this.state === GAME_STATES.FAILED ||
        this.state === GAME_STATES.VICTORY ||
        this.state === GAME_STATES.FINAL_VICTORY;

      if (showEntities) {
        this.shadow.render(ctx, camX, this.ambientTime, alpha);
        this.player.render(ctx, camX, this.ambientTime, alpha);
        this.aperture.render(
          ctx,
          camX,
          this.player,
          this.ambientTime,
          alpha,
          this.progression.data.rewardUnlocked,
          this.progression.data.crownMasterUnlocked
        );
      }

      this.particles.renderWorldParticles(ctx, camX, this.ambientTime);
      ctx.restore();

      // Screen-space overlays: cursor reticle, foreground snow, abyss mist, shadow alert & transition
      if (this.state === GAME_STATES.PLAYING && this.input.mouse.inCanvas) {
        this._renderCursorGlow(ctx, this.input.mouse.x, this.input.mouse.y);
      }

      this.particles.renderScreenSnow(ctx, this.graphicsQuality);
      this.environment.renderForegroundMist(ctx, this.ambientTime, this.levelConfig.theme, this.graphicsQuality, camY);

      if (this.state === GAME_STATES.PLAYING) {
        this.shadow.renderProximityWarning(ctx, camX, this.ambientTime, camY);
        if (this.levelBannerTimer > 0) {
          this._renderLevelBanner(ctx);
        }
      }

      if (this.transitionAlpha > 0) {
        this._renderTransition(ctx);
      }
    }

    _renderTransition(ctx) {
      const a = Math.max(0, Math.min(1, this.transitionAlpha));
      const cx = CONFIG.WIDTH * 0.5;
      const cy = CONFIG.HEIGHT * 0.5;
      ctx.save();
      ctx.fillStyle = `rgba(2, 8, 22, ${a.toFixed(3)})`;
      ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

      // Glacial iris aperture wipe rings opening smoothly with subtle rotating mechanical vanes
      const radius = Math.max(18, (1 - a) * CONFIG.WIDTH * 0.72);
      ctx.strokeStyle = `rgba(92, 230, 255, ${(a * 0.52).toFixed(3)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, TWO_PI);
      ctx.stroke();

      const innerR = Math.max(8, radius * 0.76);
      ctx.strokeStyle = `rgba(180, 248, 255, ${(a * 0.3).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, innerR, 0, TWO_PI);
      const baseSpin = (1 - a) * 1.4;
      for (let i = 0; i < 6; i++) {
        const ang = baseSpin + (i * TWO_PI) / 6;
        ctx.moveTo(cx + Math.cos(ang) * innerR, cy + Math.sin(ang) * innerR);
        ctx.lineTo(cx + Math.cos(ang + 0.25) * radius, cy + Math.sin(ang + 0.25) * radius);
      }
      ctx.stroke();
      ctx.restore();
    }

    _renderLevelBanner(ctx) {
      const alpha = Math.min(1, this.levelBannerTimer / 0.6);
      const bx = CONFIG.WIDTH * 0.5 - 150;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "rgba(5, 16, 36, 0.84)";
      ctx.fillRect(bx, 74, 300, 26);
      ctx.strokeStyle = "rgba(92, 230, 255, 0.62)";
      ctx.lineWidth = 1;
      ctx.strokeRect(bx, 74, 300, 26);

      // Animated frost gleam sweeping across the banner frame
      const sweepX = bx + ((this.ambientTime * 190) % 268);
      ctx.fillStyle = "rgba(195, 250, 255, 0.68)";
      ctx.fillRect(Math.round(sweepX), 74, 32, 1);
      ctx.fillRect(Math.round(bx + 268 - (sweepX - bx)), 99, 32, 1);

      ctx.font = "bold 10px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillStyle = "#b8f6ff";
      ctx.fillText(this.levelConfig.bannerText, CONFIG.WIDTH * 0.5, 91);
      ctx.restore();
      ctx.textAlign = "left";
    }

    _renderTutorialSigns(ctx, cameraX) {
      ctx.textAlign = "center";
      for (const sign of this.tutorialSigns) {
        const sx = Math.round(sign.x - cameraX);
        if (sx < -160 || sx > CONFIG.WIDTH + 160) continue;
        const sy = Math.round(sign.y);

        ctx.fillStyle = "rgba(6, 20, 42, 0.72)";
        ctx.fillRect(sx - 108, sy - 14, 216, 26);
        ctx.strokeStyle = "rgba(92, 230, 255, 0.28)";
        ctx.lineWidth = 1;
        ctx.strokeRect(sx - 108, sy - 14, 216, 26);

        ctx.font = "bold 7px Consolas, monospace";
        ctx.fillStyle = "#5ce6ff";
        ctx.fillText(sign.line1, sx, sy - 4);

        ctx.font = "7px Consolas, monospace";
        ctx.fillStyle = "#d9f6ff";
        ctx.fillText(sign.line2, sx, sy + 7);
      }
      ctx.textAlign = "left";
    }

    _renderCursorGlow(ctx, mx, my) {
      const x = Math.round(mx);
      const y = Math.round(my);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.translate(x, y);
      ctx.fillStyle = getCachedRadialGlow(ctx, "cursor_glow", 1, 16, [
        [0, "rgba(180, 250, 255, 0.36)"],
        [1, "rgba(92, 230, 255, 0)"],
      ]);
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, TWO_PI);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = "rgba(180, 250, 255, 0.75)";
      ctx.fillRect(x - 4, y, 2, 1);
      ctx.fillRect(x + 3, y, 2, 1);
      ctx.fillRect(x, y - 4, 1, 2);
      ctx.fillRect(x, y + 3, 1, 2);
    }
  }

  window.addEventListener("DOMContentLoaded", () => {
    if (window.__glacierApertureInstance) return;
    const game = new GlacierApertureGame();
    window.__glacierApertureInstance = game;
    window.addEventListener(
      "unload",
      () => {
        game.destroy();
        window.__glacierApertureInstance = null;
      },
      { once: true }
    );
  });
})();
