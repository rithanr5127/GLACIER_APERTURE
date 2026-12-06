# ❄️ G1498 – GLACIER APERTURE

### A Realistic 2D Arctic Adventure Platformer

**G1498 – GLACIER APERTURE** is a challenging 2D atmospheric platformer built with vanilla **HTML5 Canvas**, **CSS3**, and **JavaScript**. Set across dangerous frozen glaciers and crevasse bridges, players must navigate icy terrain, align mechanical shutter blades on light apertures, capture crystallized silhouettes before their light budget fades, and outrun hazards in an unforgiving Arctic environment.

> *Master the aperture. Capture the light. Escape the shadow.*

---

## 🎮 Game Overview

| Detail | Description |
| :--- | :--- |
| **Game ID** | `G1498` |
| **Game Title** | `GLACIER APERTURE` |
| **Genre** | 2D Platformer |
| **Difficulty** | Hard |
| **Technology** | HTML5 Canvas, CSS3, JavaScript (Web Audio API & `localStorage`) |
| **Rendering** | 2D Canvas (`640×360` logical view, smooth high-DPI anti-aliased scaling) |
| **Game Structure** | Two Playable Levels (`Sector 01` & `Sector 02`) |
| **Platform** | Web Browser (Desktop, Tablet & Mobile) |
| **Project Type** | 2D Game Development |

---

## 🌌 Game Description

Explore perilous alpine ridges and crevasses where survival depends on precision, timing, and spatial awareness.

Players operate a mechanical circular iris aperture anchored near frozen silhouette prisms. By aligning the aperture shutters within the required angular tolerance and activating light exposure, players crystallize and capture silhouettes before the sector exposure budget runs out.

However, the glacier is never still. A dark delayed shadow retraces the player's exact path **3.0 seconds** behind, while active moving and shearing snow cornices trigger overhead icefalls and collapsing ice bridges.

*Every movement matters. Every alignment counts. One mistake can end the journey.*

---

## 🎯 Main Objective

Navigate icy ledges and crevasse bridges, align the mechanical aperture to capture every silhouette before your exposure timer depletes, avoid environmental hazards and the 3-second trailing shadow, and reach the unlocked exit portal.

---

## ⚙️ Core Gameplay Mechanics

### 1. Aperture Alignment
- Control mechanical rotating shutter blades using keyboard (`Q` / `E`), mouse cursor aiming, or on-screen touch rotation buttons.
- Monitor visual ring locking cues and HUD alignment readout (`±14°` in Level 1; precision `±9°` dual-ring iris in Level 2).
- Opening the shutter while misaligned rapidly drains limited light energy and triggers misalignment feedback.

### 2. Silhouette Capture
- Stand within range of a frozen silhouette prism (`120px`), align the aperture, and hold **Expose** (`Click`, touch button, or press `F` toggle) to channel the resonance capture beam.
- Capture all silhouettes in the sector (`2` in Level 1, `3` in Level 2) to unlock the exit portal.

### 3. Trailing Shadow Hazard (Exact 3.0s Delay)
- After an initial 3.0-second forming grace window (`FORMING` state at sector start or checkpoint respawn), a dark shadow emerges and retraces your recorded path with a **3.0-second delay**.
- Dynamic distance alerts (`CLEAR`, `APPROACHING`, `DANGER`) update both the HUD and spatial audio intensity.

### 4. Snow Cornice Hazards & Falling Ice
- Dormant in Level 1 for focused training, then active in Level 2 (`ALPINE ICEFIELD`).
- Watch for shaking fracture cracks, fuse timers, dashed drop lines, and crackling audio cues before overhead cornices shear or moving cornice bridges collapse beneath you.

### 5. Checkpoints & Respawn Recovery
- Safe-ledge surveyor checkpoint pylons save your spawn position, elapsed run time, remaining exposure budget, and captured nearby silhouettes.
- Upon failure (crevasse fall, cornice ice strike, or shadow interception — unless light exposure is depleted), retry directly from your active checkpoint or restart the full level.

