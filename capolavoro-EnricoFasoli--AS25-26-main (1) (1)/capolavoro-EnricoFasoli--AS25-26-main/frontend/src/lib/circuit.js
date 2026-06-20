/**
 * Circuit physics model + diagnostic explanations.
 * Pure functions — no React, no DOM. Safe to unit-test.
 */

export const BATTERY_OPTIONS = [9, 12];
export const RESISTOR_OPTIONS = [100, 220, 470, 680];
export const CIRCUIT_MODES = ['series', 'parallel'];

// Each bulb behaves like a resistor of fixed value in series with the rest.
export const BULB_RESISTANCE = 50; // Ω
// Operating range — outside this the bulb is off or overloaded.
export const BULB_MIN_MA = 20;
export const BULB_MAX_MA = 35;

export function totalResistance(components) {
  return components.reduce((sum, c) => {
    if (c.type === 'resistor') return sum + (c.value || 0);
    if (c.type === 'bulb') return sum + BULB_RESISTANCE;
    return sum;
  }, 0);
}

/**
 * Equivalent resistance of N resistors connected in parallel:
 *   1 / R_par = 1/R1 + 1/R2 + ... + 1/Rn
 * Bulbs are NOT part of the parallel block — they go in series after it.
 */
export function parallelOfResistors(components) {
  const resistors = components.filter((c) => c.type === 'resistor');
  if (resistors.length === 0) return 0;
  let invSum = 0;
  for (const c of resistors) {
    const r = c.value || 0;
    if (r > 0) invSum += 1 / r;
  }
  return invSum > 0 ? 1 / invSum : 0;
}

/**
 * Total resistance for the parallel-mode topology:
 *   R_tot = R_parallel_resistors + (n_bulbs × BULB_RESISTANCE)
 * Bulbs sit in series AFTER the parallel resistor block.
 */
export function parallelResistance(components) {
  const bulbs = components.filter((c) => c.type === 'bulb');
  const rPar = parallelOfResistors(components);
  const rBulbs = bulbs.length * BULB_RESISTANCE;
  // If there are no resistors but bulbs exist, treat the bulbs alone as a series chain
  if (rPar === 0 && bulbs.length > 0) return rBulbs;
  return rPar + rBulbs;
}

export function bulbStateForCurrentMA(currentMA) {
  if (currentMA < BULB_MIN_MA) return 'off';
  if (currentMA > BULB_MAX_MA) return 'overload';
  return 'on';
}

export function computeCircuit(state) {
  const { mode = 'series', batteryV, components } = state;
  const resistors = components.filter((c) => c.type === 'resistor');
  const bulbs = components.filter((c) => c.type === 'bulb');

  const rTotal =
    mode === 'parallel' ? parallelResistance(components) : totalResistance(components);
  const hasBulb = bulbs.length > 0;
  const hasClosedLoop = components.length > 0 && rTotal > 0;

  const current = hasClosedLoop ? batteryV / rTotal : 0;
  const currentMA = current * 1000;
  const power = batteryV * current;

  const bulbState = bulbStateForCurrentMA(currentMA);

  return {
    mode,
    rTotal,
    current,
    currentMA,
    power,
    resistors,
    bulbs,
    resistorCount: resistors.length,
    bulbCount: bulbs.length,
    hasBulb,
    hasClosedLoop,
    bulbState, // 'off' | 'on' | 'overload'
  };
}

/**
 * Build a step-by-step calculation breakdown.
 * Returns a list of { label, expression, result, unit }.
 */
export function calculationSteps(state, computed) {
  const { mode = 'series', batteryV, components } = state;
  const { rTotal, currentMA, power } = computed;
  const steps = [];

  if (components.length === 0) {
    return steps;
  }

  // Step 1: resistance — depends on mode
  if (mode === 'parallel') {
    const resistors = components.filter((c) => c.type === 'resistor');
    const bulbs = components.filter((c) => c.type === 'bulb');
    const rPar = parallelOfResistors(components);

    if (resistors.length > 0) {
      const invTerms = resistors.map((c) => `1/${c.value}`);
      steps.push({
        label: 'Resistenza del blocco in parallelo',
        expression: '1/R_par = ' + invTerms.join(' + '),
        result: rPar,
        resultDisplay: rPar.toFixed(2),
        unit: 'Ω',
      });
    }

    if (bulbs.length > 0 && resistors.length > 0) {
      const bulbTerms = bulbs.map(() => `${BULB_RESISTANCE}`).join(' + ');
      steps.push({
        label: 'Resistenza totale (blocco parallelo + lampadine in serie)',
        expression: `R_tot = R_par + (${bulbTerms}) = ${rPar.toFixed(2)} + ${bulbs.length * BULB_RESISTANCE}`,
        result: rTotal,
        resultDisplay: rTotal.toFixed(2),
        unit: 'Ω',
      });
    } else if (bulbs.length > 0 && resistors.length === 0) {
      const terms = bulbs.map(() => `${BULB_RESISTANCE}`).join(' + ');
      steps.push({
        label: 'Resistenza totale (solo lampadine in serie)',
        expression: `R_tot = ${terms}`,
        result: rTotal,
        resultDisplay: rTotal.toFixed(2),
        unit: 'Ω',
      });
    }
  } else {
    const terms = components.map((c) => {
      if (c.type === 'resistor') return { label: `R${c.value}`, value: c.value };
      return { label: `R_lamp`, value: BULB_RESISTANCE };
    });
    steps.push({
      label: 'Resistenza totale (in serie)',
      expression: 'R_tot = ' + terms.map((t) => `${t.value}`).join(' + '),
      result: rTotal,
      unit: 'Ω',
    });
  }

  // Step 2: current — same formula, R label depends on mode
  const rLabel = 'R_tot';
  const rDisplay = mode === 'parallel' ? rTotal.toFixed(2) : rTotal;
  steps.push({
    label: 'Corrente (Legge di Ohm)',
    expression: `I = V / ${rLabel} = ${batteryV} / ${rDisplay}`,
    result: rTotal > 0 ? batteryV / rTotal : 0,
    resultDisplay: rTotal > 0 ? (currentMA).toFixed(2) : '—',
    unit: 'mA',
  });

  // Step 3: power
  steps.push({
    label: 'Potenza dissipata',
    expression: `P = V × I = ${batteryV} × ${(currentMA / 1000).toFixed(4)}`,
    result: power,
    resultDisplay: power.toFixed(3),
    unit: 'W',
  });

  return steps;
}

