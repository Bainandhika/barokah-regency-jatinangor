import { ShieldCheck, Zap } from "lucide-react";
import type { BuildingSpec } from "@/types/property";

interface BuildingSpecsGridProps {
  specs: BuildingSpec[];
}

export function BuildingSpecsGrid({ specs }: BuildingSpecsGridProps) {
  return (
    <div className="rounded-3xl shadow-sm overflow-hidden">
      <div className="bg-primary text-white px-5 sm:px-6 py-4 rounded-t-3xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <ShieldCheck
            className="h-5 w-5 text-secondary-light shrink-0"
            aria-hidden="true"
          />
          <h3 className="font-display text-lg sm:text-xl font-bold">
            Spesifikasi Teknis Bangunan — Standar SNI
          </h3>
        </div>

        <span className="inline-flex items-center self-start sm:self-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tabular-nums">
          {specs.length} Komponen Konstruksi
        </span>
      </div>

      <div className="bg-surface-container-lowest border-x border-b border-outline-variant rounded-b-3xl p-4 sm:p-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {specs.map((spec) =>
          spec.highlight ? (
            <div
              key={spec.label}
              className="rounded-2xl bg-primary/5 border-2 border-primary/45 p-3 space-y-0.5"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-primary flex items-center gap-1">
                <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{spec.label}</span>
              </p>
              <p className="text-sm sm:text-base font-extrabold text-primary leading-snug tabular-nums">
                {spec.value}
              </p>
              <p className="text-[11px] font-semibold text-primary/80">
                Daya unggulan
              </p>
            </div>
          ) : (
            <div
              key={spec.label}
              className="rounded-2xl bg-surface-container-low/70 border border-outline-variant/80 p-3 space-y-0.5"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
                {spec.label}
              </p>
              <p className="text-sm font-bold text-on-surface leading-snug tabular-nums">
                {spec.value}
              </p>
            </div>
          ),
        )}
      </div>
    </div>
  );
}
