"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Camera,
  CheckCircle2,
  Compass,
  Home,
  Layers,
  Maximize2,
  Ruler,
} from "lucide-react";
import type { FloorplanHotspot } from "@/types/property";

interface InteractiveUnitTourProps {
  hotspots: FloorplanHotspot[];
  floorplanImage: string;
  facadeImage: string;
}

type UnitViewMode = "denah" | "fasad";

export function InteractiveUnitTour({
  hotspots,
  floorplanImage,
  facadeImage,
}: InteractiveUnitTourProps) {
  const [activeView, setActiveView] = useState<UnitViewMode>("denah");
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    (hotspots.find((room) => room.images.length > 0) ?? hotspots[0])?.id ?? "",
  );
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const selectedIndex = Math.max(
    0,
    hotspots.findIndex((room) => room.id === selectedRoomId),
  );
  const selectedRoom = hotspots[selectedIndex] ?? hotspots[0];
  const roomImages = selectedRoom?.images ?? [];
  const safeImageIndex =
    activeImageIndex < roomImages.length ? activeImageIndex : 0;
  const activeImage = roomImages[safeImageIndex];

  const handleSelectRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    setActiveImageIndex(0);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div
          role="tablist"
          aria-label="Mode Tampilan Unit Tipe 30/60"
          className="inline-flex rounded-xl p-1 bg-surface-container-lowest border border-outline-variant shadow-xs self-start"
        >
          <button
            type="button"
            role="tab"
            id="tab-denah"
            aria-selected={activeView === "denah"}
            aria-controls="unit-tour-canvas"
            onClick={() => setActiveView("denah")}
            className={
              activeView === "denah"
                ? "inline-flex items-center gap-2 rounded-lg bg-primary text-white px-4 py-2 text-sm font-semibold transition"
                : "inline-flex items-center gap-2 rounded-lg text-on-surface-variant hover:text-primary px-4 py-2 text-sm font-semibold transition"
            }
          >
            <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Denah Layout 2D</span>
          </button>

          <button
            type="button"
            role="tab"
            id="tab-fasad"
            aria-selected={activeView === "fasad"}
            aria-controls="unit-tour-canvas"
            onClick={() => setActiveView("fasad")}
            className={
              activeView === "fasad"
                ? "inline-flex items-center gap-2 rounded-lg bg-primary text-white px-4 py-2 text-sm font-semibold transition"
                : "inline-flex items-center gap-2 rounded-lg text-on-surface-variant hover:text-primary px-4 py-2 text-sm font-semibold transition"
            }
          >
            <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Fasad Rumah Asli</span>
          </button>
        </div>

        <p className="text-xs sm:text-sm text-on-surface-variant inline-flex items-center gap-1.5">
          <Compass className="h-4 w-4 text-secondary shrink-0" aria-hidden="true" />
          <span>
            {activeView === "denah"
              ? `Ketuk pin bernomor 1–${hotspots.length} pada denah untuk inspeksi ruangan`
              : "Tampilan eksterior fasad modern minimalis Tipe 30/60"}
          </span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div
          id="unit-tour-canvas"
          role="tabpanel"
          aria-labelledby={activeView === "denah" ? "tab-denah" : "tab-fasad"}
          className="lg:col-span-7"
        >
          {activeView === "denah" ? (
            <div className="rounded-3xl bg-surface-container-lowest border border-outline-variant shadow-sm p-3 sm:p-5 space-y-4">
              {/* aspect-[917/663] matches denah-30-60.webp (917x663) so hotspot percentages stay aligned */}
              <div className="relative w-full aspect-[917/663] rounded-2xl overflow-hidden border border-outline-variant bg-white">
                <Image
                  src={floorplanImage}
                  alt="Denah Tata Ruang 2D Rumah Tipe 30/60 Barokah Regency"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-contain"
                />

                {hotspots.map((room, index) => {
                  const isSelected = room.id === selectedRoom?.id;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => handleSelectRoom(room.id)}
                      style={{
                        left: `${room.xPercent}%`,
                        top: `${room.yPercent}%`,
                      }}
                      aria-label={`Inspeksi ${room.name} (${room.dimensions})`}
                      aria-pressed={isSelected}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 h-7 w-7 sm:h-9 sm:w-9 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                        isSelected ? "z-20" : "z-10"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-0 rounded-full animate-ping motion-reduce:animate-none ${
                          isSelected ? "bg-primary/40" : "bg-secondary/50"
                        }`}
                      />
                      <span
                        className={`relative inline-flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full text-[11px] sm:text-xs font-bold tabular-nums shadow-md transition ${
                          isSelected
                            ? "bg-primary text-white scale-110 ring-4 ring-secondary/40"
                            : "bg-secondary text-white hover:bg-primary"
                        }`}
                      >
                        {index + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-outline-variant/70 text-xs text-on-surface-variant">
                <span className="font-medium tabular-nums">
                  Ukuran Kavling: 6 × 10 m (LT 60 m² / LB 30 m²)
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-secondary inline-block"
                    aria-hidden="true"
                  />
                  <span>{hotspots.length} Titik Inspeksi Aktif</span>
                </span>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl bg-surface-container-lowest border border-outline-variant shadow-sm p-4 sm:p-6 space-y-4">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-low">
                <Image
                  src={facadeImage}
                  alt="Fasad Rumah Asli Tipe 30/60 Barokah Regency Jatinangor"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-on-surface">
                    Fasad Modern Minimalis Tipe 30/60
                  </p>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Dilengkapi carport lega, area taman resapan depan, kusen
                    kayu mahoni, dan atap baja ringan metal roof.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveView("denah")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary text-primary hover:bg-primary hover:text-white px-4 py-2.5 text-xs sm:text-sm font-semibold transition shrink-0"
                >
                  <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Kembali ke Denah Interaktif</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {selectedRoom ? (
          <div className="lg:col-span-5 rounded-3xl bg-surface-container-lowest border border-outline-variant shadow-sm p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-bold tabular-nums">
                <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Titik {selectedIndex + 1} dari {hotspots.length}
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/15 text-secondary px-3 py-1 text-xs font-bold tabular-nums">
                <Ruler className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{selectedRoom.dimensions}</span>
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
                {selectedRoom.name}
              </h3>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {selectedRoom.functionSummary}
              </p>
            </div>

            {activeImage ? (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                    <Camera
                      className="h-3.5 w-3.5 text-secondary shrink-0"
                      aria-hidden="true"
                    />
                    <span>Inspirasi Desain Ruangan</span>
                  </p>

                  {roomImages.length > 1 ? (
                    <div
                      role="group"
                      aria-label="Pilih sudut pandang ruangan"
                      className="inline-flex rounded-xl p-0.5 bg-surface-container-low border border-outline-variant"
                    >
                      {roomImages.map((image, idx) => {
                        const isCurrent = idx === safeImageIndex;
                        return (
                          <button
                            key={image.src}
                            type="button"
                            onClick={() => setActiveImageIndex(idx)}
                            aria-pressed={isCurrent}
                            className={
                              isCurrent
                                ? "rounded-lg bg-primary text-white px-2.5 py-1 text-xs font-bold transition"
                                : "rounded-lg text-on-surface-variant hover:text-primary px-2.5 py-1 text-xs font-semibold transition"
                            }
                          >
                            {image.label ?? `Sudut ${idx + 1}`}
                          </button>
                        );
                      })}
                    </div>
                  ) : null}
                </div>

                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-low">
                  <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                    style={
                      activeImage.objectPosition
                        ? { objectPosition: activeImage.objectPosition }
                        : undefined
                    }
                  />
                  {roomImages.length > 1 ? (
                    <span className="absolute bottom-2.5 right-2.5 rounded-full bg-background/90 backdrop-blur-sm border border-outline-variant/80 px-2.5 py-0.5 text-[11px] font-bold text-on-surface tabular-nums">
                      {safeImageIndex + 1} / {roomImages.length}
                    </span>
                  ) : null}
                </div>
              </div>
            ) : null}

            <div className="rounded-2xl bg-surface-container-low/70 border border-outline-variant/80 p-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Material &amp; Detail Ruangan
              </p>
              <ul className="space-y-2">
                {selectedRoom.materials.map((material) => (
                  <li
                    key={material}
                    className="flex items-start gap-2.5 text-sm text-on-surface"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-emerald-cta shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{material}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 border-t border-outline-variant/70 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Pilih Ruangan Lain
              </p>
              <div className="flex flex-wrap gap-2">
                {hotspots.map((room, index) => {
                  const isSelected = room.id === selectedRoom.id;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => handleSelectRoom(room.id)}
                      aria-pressed={isSelected}
                      className={
                        isSelected
                          ? "inline-flex items-center gap-1.5 rounded-full bg-primary text-white px-3 py-1.5 text-xs font-bold tabular-nums transition"
                          : "inline-flex items-center gap-1.5 rounded-full bg-surface-container-low border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary px-3 py-1.5 text-xs font-semibold tabular-nums transition"
                      }
                    >
                      <span>{index + 1}.</span>
                      <span>{room.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