### 6. Persistent Progression & Achievements
- Tracks best clear times, completion counts, total silhouettes captured, **8 unlockable achievements**, and the **Aurora Prism Core** dual-sector completion reward in browser `localStorage` (progress data stays strictly isolated from active level state and includes a confirmed reset option).

---

## 🏔️ Level Structure

### LEVEL 01 – FROZEN RIDGE (`Sector 01 // Tutorial`)
> **`Tutorial Level`**

Learn movement physics, aperture rotation, exposure budgeting, checkpoint relays, and outrunning your 3-second delayed shadow.

- **Objectives**:
  - Traverse frozen ledges and crevasse bridges (`1600px` course).
  - Align the `±14°` iris shutter within a `6.5s` exposure budget (`1.15s` capture duration).
  - Capture **2** silhouettes and unlock the exit portal across **2** checkpoints (*Ridge Relay*, *Bridge Approach*).
- **Level Characteristics**:
  - Controlled introductory pacing with dormant snow cornices.
  - Visual in-world tutorial signage guiding movement, aperture alignment, and delayed shadow behavior.

### LEVEL 02 – ALPINE ICEFIELD (`Sector 02 // Hard Challenge`)
> **`Hard Challenge`**

Master tight platforming over crumbling cornice bridges, overhead icefalls, narrow tolerance alignment, and relentless shadow tracking.

- **Objectives**:
  - Cross an extended `2400px` alpine course with active overhead and platform snow cornices.
  - Lock the precision `±9°` 10-blade shutter within a tighter `4.8s` exposure budget (`1.1s` capture duration).
  - Capture **3** silhouettes across **3** checkpoints (*Sector Alpha*, *Icefield Central*, *Summit Gate*) and enter the summit exit portal.
- **Level Characteristics**:
  - Active moving and collapsing snow cornices spawning ice shards and snow clumps.
  - Tighter exposure budget, stricter angular tolerance, and demanding crevasse jumps.

---

## 📜 Game Rules

1. Capture every required silhouette in the level to unlock the exit portal.
2. Align the aperture shutter within the active sector's tolerance before triggering light exposure.
3. Conserve exposure time (`6.5s` in Level 1, `4.8s` in Level 2); running out of light fails the run.
4. Keep moving ahead of your **3.0-second** delayed shadow—standing still or backtracking into its path results in interception.
5. Watch warning cracks and step quickly across unstable cornice bridges in Level 2.
6. Use checkpoints to recover from hazards, or choose full-level restart anytime (`R`).

---

## 🕹️ Controls

The game supports full desktop keyboard/mouse controls alongside multi-touch mobile/tablet controls.

### Keyboard & Mouse (Desktop)

| Action | Input |
| :--- | :--- |
| **Move Left / Right** | `A` / `D` or `Left` / `Right Arrow` |
| **Jump (Variable Height)** | `Space` (hold for higher jump) |
| **Aim Aperture** | Move `Mouse` cursor or rotate with `Q` / `E` |
| **Light Exposure** | Hold `Left Mouse Click` or toggle with `F` |
| **Pause / Resume** | `Esc` |
| **Retry Checkpoint / Restart** | `R` |
| **Toggle Mute** | `M` |

### Touch Controls (Mobile & Tablet)
Translucent ice-themed pointer controls automatically appear for touchscreen gameplay, supporting simultaneous movement, jumping, aperture rotation (`↺` / `↻`), and press-and-hold exposure without page zoom or accidental scrolling. Portrait orientation displays an optional landscape recommendation banner without locking access.

---

## ✨ Game Features

