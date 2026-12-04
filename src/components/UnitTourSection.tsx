import {
  BUILDING_SPECS,
  FLOORPLAN_HOTSPOTS,
  SITE_CONFIG,
} from "@/data/propertyData";
import { BuildingSpecsGrid } from "./BuildingSpecsGrid";
import { InteractiveUnitTour } from "./InteractiveUnitTour";

export function UnitTourSection() {
  return (
    <section
      id="tipe-unit"
      className="bg-surface-container-low py-12 md:py-16 scroll-mt-24"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center rounded-full bg-secondary/15 text-secondary border border-secondary/30 px-3.5 py-1 text-xs font-bold tracking-wide uppercase">
            Checkpoint 3 • Unit Contoh Tipe 30/60
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface leading-snug">
            Eksplorasi Denah &amp; Fasad Rumah Tipe 30/60
          </h2>
          <p className="text-sm sm:text-base font-semibold text-primary tabular-nums">
            Luas Tanah 60&nbsp;m² (6 × 10 m) • Luas Bangunan 30&nbsp;m² • 2 Kamar
            Tidur
          </p>
          <p className="text-sm sm:text-base text-on-surface-variant">
            Ketuk tiap ruangan pada denah 2D untuk melihat ukuran dan material
            standar SNI, atau lihat tampilan foto fasad asli.
          </p>
        </div>

        <InteractiveUnitTour
          hotspots={FLOORPLAN_HOTSPOTS}
          facadeImage={SITE_CONFIG.assets.facade}
        />

        <BuildingSpecsGrid specs={BUILDING_SPECS} />
      </div>
    </section>
  );
}
