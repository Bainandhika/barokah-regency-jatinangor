"use client";

import Image from "next/image";
import {
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  MapPin,
  Navigation,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/propertyData";
import { formatRupiah } from "@/lib/whatsapp";
import { useSiteVisit } from "./SiteVisitContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ClosingCtaSection() {
  const {
    selectedTenorOption,
    hasTouchedTenor,
    activeProfessionTab,
    hasTouchedChecklist,
    readyDocsCount,
    totalDocsCount,
    dynamicWhatsAppUrl,
  } = useSiteVisit();

  return (
    <section
      id="survei"
      className="bg-gradient-to-br from-primary to-primary-container text-white py-12 md:py-20 scroll-mt-24"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 space-y-8">
        {/* shortcut: real-site proof card uses actual built-unit photo fasad-rumah.webp (unit A33); expand into a multi-photo handover gallery once developer supplies handover photos */}
        <div className="rounded-3xl bg-white/8 border border-white/15 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="relative w-full sm:w-44 aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 shrink-0">
            <Image
              src={SITE_CONFIG.assets.facade}
              alt="Foto asli unit terbangun Blok A33 dan jalan paving di Barokah Regency Jatinangor"
              fill
              sizes="(max-width: 640px) 100vw, 176px"
              className="object-cover"
            />
          </div>
          <div className="space-y-1.5 min-w-0">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-secondary-light">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Bukti Lokasi &amp; Unit Terbangun Asli</span>
            </p>
            <p className="text-base sm:text-lg font-bold text-white leading-snug">
              Unit Contoh Blok A33 &amp; Jalan Paving Siap Ditinjau Langsung
            </p>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Foto di atas adalah unit asli di Cinanjung (bukan render 3D).
              Kunjungi langsung setiap hari pukul 08.00–17.00 WIB atau minta
              video progres &amp; dokumentasi serah terima terbaru via WhatsApp.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/20 text-white px-3.5 py-1 text-xs font-bold tracking-wide uppercase">
              <CalendarCheck
                className="h-3.5 w-3.5 text-secondary-light shrink-0"
                aria-hidden="true"
              />
              <span>Checkpoint 5 • Jadwalkan Survei Lokasi</span>
            </span>

            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-white">
              Siap Meninjau Langsung Unit Contoh di Cinanjung?
            </h2>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
              Tim Marketing Office {SITE_CONFIG.developerShort} siap mendampingi
              kunjungan lokasi, cek kelayakan SLIK OJK, hingga pengajuan KPR
              FLPP bersama Bank BTN &amp; BTN Syariah.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/85 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="h-4 w-4 text-secondary-light shrink-0"
                  aria-hidden="true"
                />
                <span>Galeri buka {SITE_CONFIG.galleryHours}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  className="h-4 w-4 text-secondary-light shrink-0"
                  aria-hidden="true"
                />
                <span>100% Bebas Banjir</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-5 sm:p-7 space-y-5 shadow-lg">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/15">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/75">
                    Ringkasan Kunjungan Virtual Anda
                  </p>
                  <p className="text-base sm:text-lg font-bold text-white mt-0.5">
                    {SITE_CONFIG.shortName} • {SITE_CONFIG.unitTypeLabel}
                  </p>
                </div>
                <span className="rounded-full bg-secondary text-white px-3 py-1 text-xs font-bold shrink-0">
                  Bunga Flat 5%
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1">
                  <p className="text-xs font-semibold text-white/75">
                    Simulasi Tenor Pilihan
                  </p>
                  {hasTouchedTenor ? (
                    <>
                      <p className="text-base sm:text-lg font-extrabold text-white tabular-nums">
                        {selectedTenorOption.years} Tahun —{" "}
                        {formatRupiah(selectedTenorOption.monthlyInstallment)}
                        /bln
                      </p>
                      <p className="text-xs text-white/75 tabular-nums">
                        ({selectedTenorOption.months} bulan angsuran tetap)
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm font-bold text-white">
                        Mulai{" "}
                        {formatRupiah(selectedTenorOption.monthlyInstallment)}
                        /bln
                      </p>
                      <a
                        href="#simulasi"
                        className="inline-block text-xs font-semibold text-secondary-light underline underline-offset-4"
                      >
                        Pilih tenor di simulasi →
                      </a>
                    </>
                  )}
                </div>

                <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1">
                  <p className="text-xs font-semibold text-white/75 flex items-center gap-1.5">
                    <ClipboardCheck
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Kesiapan Berkas KPR</span>
                  </p>
                  {hasTouchedChecklist ? (
                    <>
                      <p className="text-base sm:text-lg font-extrabold text-white tabular-nums">
                        {readyDocsCount}/{totalDocsCount} berkas siap
                      </p>
                      <p className="text-xs text-white/75">
                        Profil: {activeProfessionTab.label}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm font-bold text-white">
                        Belum diisi
                      </p>
                      <a
                        href="#syarat-kpr"
                        className="inline-block text-xs font-semibold text-secondary-light underline underline-offset-4"
                      >
                        Isi ceklis berkas →
                      </a>
                    </>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <a
                  href={dynamicWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-12 flex-1 inline-flex items-center justify-center gap-2 bg-emerald-cta hover:bg-emerald-700 text-white rounded-xl px-6 py-3.5 text-sm sm:text-base font-bold transition shadow-md text-center"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Jadwalkan Survei via&nbsp;WhatsApp</span>
                </a>

                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-12 inline-flex items-center justify-center gap-2 border border-white/40 text-white hover:bg-white/10 rounded-xl px-5 py-3.5 text-sm font-semibold transition text-center shrink-0"
                >
                  <Navigation
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Rute Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
