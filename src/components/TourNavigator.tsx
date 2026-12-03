"use client";

import Image from "next/image";
import type { TourCheckpoint } from "@/types/property";
import { useSiteVisit } from "./SiteVisitContext";
import { useActiveCheckpoint } from "./useActiveCheckpoint";

interface TourNavigatorProps {
  checkpoints: TourCheckpoint[];
}

export function TourNavigator({ checkpoints }: TourNavigatorProps) {
  const { dynamicWhatsAppUrl } = useSiteVisit();
  const activeCheckpointId = useActiveCheckpoint(checkpoints);

  return (
    <div className="lg:hidden fixed bottom-3 inset-x-3 z-40 bg-surface-container-lowest/95 backdrop-blur-lg border border-outline-variant rounded-2xl shadow-lg p-2 flex items-center justify-between gap-2">
      <nav
        aria-label="Progres Kunjungan Virtual Mobile"
        className="flex items-center gap-1 overflow-x-auto min-w-0 flex-1"
      >
        {checkpoints.map((checkpoint) => {
          const isActive = checkpoint.id === activeCheckpointId;
          return (
            <a
              key={checkpoint.id}
              href={checkpoint.href}
              aria-label={`${checkpoint.stepNumber}. ${checkpoint.label}`}
              aria-current={isActive ? "step" : undefined}
              className={
                isActive
                  ? "shrink-0 inline-flex items-center gap-1 bg-primary text-white rounded-xl px-2.5 py-2 text-xs font-bold tabular-nums transition"
                  : "shrink-0 inline-flex items-center justify-center h-8 w-8 rounded-xl bg-surface-container-low text-on-surface-variant hover:text-primary text-xs font-semibold tabular-nums transition"
              }
            >
              <span>{checkpoint.stepNumber}</span>
              {isActive ? <span>. {checkpoint.label}</span> : null}
            </a>
          );
        })}
      </nav>

      <a
        href={dynamicWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 bg-emerald-cta hover:bg-primary text-white rounded-xl px-3.5 py-2.5 text-xs font-bold shrink-0 transition"
      >
        <Image
          src="/images/logo-whatsapp.png"
          alt=""
          width={14}
          height={14}
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 object-contain"
        />
        <span>Chat WA</span>
      </a>
    </div>
  );
}

