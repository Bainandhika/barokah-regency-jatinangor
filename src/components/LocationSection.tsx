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
          <span className="inline-flex items-center rounded-full bg-secondary/15 text-secondary border border-secondary/30 px-3.5 py-1 text-xs font-bold tracking-wide uppercase">
            Checkpoint 2 • Rute &amp; Aksesibilitas Lokasi
          </span>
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
            {/* shortcut: schematic corridor preview replaces the raw-coordinate Maps iframe to prevent competitor POI leaks and avoid ~1 MB Maps JS; swap for a static aerial screenshot or verified GBP place_id embed when available */}
            <div className="rounded-3xl overflow-hidden border border-outline-variant shadow-sm bg-surface-container-lowest">
              <div className="relative bg-gradient-to-br from-surface-container-low via-background to-outline-variant/40 p-5 sm:p-7">
                <svg
                  viewBox="0 0 600 320"
                  role="img"
                  aria-label="Skema koridor lokasi Barokah Regency Jatinangor menuju Pasar Tanjungsari, RS AMC, Tol Pamulihan Cisumdawu, dan Kampus Jatinangor"
                  className="w-full h-auto rounded-2xl border border-outline-variant/80 bg-[#f7f4ec]"
                >
                  <defs>
                    <pattern
                      id="map-grid"
                      width="30"
                      height="30"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 30 0 L 0 0 0 30"
                        fill="none"
                        stroke="#d1e7dd"
                        strokeWidth="0.8"
                      />
                    </pattern>
                  </defs>
                  <rect width="600" height="320" fill="url(#map-grid)" />

                  {/* Main corridor lines */}
                  <path
                    d="M 40 250 Q 170 215 305 162 T 560 88"
                    fill="none"
                    stroke="#0f391b"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeOpacity="0.3"
                  />
                  <path
                    d="M 90 70 Q 210 120 305 162 T 515 245"
                    fill="none"
                    stroke="#805816"
                    strokeWidth="3"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                    strokeOpacity="0.55"
                  />

                  {/* Satellite landmark nodes */}
                  <g>
                    <circle cx="110" cy="82" r="7" fill="#0f391b" />
                    <rect x="44" y="34" width="142" height="34" rx="8" fill="#ffffff" stroke="#d1e7dd" />
                    <text x="115" y="49" textAnchor="middle" fontSize="11" fontWeight="700" fill="#14241b">
                      Kampus Jatinangor
                    </text>
                    <text x="115" y="62" textAnchor="middle" fontSize="10" fontWeight="600" fill="#3d4941">
                      UNPAD · ITB · IPDN (±18 mnt)
                    </text>
                  </g>

                  <g>
                    <circle cx="485" cy="96" r="7" fill="#0f391b" />
                    <rect x="400" y="44" width="166" height="34" rx="8" fill="#ffffff" stroke="#d1e7dd" />
                    <text x="483" y="59" textAnchor="middle" fontSize="11" fontWeight="700" fill="#14241b">
                      Tol Pamulihan / Cisumdawu
                    </text>
                    <text x="483" y="72" textAnchor="middle" fontSize="10" fontWeight="600" fill="#3d4941">
                      Akses Tol (±15 mnt)
                    </text>
                  </g>

                  <g>
                    <circle cx="122" cy="238" r="7" fill="#0f391b" />
                    <rect x="40" y="254" width="164" height="34" rx="8" fill="#ffffff" stroke="#d1e7dd" />
                    <text x="122" y="269" textAnchor="middle" fontSize="11" fontWeight="700" fill="#14241b">
                      RS AMC &amp; Medis
                    </text>
                    <text x="122" y="282" textAnchor="middle" fontSize="10" fontWeight="600" fill="#3d4941">
                      Fasilitas Kesehatan (±12 mnt)
                    </text>
                  </g>

                  <g>
                    <circle cx="478" cy="232" r="7" fill="#0f391b" />
                    <rect x="392" y="248" width="172" height="34" rx="8" fill="#ffffff" stroke="#d1e7dd" />
                    <text x="478" y="263" textAnchor="middle" fontSize="11" fontWeight="700" fill="#14241b">
                      Pasar Tanjungsari
                    </text>
                    <text x="478" y="276" textAnchor="middle" fontSize="10" fontWeight="600" fill="#3d4941">
                      Belanja Harian (±10 mnt)
                    </text>
                  </g>

                  {/* Center pin: Barokah Regency Jatinangor */}
                  <g>
                    <circle cx="305" cy="162" r="24" fill="#15803d" fillOpacity="0.16" />
                    <circle cx="305" cy="162" r="11" fill="#0f391b" stroke="#ffffff" strokeWidth="3" />
                    <rect x="195" y="114" width="220" height="34" rx="10" fill="#0f391b" />
                    <text x="305" y="130" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
                      Barokah Regency Jatinangor
                    </text>
                    <text x="305" y="143" textAnchor="middle" fontSize="10" fontWeight="600" fill="#d4a34b">
                      Desa Cinanjung · Kec. Tanjungsari
                    </text>
                  </g>
                </svg>
              </div>

              <div className="p-4 sm:p-5 border-t border-outline-variant space-y-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-on-surface-variant">
                  <Navigation
                    className="h-4 w-4 text-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Koridor Cinanjung — Tanjungsari / Jatinangor (Galeri buka{" "}
                    {SITE_CONFIG.galleryHours})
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

                  <a
                    href={buildSharelocWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-12 flex-1 inline-flex items-center justify-center gap-2 bg-emerald-cta hover:bg-primary text-white rounded-xl px-5 py-3 text-sm font-bold transition"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Minta Shareloc via&nbsp;WA</span>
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
