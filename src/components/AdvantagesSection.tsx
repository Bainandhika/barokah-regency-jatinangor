import {
  Building2,
  Home,
  MapPin,
  Route,
  Trees,
  type LucideIcon,
} from "lucide-react";
import { ADVANTAGES } from "@/data/propertyData";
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
      className="bg-surface-container-low py-14 md:py-20 scroll-mt-24"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 space-y-10">
        <div className="max-w-2xl space-y-3">
          <span className="inline-flex items-center rounded-full bg-primary/10 text-primary px-3.5 py-1 text-xs font-bold tracking-wide uppercase">
            Checkpoint 1 • Suasana &amp; Keunggulan Kawasan
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface leading-snug">
            Lingkungan Nyaman, Terjaga, &amp; Bernilai Investasi
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant">
            Dirancang untuk keluarga muda dan pekerja di koridor Jatinangor –
            Sumedang yang mengutamakan ketenangan, aksesibilitas, dan legalitas
            kawasan yang tertata.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ADVANTAGES.map((advantage) => {
            const Icon = ADVANTAGE_ICONS[advantage.iconName];
            return (
              <article
                key={advantage.id}
                className="rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-sm hover:border-primary hover:shadow-md transition p-6 flex flex-col gap-4"
              >
                <div className="h-11 w-11 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-on-surface leading-snug">
                    {advantage.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {advantage.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
