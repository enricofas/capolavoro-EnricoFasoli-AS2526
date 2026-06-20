/**
 * Schematic-style series circuit (Falstad / Walter Fendt inspired).
 *
 *  +----[ comp ]----[ comp ]----[ comp ]----+
 *  |                                        |
 * BAT                                       |
 *  |                                        |
 *  +----------------------------------------+
 *
 *  - Pure 2D schematic symbols, no photorealism.
 *  - Subtle radial glow on bulb when ON (no animation).
 *  - Broken filament indicator when OVERLOAD.
 *  - Tiny current-direction arrows on the wires when current is flowing.
 */
export default function CircuitFlow({ circuit, computed, onRemove }) {
  const { components, batteryV, mode = 'series' } = circuit;
  const { bulbState, currentMA, hasClosedLoop } = computed;
  const active = hasClosedLoop && currentMA > 0.01;

  if (mode === 'parallel') {
    return (
      <ParallelSchematic
        components={components}
        batteryV={batteryV}
        bulbState={bulbState}
        active={active}
        onRemove={onRemove}
      />
    );
  }

  // ---- SERIES schematic (existing, unchanged) ----

  // SVG geometry
  const W = 800;
  const H = 260;
  const PAD_L = 80;
  const PAD_R = 40;
  const TOP_Y = 60;
  const BOT_Y = 200;
  const BAT_X = PAD_L;
  const RIGHT_X = W - PAD_R;
  const FIRST_X = BAT_X + 30; // start of usable top wire
  const LAST_X = RIGHT_X - 10;

  const compCount = components.length;
  const slotWidth = compCount > 0 ? (LAST_X - FIRST_X) / compCount : 0;
  const positions = components.map((_, i) => FIRST_X + slotWidth * (i + 0.5));

  const wireColor = active ? "#334155" : "#94a3b8";
  const wireWidth = 1.6;

  return (
    <div className="rounded-md border border-slate-200 bg-white" data-testid="circuit-flow">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Schema elettrico del circuito in serie"
      >
        <defs>
          <radialGradient id="bulb-glow-on" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#fcd34d" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
          </marker>
        </defs>

        {/* === BATTERY (left vertical) === */}
        <BatterySymbol
          x={BAT_X}
          y1={TOP_Y}
          y2={BOT_Y}
          voltage={batteryV}
          color={wireColor}
        />

        {/* === TOP WIRE (with component slots) === */}
        {compCount === 0 ? (
          <line x1={BAT_X} y1={TOP_Y} x2={RIGHT_X} y2={TOP_Y} stroke={wireColor} strokeWidth={wireWidth} />
        ) : (
          <>
            {/* segment from battery to first component */}
            <line x1={BAT_X} y1={TOP_Y} x2={positions[0] - 30} y2={TOP_Y} stroke={wireColor} strokeWidth={wireWidth} />
            {/* segments between components */}
            {positions.slice(0, -1).map((p, i) => (
              <line
                key={`seg-${i}`}
                x1={p + 30}
                y1={TOP_Y}
                x2={positions[i + 1] - 30}
                y2={TOP_Y}
                stroke={wireColor}
                strokeWidth={wireWidth}
              />
            ))}
            {/* segment after last component */}
            <line
              x1={positions[positions.length - 1] + 30}
              y1={TOP_Y}
              x2={RIGHT_X}
              y2={TOP_Y}
              stroke={wireColor}
              strokeWidth={wireWidth}
            />
          </>
        )}

        {/* === RIGHT WIRE === */}
        <line x1={RIGHT_X} y1={TOP_Y} x2={RIGHT_X} y2={BOT_Y} stroke={wireColor} strokeWidth={wireWidth} />

        {/* === BOTTOM WIRE (return) === */}
        <line x1={BAT_X} y1={BOT_Y} x2={RIGHT_X} y2={BOT_Y} stroke={wireColor} strokeWidth={wireWidth} />

        {/* === CURRENT DIRECTION ARROWS === */}
        {active && (
          <>
            <line
              x1={BAT_X + 50}
              y1={TOP_Y}
              x2={BAT_X + 70}
              y2={TOP_Y}
              stroke="#475569"
              strokeWidth={1.6}
              markerEnd="url(#arrow)"
            />
            <line
              x1={RIGHT_X}
              y1={BOT_Y - 30}
              x2={RIGHT_X}
              y2={BOT_Y - 10}
              stroke="#475569"
              strokeWidth={1.6}
              markerEnd="url(#arrow)"
            />
            <line
              x1={BAT_X + 70}
              y1={BOT_Y}
              x2={BAT_X + 50}
              y2={BOT_Y}
              stroke="#475569"
              strokeWidth={1.6}
              markerEnd="url(#arrow)"
            />
            <text
              x={BAT_X + 90}
              y={TOP_Y - 8}
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              fill="#475569"
            >
              I
            </text>
          </>
        )}

        {/* === COMPONENTS === */}
        {components.map((c, i) => (
          <ComponentSlot
            key={c.id}
            x={positions[i]}
            y={TOP_Y}
            component={c}
            bulbState={bulbState}
            wireColor={wireColor}
            onRemove={() => onRemove(c.id)}
          />
        ))}

        {/* Empty-state hint (drawn inside svg so it scales) */}
        {compCount === 0 && (
          <text
            x={W / 2}
            y={(TOP_Y + BOT_Y) / 2}
            textAnchor="middle"
            fontFamily="Inter, system-ui, sans-serif"
            fontSize="13"
            fill="#94a3b8"
            data-testid="empty-circuit"
          >
            Aggiungi un componente per chiudere il circuito
          </text>
        )}

        {/* Corner labels */}
        <text
          x={20}
          y={H - 12}
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
          fill="#94a3b8"
          letterSpacing="1"
        >
          Schema · Circuito in serie · DC
        </text>
        <text
          x={W - 20}
          y={H - 12}
          textAnchor="end"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
          fill="#94a3b8"
        >
          {compCount} component{compCount === 1 ? "e" : "i"}
        </text>
      </svg>
    </div>
  );
}

