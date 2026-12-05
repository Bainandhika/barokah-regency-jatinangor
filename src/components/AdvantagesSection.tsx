import {
  Building2,
  CheckCircle2,
  Home,
  MapPin,
  Route,
  Trees,
  type LucideIcon,
} from "lucide-react";
import {
  ADVANTAGES,
  HOUSING_FACILITIES,
  INFRASTRUCTURE_AMENITIES,
} from "@/data/propertyData";
import type { AdvantageItem } from "@/types/property";

const ADVANTAGE_ICONS: Record<AdvantageItem["iconName"], LucideIcon> = {
  MapPin,
  Route,
  Trees,
  Building2,
  Home,
};

export function AdvantagesSection() {
  return (
    <section
      id="keunggulan"
      className="bg-surface-container-low py-10 md:py-16 scroll-mt-24"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 space-y-7">
        <div className="max-w-2xl space-y-2.5">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface leading-snug">
            Lingkungan Nyaman, Terjaga, &amp; Bernilai Investasi
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant">
            Dirancang untuk keluarga muda dan pekerja di koridor Jatinangor –
            Sumedang yang mengutamakan ketenangan dan aksesibilitas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {ADVANTAGES.map((advantage) => {
            const Icon = ADVANTAGE_ICONS[advantage.iconName];
            return (
              <article
                key={advantage.id}
                className="rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-xs hover:border-primary transition p-4 flex items-start gap-3.5"
              >
                <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="min-w-0 space-y-1">
                  <h3 className="text-base font-bold text-on-surface leading-snug">
                    {advantage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {advantage.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
          <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-xs p-5 space-y-3">
            <h3 className="text-base font-bold text-on-surface">
              Fasilitas Perumahan
            </h3>
            <ul className="space-y-2">
              {HOUSING_FACILITIES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-on-surface-variant"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-xs p-5 space-y-3">
            <h3 className="text-base font-bold text-on-surface">
              Sarana &amp; Prasarana
            </h3>
            <ul className="space-y-2">
              {INFRASTRUCTURE_AMENITIES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-on-surface-variant"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
