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
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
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

        <div className="space-y-1.5 text-right">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface leading-snug">
            Eksplorasi Denah &amp; Fasad Rumah
          </h2>
          <p className="text-sm sm:text-base font-semibold text-primary tabular-nums">
            Luas Tanah 60&nbsp;m² (6 m × 10 m) | Luas Bangunan 30&nbsp;m²
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[276px_minmax(0,1fr)] xl:grid-cols-[296px_minmax(0,1fr)] 2xl:grid-cols-[324px_minmax(0,1fr)] gap-5 xl:gap-6 items-stretch">
        <div
          id="unit-tour-canvas"
          role="tabpanel"
          aria-labelledby={activeView === "denah" ? "tab-denah" : "tab-fasad"}
        >
          {activeView === "denah" ? (
            <div className="h-full rounded-3xl bg-surface-container-lowest border border-outline-variant shadow-sm p-3.5 flex flex-col justify-center">
              {/* aspect-[1536/2752] matches denah-rumah.webp so pin percentages stay aligned */}
              <div className="mx-auto w-full max-w-[270px] lg:max-w-none">
                <div className="relative w-full aspect-[1536/2752] rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-low">
                  <Image
                    src={floorplanImage}
                    alt="Denah Tata Ruang 2D Rumah Tipe 30/60 Barokah Regency"
                    fill
                    sizes="(max-width: 1023px) 270px, (max-width: 1535px) 270px, 296px"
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
                          className={`absolute h-7 w-7 sm:h-8 sm:w-8 rounded-full animate-ping motion-reduce:animate-none ${
                            isSelected ? "bg-primary/45" : "bg-secondary/45"
                          }`}
                        />
                        <span
                          className={`relative inline-flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ring-2 ring-white shadow-md transition ${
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
            </div>
          ) : (
            <div className="h-full rounded-3xl bg-surface-container-lowest border border-outline-variant shadow-sm p-3.5 sm:p-4 flex flex-col md:flex-row lg:flex-col justify-between gap-3.5">
              {/* aspect-[3/4] matches fasad-rumah.webp (765×1020) without cropping */}
              <div className="relative mx-auto w-full max-w-[320px] md:mx-0 md:w-[270px] lg:w-full lg:max-w-none shrink-0 aspect-[3/4] rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-low">
                <Image
                  src={facadeImage}
                  alt="Fasad Rumah Asli Tipe 30/60 Barokah Regency Jatinangor"
                  fill
                  sizes="(max-width: 1023px) 320px, 324px"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-on-surface">
                    Fasad Modern Minimalis Tipe 30/60
                  </p>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Dilengkapi carport lega, area taman resapan depan, kusen
                    aluminium, rangka atap baja ringan, dan genteng metal.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveView("denah")}
                  className="min-h-11 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-primary text-primary hover:bg-primary hover:text-white px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer"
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
            className="h-full rounded-3xl bg-surface-container-lowest border border-outline-variant shadow-sm p-4 sm:p-5 scroll-mt-24 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_315px] lg:grid-cols-[minmax(0,1fr)_325px] xl:grid-cols-[minmax(0,1fr)_378px] 2xl:grid-cols-[minmax(0,1fr)_415px] md:grid-rows-[auto_auto_1fr] gap-4 xl:gap-5"
          >
            <div className="md:col-start-1 md:row-start-1 pb-3 border-b border-outline-variant/70 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                Pilih Ruangan
              </p>
              <div className="space-y-1.5 text-right">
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
                          ? "min-h-10 w-full flex items-center justify-between gap-2 rounded-xl bg-primary text-white px-3 py-1.5 text-left transition shadow-xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                          : "min-h-10 w-full flex items-center justify-between gap-2 rounded-xl bg-surface-container-low/80 border border-outline-variant/80 text-on-surface hover:border-primary hover:bg-surface-container-low px-3 py-1.5 text-left transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      }
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={
                            isSelected
                              ? "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-white text-xs font-extrabold tabular-nums"
                              : "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-secondary text-xs font-extrabold tabular-nums"
                          }
                        >
                          {index + 1}
                        </span>
                        <span className="text-xs sm:text-sm font-bold truncate">
                          {room.shortLabel}
                        </span>
                      </span>
                      <span
                        className={
                          isSelected
                            ? "text-[11px] font-semibold text-white/85 tabular-nums shrink-0"
                            : "text-[11px] font-medium text-on-surface-variant tabular-nums shrink-0"
                        }
                      >
                        {room.dimensions}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="md:col-start-1 md:row-start-2 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-on-surface leading-tight">
                  {selectedRoom.name}
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/15 text-secondary px-3 py-1 text-xs font-bold tabular-nums shrink-0">
                  <Ruler className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{selectedRoom.dimensions}</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                {selectedRoom.functionSummary}
              </p>
            </div>

            {activeImage ? (
              <div className="md:col-start-2 md:row-start-1 md:row-span-3 flex flex-col gap-2">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                  <Camera
                    className="h-3.5 w-3.5 text-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <span>Inspirasi Desain Ruangan</span>
                </p>

                {/* aspect-[3/4] matches all room inspiration photos (800×1067 / 800×1071) so nothing is cropped */}
                <div className="relative mx-auto w-full max-w-[340px] md:max-w-none aspect-[3/4] rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-low">
                  <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    sizes="(max-width: 767px) 340px, (max-width: 1279px) 325px, 415px"
                    className="object-contain"
                  />
                </div>
              </div>
            ) : null}

            <div className="md:col-start-1 md:row-start-3 rounded-2xl bg-surface-container-low/70 border border-outline-variant/80 p-3.5 space-y-2 flex flex-col justify-center">
              <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                Material &amp; Detail Ruangan
              </p>
              <ul className="space-y-1.5">
                {selectedRoom.materials.map((material) => (
                  <li
                    key={material}
                    className="flex items-start gap-2 text-xs sm:text-sm text-on-surface"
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
