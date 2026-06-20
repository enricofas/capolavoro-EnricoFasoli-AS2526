/**
 * Static, minimal water-flow analogy.
 * Light theme, no animation — purely illustrative for the textbook section.
 */
export default function WaterAnalogy() {
  return (
    <div className="rounded-md border border-slate-200 bg-slate-50 overflow-hidden">
      <svg viewBox="0 0 400 110" className="w-full h-auto" aria-label="Analogia idraulica">
        {/* Tank */}
        <rect x="20" y="20" width="70" height="70" rx="3" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />
        <rect x="22" y="35" width="66" height="53" fill="#bfdbfe" />
        <text x="55" y="105" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#64748b">
          Pressione = V
        </text>

        {/* Horizontal pipe */}
        <rect x="90" y="50" width="200" height="14" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />

        {/* Valve */}
        <rect x="180" y="42" width="30" height="30" fill="#ffffff" stroke="#64748b" strokeWidth="1.2" rx="2" />
        <rect x="184" y="46" width="22" height="12" fill="#cbd5e1" />
        <text x="195" y="38" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#64748b">
          Valvola = R
        </text>

        {/* Output */}
        <rect x="290" y="50" width="90" height="14" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />

        {/* Flow droplets (static) */}
        <circle cx="120" cy="57" r="2.5" fill="#3b82f6" />
        <circle cx="145" cy="57" r="2.5" fill="#3b82f6" />
        <circle cx="245" cy="57" r="2.5" fill="#3b82f6" />
        <circle cx="320" cy="57" r="2.5" fill="#3b82f6" />
        <circle cx="350" cy="57" r="2.5" fill="#3b82f6" />

        <text x="335" y="38" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#64748b">
          Flusso = I
        </text>
      </svg>
    </div>
  );
}
