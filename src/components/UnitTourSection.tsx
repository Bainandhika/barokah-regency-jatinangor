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
        <InteractiveUnitTour
          hotspots={FLOORPLAN_HOTSPOTS}
          floorplanImage={SITE_CONFIG.assets.floorplan}
          facadeImage={SITE_CONFIG.assets.facade}
        />

        <BuildingSpecsGrid specs={BUILDING_SPECS} />
      </div>
    </section>
  );
}
