import { Button } from "@/components/ui/button";
import { RotateCcw, Trash2 } from "lucide-react";
import ComponentPalette from "@/components/circuit/ComponentPalette";
import CircuitFlow from "@/components/circuit/CircuitFlow";
import CalculationSteps from "@/components/circuit/CalculationSteps";
import { BATTERY_OPTIONS, BULB_MIN_MA, BULB_MAX_MA } from "@/lib/circuit";

function Readout({ label, value, unit, testid, sublabel }) {
  return (
    <div className="bg-white p-4" data-testid={testid}>
      <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
        {label}
      </div>
      <div className="mt-1.5 flex items-baseline gap-1.5">
        <span className="font-mono text-2xl font-semibold tabular-nums text-slate-900">
          {value}
        </span>
        <span className="text-xs text-slate-500">{unit}</span>
      </div>
      {sublabel && <div className="mt-0.5 text-[11px] text-slate-500">{sublabel}</div>}
    </div>
  );
}

function Explanation({ e }) {
  const colorMap = {
    info: "border-slate-200 bg-white",
    note: "border-amber-200 bg-amber-50/60",
    caution: "border-red-200 bg-red-50/60",
  };
  const titleColor = {
    info: "text-slate-900",
    note: "text-amber-900",
    caution: "text-red-900",
  };
  return (
    <div
      className={`rounded-md border ${colorMap[e.level]} p-4`}
      data-testid={`explanation-${e.level}`}
    >
      <h4 className={`text-sm font-semibold ${titleColor[e.level]} mb-1`}>{e.title}</h4>
      <p className="text-sm text-slate-700 leading-relaxed">{e.body}</p>
    </div>
  );
}

