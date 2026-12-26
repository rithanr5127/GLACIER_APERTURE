# ❄️ G1498 – GLACIER APERTURE

### A Realistic 2D Arctic Adventure Platformer

**G1498 – GLACIER APERTURE** is an atmospheric **five-sector** 2D action-puzzle platformer crafted with vanilla **HTML5 Canvas**, **CSS3**, and **JavaScript**. Set across alpine ridges, crevasse bridges, crystal caverns, deep vertical chasms, and an aurora-lit polar zenith, players calibrate mechanical shutter blades, tune optical refraction prisms, navigate dynamic vertical lifts and Arctic wind gusts, capture frozen silhouettes before light depletes, and outrun their temporal shadow.

> *Master the aperture. Capture the light. Escape the shadow.*

---

## 🎮 Game Overview

| Detail | Description |
| :--- | :--- |
| **Game ID** | `G1498` |
| **Game Title** | `GLACIER APERTURE` |
| **Genre** | 2D Action-Puzzle Platformer |
| **Difficulty** | Progressive (`Standard` → `Master`) |
| **Technology Stack** | Vanilla HTML5, CSS3, ES6+ JavaScript, Canvas 2D, Web Audio API, `localStorage` |
| **Rendering Pipeline** | `640×360` logical Canvas with high-DPI anti-aliased scaling (`high` & `balanced` presets) |
| **Game Structure** | Five Playable Sectors (`01 Frozen Ridge` → `05 Aurora Crown`) |
| **Supported Platforms** | Desktop Browsers (Windows/macOS/Linux), Tablets & Mobile Touchscreens (Portrait & Landscape) |
| **External Dependencies** | None (100% self-contained vanilla web codebase) |

---

## 🌌 Game Description

Deep inside frozen glacier corridors, survival demands crisp platforming, optical precision, and situational awareness.

Equipped with a wrist-mounted circular shutter aperture, explorers approach crystallized silhouette prisms and align rotating shutter blades toward incoming skylight arcs. Opening the aperture evaluates live optical sharpness—rewarding dead-center focus locks with rapid crystallization while diagnosing misalignment direction or distance errors.

Every step leaves a temporal trace. After an exact **3.0-second** delay, a relentless dark shadow retraces your exact movement history. Across deeper sectors, players also confront collapsing **snow cornices**, interactive **crystal refraction prisms**, oscillating **crystal shutter blockers**, pulsing **cavern energy beams**, **moving vertical ice lifts**, and timed **Arctic wind gusts**.

*Every movement matters. Every alignment counts. One mistake can end the journey.*

---

## 🎯 Main Objective

Navigate all five glacial sectors, solve optical refraction and synchronization puzzles, align your mechanical iris within sector tolerance to capture all required silhouettes before exposure energy runs out, survive hazards and your **3.0-second** trailing shadow, and enter each sector's unlocked Exit Portal.

---

## ⚙️ Core Gameplay Mechanics

### 1. Player Physics & Movement (`120 Hz` Fixed-Timestep Engine)
- **Frame-Rate Independent Physics**: Fixed `120 Hz` (`1/120s`) simulation sub-steps with accumulator clamping and render interpolation.
- **Responsive Platforming**: Ground turnaround acceleration boost, tuned air control, apex gravity softening, variable jump height (`Space` hold/release), coyote time (`0.105s`), and jump buffering (`0.12s`).
- **Moving Platform Synchronization**: Carries both horizontal (`deltaX`) and vertical (`deltaY`) displacement seamlessly on oscillating ice lifts and shuttles with swept collision guards (`<= 4px` bridge corner forgiveness).

### 2. Mechanical Aperture Alignment & Silhouette Capture
- **Articulated Shutter Blades**: Smoothly rotating `8`-blade (Sector 01) and `10`-blade dual-ring precision irises (Sectors 02–05) with tightening angular tolerances (`±14°` → `±7°`).
- **Optical Sharpness Evaluation**: Combines angular precision (`alignmentQuality`) and proximity focus inside `120px` range to drive live **Sharpness (`%`)** and capture speed (`0.86× – 1.14×`).
- **Real-Time Diagnostics**: Exposing off-axis, outside range, or without required prism refraction triggers clear telemetry cues (`ROTATE ↺ / ↻`, `OFF-AXIS`, `NEEDS PRISM`, `BEAM BLOCKED`).