/* ---------------- helpers ---------------- */

function BatterySymbol({ x, y1, y2, voltage, color }) {
  // Vertical battery: two pairs of long/short cells on the left wire
  const mid = (y1 + y2) / 2;
  return (
    <g data-testid="battery-card">
      {/* Lead wires */}
      <line x1={x} y1={y1} x2={x} y2={mid - 22} stroke={color} strokeWidth={1.6} />
      <line x1={x} y1={mid + 22} x2={x} y2={y2} stroke={color} strokeWidth={1.6} />
      {/* Long cell (+) */}
      <line x1={x - 12} y1={mid - 22} x2={x + 12} y2={mid - 22} stroke="#334155" strokeWidth={2} />
      {/* Short cell (−) */}
      <line x1={x - 6} y1={mid - 14} x2={x + 6} y2={mid - 14} stroke="#334155" strokeWidth={2} />
      {/* Second pair for clarity */}
      <line x1={x - 12} y1={mid + 14} x2={x + 12} y2={mid + 14} stroke="#334155" strokeWidth={2} />
      <line x1={x - 6} y1={mid + 22} x2={x + 6} y2={mid + 22} stroke="#334155" strokeWidth={2} />
      {/* + and − labels */}
      <text x={x - 22} y={mid - 18} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#475569">
        +
      </text>
      <text x={x - 22} y={mid + 26} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#475569">
        −
      </text>
      {/* Voltage label */}
      <text
        x={x + 22}
        y={mid + 4}
        fontFamily="JetBrains Mono, monospace"
        fontSize="13"
        fontWeight="600"
        fill="#0f172a"
      >
        {voltage} V
      </text>
    </g>
  );
}

function ComponentSlot({ x, y, component, bulbState, wireColor, onRemove }) {
  return (
    <g className="cursor-default" data-testid={`flow-${component.type}-${component.id}`}>
      {component.type === "resistor" ? (
        <ResistorSymbol x={x} y={y} value={component.value} color={wireColor} />
      ) : (
        <BulbSymbol x={x} y={y} state={bulbState} id={component.id} />
      )}

      {/* Remove handle (always visible, small) */}
      <g
        transform={`translate(${x + 22}, ${y - 32})`}
        style={{ cursor: "pointer" }}
        onClick={onRemove}
        data-testid={`remove-${component.id}`}
        aria-label="Rimuovi componente"
        role="button"
      >
        <title>Rimuovi</title>
        <circle cx="0" cy="0" r="8" fill="white" stroke="#cbd5e1" strokeWidth="1" />
        <line x1="-3.5" y1="-3.5" x2="3.5" y2="3.5" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="-3.5" y1="3.5" x2="3.5" y2="-3.5" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </g>
  );
}

