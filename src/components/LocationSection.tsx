import { Clock, ExternalLink, MapPin, Navigation } from "lucide-react";
import { LOCATION_LANDMARKS, SITE_CONFIG } from "@/data/propertyData";
import { buildSharelocWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function LocationSection() {
  return (
    <section
      id="lokasi"
      className="bg-background py-12 md:py-16 scroll-mt-24"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 space-y-8">
        <div className="max-w-2xl space-y-2.5">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface leading-snug">
            Terhubung Mudah ke Pusat Pendidikan, Medis, &amp; Tol Cisumdawu
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant">
            Estimasi waktu tempuh harian dari kawasan {SITE_CONFIG.brandName}{" "}
            menuju titik aktivitas utama di Tanjungsari dan Jatinangor.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5 space-y-3.5">
            <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant p-4 shadow-xs flex items-start gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  Alamat Lokasi Perumahan
                </p>
                <p className="text-sm font-semibold text-on-surface leading-relaxed">
                  {SITE_CONFIG.address}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {LOCATION_LANDMARKS.map((landmark) => (
                <div
                  key={landmark.id}
                  className="rounded-2xl bg-surface-container-lowest border border-outline-variant p-3.5 shadow-xs flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs font-semibold text-on-surface-variant">
                      {landmark.category}
                    </p>
                    <p className="text-sm font-semibold text-on-surface">
                      {landmark.label}
                    </p>
                  </div>

                  <div className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-bold tabular-nums">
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
                className="w-full h-72 sm:h-96 border-0 block bg-surface-container-low"
                title="Peta Lokasi Barokah Regency Jatinangor"
                allowFullScreen
              />

              <div className="p-4 sm:p-5 border-t border-outline-variant space-y-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-on-surface-variant">
                  <span>
                    Galeri buka{" "}
                    {SITE_CONFIG.galleryHours}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-12 flex-1 inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-white rounded-xl px-5 py-3 text-sm font-bold transition"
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
      </div>
    </section>
  );
}