export default function ExperimentPanel({
  circuit,
  computed,
  steps,
  explanations,
  setBatteryV,
  setMode,
  addComponent,
  removeComponent,
  clearCircuit,
  resetToDefault,
}) {
  const { rTotal, currentMA, power, resistorCount, bulbCount, mode } = computed;

  // Range bar positions (scale 0–60 mA)
  const barMax = 60;
  const minPct = (BULB_MIN_MA / barMax) * 100;
  const maxPct = (BULB_MAX_MA / barMax) * 100;
  const markerPct = Math.max(0, Math.min(100, (currentMA / barMax) * 100));

  return (
    <div className="space-y-4" data-testid="experiment-panel">
      {/* Header card */}
      <div className="rounded-lg border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Simulazione</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Costruisci un circuito {mode === 'parallel' ? 'in parallelo' : 'in serie'} e osserva i risultati in tempo reale
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              onClick={clearCircuit}
              disabled={circuit.components.length === 0}
              className="h-8 text-xs"
              data-testid="clear-button"
            >
              <Trash2 className="w-3.5 h-3.5 mr-1.5" />
              Svuota
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={resetToDefault}
              className="h-8 text-xs"
              data-testid="reset-button"
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
              Default
            </Button>
          </div>
        </div>

        {/* Mode selector */}
        <div
          className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center gap-3"
          data-testid="mode-selector"
        >
          <div className="text-sm font-medium text-slate-700">Tipo di circuito:</div>
          <div className="inline-flex rounded-md border border-slate-200 bg-slate-50 p-0.5">
            <button
              onClick={() => setMode('series')}
              data-testid="mode-series"
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                mode === 'series'
                  ? 'bg-white text-blue-600 border border-blue-200 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              In serie
            </button>
            <button
              onClick={() => setMode('parallel')}
              data-testid="mode-parallel"
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                mode === 'parallel'
                  ? 'bg-white text-blue-600 border border-blue-200 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              In parallelo
            </button>
          </div>
          <span className="text-xs text-slate-500 ml-auto">
            {mode === 'parallel' ? '1/R_eq = Σ 1/Rᵢ' : 'R_tot = Σ Rᵢ'}
          </span>
        </div>

        {/* Battery selector */}
        <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center gap-3" data-testid="battery-selector">
          <div className="text-sm font-medium text-slate-700">Batteria:</div>
          <div className="inline-flex rounded-md border border-slate-200 bg-slate-50 p-0.5">
            {BATTERY_OPTIONS.map((v) => {
              const active = circuit.batteryV === v;
              return (
                <button
                  key={v}
                  onClick={() => setBatteryV(v)}
                  data-testid={`battery-${v}V`}
                  className={`px-3 py-1.5 rounded font-mono text-sm font-medium transition-colors
                    ${active
                      ? 'bg-white text-blue-600 border border-blue-200 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                    }`}
                >
                  {v} V
                </button>
              );
            })}
          </div>
          <span className="text-xs text-slate-500 ml-auto">
            Tensione applicata al circuito
          </span>
        </div>

        {/* Circuit canvas */}
        <div className="px-5 py-5 bg-slate-50/50 border-b border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
              Schema del circuito
            </div>
            <div className="text-[11px] text-slate-500">
              {circuit.components.length} component{circuit.components.length === 1 ? "e" : "i"}
            </div>
          </div>
          <CircuitFlow
            circuit={circuit}
            computed={computed}
            onRemove={removeComponent}
          />
        </div>

        {/* Palette */}
        <div className="px-5 py-4">
          <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500 mb-2.5">
            Aggiungi componenti
          </div>
          <ComponentPalette onAdd={addComponent} />
        </div>
      </div>

      {/* Readouts */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-200">
          <h3 className="text-sm font-semibold text-slate-900">Misure</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-slate-200">
          <Readout label="Tensione" value={circuit.batteryV.toFixed(0)} unit="V" testid="readout-voltage" />
          <Readout
            label={mode === 'parallel' ? 'Resistenza equivalente' : 'Resistenza'}
            value={rTotal > 0 ? (mode === 'parallel' ? rTotal.toFixed(1) : rTotal.toFixed(0)) : "—"}
            unit="Ω"
            sublabel={`${resistorCount} R · ${bulbCount} L`}
            testid="readout-resistance"
          />
          <Readout label="Corrente" value={currentMA.toFixed(2)} unit="mA" sublabel={`${(currentMA / 1000).toFixed(4)} A`} testid="readout-current" />
          <Readout label="Potenza" value={power.toFixed(3)} unit="W" testid="readout-power" />
        </div>

        {/* Operating range bar */}
        <div className="px-5 py-4 border-t border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-medium text-slate-700">Intervallo operativo della lampadina</div>
            <div className="font-mono text-xs text-slate-500">{BULB_MIN_MA}–{BULB_MAX_MA} mA</div>
          </div>
          <div className="relative h-2.5 rounded-full bg-slate-100 border border-slate-200 overflow-hidden" data-testid="current-bar">
            <div className="absolute inset-y-0 left-0 bg-slate-200" style={{ width: `${minPct}%` }} />
            <div
              className="absolute inset-y-0 bg-green-200"
              style={{ left: `${minPct}%`, width: `${maxPct - minPct}%` }}
            />
            <div className="absolute inset-y-0 right-0 bg-red-200" style={{ width: `${100 - maxPct}%` }} />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-0.5 h-4 bg-slate-900 transition-all duration-300"
              style={{ left: `calc(${markerPct}% - 1px)` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] font-mono text-slate-500">
            <span>0</span>
            <span>{BULB_MIN_MA}</span>
            <span>{BULB_MAX_MA}</span>
            <span>{barMax} mA</span>
          </div>
        </div>
      </div>

      {/* Calculation steps */}
      <div className="rounded-lg border border-slate-200 bg-white">
        <div className="px-5 py-3 border-b border-slate-200">
          <h3 className="text-sm font-semibold text-slate-900">Calcolo passo per passo</h3>
        </div>
        <CalculationSteps steps={steps} />
      </div>

      {/* Explanations */}
      <div className="rounded-lg border border-slate-200 bg-white">
        <div className="px-5 py-3 border-b border-slate-200">
          <h3 className="text-sm font-semibold text-slate-900">Spiegazione</h3>
        </div>
        <div className="p-5 space-y-3" data-testid="explanations-list">
          {explanations.map((e, i) => (
            <Explanation key={`${e.level}-${i}-${e.title}`} e={e} />
          ))}
        </div>
      </div>
    </div>
  );
}
