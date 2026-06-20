# Circuit Lab — PRD

## Original Problem Statement
Create a modern, interactive educational web application called "Circuit Lab" — a physics learning tool for electrical circuits. Italian UI. Two main sections: Theory + Simulation. PhET/Tinkercad-style professional academic interface (not a game).

## User Choices
- Language: **Italian**
- Visual style: **professional academic / PhET-style** (light theme, Inter typography)
- Authentication: none

## Architecture
- **Frontend**: React 19 + TailwindCSS + shadcn/ui + lucide-react
- **State**: client-side, persisted to `localStorage` under key `circuit-lab:v1`
- **Backend**: FastAPI (untouched)

## Phase 1 — ✅ Complete
- Sliders-based Ohm's law simulator (single resistor) + theory + water analogy

## Phase 2 — ✅ Complete (later refactored)
- Free-form circuit builder with multiple components, intelligent diagnostics, dark gaming aesthetic

## Phase 3 (2026-02-20) — ✅ Complete · Academic Refactor
- Complete visual overhaul: **light theme** (slate-50 background), **Inter font**, no neon/scanlines/grid/glow
- Two-section layout: **Theory** (left, ~40%) + **Simulation** (right, ~60%, sticky on desktop)
- Theory cards in clean textbook style: Tensione, Corrente, Resistenza, Legge di Ohm, Water analogy, Series circuits
- Simulation panel: battery selector (9V/12V), component palette (100/220/470/680 Ω + Lampadina), horizontal circuit flow with minimal cards
- **Bulb states** (subtle, no animation):
  - `off` → "Spenta", neutral gray
  - `on` → "Accesa", warm amber fill
  - `overload` → "Sovraccarico", muted red border + light red fill
- **Step-by-step calculations** panel (numbered list):
  1. R_tot = R₁ + R₂ + … = X Ω
  2. I = V / R_tot = V/X = Y mA
  3. P = V × I = Z W
- **Plain-language explanations** in academic tone (info/note/caution), no exclamation marks
- Current operating range bar (0–60 mA) with 3 zones + position marker
- All four readouts: V, R, I (mA + A), P (W)
- localStorage auto-save / restore (key `circuit-lab:v1`)

## Phase 4 (2026-02-20) — ✅ Complete · PhET / Falstad Schematic
- Replaced horizontal component cards with a **proper schematic diagram** (closed rectangular wire loop)
- Schematic symbols: battery cells (long/short with +/− leads), zigzag resistor, lamp = circle + X cross
- Bulb states drawn inside the SVG:
  - `off` → empty circle, slate stroke, label "Spenta"
  - `on` → warm amber fill + subtle static radial glow (r=30, opacity 0.55), label "Accesa"
  - `overload` → red circle stroke + 4 disjoint red filament segments (broken filament), label "Bruciata"
- Current direction arrows on the wires when current flows (no animated electrons)
- Remove handles are always visible (SVG `<g role="button">` with X cross), inside the schematic
- Deleted obsolete `/components/circuit/cards/` folder (BatteryCard / ResistorCard / BulbCard)

## Phase 5 (2026-02-20) — ✅ Complete · Parallel Circuit Mode
- Added **parallel-circuit mode** alongside the existing series mode (zero changes to series behavior)
- New `mode-selector` UI control above the battery selector: `In serie` / `In parallelo`
- Physics: `1/R_eq = Σ 1/Rᵢ` (treating bulb as a 50 Ω resistor on its own branch); current `I = V / R_eq`; same bulb thresholds (20–35 mA)
- New parallel schematic rendering in `CircuitFlow.jsx` (top + bottom bus with vertical branches; battery on the left, vertical resistor zigzag and vertical bulb symbols, current label `I_tot`)
- `lib/circuit.js`:
  - `CIRCUIT_MODES = ['series', 'parallel']`
  - `parallelResistance()` helper
  - `computeCircuit`, `calculationSteps`, `explain` all read `state.mode` and adapt output
  - `defaultCircuit()` returns `mode: 'series'`
  - `loadCircuit()` back-fills `mode` if missing or invalid (back-compat with old saves)
- Readout label switches "Resistenza" ↔ "Resistenza equivalente"
- localStorage persists `mode` along with the rest of the circuit

## Phase 6 (2026-02-20) — ✅ Complete · Topologia parallelo corretta + Crediti
- **Topologia parallelo rivisitata**: i resistori formano un blocco in parallelo (1/R_par = Σ 1/Rᵢ) e le lampadine sono collegate **in serie dopo il blocco** (non in parallelo con i resistori). R_tot = R_par + Σ R_lampada.
- Visualizzazione aggiornata: blocco di rami orizzontali in parallelo tra due bus verticali sul lato sinistro, poi le lampadine in serie sul filo superiore a destra del blocco.
- I passi di calcolo mostrano due step di resistenza (R_par del blocco + R_tot = R_par + lampadine) quando entrambi sono presenti.
- Nuova card teoria `theory-card-parallelo` "Resistenze in parallelo / Più rami che condividono la stessa tensione" con formula 1/R_par = Σ 1/Rᵢ ed esempio (100 ∥ 220 ≈ 68,75 Ω).
- Card crediti dedicata `credits-section` tra contenuto principale e footer: "Realizzato da **Enrico Fasoli** per il Capolavoro scolastico." + sottotitolo "Educational physics simulator for learning electrical circuits."
- Crediti aggiunti anche nel footer (`footer-credits`).
- Heading teoria rinominato "I circuiti elettrici" (era "in serie", troppo restrittivo ora che la teoria copre entrambi i tipi).

## Phase 7 — Backlog
### P0
- Parallel circuit support
- Unit-tests for `lib/circuit.js` (Vitest)
### P1
- Voltmeter and ammeter as draggable probes attached to specific nodes
- Save multiple named experiments (would require backend / accounts)
- Export to PDF lab report
### P2
- AC circuits + impedance basics
- i18n English/Spanish/French
- Touch-friendly mobile UX (remove-X button always visible)

## Notes / Known Limitations
- Remove (X) button on component cards is hidden until hover — touch users may not discover it
- Bulb modeled as constant 50 Ω (no temperature dependency)
- `lib/circuit.js` validates `batteryV` and components shape but not each component's `value`
- localStorage write happens on every state change (no debounce; acceptable since changes are user-driven)