/**
 * Plain-language explanation of what is happening in the circuit.
 * Returns a list of { level, title, body }, academic tone (no exclamation marks).
 *   level: 'info' | 'note' | 'caution'
 */
export function explain(state, computed) {
  const { mode = 'series', batteryV, components } = state;
  const { rTotal, currentMA, bulbCount, hasBulb, hasClosedLoop, bulbState } = computed;
  const out = [];

  if (components.length === 0) {
    out.push({
      level: 'info',
      title: 'Circuito non costruito',
      body: 'Aggiungi una batteria, una o più resistenze e una lampadina per chiudere il circuito. La corrente comincerà a scorrere appena il percorso è completo.',
    });
    return out;
  }

  if (!hasBulb) {
    out.push({
      level: 'info',
      title: 'Nessuna lampadina nel circuito',
      body: `La corrente scorre (${currentMA.toFixed(2)} mA), ma senza lampadina non è visibile alcun effetto luminoso. Aggiungine una per osservarne il comportamento.`,
    });
  }

  if (hasBulb && bulbState === 'off') {
    out.push({
      level: 'note',
      title: 'Corrente insufficiente',
      body: `La corrente di ${currentMA.toFixed(2)} mA è inferiore alla soglia minima di ${BULB_MIN_MA} mA necessaria per accendere il filamento. La resistenza ${mode === 'parallel' ? 'equivalente' : 'totale'} è troppo alta per la tensione disponibile.`,
    });
  }

  if (hasBulb && bulbState === 'on') {
    out.push({
      level: 'info',
      title: 'Lampadina in funzione',
      body: `La corrente di ${currentMA.toFixed(2)} mA rientra nell'intervallo operativo (${BULB_MIN_MA}–${BULB_MAX_MA} mA). ${bulbCount > 1 ? `Le lampadine sono in serie ${mode === 'parallel' ? 'dopo il blocco in parallelo ' : ''}e condividono la stessa corrente.` : 'La lampadina funziona correttamente.'}`,
    });
  }

  if (hasBulb && bulbState === 'overload') {
    out.push({
      level: 'caution',
      title: 'Lampadina bruciata',
      body: `La corrente di ${currentMA.toFixed(2)} mA supera il limite massimo di ${BULB_MAX_MA} mA. ${mode === 'parallel' ? 'Il blocco di resistori in parallelo ha una resistenza equivalente troppo bassa: la corrente che attraversa la lampadina in serie risulta eccessiva. Per aumentare R_par, riduci il numero di resistori in parallelo o sostituiscili con valori più alti.' : 'Per riportare il circuito in sicurezza occorre aumentare la resistenza in serie.'}`,
    });
  }

  if (hasClosedLoop) {
    const physicsBody =
      mode === 'parallel'
        ? `La batteria da ${batteryV} V alimenta un blocco di ${state.components.filter(c=>c.type==='resistor').length} resistore/i collegati in parallelo, seguito da ${bulbCount} lampadina/e in serie. La resistenza totale è R_tot = R_par + R_lampada = ${rTotal.toFixed(2)} Ω. Aggiungere un resistore in parallelo riduce R_par (e quindi aumenta la corrente); aggiungere una lampadina in serie aumenta R_tot (e quindi riduce la corrente).`
        : `La batteria da ${batteryV} V esercita una differenza di potenziale costante sui capi del circuito. Le cariche attraversano una resistenza totale di ${rTotal} Ω: aumentando R, la corrente I = V/R diminuisce in proporzione inversa; diminuendo R, la corrente aumenta. La potenza dissipata cresce con il quadrato della corrente (P = I²R).`;
    out.push({
      level: 'info',
      title: 'Interpretazione fisica',
      body: physicsBody,
    });
  }

  return out;
}

/* ---------------- localStorage ---------------- */
const STORAGE_KEY = 'circuit-lab:v1';

export function loadCircuit() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      typeof parsed?.batteryV === 'number' &&
      BATTERY_OPTIONS.includes(parsed.batteryV) &&
      Array.isArray(parsed.components)
    ) {
      // 'mode' is optional and defaults to 'series' for back-compat
      if (parsed.mode && !CIRCUIT_MODES.includes(parsed.mode)) {
        parsed.mode = 'series';
      }
      if (!parsed.mode) parsed.mode = 'series';
      return parsed;
    }
  } catch {
    /* ignore */
  }
  return null;
}

export function saveCircuit(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

export function defaultCircuit() {
  return {
    mode: 'series',
    batteryV: 9,
    components: [
      { id: 'r-init-1', type: 'resistor', value: 220 },
      { id: 'b-init-1', type: 'bulb' },
    ],
  };
}

export function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
