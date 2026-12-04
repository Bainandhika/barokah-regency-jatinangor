"use client";

import { Calculator } from "lucide-react";
import { useSiteVisit } from "./SiteVisitContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function MobileCtaBar() {
  const { dynamicWhatsAppUrl } = useSiteVisit();

  return (
    <div
      role="region"
      aria-label="Aksi Cepat Mobile"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-outline-variant bg-surface-container-lowest/95 backdrop-blur-lg px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(20,36,27,0.08)]"
    >
      <div className="grid grid-cols-2 gap-2">
        <a
          href="#simulasi"
          className="h-12 inline-flex items-center justify-center gap-2 rounded-xl border border-primary bg-surface-container-lowest text-primary hover:bg-primary/5 px-3 text-sm font-bold transition"
        >
          <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Simulasi KPR</span>
        </a>

        <a
          href={dynamicWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-cta hover:bg-primary text-white px-3 text-sm font-bold transition shadow-xs"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span>Chat WA</span>
        </a>
      </div>
    </div>
  );
}
