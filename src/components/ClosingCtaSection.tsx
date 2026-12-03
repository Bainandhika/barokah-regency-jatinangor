"use client";

import Image from "next/image";
import {
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  MapPin,
  Navigation,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/propertyData";
import { formatRupiah } from "@/lib/whatsapp";
import { useSiteVisit } from "./SiteVisitContext";

export function ClosingCtaSection() {
  const {
    selectedTenorOption,
    activeProfessionTab,
    readyDocsCount,
    totalDocsCount,
    dynamicWhatsAppUrl,
  } = useSiteVisit();

  return (
    <section
      id="survei"
      className="bg-gradient-to-br from-primary to-primary-container text-white py-16 md:py-24 scroll-mt-24"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/20 text-white px-3.5 py-1 text-xs font-bold tracking-wide uppercase">
              <CalendarCheck className="h-3.5 w-3.5 text-secondary shrink-0" aria-hidden="true" />
              <span>Checkpoint 5 • Jadwalkan Survei Lokasi</span>
            </span>

            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-white">
              Siap Meninjau Langsung Unit Contoh di Cinanjung?
            </h2>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
              Seluruh pilihan simulasi tenor dan progres kesiapan berkas KPR
              Anda sudah kami rangkum otomatis. Tim Marketing Office{" "}
              {SITE_CONFIG.developerShort} siap mendampingi kunjungan lokasi dan
              konsultasi pengajuan KPR FLPP hingga akad.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/85 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-secondary shrink-0" aria-hidden="true" />
                <span>Galeri buka {SITE_CONFIG.galleryHours}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-secondary shrink-0" aria-hidden="true" />
                <span>100% Bebas Banjir</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-8 space-y-6 shadow-lg">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1">
                  <p className="text-xs font-semibold text-white/75">
                    Simulasi Tenor Pilihan
                  </p>
                  <p className="text-base sm:text-lg font-extrabold text-white tabular-nums">
                    {selectedTenorOption.years} Tahun —{" "}
                    {formatRupiah(selectedTenorOption.monthlyInstallment)}/bln
                  </p>
                  <p className="text-xs text-white/75 tabular-nums">
                    ({selectedTenorOption.months} bulan angsuran tetap)
                  </p>
                </div>

                <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1">
                  <p className="text-xs font-semibold text-white/75 flex items-center gap-1.5">
                    <ClipboardCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Kesiapan Berkas KPR</span>
                  </p>
                  <p className="text-base sm:text-lg font-extrabold text-white tabular-nums">
                    {readyDocsCount}/{totalDocsCount} berkas siap
                  </p>
                  <p className="text-xs text-white/75">
                    Profil: {activeProfessionTab.label}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <a
                  href={dynamicWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-cta hover:bg-emerald-700 text-white rounded-xl px-6 py-4 text-sm sm:text-base font-bold transition shadow-md text-center"
                >
                  <Image
                    src="/images/logo-whatsapp.png"
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 object-contain"
                  />
                  <span>Jadwalkan Survei Lokasi via WhatsApp</span>
                </a>

                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-white/40 text-white hover:bg-white/10 rounded-xl px-5 py-4 text-sm font-semibold transition text-center shrink-0"
                >
                  <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Lihat Rute Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