### 3. Crystal Refraction & Multi-Aperture Synchronization
- **Interactive Crystal Prisms** (*Sectors 03 & 05*): Rotate prism pedestals (`W`, `↑`, `G`, direct Canvas Click, or touch `TUNE ◈`) to redirect ambient light rays toward linked silhouettes past solid platform geometry and oscillating shutter blockers (`CrystalObstacle`).
- **Genuine Raycast Validation**: Real segment-vs-AABB and ray-vs-circle intersection checks verify whether refracted beams genuinely strike their target (`ALIGNED`) or are intercepted (`BLOCKED` / `MISALIGNED`).
- **Sequential Convergence Sync** (*Sector 05*): Upstream prism stations power downstream relays (`P1 → P2 → P3 → Convergence Prism #4`), and the final Aurora Crown portal stays locked until all 4 silhouettes are captured and Convergence Prism `#4` strikes the portal core.

### 4. Vertical Chasms, Wind Gusts, Cornices & Trailing Shadow
- **Exact 3.0s Trailing Shadow**: Records timestamped movement states and chases smoothly **3.0 seconds** behind (including clean `3.0s` grace countdown after level start or checkpoint respawn), with `CLOSE` (`<= 145px`) / `DANGER` (`<= 72px`) alerts and off-screen indicators.
- **Snow Cornices** (*Sectors 02–05*): Telegraphed shaking fissures and warning chimes precede falling `FallingIceHazard` icicle shards and collapsing ice bridge ledges.
- **Vertical Lifts & Wind Zones** (*Sectors 04–05*): Smooth endpoint-paused vertical elevators (`MovingPlatform`), chasm updrafts that boost jump lift, and crosswind gusts (`WindZone`) with pre-gust warnings.
- **Checkpoints & Instant Recovery**: Lantern checkpoints snapshot respawn position, elapsed time, exposure remaining, and captured silhouettes (keeping completed local prism relays aligned on checkpoint respawn).

---

## 🏔️ Five Playable Sectors & Objectives

| Sector | Level Title | Mechanic Focus | Silhouettes | Exposure | Iris Tolerance | Hazards |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **01** | **FROZEN RIDGE** | Iris Calibration | `2` | `6.5s` | `±14°` | 3.0s Trailing Shadow |
| **02** | **ALPINE ICEFIELD** | Moving Cornices | `3` | `4.8s` | `±9°` | Moving Cornices, Overhead Icefalls, 3.0s Shadow |
| **03** | **CRYSTAL VEIL** | Crystal Refraction | `3` | `4.9s` | `±8°` | Crystal Prisms, Shutter Blockers, Pulsing Beams, Cornices, 3.0s Shadow |
| **04** | **FROSTFALL ABYSS** | Vertical Chasm & Wind | `4` | `5.2s` | `±8°` | Deep Vertical Chasm Camera, Vertical Lifts, Wind Gusts, Icefalls, 3.0s Shadow |
| **05** | **AURORA CROWN** | Multi-Aperture Sync | `4` | `5.5s` | `±7°` | Sequential Prisms `#1→#4`, Portal Sync, Lifts, Wind Gales, Beams, Cornices, 3.0s Shadow |

---

## 🕹️ Controls

Full desktop keyboard/mouse controls and mobile/tablet multi-touch pointer controls work seamlessly together.

### Keyboard & Mouse (Desktop)

| Action | Input |
| :--- | :--- |
| **Move Left / Right** | `A` / `D` or `Left` / `Right Arrow` |
| **Jump (Variable Height)** | `Space` (hold for full height, release early for short hop) |
| **Rotate / Aim Aperture** | `Mouse` cursor aim or `Q` (counter-clockwise) / `E` (clockwise) |
| **Activate Light Exposure** | Hold `Left Mouse Click` or toggle with `F` |
| **Tune Crystal Prisms** | `W`, `Up Arrow`, `G`, or `Click` directly on nearby prism |
| **Pause / Resume / Close Modal** | `Esc` |
| **Retry Checkpoint / Quick Restart** | `R` |
| **Toggle Audio Mute** | `M` |

### Mobile & Tablet Touch Controls
- Translucent ice-themed touch buttons (`LEFT`, `RIGHT`, `JUMP`, `ROT L ↺`, `ROT R ↻`, `LIGHT ☀`, and contextual `TUNE ◈` in prism sectors) stay inside mobile safe-area insets (`env(safe-area-inset-*)`) without zooming or scrolling.
- Per-pointer multi-touch tracking (`pointerdown`, `pointerup`, `pointercancel`, `lostpointercapture`) prevents stuck inputs across simultaneous actions and orientation shifts.