function ResistorSymbol({ x, y, value, color }) {
  // Width 60px zigzag centered on x at height y
  const w = 60;
  const half = w / 2;
  return (
    <g>
      {/* Leads */}
      <line x1={x - half} y1={y} x2={x - 26} y2={y} stroke={color} strokeWidth={1.6} />
      <line x1={x + 26} y1={y} x2={x + half} y2={y} stroke={color} strokeWidth={1.6} />
      {/* Zigzag */}
      <polyline
        points={`${x - 26},${y} ${x - 20},${y - 8} ${x - 12},${y + 8} ${x - 4},${y - 8} ${x + 4},${y + 8} ${x + 12},${y - 8} ${x + 20},${y + 8} ${x + 26},${y}`}
        fill="none"
        stroke="#334155"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      {/* Label */}
      <text
        x={x}
        y={y + 32}
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="13"
        fontWeight="600"
        fill="#0f172a"
      >
        {value} Ω
      </text>
    </g>
  );
}

function BulbSymbol({ x, y, state, id }) {
  const isOff = state === "off";
  const isOn = state === "on";
  const isOverload = state === "overload";

  const r = 16;
  const strokeColor = isOverload ? "#dc2626" : isOn ? "#d97706" : "#64748b";
  const fillColor = isOn ? "#fde68a" : isOverload ? "#fee2e2" : "#ffffff";

  return (
    <g data-testid={`bulb-card-${id}`} data-bulb-state={state}>
      {/* Subtle glow when ON (static, no animation) */}
      {isOn && (
        <circle cx={x} cy={y} r={r + 14} fill="url(#bulb-glow-on)" opacity="0.55" />
      )}

      {/* Leads */}
      <line x1={x - r - 6} y1={y} x2={x - r} y2={y} stroke="#64748b" strokeWidth={1.6} />
      <line x1={x + r} y1={y} x2={x + r + 6} y2={y} stroke="#64748b" strokeWidth={1.6} />

      {/* Bulb circle */}
      <circle cx={x} cy={y} r={r} fill={fillColor} stroke={strokeColor} strokeWidth={1.6} />

      {/* X cross (standard schematic lamp symbol) */}
      {!isOverload ? (
        <>
          <line x1={x - r * 0.7} y1={y - r * 0.7} x2={x + r * 0.7} y2={y + r * 0.7} stroke={strokeColor} strokeWidth={1.4} />
          <line x1={x - r * 0.7} y1={y + r * 0.7} x2={x + r * 0.7} y2={y - r * 0.7} stroke={strokeColor} strokeWidth={1.4} />
        </>
      ) : (
        // Broken filament — disjoint zigzag lines
        <>
          <line x1={x - r * 0.7} y1={y - r * 0.7} x2={x - 2} y2={y - 2} stroke="#dc2626" strokeWidth={1.6} />
          <line x1={x + 4} y1={y + 4} x2={x + r * 0.7} y2={y + r * 0.7} stroke="#dc2626" strokeWidth={1.6} />
          <line x1={x - r * 0.7} y1={y + r * 0.7} x2={x - 2} y2={y + 2} stroke="#dc2626" strokeWidth={1.6} />
          <line x1={x + 4} y1={y - 4} x2={x + r * 0.7} y2={y - r * 0.7} stroke="#dc2626" strokeWidth={1.6} />
        </>
      )}

      {/* Label */}
      <text
        x={x}
        y={y + 32}
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="12"
        fontWeight="500"
        fill={isOverload ? "#b91c1c" : isOn ? "#92400e" : "#64748b"}
        data-testid={`bulb-state-label-${id}`}
      >
        {isOff ? "Spenta" : isOn ? "Accesa" : "Bruciata"}
      </text>
    </g>
  );
}


/* =====================================================================
 * PARALLEL SCHEMATIC
 *
 *   Parallel resistor block on the LEFT, bulbs in SERIES after it.
 *
 *           ┌── R1 ──┐
 *           │        │
 *   BAT────┤── R2 ──├────[bulb]──[bulb]────┐
 *           │        │                     │
 *           └── R3 ──┘                     │
 *           │                              │
 *           └──────────────────────────────┘
 *
 *  Resistors are connected in parallel between two vertical buses.
 *  Bulbs sit in series on the wire AFTER the parallel block.
 * ===================================================================== */
