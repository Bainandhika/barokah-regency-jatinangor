import Image from "next/image";
import {
  ArrowRight,
  Bath,
  BedDouble,
  CarFront,
  CheckCircle2,
  Gift,
  Home,
  Sofa,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/propertyData";
import { buildSurveiWhatsAppUrl } from "@/lib/whatsapp";

const QUICK_UNIT_HIGHLIGHTS = [
  { label: "Gaya Scandinavian", icon: Home },
  { label: "2 Kamar Tidur", icon: BedDouble },
  { label: "1 Kamar Mandi", icon: Bath },
  { label: "Ruang Keluarga", icon: Sofa },
  { label: "Carport Luas", icon: CarFront },
] as const;

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative flex flex-col min-h-[calc(100svh-5rem)] w-full overflow-hidden bg-on-surface scroll-mt-24"
    >
      <Image
        src={SITE_CONFIG.assets.hero}
        alt="Kawasan Perumahan Barokah Regency Jatinangor"
        fill
        preload
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-on-surface/90 via-on-surface/70 to-on-surface/35 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 flex-1 flex flex-col w-full px-4 sm:px-6 lg:px-10 xl:px-12 pt-4 pb-10 sm:pt-5 sm:pb-12 lg:pt-6 lg:pb-10">
        <h1 className="sr-only">Barokah Regency Jatinangor</h1>

        <div className="flex-1 flex flex-col items-start lg:flex-row lg:items-stretch lg:justify-between gap-6 lg:gap-6 xl:gap-8">
          <div className="w-full sm:w-fit max-w-full lg:min-w-0 flex flex-col gap-8 sm:gap-10 lg:gap-12">
            <p className="text-lg sm:text-xl lg:text-[1.375rem] text-white/90 text-justify leading-relaxed sm:w-0 sm:min-w-full">
              Kini Anda bisa punya rumah sendiri dengan cicilan ringan setara mengontrak setiap bulan. Wujudkan hunian ideal untuk keluarga di{" "}
              <span
                className="inline font-display font-extrabold text-primary bg-white/75 backdrop-blur-sm rounded-md px-2 py-0.5 tracking-wider shadow-sm box-decoration-clone"
                style={{ fontVariantCaps: "small-caps" }}
              >
                Barokah Regency Jatinangor
              </span>{" "}
              dengan suasana kawasan sejuk, lingkungan asri, bebas banjir, serta keamanan satu gerbang. Nikmati pula akses cepat menuju kawasan kampus Jatinangor, pintu Tol Cisumdawu, dan pusat aktivitas harian untuk kenyamanan tinggal maupun investasi masa depan.
            </p>

            <div className="w-full space-y-4 sm:space-y-5 lg:mt-auto">
              <div className="relative w-full rounded-2xl p-4 sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-secondary/95 via-secondary/60 to-transparent backdrop-blur-md"
                style={{
                  maskImage:
                    "linear-gradient(to right, black 55%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to right, black 55%, transparent 100%)",
                }}
              />

              <div className="relative space-y-4">
                <div className="rounded-2xl bg-gradient-to-r from-primary to-primary-container px-6 py-6 sm:px-8 sm:py-8 text-white shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 sm:gap-6">
                  <p
                    className="text-2xl sm:text-3xl lg:text-[2.125rem] xl:text-4xl font-extrabold uppercase tracking-wide leading-tight text-white"
                    style={{
                      WebkitTextStroke: "5px var(--color-secondary)",
                      paintOrder: "stroke fill",
                    }}
                  >
                    <span className="block">CICILAN FLAT</span>
                    <span className="block">SAMPAI LUNAS!</span>
                  </p>

                  <span className="inline-flex items-center justify-center rounded-xl bg-secondary px-5 py-3 sm:px-6 sm:py-3.5 text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-white shadow-sm self-start sm:self-center whitespace-nowrap">
                    MULAI 1jt-an
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-amber-warning-bg/95 text-on-surface border border-secondary/50 px-3 py-1 text-xs font-bold tracking-wide">
                    <span>RUMAH SUBSIDI {SITE_CONFIG.unitTypeLabel}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-white/60 text-primary px-3 py-1 text-xs font-semibold tracking-wide">
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-secondary shrink-0"
                      aria-hidden="true"
                    />
                    <span>LOKASI STRATEGIS</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-white/60 text-primary px-3 py-1 text-xs font-semibold tracking-wide">
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-secondary shrink-0"
                      aria-hidden="true"
                    />
                    <span>DAERAH SEJUK CINANJUNG</span>
                  </span>
                </div>

                <div className="pt-3 border-t border-white/25 flex flex-wrap sm:justify-between gap-2">
                  {QUICK_UNIT_HIGHLIGHTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <span
                        key={item.label}
                        className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-low border border-outline-variant/80 px-3 py-1.5 text-xs font-semibold text-on-surface"
                      >
                        <Icon
                          className="h-3.5 w-3.5 text-primary shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={buildSurveiWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:flex-1 inline-flex items-center justify-center gap-2 bg-emerald-cta hover:bg-primary text-white rounded-xl px-6 py-3.5 text-sm sm:text-base font-bold transition shadow-md"
              >
                <Image
                  src="/images/logo-whatsapp.png"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 object-contain"
                />
                <span>Jadwalkan survei lokasi</span>
              </a>

              <a
                href="#tipe-unit"
                className="sm:flex-1 inline-flex items-center justify-center gap-2 border border-white/75 bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-primary rounded-xl px-6 py-3.5 text-sm sm:text-base font-bold transition"
              >
                <span>Mulai kunjungan virtual</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              </div>
            </div>
          </div>

          <aside
            aria-label="Promo Hadiah Menarik Pembelian Rumah"
            className="relative w-full sm:max-w-md lg:w-60 xl:w-[370px] lg:shrink-0 lg:self-start overflow-hidden rounded-2xl border border-secondary/75 bg-gradient-to-br from-primary/95 via-on-surface/90 to-primary-container/95 px-4 py-3 sm:px-5 sm:py-3.5 shadow-2xl backdrop-blur-md"
          >
            <div
              className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-secondary/30 blur-2xl"
              aria-hidden="true"
            />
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
                <p className="text-sm sm:text-base lg:text-sm xl:text-base font-extrabold uppercase leading-tight tracking-wide text-white drop-shadow-sm">
                  DAPATKAN <span className="text-amber-300">HADIAH MENARIK</span>{" "}
                  PADA PEMBELIAN RUMAH
                </p>
                <p className="text-[11px] text-white/75">
                  *Syarat dan ketentuan berlaku
                </p>
              </div>

              <div className="relative w-28 sm:w-32 lg:w-full xl:w-32 shrink-0 aspect-[16/9] flex items-center justify-center">
                <div
                  className="pointer-events-none absolute inset-2 rounded-full bg-secondary/25 blur-xl"
                  aria-hidden="true"
                />
                <Image
                  src="/images/smart-tv.png"
                  alt="Ilustrasi hadiah Smart TV untuk pembelian rumah"
                  width={940}
                  height={620}
                  sizes="(min-width: 1280px) 128px, (min-width: 1024px) 200px, 128px"
                  className="relative h-full w-full object-contain scale-[1.2] drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)]"
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
