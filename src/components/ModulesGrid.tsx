import { MODULES } from '@/data/idwick';

export function ModulesGrid() {
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
      {MODULES.map((mod) => (
        <div
          key={mod.name}
          translate="no"
          className="flex items-center justify-between gap-3 bg-[#0c0d12] px-4 py-3.5 transition-colors hover:bg-[#111219]"
        >
          <span className="truncate text-sm font-medium text-foreground">{mod.name}</span>
          <span className="shrink-0 rounded border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            {mod.category}
          </span>
        </div>
      ))}
    </div>
  );
}