function ParallelSchematic({ components, batteryV, bulbState, active, onRemove }) {
  const W = 800;
  const H = 260;
  const BAT_X = 80;
  const TOP_Y = 60;
  const BOT_Y = 200;

  const resistors = components.filter((c) => c.type === "resistor");
  const bulbs = components.filter((c) => c.type === "bulb");

  // Parallel block geometry (only if resistors present)
  const BLOCK_LEFT = 220;
  const BLOCK_RIGHT = 400;
  const BLOCK_Y_START = 90;
  const BLOCK_GAP = 28;
  const resistorYs = resistors.map((_, i) => BLOCK_Y_START + i * BLOCK_GAP);
  const blockBottomY = resistorYs.length > 0 ? resistorYs[resistorYs.length - 1] : TOP_Y;

  // After-block X (where top wire continues to bulbs)
  const afterBlockX = resistors.length > 0 ? BLOCK_RIGHT : BAT_X;

  // Bulb positions in series
  const BULB_GAP = 100;
  const bulbStartX = afterBlockX + (resistors.length > 0 ? 80 : 130);
  const bulbXs = bulbs.map((_, i) => bulbStartX + i * BULB_GAP);

  // Right edge of the wire loop
  const RIGHT_X = bulbs.length > 0 ? bulbXs[bulbXs.length - 1] + 60 : (resistors.length > 0 ? BLOCK_RIGHT + 100 : W - 60);

  const wireColor = active ? "#334155" : "#94a3b8";
  const wireWidth = 1.6;

  return (
    <div className="rounded-md border border-slate-200 bg-white" data-testid="circuit-flow" data-mode="parallel">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Schema elettrico del circuito in parallelo"
      >
        <defs>
          <radialGradient id="bulb-glow-on-par" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#fcd34d" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>
          <marker
            id="arrow-par"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
          </marker>
        </defs>

        {/* BATTERY */}
        <BatterySymbol x={BAT_X} y1={TOP_Y} y2={BOT_Y} voltage={batteryV} color={wireColor} />

        {/* ===== Wires ===== */}
        {/* Top wire from battery+ to (afterBlockX, TOP_Y), with parallel block in between */}
        {resistors.length > 0 ? (
          <>
            {/* Battery → left of block (horizontal) */}
            <line x1={BAT_X} y1={TOP_Y} x2={BLOCK_LEFT} y2={TOP_Y} stroke={wireColor} strokeWidth={wireWidth} />
            {/* Left bus: vertical from top wire down to last branch */}
            <line x1={BLOCK_LEFT} y1={TOP_Y} x2={BLOCK_LEFT} y2={blockBottomY} stroke={wireColor} strokeWidth={wireWidth} />
            {/* Right bus: vertical from last branch up to top wire */}
            <line x1={BLOCK_RIGHT} y1={blockBottomY} x2={BLOCK_RIGHT} y2={TOP_Y} stroke={wireColor} strokeWidth={wireWidth} />
            {/* Top wire continues right after block */}
            <line x1={BLOCK_RIGHT} y1={TOP_Y} x2={RIGHT_X} y2={TOP_Y} stroke={wireColor} strokeWidth={wireWidth} />
          </>
        ) : (
          <line x1={BAT_X} y1={TOP_Y} x2={RIGHT_X} y2={TOP_Y} stroke={wireColor} strokeWidth={wireWidth} />
        )}
        {/* Right vertical wire */}
        <line x1={RIGHT_X} y1={TOP_Y} x2={RIGHT_X} y2={BOT_Y} stroke={wireColor} strokeWidth={wireWidth} />
        {/* Bottom return wire */}
        <line x1={BAT_X} y1={BOT_Y} x2={RIGHT_X} y2={BOT_Y} stroke={wireColor} strokeWidth={wireWidth} />

        {/* ===== Parallel resistor branches ===== */}
        {resistors.map((c, i) => (
          <ResistorBranch
            key={c.id}
            x1={BLOCK_LEFT}
            x2={BLOCK_RIGHT}
            y={resistorYs[i]}
            value={c.value}
            id={c.id}
            onRemove={() => onRemove(c.id)}
          />
        ))}

        {/* ===== Series bulbs on top wire ===== */}
        {bulbs.map((c, i) => (
          <g key={c.id} data-testid={`flow-bulb-${c.id}`}>
            <BulbSymbol x={bulbXs[i]} y={TOP_Y} state={bulbState} id={c.id} />
            {/* Remove handle */}
            <g
              transform={`translate(${bulbXs[i] + 22}, ${TOP_Y - 32})`}
              style={{ cursor: "pointer" }}
              onClick={() => onRemove(c.id)}
              data-testid={`remove-${c.id}`}
              aria-label="Rimuovi lampadina"
              role="button"
            >
              <title>Rimuovi</title>
              <circle cx="0" cy="0" r="8" fill="white" stroke="#cbd5e1" strokeWidth="1" />
              <line x1="-3.5" y1="-3.5" x2="3.5" y2="3.5" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="-3.5" y1="3.5" x2="3.5" y2="-3.5" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" />
            </g>
          </g>
        ))}

        {/* Current direction arrow on top wire near battery */}
        {active && (
          <>
            <line
              x1={BAT_X + 40}
              y1={TOP_Y}
              x2={BAT_X + 70}
              y2={TOP_Y}
              stroke="#475569"
              strokeWidth={1.6}
              markerEnd="url(#arrow-par)"
            />
            <text x={BAT_X + 90} y={TOP_Y - 8} fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#475569">
              I
            </text>
          </>
        )}

        {/* Empty state */}
        {components.length === 0 && (
          <text
            x={W / 2}
            y={(TOP_Y + BOT_Y) / 2}
            textAnchor="middle"
            fontFamily="Inter, system-ui, sans-serif"
            fontSize="13"
            fill="#94a3b8"
            data-testid="empty-circuit"
          >
            Aggiungi un componente per chiudere il circuito
          </text>
        )}

        {/* Corner labels */}
        <text x={20} y={H - 12} fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#94a3b8" letterSpacing="1">
          Schema · Circuito in parallelo · DC
        </text>
        <text x={W - 20} y={H - 12} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#94a3b8">
          {components.length} component{components.length === 1 ? "e" : "i"}
        </text>
      </svg>
    </div>
  );
}

