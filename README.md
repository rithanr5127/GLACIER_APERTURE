# ❄️ G1498 – GLACIER APERTURE

### A Realistic 2D Arctic Adventure Platformer

**G1498 – GLACIER APERTURE** is an atmospheric 2D action-puzzle platformer crafted with vanilla **HTML5 Canvas**, **CSS3**, and **JavaScript**. Set across perilous alpine ridges and glacial crevasse bridges, players navigate icy terrain, calibrate rotating mechanical shutter blades inside an optical iris, evaluate real-time focus sharpness to capture frozen silhouettes before light depletes, and outrun hazards in an unforgiving Arctic expanse.

> *Master the aperture. Capture the light. Escape the shadow.*

---

## 🎮 Game Overview

| Detail | Description |
| :--- | :--- |
| **Game ID** | `G1498` |
| **Game Title** | `GLACIER APERTURE` |
| **Genre** | 2D Action-Puzzle Platformer |
| **Difficulty** | Hard |
| **Technology Stack** | Vanilla HTML5, CSS3, ES6+ JavaScript, Canvas 2D, Web Audio API, `localStorage` |
| **Rendering Pipeline** | `640×360` logical Canvas with smooth high-DPI anti-aliased scaling (`high` & `balanced` presets) |
| **Game Structure** | Two Playable Sectors (`Sector 01 // Frozen Ridge` & `Sector 02 // Alpine Icefield`) |
| **Supported Platforms** | Desktop Browsers (Windows/macOS/Linux), Tablets & Mobile Touchscreens (Portrait & Landscape) |
| **External Dependencies** | None (100% self-contained vanilla web codebase) |

---

## 🌌 Game Description

Deep inside frozen glacier corridors, survival demands crisp platforming, optical precision, and situational awareness.

Equipped with a wrist-mounted circular shutter aperture, explorers approach crystallized silhouette prisms and align rotating shutter blades toward incoming skylight arcs. Opening the aperture evaluates live optical sharpness—rewarding dead-center focus locks with rapid crystallization while diagnosing misalignment direction or distance errors.

Every step leaves a temporal trace. After a **3.0-second** delay, a relentless dark shadow retraces your exact movement history. In deeper sectors, unstable **snow cornices** oscillate over abyssal gaps, crack under warning timers, and collapse into falling ice shards and snow clumps.

*Every movement matters. Every alignment counts. One mistake can end the journey.*

---

## 🎯 Main Objective

Traverse frozen ledges and crevasse bridges, align your aperture within angular tolerance to capture every sector silhouette before light energy runs out, avoid collapsing snow cornices and your **3.0-second** trailing shadow, and reach the unlocked Exit Portal.

---

## ⚙️ Core Gameplay Mechanics

### 1. Player Physics & Movement
- **Fixed-Timestep Engine (`120 Hz`)**: Frame-rate-independent deterministic simulation with sub-step accumulator clamping and interpolation.
- **Responsive Platforming**: Ground turnaround acceleration boost, tuned air control, apex gravity softening, variable jump height (`Space` hold/early release), coyote time (`0.105s`), and jump input buffering (`0.12s`).
- **Collision & Bridge Forgiveness**: Swept floor landing detection, horizontal carry synchronization on moving cornice platforms, anti-trap depenetration, and `<= 4px` upward corner-clip forgiveness on narrow ice bridges.

### 2. Intelligent Aperture Alignment & Silhouette Capture
- **Mechanical Iris Shutters**: Smooth unwrapped shutter blade articulation (`8` blades in Sector 01; `10`-blade dual-ring precision iris in Sector 02).
- **Optical Sharpness Evaluation**: Combines angular precision (`alignmentQuality`) and proximity focus inside `120px` range to compute live **Sharpness (`%`)** and drive sharpness-weighted capture speed (`0.86× – 1.14×`).
- **Actionable Misalignment Diagnostics**: Exposing off-axis or outside range triggers non-spammy directional telemetry (`ROTATE ↺ / ↻`, `OFF-AXIS`, `MOVE CLOSER TO PRISM`) alongside HUD sharpness status (`SHARP xx%`) and dotted approach range arcs.
- **Portal Unlock**: Capturing all sector silhouettes unlocks the swirling Exit Aperture Portal.

