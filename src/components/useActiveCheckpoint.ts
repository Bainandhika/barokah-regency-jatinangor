"use client";

import { useEffect, useState } from "react";
import type { TourCheckpoint, TourCheckpointId } from "@/types/property";

/** Tracks which tour checkpoint section is currently visible in the viewport. */
export function useActiveCheckpoint(
  checkpoints: TourCheckpoint[],
): TourCheckpointId {
  const [activeCheckpointId, setActiveCheckpointId] =
    useState<TourCheckpointId>(checkpoints[0]?.id ?? "kawasan");

  useEffect(() => {
    const sectionToCheckpoint = new Map<string, TourCheckpointId>();
    const sectionOrder: string[] = [];

    for (const checkpoint of checkpoints) {
      for (const sectionId of checkpoint.observedSectionIds) {
        sectionToCheckpoint.set(sectionId, checkpoint.id);
        sectionOrder.push(sectionId);
      }
    }

    const visibleSections = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSections.add(entry.target.id);
          } else {
            visibleSections.delete(entry.target.id);
          }
        }

        // Pick the earliest visible section in document flow for deterministic checkpoint state
        const firstVisibleId = sectionOrder.find((id) =>
          visibleSections.has(id),
        );
        if (firstVisibleId) {
          const nextCheckpoint = sectionToCheckpoint.get(firstVisibleId);
          if (nextCheckpoint) {
            setActiveCheckpointId(nextCheckpoint);
          }
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0,
      },
    );

    for (const sectionId of sectionOrder) {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, [checkpoints]);

  return activeCheckpointId;
}
