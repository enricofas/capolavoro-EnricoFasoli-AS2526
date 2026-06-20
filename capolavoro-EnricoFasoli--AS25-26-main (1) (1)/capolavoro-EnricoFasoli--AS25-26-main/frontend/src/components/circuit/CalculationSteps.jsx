/**
 * Step-by-step calculation breakdown — clean, textbook style.
 */
export default function CalculationSteps({ steps }) {
  if (!steps || steps.length === 0) {
    return (
      <div className="p-5 text-sm text-slate-500" data-testid="calculation-empty">
        Aggiungi almeno un componente per visualizzare i calcoli.
      </div>
    );
  }
  return (
    <ol className="divide-y divide-slate-200" data-testid="calculation-steps">
      {steps.map((s, i) => (
        <li key={s.label} className="px-5 py-4 flex items-start gap-4">
          <div className="shrink-0 w-7 h-7 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold flex items-center justify-center">
            {i + 1}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1">
              {s.label}
            </div>
            <div className="font-mono text-sm text-slate-800 break-words">
              {s.expression}{" "}
              <span className="text-slate-400">=</span>{" "}
              <span className="font-semibold text-slate-900">
                {s.resultDisplay !== undefined ? s.resultDisplay : s.result}
              </span>{" "}
              <span className="text-slate-500 text-xs">{s.unit}</span>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
