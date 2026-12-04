import Image from "next/image";
import { ArrowRight, Gift } from "lucide-react";
import { KPR_TENORS, SITE_CONFIG } from "@/data/propertyData";
import { buildSurveiWhatsAppUrl, formatRupiah } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

const FAVORITE_TENOR =
  KPR_TENORS.find((tenor) => tenor.isFavorite) ??
  KPR_TENORS[KPR_TENORS.length - 1];

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative flex flex-col lg:min-h-[calc(100svh-5rem)] w-full overflow-hidden bg-on-surface scroll-mt-24"
    >
      {/* Mobile: visible facade band above copy; Desktop: full-bleed background */}
      <div className="relative h-48 sm:h-64 w-full shrink-0 lg:absolute lg:inset-0 lg:h-full">
        <Image
          src={SITE_CONFIG.assets.hero}
          alt="Fasad unit rumah subsidi Tipe 30/60 Barokah Regency Jatinangor"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[50%_58%] lg:object-center"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-on-surface to-transparent lg:hidden"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden lg:block absolute inset-0 bg-gradient-to-r from-on-surface/92 via-on-surface/72 to-on-surface/25"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 flex-1 flex flex-col w-full px-4 sm:px-6 lg:px-10 xl:px-12 pt-3 pb-10 sm:pt-5 lg:py-12">
        <div className="flex-1 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-8">
          <div className="w-full max-w-2xl flex flex-col gap-3 sm:gap-4">
            <span className="inline-flex items-center self-start rounded-full bg-white/12 border border-white/25 px-3 py-1 text-xs font-bold tracking-wide uppercase text-white">
              Rumah Subsidi {SITE_CONFIG.unitTypeLabel} · KPR FLPP BTN
            </span>

            <h1 className="font-display text-[1.625rem] sm:text-4xl lg:text-5xl font-bold text-white leading-[1.15] tracking-tight text-left">
              Rumah Subsidi di Jatinangor, Cicilan Mulai Rp&nbsp;1&nbsp;Jutaan
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-white/90 text-left leading-snug max-w-xl">
              Tipe 30/60 · 2 kamar tidur · KPR FLPP bunga 5% tetap sampai lunas.
              Sejuk, bebas banjir, dekat kampus &amp; Tol Cisumdawu.
            </p>

            <p className="text-sm sm:text-base text-white/90 tabular-nums">
              Cicilan flat mulai{" "}
              <strong className="text-white font-extrabold">
                {formatRupiah(FAVORITE_TENOR.monthlyInstallment)}/bln
              </strong>{" "}
              <span className="text-white/75">
                (tenor {FAVORITE_TENOR.years} tahun)
              </span>
            </p>

            <div className="pt-1 space-y-2">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                <a
                  href={buildSurveiWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-12 inline-flex items-center justify-center gap-2 bg-emerald-cta hover:bg-primary text-white rounded-xl px-6 py-3 text-sm sm:text-base font-bold transition shadow-md"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Jadwalkan Survei via&nbsp;WhatsApp</span>
                </a>

                <p className="text-xs text-white/75 text-center sm:hidden">
                  Gratis &amp; tanpa komitmen · Dibalas setiap hari 08.00–17.00 WIB
                </p>

                <a
                  href="#tipe-unit"
                  className="min-h-11 inline-flex items-center justify-center gap-2 text-white/90 hover:text-white lg:border lg:border-white/70 lg:bg-white/10 lg:backdrop-blur-sm lg:hover:bg-white lg:hover:text-primary rounded-xl px-4 lg:px-6 py-2.5 text-sm sm:text-base font-semibold lg:font-bold transition"
                >
                  <span>Lihat denah &amp; unit</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <p className="hidden sm:block text-xs text-white/75">
                Gratis &amp; tanpa komitmen · Dibalas setiap hari 08.00–17.00 WIB
              </p>
            </div>
          </div>

          <aside
            aria-label="Promo Hadiah Menarik Pembelian Rumah"
            className="relative w-full sm:max-w-md lg:w-72 xl:w-[360px] lg:shrink-0 lg:self-end overflow-hidden rounded-2xl border border-secondary-light/60 bg-gradient-to-br from-primary/95 via-on-surface/95 to-primary-container/95 px-4 py-3 sm:px-5 sm:py-3.5 shadow-xl"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-secondary via-amber-300 to-secondary"
              aria-hidden="true"
            />

            <div className="relative flex items-center gap-3 lg:flex-col lg:items-start xl:flex-row xl:items-center">
              <div className="min-w-0 flex-1 space-y-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                  <Gift className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Promo Spesial</span>
                </span>
                <p className="text-sm sm:text-base lg:text-sm xl:text-base font-extrabold uppercase leading-tight tracking-wide text-white">
                  DAPATKAN <span className="text-amber-300">HADIAH MENARIK</span>{" "}
                  PADA PEMBELIAN RUMAH
                </p>
                <p className="text-[11px] text-white/75">
                  *Syarat dan ketentuan berlaku
                </p>
              </div>

              <div className="relative w-24 sm:w-28 lg:w-full xl:w-28 shrink-0 aspect-[400/264] flex items-center justify-center">
                <Image
                  src={SITE_CONFIG.assets.promoTv}
                  alt="Ilustrasi hadiah Smart TV untuk pembelian rumah"
                  width={400}
                  height={264}
                  sizes="(min-width: 1280px) 112px, (min-width: 1024px) 240px, 112px"
                  className="relative h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)]"
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
