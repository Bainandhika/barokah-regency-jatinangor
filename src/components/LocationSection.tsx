import { Clock, ExternalLink, MapPin, Navigation } from "lucide-react";
import { LOCATION_LANDMARKS, SITE_CONFIG } from "@/data/propertyData";

export function LocationSection() {
  return (
    <section
      id="lokasi"
      className="bg-background py-14 md:py-20 scroll-mt-24"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 space-y-10">
        <div className="max-w-2xl space-y-3">
          <span className="inline-flex items-center rounded-full bg-secondary/15 text-secondary border border-secondary/30 px-3.5 py-1 text-xs font-bold tracking-wide uppercase">
            Checkpoint 2 • Rute &amp; Aksesibilitas Lokasi
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface leading-snug">
            Terhubung Mudah ke Pusat Pendidikan, Medis, &amp; Tol Cisumdawu
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant">
            Estimasi waktu tempuh harian dari kawasan Barokah Regency menuju
            berbagai titik aktivitas utama di sekitar Tanjungsari dan
            Jatinangor.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant p-5 shadow-sm flex items-start gap-3.5">
              <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  Alamat Lokasi Perumahan
                </p>
                <p className="text-sm font-semibold text-on-surface leading-relaxed">
                  {SITE_CONFIG.address}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {LOCATION_LANDMARKS.map((landmark) => (
                <div
                  key={landmark.id}
                  className="rounded-2xl bg-surface-container-lowest border border-outline-variant p-4 shadow-sm flex items-center justify-between gap-4"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs font-semibold text-on-surface-variant">
                      {landmark.category}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-on-surface">
                      {landmark.label}
                    </p>
                  </div>

                  <div className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-3 py-1.5 text-xs sm:text-sm font-bold tabular-nums">
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>±{landmark.minutes} Menit</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden border border-outline-variant shadow-sm bg-surface-container-lowest">
              <iframe
                src={SITE_CONFIG.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-72 sm:h-96 border-0 block"
                title="Peta Lokasi Barokah Regency Jatinangor"
                allowFullScreen
              />

              <div className="p-4 sm:p-5 border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-on-surface-variant">
                  <Navigation
                    className="h-4 w-4 text-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>Koridor Cinanjung — Tanjungsari / Jatinangor</span>
                </div>

                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-white rounded-xl px-5 py-3 text-sm font-semibold transition shrink-0"
                >
                  <span>Buka di Google Maps</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
