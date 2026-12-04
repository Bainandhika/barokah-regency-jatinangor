"use client";

import Image from "next/image";
import { useRef, useState } from "react";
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
  facadeImage: string;
}

type UnitViewMode = "denah" | "fasad";

const LOT_WIDTH_CM = 600;
const LOT_DEPTH_CM = 1000;

export function InteractiveUnitTour({
  hotspots,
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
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

        <p className="text-xs sm:text-sm text-on-surface-variant inline-flex items-center gap-1.5">
          <Compass
            className="h-4 w-4 text-secondary shrink-0"
            aria-hidden="true"
          />
          <span>
            {activeView === "denah"
              ? "Ketuk ruangan pada denah untuk melihat detail & foto inspirasi"
              : "Tampilan eksterior fasad modern minimalis Tipe 30/60"}
          </span>
        </p>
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

              {/* Proportional 600 × 1000 cm lot plan: each interactive room button fills its own room zone */}
              <div className="mx-auto w-full max-w-[360px] sm:max-w-[400px]">
                <div className="relative w-full aspect-[6/10] rounded-2xl overflow-hidden border-2 border-primary/80 bg-surface-container-low">
                  {/* Non-interactive structural & yard zones */}
                  <div
                    aria-hidden="true"
                    style={{
                      left: `${(230 / LOT_WIDTH_CM) * 100}%`,
                      top: `${(370 / LOT_DEPTH_CM) * 100}%`,
                      width: `${(140 / LOT_WIDTH_CM) * 100}%`,
                      height: `${(70 / LOT_DEPTH_CM) * 100}%`,
                    }}
                    className="absolute bg-background/80 border-x border-primary/20 flex items-center justify-center text-[10px] font-semibold text-on-surface-variant"
                  >
                    Lorong
                  </div>

                  <div
                    aria-hidden="true"
                    style={{
                      left: "0%",
                      top: `${(440 / LOT_DEPTH_CM) * 100}%`,
                      width: `${(210 / LOT_WIDTH_CM) * 100}%`,
                      height: `${(220 / LOT_DEPTH_CM) * 100}%`,
                    }}
                    className="absolute bg-surface-container-low border-t border-r border-primary/25 flex flex-col items-center justify-center p-1 text-center"
                  >
                    <span className="text-[11px] font-semibold text-on-surface-variant">
                      Teras &amp; Akses
                    </span>
                    <span className="text-[10px] text-on-surface-variant/80">
                      Samping
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    style={{
                      left: "0%",
                      top: `${(660 / LOT_DEPTH_CM) * 100}%`,
                      width: `${(300 / LOT_WIDTH_CM) * 100}%`,
                      height: `${(340 / LOT_DEPTH_CM) * 100}%`,
                    }}
                    className="absolute bg-emerald-cta/10 border-t-2 border-r border-primary/30 flex flex-col items-center justify-center p-2 text-center"
                  >
                    <span className="text-xs font-bold text-primary">
                      Taman Depan
                    </span>
                    <span className="text-[11px] text-on-surface-variant tabular-nums">
                      3,0 × 2,8 m
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    style={{
                      left: `${(300 / LOT_WIDTH_CM) * 100}%`,
                      top: `${(660 / LOT_DEPTH_CM) * 100}%`,
                      width: `${(300 / LOT_WIDTH_CM) * 100}%`,
                      height: `${(340 / LOT_DEPTH_CM) * 100}%`,
                    }}
                    className="absolute bg-on-surface/5 border-t-2 border-primary/30 flex flex-col items-center justify-center p-2 text-center"
                  >
                    <span className="text-xs font-bold text-on-surface">
                      Carport
                    </span>
                    <span className="text-[11px] text-on-surface-variant tabular-nums">
                      3,0 × 3,8 m
                    </span>
                  </div>

                  {/* Interactive room buttons (visible text = accessible name, WCAG 2.5.3) */}
                  {hotspots.map((room, index) => {
                    const isSelected = room.id === selectedRoom?.id;
                    const isRearBand = room.rect.y === 0;
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => handleSelectRoom(room.id, true)}
                        aria-pressed={isSelected}
                        style={{
                          left: `${(room.rect.x / LOT_WIDTH_CM) * 100}%`,
                          top: `${(room.rect.y / LOT_DEPTH_CM) * 100}%`,
                          width: `${(room.rect.w / LOT_WIDTH_CM) * 100}%`,
                          height: `${(room.rect.h / LOT_DEPTH_CM) * 100}%`,
                        }}
                        className={`absolute p-1.5 sm:p-2 border transition cursor-pointer flex flex-col items-center justify-center text-center gap-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary ${
                          isSelected
                            ? "z-20 bg-primary text-white border-primary shadow-inner"
                            : isRearBand
                              ? "z-10 bg-amber-warning-bg text-on-surface border-primary/35 hover:bg-primary/10"
                              : "z-10 bg-surface-container-lowest text-on-surface border-primary/35 hover:bg-primary/10"
                        }`}
                      >
                        <span
                          className={`inline-flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full text-[11px] font-extrabold tabular-nums ${
                            isSelected
                              ? "bg-white text-primary"
                              : "bg-secondary text-white"
                          }`}
                        >
                          {index + 1}
                        </span>
                        <span className="text-[11px] sm:text-xs font-bold leading-tight">
                          {room.shortLabel}
                        </span>
                        <span
                          className={`text-[10px] sm:text-[11px] font-medium leading-tight tabular-nums ${
                            isSelected
                              ? "text-white/90"
                              : "text-on-surface-variant"
                          }`}
                        >
                          {room.dimensions}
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
                  <span>{hotspots.length} Ruangan Interaktif</span>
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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-bold tabular-nums">
                <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Ruang {selectedIndex + 1} dari {hotspots.length}
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/15 text-secondary px-3 py-1 text-xs font-bold tabular-nums">
                <Ruler className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{selectedRoom.dimensions}</span>
              </span>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
                {selectedRoom.name}
              </h3>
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

            <div className="pt-2 border-t border-outline-variant/70 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Pilih Ruangan Lain
              </p>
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
