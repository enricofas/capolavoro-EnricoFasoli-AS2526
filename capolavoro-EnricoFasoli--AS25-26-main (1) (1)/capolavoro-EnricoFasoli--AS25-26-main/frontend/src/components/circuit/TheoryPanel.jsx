import { Zap, Activity, Shield } from "lucide-react";
import WaterAnalogy from "@/components/circuit/WaterAnalogy";

function ConceptCard({ icon: Icon, label, title, description, formula, unit, testid }) {
  return (
    <article
      className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6"
      data-testid={testid}
    >
      <div className="flex items-center gap-2.5 mb-3">
        <div className="w-8 h-8 rounded-md bg-slate-50 border border-slate-200 flex items-center justify-center">
          <Icon className="w-4 h-4 text-slate-700" />
        </div>
        <div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
            {label}
          </div>
          <h3 className="text-lg font-semibold text-slate-900 leading-tight">{title}</h3>
        </div>
      </div>
      <p className="text-sm text-slate-700 leading-relaxed">{description}</p>
      {formula && (
        <div className="mt-3 inline-block px-3 py-1.5 rounded-md bg-slate-50 border border-slate-200 font-mono text-sm text-slate-800">
          {formula} <span className="text-slate-500">— {unit}</span>
        </div>
      )}
    </article>
  );
}