/**
 * Horizontal resistor branch between two vertical buses at x1 and x2 (x2 > x1).
 * Used inside the parallel block.
 */
function ResistorBranch({ x1, x2, y, value, id, onRemove }) {
  const mid = (x1 + x2) / 2;
  const halfZig = 30; // half-width of zigzag
  return (
    <g data-testid={`flow-resistor-${id}`}>
      {/* Left lead */}
      <line x1={x1} y1={y} x2={mid - halfZig} y2={y} stroke="#334155" strokeWidth={1.6} />
      {/* Zigzag */}
      <polyline
        points={`${mid - halfZig},${y} ${mid - 22},${y - 8} ${mid - 12},${y + 8} ${mid - 4},${y - 8} ${mid + 4},${y + 8} ${mid + 12},${y - 8} ${mid + 22},${y + 8} ${mid + halfZig},${y}`}
        fill="none"
        stroke="#334155"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      {/* Right lead */}
      <line x1={mid + halfZig} y1={y} x2={x2} y2={y} stroke="#334155" strokeWidth={1.6} />
      {/* Label to the right of the branch */}
      <text
        x={x2 + 10}
        y={y + 4}
        textAnchor="start"
        fontFamily="JetBrains Mono, monospace"
        fontSize="12"
        fontWeight="600"
        fill="#0f172a"
      >
        {value} Ω
      </text>
      {/* Remove handle above the zigzag */}
      <g
        transform={`translate(${mid + 26}, ${y - 14})`}
        style={{ cursor: "pointer" }}
        onClick={onRemove}
        data-testid={`remove-${id}`}
        aria-label="Rimuovi resistore"
        role="button"
      >
        <title>Rimuovi</title>
        <circle cx="0" cy="0" r="7" fill="white" stroke="#cbd5e1" strokeWidth="1" />
        <line x1="-3" y1="-3" x2="3" y2="3" stroke="#64748b" strokeWidth="1.3" strokeLinecap="round" />
        <line x1="-3" y1="3" x2="3" y2="-3" stroke="#64748b" strokeWidth="1.3" strokeLinecap="round" />
      </g>
    </g>
  );
}

