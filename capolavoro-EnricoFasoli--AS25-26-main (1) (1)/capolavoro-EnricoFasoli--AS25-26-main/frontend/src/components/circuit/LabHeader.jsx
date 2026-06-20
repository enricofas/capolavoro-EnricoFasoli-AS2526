import { Zap } from "lucide-react";

export default function LabHeader() {
  return (
    <header
      className="border-b border-slate-200 bg-white sticky top-0 z-30"
      data-testid="lab-header"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-md bg-blue-50 border border-blue-200 flex items-center justify-center">
            <Zap className="w-5 h-5 text-blue-600" strokeWidth={2.2} />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
              Circuit Lab
            </h1>
            <p className="text-xs text-slate-500">
              Simulatore educativo di circuiti elettrici
            </p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-1 text-sm">
          <a
            href="#teoria"
            className="px-3 py-2 text-slate-600 hover:text-blue-600 transition-colors"
            data-testid="nav-theory"
          >
            Teoria
          </a>
          <a
            href="#simulazione"
            className="px-3 py-2 text-slate-600 hover:text-blue-600 transition-colors"
            data-testid="nav-experiment"
          >
            Simulazione
          </a>
        </nav>
      </div>
    </header>
  );
}