export default function TheoryPanel() {
  return (
    <div className="space-y-4" data-testid="theory-panel">
      {/* Intro */}
      <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
        <div className="text-[11px] font-medium uppercase tracking-wider text-blue-600 mb-2">
          Teoria · Fondamenti di elettricità
        </div>
        <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-3">
          I circuiti elettrici
        </h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Un circuito elettrico è un percorso chiuso in cui le cariche possono scorrere. Tre grandezze
          ne descrivono il comportamento: <span className="font-medium text-slate-900">tensione</span>{" "}
          (V), <span className="font-medium text-slate-900">corrente</span> (I) e{" "}
          <span className="font-medium text-slate-900">resistenza</span> (R). Sono legate dalla
          legge di Ohm.
        </p>
      </div>

      {/* Concepts */}
      <ConceptCard
        icon={Zap}
        label="Tensione · Voltage"
        title="V — Volt"
        description="La tensione è la differenza di potenziale elettrico ai capi della batteria. Rappresenta l'energia per unità di carica disponibile per spingere le cariche lungo il circuito."
        formula="V"
        unit="Volt (V)"
        testid="theory-card-tensione"
      />

      <ConceptCard
        icon={Activity}
        label="Corrente · Current"
        title="I — Ampere"
        description="La corrente è la quantità di carica elettrica che attraversa una sezione del conduttore nell'unità di tempo. In un circuito in serie, la corrente ha lo stesso valore in ogni punto."
        formula="I"
        unit="Ampere (A) · 1 A = 1000 mA"
        testid="theory-card-corrente"
      />

      <ConceptCard
        icon={Shield}
        label="Resistenza · Resistance"
        title="R — Ohm"
        description="La resistenza è l'opposizione che un componente offre al passaggio della corrente. Dipende dal materiale e dalla geometria del conduttore."
        formula="R"
        unit="Ohm (Ω)"
        testid="theory-card-resistenza"
      />

      {/* Ohm's Law */}
      <div
        className="rounded-lg border border-blue-200 bg-blue-50/40 p-6"
        data-testid="theory-card-ohm"
      >
        <div className="text-[11px] font-medium uppercase tracking-wider text-blue-600 mb-2">
          Legge di Ohm
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mb-3">
          La relazione fondamentale
        </h3>
        <p className="text-sm text-slate-700 mb-4 leading-relaxed">
          La tensione applicata ai capi di una resistenza è proporzionale alla corrente che la
          attraversa. La costante di proporzionalità è il valore della resistenza stessa.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="rounded-md bg-white border border-slate-200 px-4 py-3 text-center">
            <div className="font-mono text-base font-semibold text-slate-900">V = I × R</div>
            <div className="text-[11px] uppercase tracking-wider text-slate-500 mt-1">Tensione</div>
          </div>
          <div className="rounded-md bg-white border border-slate-200 px-4 py-3 text-center">
            <div className="font-mono text-base font-semibold text-slate-900">I = V / R</div>
            <div className="text-[11px] uppercase tracking-wider text-slate-500 mt-1">Corrente</div>
          </div>
          <div className="rounded-md bg-white border border-slate-200 px-4 py-3 text-center">
            <div className="font-mono text-base font-semibold text-slate-900">R = V / I</div>
            <div className="text-[11px] uppercase tracking-wider text-slate-500 mt-1">Resistenza</div>
          </div>
        </div>
      </div>

      {/* Water analogy */}
      <div
        className="rounded-lg border border-slate-200 bg-white p-6"
        data-testid="theory-card-analogia"
      >
        <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500 mb-2">
          Analogia
        </div>
        <h3 className="text-lg font-semibold text-slate-900 mb-2">
          L&apos;acqua nei tubi
        </h3>
        <p className="text-sm text-slate-700 leading-relaxed mb-4">
          Per intuire il funzionamento di un circuito si può immaginare l&apos;acqua che scorre in un
          tubo: la <span className="font-medium">pressione</span> corrisponde alla tensione, il{" "}
          <span className="font-medium">flusso</span> alla corrente e una{" "}
          <span className="font-medium">valvola</span> alla resistenza.
        </p>
        <WaterAnalogy />
        <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
          <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
            <div className="font-medium text-slate-900">Pressione</div>
            <div className="text-slate-600">→ Tensione (V)</div>
          </div>
          <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
            <div className="font-medium text-slate-900">Flusso</div>
            <div className="text-slate-600">→ Corrente (I)</div>
          </div>
          <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
            <div className="font-medium text-slate-900">Valvola</div>
            <div className="text-slate-600">→ Resistenza (R)</div>
          </div>
        </div>
      </div>

      {/* Series circuits */}
      <div
        className="rounded-lg border border-slate-200 bg-white p-6"
        data-testid="theory-card-serie"
      >
        <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500 mb-2">
          Circuiti in serie
        </div>
        <h3 className="text-lg font-semibold text-slate-900 mb-2">
          Resistenze collegate una dopo l&apos;altra
        </h3>
        <p className="text-sm text-slate-700 leading-relaxed mb-3">
          Quando più resistenze sono collegate in serie, la corrente è la stessa in tutti i
          componenti, mentre le resistenze si <span className="font-medium">sommano</span> per
          formare la resistenza totale del circuito.
        </p>
        <div className="rounded-md bg-slate-50 border border-slate-200 p-3 font-mono text-sm text-slate-800 space-y-1">
          <div>R<sub>tot</sub> = R<sub>1</sub> + R<sub>2</sub> + … + R<sub>n</sub></div>
          <div>I = V / R<sub>tot</sub></div>
        </div>
        <p className="mt-3 text-xs text-slate-600">
          <span className="font-medium text-slate-700">Esempio:</span> con V = 9 V e due resistenze
          da 100 Ω e 220 Ω in serie, R<sub>tot</sub> = 320 Ω e I = 9 / 320 ≈ 28,1 mA.
        </p>
      </div>

      {/* Parallel circuits */}
      <div
        className="rounded-lg border border-slate-200 bg-white p-6"
        data-testid="theory-card-parallelo"
      >
        <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500 mb-2">
          Resistenze in parallelo
        </div>
        <h3 className="text-lg font-semibold text-slate-900 mb-2">
          Più rami che condividono la stessa tensione
        </h3>
        <p className="text-sm text-slate-700 leading-relaxed mb-3">
          Quando più resistenze sono collegate in parallelo, ai loro capi è applicata la{" "}
          <span className="font-medium">stessa tensione</span>, ma la corrente totale erogata
          dalla batteria si <span className="font-medium">distribuisce</span> tra i diversi rami.
          La resistenza equivalente di un blocco in parallelo si calcola con la formula del
          reciproco:
        </p>
        <div className="rounded-md bg-slate-50 border border-slate-200 p-3 font-mono text-sm text-slate-800 space-y-1">
          <div>1 / R<sub>par</sub> = 1 / R<sub>1</sub> + 1 / R<sub>2</sub> + … + 1 / R<sub>n</sub></div>
          <div>R<sub>par</sub> = 1 / (Σ 1 / R<sub>i</sub>)</div>
        </div>
        <p className="mt-3 text-sm text-slate-700 leading-relaxed">
          La resistenza equivalente è sempre <span className="font-medium">minore</span> della
          più piccola tra le resistenze collegate. Aggiungere un ramo in parallelo riduce R<sub>par</sub>{" "}
          e aumenta la corrente totale.
        </p>
        <p className="mt-3 text-xs text-slate-600">
          <span className="font-medium text-slate-700">Esempio:</span> due resistenze da 100 Ω e 220 Ω in parallelo
          danno R<sub>par</sub> = (100 × 220) / (100 + 220) ≈ 68,75 Ω.
        </p>
        <p className="mt-2 text-xs text-slate-500 italic">
          Nella simulazione, in modalità parallelo le resistenze formano un blocco in parallelo
          e la lampadina è collegata in serie dopo il blocco, in modo che la stessa corrente
          attraversi sia il blocco sia la lampadina.
        </p>
      </div>
    </div>
  );
}