---

## 🏆 Progress, 12 Achievements & Expedition Rewards

GLACIER APERTURE tracks 5-sector records, per-sector best times, lifetime captures, **12 unlockable achievements**, and **2 special iris rewards**—all triggered strictly through verified gameplay and persisted safely in `localStorage` with backward-compatible 2-level save migration.

### 12 Unlockable Achievements

| Award | Rarity | Category | Unlock Condition |
| :--- | :--- | :--- | :--- |
| **FIRST EXPOSURE** | `COMMON` | Optics | Capture your first frozen silhouette. |
| **LIGHT COLLECTOR** | `RARE` | Archive | Capture `5` cumulative silhouettes across expeditions. |
| **RIDGE PIONEER** | `COMMON` | Expedition | Complete Sector 01 // Frozen Ridge. |
| **ICEFIELD SURVIVOR** | `RARE` | Expedition | Complete Sector 02 // Alpine Icefield. |
| **CRYSTAL CARTOGRAPHER** | `RARE` | Optics | Complete Sector 03 // Crystal Veil. |
| **ABYSS DESCENDER** | `RARE` | Chasm | Complete Sector 04 // Frostfall Abyss. |
| **AURORA ASCENDANT** | `EPIC` | Summit | Complete Sector 05 // Aurora Crown. |
| **GLACIAL PRECISION** | `EPIC` | Mastery | Clear any sector with `0` checkpoint retries. |
| **SUB-ZERO SPRINT** | `EPIC` | Velocity | Beat a sector speedrun target (`01 ≤ 45s`, `02 ≤ 70s`, `03 ≤ 82s`, `04 ≤ 94s`, `05 ≤ 98s`). |
| **PHOTON STEWARD** | `RARE` | Optics | Finish any sector with `≥ 1.8s` exposure remaining. |
| **AURORA MASTER** | `LEGENDARY` | Crown | Complete foundational Sectors `01` & `02` (unlocks **Aurora Prism Core**). |
| **FIVE HORIZON CONQUEROR** | `LEGENDARY` | Horizon | Verify completion of all `5` glacial sectors (`01–05`, unlocks **Five Horizon Crown**). |

### Interactive Floating Awards & Dual Special Rewards
- **Custom Vector Medals & Inspector**: Unlocked medals enter a deduplicated floating toast queue and populate the **Expedition Archive**, where clicking/tapping any card, toast, or reward banner opens the **Award Inspector**.
- **Aurora Prism Core (`Sectors 01 & 02`)**: Preserves the classic dual-sector reward unlocking a cyan-violet cosmic shimmer around your explorer's iris.
- **Five Horizon Crown (`All 5 Sectors Verified`)**: Ultimate five-sector completion reward adding an outer golden-emerald zenith star halo around your iris and unlocking the 5-sector mastery banner on the Final Victory screen.
- **Safe Save Migration & Reset**: Migrates older 2-level saves seamlessly without losing earned unlocks and offers confirmation-guarded reset controls inside both **Progress & Achievements** and **Settings**.

---

## 📁 Project Structure

```text
GLACIER_APERTURE/
│
├── index.html   # UI overlays, 5-sector selector, Expedition Archive, HUD & touch controls
├── style.css    # Arctic frosted styling, responsive portrait/landscape rules & animations
├── game.js      # 120 Hz physics, 5 levels, prisms/lifts/wind, shadow AI, audio & saves
└── README.md    # Project documentation
```

---

## 🚀 How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/rithanr5127/GLACIER_APERTURE.git
   ```
2. Open the `GLACIER_APERTURE` folder and launch `index.html` in a modern browser (or serve via a local static server such as `npx serve .` to test over LAN on phones/tablets).

---

## 💻 System Requirements

- Modern HTML5 browser (Chrome, Edge, Firefox, or Safari) on Windows/macOS/Linux or iOS/Android.
- Keyboard + mouse or touchscreen input with JavaScript enabled.

---

<p align="center">
  <strong>❄️ G1498 – GLACIER APERTURE</strong><br>
  <em>Master the aperture. Capture the light. Escape the shadow.</em>
</p>
