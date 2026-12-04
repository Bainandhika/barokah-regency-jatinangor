"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  Camera,
  CheckCircle2,
  Home,
  Layers,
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
  const roomDetailRef = useRef<HTMLDivElement | null>(null);

  const selectedIndex = Math.max(
    0,
    hotspots.findIndex((room) => room.id === selectedRoomId),
  );
  const selectedRoom = hotspots[selectedIndex] ?? hotspots[0];
  const roomImages = selectedRoom?.images ?? [];
  const safeImageIndex =
    activeImageIndex < roomImages.length ? activeImageIndex : 0;
  const activeImage = roomImages[safeImageIndex];

  const handleSelectRoom = (roomId: string, scrollOnMobile = false) => {
    setSelectedRoomId(roomId);
    setActiveImageIndex(0);
    if (
      scrollOnMobile &&
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 1023px)").matches
    ) {
      roomDetailRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div
          role="tablist"
          aria-label="Mode Tampilan Unit Tipe 30/60"
          className="inline-flex rounded-xl p-1 bg-surface-container-lowest border border-outline-variant shadow-xs self-start md:self-auto shrink-0"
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
                ? "min-h-11 inline-flex items-center gap-2 rounded-lg bg-primary text-white px-4 py-2 text-sm font-semibold whitespace-nowrap transition cursor-pointer"
                : "min-h-11 inline-flex items-center gap-2 rounded-lg text-on-surface-variant hover:text-primary px-4 py-2 text-sm font-semibold whitespace-nowrap transition cursor-pointer"
            }
          >
            <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Denah 2D</span>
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
                ? "min-h-11 inline-flex items-center gap-2 rounded-lg bg-primary text-white px-4 py-2 text-sm font-semibold whitespace-nowrap transition cursor-pointer"
                : "min-h-11 inline-flex items-center gap-2 rounded-lg text-on-surface-variant hover:text-primary px-4 py-2 text-sm font-semibold whitespace-nowrap transition cursor-pointer"
            }
          >
            <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Foto Fasad</span>
          </button>
        </div>

        <div className="space-y-1.5 md:text-right">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface leading-snug">
            Eksplorasi Denah &amp; Fasad Rumah
          </h2>
          <p className="text-sm sm:text-base font-semibold text-primary tabular-nums">
            Luas Tanah 60&nbsp;m² (6 m × 10 m) | Luas Bangunan 30&nbsp;m²
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div
          id="unit-tour-canvas"
          role="tabpanel"
          aria-labelledby={activeView === "denah" ? "tab-denah" : "tab-fasad"}
          className="lg:col-span-6 xl:col-span-7"
        >
          {activeView === "denah" ? (
            <div className="rounded-3xl bg-surface-container-lowest border border-outline-variant shadow-sm p-3.5 sm:p-5 space-y-3.5">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                <span>↑ Area Belakang</span>
                <span className="tabular-nums">Kavling 6 × 10 m</span>
              </div>

              {/* aspect-[1536/2752] matches denah-rumah.webp so pin percentages stay aligned */}
              <div className="mx-auto w-full max-w-[380px] sm:max-w-[440px]">
                <div className="relative w-full aspect-[1536/2752] rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-low">
                  <Image
                    src={floorplanImage}
                    alt="Denah Tata Ruang 2D Rumah Tipe 30/60 Barokah Regency"
                    fill
                    sizes="(max-width: 640px) 380px, 440px"
                    className="object-contain"
                  />

                  {hotspots.map((room, index) => {
                    const isSelected = room.id === selectedRoom?.id;
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => handleSelectRoom(room.id, true)}
                        style={{
                          left: `${room.xPercent}%`,
                          top: `${room.yPercent}%`,
                        }}
                        title={`${index + 1}. ${room.shortLabel}`}
                        aria-label={`Inspeksi ${room.name} (${room.dimensions})`}
                        aria-pressed={isSelected}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 h-11 w-11 rounded-full flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                          isSelected ? "z-20" : "z-10"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute h-8 w-8 sm:h-9 sm:w-9 rounded-full animate-ping motion-reduce:animate-none ${
                            isSelected ? "bg-primary/45" : "bg-secondary/45"
                          }`}
                        />
                        <span
                          className={`relative inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ring-2 ring-white shadow-md transition ${
                            isSelected
                              ? "bg-primary text-white scale-110 ring-4 shadow-lg"
                              : "bg-secondary text-white hover:bg-primary"
                          }`}
                        >
                          {index + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-outline-variant/70 text-xs text-on-surface-variant">
                <span className="font-medium tabular-nums">
                  ↓ Depan (Jalan) · LT 60&nbsp;m² / LB 30&nbsp;m²
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-secondary inline-block"
                    aria-hidden="true"
                  />
                  <span>Ketuk pin 1–{hotspots.length} untuk detail</span>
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
                  className="min-h-11 inline-flex items-center justify-center gap-2 rounded-xl border border-primary text-primary hover:bg-primary hover:text-white px-4 py-2.5 text-xs sm:text-sm font-semibold transition shrink-0 cursor-pointer"
                >
                  <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Kembali ke Denah 2D</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {selectedRoom ? (
          <div
            id="room-detail"
            ref={roomDetailRef}
            className="lg:col-span-6 xl:col-span-5 rounded-3xl bg-surface-container-lowest border border-outline-variant shadow-sm p-5 sm:p-6 space-y-5 scroll-mt-24"
          >
            <div className="pb-3 border-b border-outline-variant/70 space-y-2.5">
              <div className="flex flex-nowrap overflow-x-auto gap-2 pb-1 snap-x">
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
                          ? "min-h-11 shrink-0 snap-start inline-flex items-center gap-1.5 rounded-full bg-primary text-white px-4 py-2 text-xs sm:text-sm font-bold tabular-nums whitespace-nowrap transition cursor-pointer"
                          : "min-h-11 shrink-0 snap-start inline-flex items-center gap-1.5 rounded-full bg-surface-container-low border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary px-4 py-2 text-xs sm:text-sm font-semibold tabular-nums whitespace-nowrap transition cursor-pointer"
                      }
                    >
                      <span>{index + 1}. {room.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
                  {selectedRoom.name}
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/15 text-secondary px-3 py-1 text-xs font-bold tabular-nums shrink-0">
                  <Ruler className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{selectedRoom.dimensions}</span>
                </span>
              </div>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {selectedRoom.functionSummary}
              </p>
            </div>

            {activeImage ? (
              <div className="space-y-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  <Camera
                    className="h-3.5 w-3.5 text-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <span>Inspirasi Desain Ruangan</span>
                </p>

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
                </div>
              </div>
            ) : null}

            <div className="rounded-2xl bg-surface-container-low/70 border border-outline-variant/80 p-4 space-y-2.5">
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
          </div>
        ) : null}
      </div>
    </div>
  );
}
