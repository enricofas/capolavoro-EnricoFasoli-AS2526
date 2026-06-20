import { useEffect, useState } from "react";
import LabHeader from "@/components/circuit/LabHeader";
import TheoryPanel from "@/components/circuit/TheoryPanel";
import ExperimentPanel from "@/components/circuit/ExperimentPanel";
import {
  computeCircuit,
  calculationSteps,
  explain,
  defaultCircuit,
  loadCircuit,
  saveCircuit,
  makeId,
} from "@/lib/circuit";

export default function CircuitLab() {
  const [circuit, setCircuit] = useState(() => loadCircuit() || defaultCircuit());

  useEffect(() => {
    saveCircuit(circuit);
  }, [circuit]);

  const computed = computeCircuit(circuit);
  const steps = calculationSteps(circuit, computed);
  const explanations = explain(circuit, computed);

  const setBatteryV = (v) => setCircuit((s) => ({ ...s, batteryV: v }));
  const setMode = (mode) => setCircuit((s) => ({ ...s, mode }));
  const addComponent = (type, value) =>
    setCircuit((s) => ({
      ...s,
      components: [...s.components, { id: makeId(type === "bulb" ? "b" : "r"), type, value }],
    }));
  const removeComponent = (id) =>
    setCircuit((s) => ({ ...s, components: s.components.filter((c) => c.id !== id) }));
  const clearCircuit = () => setCircuit((s) => ({ ...s, components: [] }));
  const resetToDefault = () => setCircuit(defaultCircuit());

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900" data-testid="circuit-lab-root">
      <LabHeader />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Theory column */}
          <section className="lg:col-span-5" id="teoria" data-testid="theory-section">
            <TheoryPanel />
          </section>

          {/* Simulation column - sticky on desktop */}
          <section className="lg:col-span-7" id="simulazione" data-testid="experiment-section">
            <div className="lg:sticky lg:top-6">
              <ExperimentPanel
                circuit={circuit}
                computed={computed}
                steps={steps}
                explanations={explanations}
                setBatteryV={setBatteryV}
                setMode={setMode}
                addComponent={addComponent}
                removeComponent={removeComponent}
                clearCircuit={clearCircuit}
                resetToDefault={resetToDefault}
              />
            </div>
          </section>
        </div>
      </main>

      {/* Credits section — discrete card between main content and footer */}
      <section
        className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pb-10"
        data-testid="credits-section"
        aria-label="Crediti"
      >
        <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-7">
          <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500 mb-1">
            Crediti
          </div>
          <h3 className="text-lg font-semibold text-slate-900">
            Realizzato da <span className="text-blue-700">Enrico Fasoli</span> per il Capolavoro scolastico.
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Educational physics simulator for learning electrical circuits.
          </p>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white" data-testid="footer-credits">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <div>Circuit Lab · Simulatore educativo di circuiti elettrici · v6.0</div>
          <div className="flex flex-col sm:items-end gap-0.5">
            <div className="text-slate-700 font-medium">
              Realizzato da <span className="text-blue-700">Enrico Fasoli</span> per il Capolavoro scolastico.
            </div>
            <div className="text-slate-500 italic text-[11px]">
              Educational physics simulator for learning electrical circuits.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