### 3. Three-Second Trailing Shadow Hazard
- **Exact 3.0s Delay History**: Records timestamped player positions, velocities, facing, and animation states into a circular buffer for smooth interpolated pursuit exactly **3.0 seconds** behind.
- **Spawn & Respawn Grace**: Guarantees a clean `3.0s` `FORMING` countdown both at sector start and after every checkpoint respawn (`originTime` anchored to checkpoint time).
- **Threat Awareness**: Displays countdown timer (`IN x.xs`), `TRACKING`, `CLOSE` (`<= 145px`), `DANGER` (`<= 72px`) HUD alerts, off-screen directional distance tags, afterimage trails, and escalating ambient tension.

### 4. Snow Cornice Hazard System
- **Dormant vs. Active Cycles**: Dormant in Sector 01 for onboarding; active across Sector 02 (`ALPINE ICEFIELD`).
- **Telegraphed Hazards**: Overhead and platform cornices display shaking motion, branching fracture cracks, countdown fuse bars, dashed drop trajectories, and warning chimes before shearing into `FallingIceHazard` icicle shards and frosted snow clumps.
- **Fair Reform & Reset**: Collapsed bridge cornices wait safely if the player overlaps their reform volume and reset cleanly on checkpoint retry or level restart.

### 5. Safe-Ledge Checkpoints & Recovery
- Surveyor lantern checkpoints save spawn coordinates, elapsed clock, remaining exposure budget, and captured nearby silhouettes.
- Unless light energy is depleted (`0.0s`), failures (`CREVASSE FALL`, `CRUSHED BY CORNICE ICE`, `SHADOW INTERCEPTION`) allow immediate recovery from the active checkpoint (`R` or **Retry Checkpoint**) or a clean **Restart Full Level**.

---

## 🏔️ Playable Levels & Objectives

### LEVEL 01 – FROZEN RIDGE (`Sector 01 // Tutorial`)
> **`Tutorial Level`**

Learn movement cadence, mechanical iris alignment, optical sharpness locking, checkpoint relays, and 3-second shadow evasion across stable glacial terrain.

| Attribute | Specification |
| :--- | :--- |
| **Course Length** | `1600px` |
| **Silhouettes Required** | `2` |
| **Exposure Budget** | `6.5s` (`1.15s` base capture) |
| **Alignment Tolerance** | `±14°` (`8`-blade iris) |
| **Checkpoints** | `2` (*Ridge Relay*, *Bridge Approach*) |
| **Snow Cornices** | Inactive |

### LEVEL 02 – ALPINE ICEFIELD (`Sector 02 // Challenge`)
> **`Hard Challenge`**

Navigate an extended alpine course filled with narrow crevasse bridges, patrolling/crumbling cornice platforms, overhead icefalls, stricter alignment tolerance, and tighter light budgeting.

| Attribute | Specification |
| :--- | :--- |
| **Course Length** | `2400px` |
| **Silhouettes Required** | `3` |
| **Exposure Budget** | `4.8s` (`1.1s` base capture) |
| **Alignment Tolerance** | `±9°` (`10`-blade dual-ring precision iris) |
| **Checkpoints** | `3` (*Sector Alpha*, *Icefield Central*, *Summit Gate*) |
| **Snow Cornices** | Active (moving overhead & collapsing bridge platforms) |

---

## 📜 Gameplay Rules

1. Capture every frozen silhouette in the sector (`2` in Level 1, `3` in Level 2) to unlock the Exit Portal.
2. Align the aperture pointer inside the golden skylight tolerance arc within `120px` prism range before channeling light exposure.
3. Conserve exposure time (`6.5s` in Level 1, `4.8s` in Level 2); reaching `0.0s` before capturing all silhouettes terminates the run.
4. Keep moving ahead of your **3.0-second** delayed shadow—standing idle or backtracking into its path triggers **Shadow Interception**.
5. Observe fracture cracks and warning chimes on Level 2 snow cornices before crossing or standing beneath them.
6. Pausing (`Esc`) freezes all gameplay timers, physics, cornices, falling hazards, and shadow pursuit.

