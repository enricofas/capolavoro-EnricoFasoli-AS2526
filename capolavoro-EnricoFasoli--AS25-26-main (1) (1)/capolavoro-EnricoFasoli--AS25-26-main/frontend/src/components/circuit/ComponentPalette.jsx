import { Lightbulb, Zap } from "lucide-react";
import { RESISTOR_OPTIONS } from "@/lib/circuit";

export default function ComponentPalette({ onAdd }) {
  return (
    <div className="flex flex-wrap gap-2" data-testid="component-palette">
      {RESISTOR_OPTIONS.map((value) => (
        <button
          key={value}
          onClick={() => onAdd("resistor", value)}
          data-testid={`add-resistor-${value}`}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 transition-colors"
        >
          <Zap className="w-3.5 h-3.5 text-slate-500" />
          <span className="text-sm font-medium text-slate-700">{value} Ω</span>
          <span className="text-[11px] text-slate-500">Resistore</span>
        </button>
      ))}

      <button
        onClick={() => onAdd("bulb")}
        data-testid="add-bulb"
        className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 transition-colors"
      >
        <Lightbulb className="w-3.5 h-3.5 text-slate-500" />
        <span className="text-sm font-medium text-slate-700">Lampadina</span>
        <span className="text-[11px] text-slate-500">20–35 mA</span>
      </button>
    </div>
  );
}