- Two hand-crafted levels (*Frozen Ridge* & *Alpine Icefield*) with escalating hazards.
- Smooth anti-aliased HTML5 Canvas rendering (`high` and `balanced` graphics presets) with organic aurora ribbons, layered sunlit/shadowed mountain massifs, crystal veins, snow icicles, volumetric capture beams, and articulated explorer animations.
- Circular iris shutter mechanics with per-level angular tolerance (`±14°` / `±9°`).
- Exact 3.0-second delayed trailing shadow with spectral afterimages and edge distance indicators.
- Dynamic snow cornices with fracture telegraphing, collapse physics, and falling shards/clumps.
- Safe-ledge checkpoints with live state snapshots and recovery flow.
- Synthesized Web Audio API wind ambience and reactive SFX with independent **Master**, **SFX**, and **Ambience** volume sliders plus quick mute.
- Dedicated live HUD (timer, silhouette pips, exposure bar, alignment gauge, shadow status, checkpoint feedback), settings, instructions, achievements gallery, and mobile safe-area responsiveness.

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **HTML5** | Semantic UI screens, HUD telemetry, canvas host, and accessible controls |
| **CSS3** | Frosted glassmorphism overlays, responsive breakpoints, safe-area insets, translucent touch UI |
| **JavaScript (ES6+)** | Fixed-timestep (`120 Hz`) physics engine, Canvas 2D rendering, input manager, state machine |
| **HTML5 Canvas** | Real-time layered parallax backgrounds, shader-style cached radial glows, particle simulation |
| **Web Audio API** | Procedural Arctic wind ambience and dynamic sound effects (respects autoplay restrictions) |
| **`localStorage`** | Safe persistent best times, run stats, achievements, and unlockable reward storage |

No external game engine, runtime library, or CDN dependency is required.

---

## 📁 Project Structure

```text
GLACIER_APERTURE/
│
├── index.html   # Main game structure, overlays, HUD, and touch controls
├── style.css    # Responsive frosted Arctic UI, safe-area insets, and layout rules
├── game.js      # Core engine, Canvas 2D rendering, physics, audio, progression, and levels
└── README.md    # Project documentation
```

---

## 🚀 How to Run the Game

### Option 1 – Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/rithanr5127/GLACIER_APERTURE.git
   ```
2. Open the project folder (`GLACIER_APERTURE`).
3. Open `index.html` directly in a modern web browser (Chrome, Edge, Firefox, or Safari).
4. *(Optional)* Serve the folder with any static HTTP server (e.g., `npx serve .` or VS Code Live Server) and open the local URL in your browser or on a mobile device over your local network.

### Option 2 – GitHub Repository
Visit the project repository:
- [GLACIER APERTURE – GitHub Repository](https://github.com/rithanr5127/GLACIER_APERTURE)

---

## 💻 System Requirements

- A modern HTML5-capable web browser (Chrome, Edge, Firefox, Safari).
- Windows, macOS, or Linux desktop environment, or an Android / iOS smartphone or tablet.
- Keyboard/mouse or touchscreen input.
- JavaScript enabled (`localStorage` optional—gracefully handles restricted storage).

---

## 🎨 Game Experience

**GLACIER APERTURE** blends precision platforming, optical puzzle alignment, and environmental survival inside a cohesive dark-navy and glacial-cyan visual aesthetic:

- Layered aurora skies, sunlit mountain massifs, snow drifts, and crystal cavern arches.
- Mechanical rotating shutter iris animations with lock chimes and resonance light beams.
- Responsive soundscapes that shift dynamically when shadows close in or cornices fracture.

---

## 🏁 Project Goal

Develop a self-contained, responsive, and visually atmospheric 2D browser platformer using core web standards—combining responsive physics, mechanical aperture puzzles, audio synthesis, progression systems, and cross-device accessibility without external frameworks.

---

## 👥 Project Information

- **Project**: G1498 – GLACIER APERTURE
- **Category**: 2D Game Development
- **Genre**: Platformer
- **Difficulty**: Hard
- **Development Technologies**: HTML5, CSS3, JavaScript

---

## 📄 License

No license has been specified for this repository. All rights and permissions remain with the respective project owner until a license is added.

---

<p align="center">
  <strong>❄️ GLACIER APERTURE</strong><br>
  <em>Master the aperture. Capture the light. Escape the shadow.</em>
</p>