---

## 🕹️ Controls

Full desktop keyboard/mouse controls and mobile/tablet multi-touch pointer controls are supported simultaneously without conflicts.

### Keyboard & Mouse (Desktop)

| Action | Input |
| :--- | :--- |
| **Move Left / Right** | `A` / `D` or `Left` / `Right Arrow` |
| **Jump (Variable Height)** | `Space` (hold for full arc, release early for short hop) |
| **Rotate / Aim Aperture** | `Mouse` cursor aim or `Q` (counter-clockwise) / `E` (clockwise) |
| **Activate Light Exposure** | Hold `Left Mouse Click` or toggle with `F` |
| **Pause / Resume / Close Modal** | `Esc` |
| **Retry Checkpoint / Quick Restart** | `R` |
| **Toggle Audio Mute** | `M` |

### Mobile & Tablet Touch Controls
- Translucent ice-themed pointer buttons (`LEFT`, `RIGHT`, `JUMP`, `ROT L ↺`, `ROT R ↻`, `LIGHT ☀`) render cleanly in safe screen insets (`env(safe-area-inset-*)`) without page zoom or accidental scrolling.
- Uses per-pointer tracking (`pointerdown`, `pointerup`, `pointercancel`, `lostpointercapture`) supporting simultaneous movement + jump + rotation + press-and-hold exposure with zero stuck buttons.
- Portrait screens show an optional, non-blocking landscape orientation suggestion (`Continue` dismissible).

---

## 🏆 Progress, Interactive Floating Awards & Aurora Prism Core

GLACIER APERTURE includes a full **Expedition Archive**, interactive **Floating 3D Achievement Awards**, and persistent milestone tracking—earned strictly through real gameplay conditions.

### 8 Unlockable Achievements

| Award | Rarity | Category | Unlock Condition |
| :--- | :--- | :--- | :--- |
| **FIRST EXPOSURE** | `COMMON` | Optics | Capture your first frozen silhouette. |
| **LIGHT COLLECTOR** | `RARE` | Archive | Capture `5` cumulative silhouettes across expeditions. |
| **RIDGE PIONEER** | `COMMON` | Expedition | Complete Sector 01 // Frozen Ridge. |
| **ICEFIELD SURVIVOR** | `RARE` | Expedition | Complete Sector 02 // Alpine Icefield. |
| **GLACIAL PRECISION** | `EPIC` | Mastery | Clear any sector with `0` checkpoint retries. |
| **SUB-ZERO SPRINT** | `EPIC` | Velocity | Clear Sector 01 in `≤ 45.0s` or Sector 02 in `≤ 70.0s`. |
| **PHOTON STEWARD** | `RARE` | Optics | Finish any sector with `≥ 1.8s` exposure remaining. |
| **AURORA MASTER** | `LEGENDARY` | Crown | Complete both Sector 01 and Sector 02. |

### Interactive Award System & Aurora Prism Core
- **Custom Vector Medals**: Each achievement features bespoke engraved metallic/crystalline SVG artwork tailored to its rarity tier.
- **Queued Floating Award Celebrations**: Earned achievements enter a deduplicated notification queue displaying one 3D-tilting floating medal at a time with subtle ice sparkle bursts and optional crystalline **Award Chimes** (toggleable in **Settings**).
- **Tap/Click-to-Inspect Modal**: Clicking any trophy card, **Recently Earned** chip, **Aurora Prism Core** card, or live floating toast opens the **Award Inspector** showing an enlarged rotating emblem, rarity, earned timestamp, condition, and live progress bar (automatically pausing active play if opened mid-run).
- **Special Legendary Reward — Aurora Prism Core**: Completing both sectors unlocks the crystalline **Aurora Prism Core**, triggering a dedicated Legendary reveal and enabling a prismatic cosmic shimmer ring around your explorer's iris on all future runs.
- **Safe Persistence & Confirmation Reset**: Progress (`glacier_aperture_progress_v1`) and audio/display preferences (`glacier_aperture_settings_v1`) persist safely in `localStorage` with fallback handling if storage is restricted, legacy save migration, unread `NEW` badges, and confirmation-guarded reset buttons inside both **Progress & Achievements** and **Settings**.

