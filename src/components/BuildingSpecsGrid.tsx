import { ShieldCheck } from "lucide-react";
import type { BuildingSpec } from "@/types/property";

interface BuildingSpecsGridProps {
  specs: BuildingSpec[];
}

export function BuildingSpecsGrid({ specs }: BuildingSpecsGridProps) {
  return (
    <div className="rounded-3xl shadow-sm overflow-hidden">
      <div className="bg-primary text-white px-6 py-4 rounded-t-3xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-5 w-5 text-secondary shrink-0" aria-hidden="true" />
          <h3 className="font-display text-lg sm:text-xl font-bold">
            Spesifikasi Teknis Bangunan — Standar SNI
          </h3>
        </div>

        <span className="inline-flex items-center self-start sm:self-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tabular-nums">
          {specs.length} Komponen Konstruksi
        </span>
      </div>

      <div className="bg-surface-container-lowest border-x border-b border-outline-variant rounded-b-3xl p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {specs.map((spec, index) => (
          <div
            key={spec.label}
            className="rounded-2xl bg-surface-container-low/70 border border-outline-variant/80 p-4 flex items-start gap-3"
          >
            <span className="h-7 w-7 rounded-full bg-primary/10 text-primary text-xs font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
              {index + 1}
            </span>

            <div className="min-w-0 space-y-0.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                {spec.label}
              </p>
              <p className="text-sm sm:text-base font-bold text-on-surface tabular-nums">
                {spec.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
