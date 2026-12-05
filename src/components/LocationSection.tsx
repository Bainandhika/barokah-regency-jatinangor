import { Clock, ExternalLink, MapPin } from "lucide-react";
import { LOCATION_LANDMARKS, SITE_CONFIG } from "@/data/propertyData";

export function LocationSection() {
  return (
    <section
      id="lokasi"
      className="bg-background py-8 md:py-10 scroll-mt-20"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 lg:items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-3.5">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-on-surface leading-tight">
                Terhubung Mudah ke Pusat Pendidikan, Medis, &amp; Tol Cisumdawu
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Estimasi waktu tempuh harian dari kawasan {SITE_CONFIG.brandName}{" "}
                menuju titik aktivitas utama di Tanjungsari dan Jatinangor.
              </p>
            </div>

            <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant p-3 shadow-xs flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="space-y-0.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                  Alamat Lokasi Perumahan
                </p>
                <p className="text-sm font-semibold text-on-surface leading-snug">
                  {SITE_CONFIG.address}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {LOCATION_LANDMARKS.map((landmark, index) => {
                const isLastOdd =
                  index === LOCATION_LANDMARKS.length - 1 &&
                  LOCATION_LANDMARKS.length % 2 === 1;

                const timeBadge = (
                  <div className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-xs font-bold tabular-nums">
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>±{landmark.minutes} Menit</span>
                  </div>
                );

                return isLastOdd ? (
                  <div
                    key={landmark.id}
                    className="sm:col-span-2 rounded-2xl bg-surface-container-lowest border border-outline-variant p-3 shadow-xs flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-xs font-semibold text-on-surface-variant">
                        {landmark.category}
                      </p>
                      <p className="text-sm font-semibold text-on-surface leading-snug">
                        {landmark.label}
                      </p>
                    </div>
                    {timeBadge}
                  </div>
                ) : (
                  <div
                    key={landmark.id}
                    className="rounded-2xl bg-surface-container-lowest border border-outline-variant p-3 shadow-xs flex flex-col justify-between gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-on-surface-variant truncate">
                        {landmark.category}
                      </p>
                      {timeBadge}
                    </div>
                    <p className="text-sm font-semibold text-on-surface leading-snug">
                      {landmark.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full flex flex-col rounded-2xl overflow-hidden border border-outline-variant shadow-sm bg-surface-container-lowest">
              <iframe
                src={SITE_CONFIG.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full flex-1 min-h-72 lg:min-h-0 border-0 block bg-surface-container-low"
                title="Peta Lokasi Barokah Regency Jatinangor"
                allowFullScreen
              />

              <div className="px-4 py-3 border-t border-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                <p className="text-xs sm:text-sm text-on-surface-variant">
                  Galeri buka {SITE_CONFIG.galleryHours}
                </p>

                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-white rounded-xl px-4 py-2.5 text-sm font-bold whitespace-nowrap transition shrink-0"
                >
                  <span>Buka di Google Maps</span>
                  <ExternalLink
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