---

## 🎨 Realistic Arctic Environment, Visuals & Audio

- **Visual Atmosphere**: Frosted glassmorphism UI with optical crest emblem, multi-layer continuous aurora ribbons, faceted alpine mountain massifs with sunlit ridges, carved monoliths & ice arches, glacier platforms with subsurface crystal veins, scalloped snow drifts, moving specular sheen, hanging icicles, depth-layered snowfall, crimson-frost defeat flash, and glacial iris transition wipes.
- **Performance Optimization**: Cached Canvas gradient tables (`WeakMap`), off-screen entity culling, throttled particle allocations, `high` / `balanced` graphics presets, and full listener/audio-node cleanup on destroy.
- **Web Audio API Synthesis**: Procedural glacial wind ambience responding dynamically to level state and shadow danger, paired with synthesized sound effects for footsteps/jumps/landings, shutter open/close, alignment lock chimes, capture arpeggios, warning alerts, cornice collapses, UI crystal taps, and achievement fanfares—respecting browser autoplay and visibility suspension rules with independent **Master**, **SFX**, **Ambience** sliders, **Mute**, and **Award Chimes** toggles.

---

## 📱 Responsive Interface & Supported Devices

Designed intentionally across **Windows/macOS/Linux Desktop**, **Laptops**, **Tablets**, and **Mobile Phones** (both portrait and landscape):
- Non-overlapping dedicated top HUD adapting compactly on smaller viewports (`< 820px`, `< 560px`, short landscape `< 460px` height).
- Automatic DPR canvas scaling (`_handleResize` listening to `resize`, `orientationchange`, `screen.orientation`, `visualViewport`, and `fullscreenchange`) recalculating pointer coordinates accurately.
- Full keyboard accessibility (`Tab`, `Enter`, `Esc`, visible focus rings) and `@media (prefers-reduced-motion: reduce)` support.

---

## 📁 Project Structure

```text
GLACIER_APERTURE/
│
├── index.html   # Semantic UI overlays, Expedition Archive, Award Inspector, HUD & touch controls
├── style.css    # Midnight-navy & frosted Arctic styling, 3D award animations & responsive layouts
├── game.js      # Core 120 Hz physics engine, Canvas renderer, AI hazards, audio, progression & UI
└── README.md    # Complete project documentation
```

---

## 🚀 How to Run the Game

### Option 1 – Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/rithanr5127/GLACIER_APERTURE.git
   ```
2. Navigate into the `GLACIER_APERTURE` folder.
3. Open `index.html` in a modern browser (Chrome, Edge, Firefox, or Safari).
4. *(Optional)* Serve locally using any static server (such as `npx serve .` or VS Code Live Server) to test over LAN on a mobile device or tablet.

### Option 2 – GitHub Repository
- [GLACIER APERTURE – GitHub Repository](https://github.com/rithanr5127/GLACIER_APERTURE)

---

## 💻 System Requirements

- Modern HTML5-capable browser (Chrome, Edge, Firefox, or Safari).
- Windows, macOS, or Linux desktop/laptop, or an Android / iOS mobile phone or tablet.
- Keyboard + mouse or touchscreen input.
- JavaScript enabled (`localStorage` recommended for persistent saves and settings).

---

## 👥 Project Information & Credits

- **Project ID**: G1498 – GLACIER APERTURE
- **Genre**: 2D Platformer
- **Difficulty**: Hard
- **Repository**: [github.com/rithanr5127/GLACIER_APERTURE](https://github.com/rithanr5127/GLACIER_APERTURE)
- **Built With**: Vanilla HTML5 Canvas, CSS3, ES6+ JavaScript, Web Audio API

---

## 📄 License

No license has been specified for this repository. All rights remain with the respective project owner until a license is added.

---

<p align="center">
  <strong>❄️ G1498 – GLACIER APERTURE</strong><br>
  <em>Master the aperture. Capture the light. Escape the shadow.</em>
</p>
