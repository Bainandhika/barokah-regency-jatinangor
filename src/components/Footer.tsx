import Image from "next/image";
import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/propertyData";
import { buildSurveiWhatsAppUrl } from "@/lib/whatsapp";

const FOOTER_BANK_PARTNERS = [
  {
    src: SITE_CONFIG.assets.logoBtn,
    alt: "Bank BTN",
    width: 182,
    height: 84,
  },
  {
    src: SITE_CONFIG.assets.logoBtnSyariah,
    alt: "Bank BTN Syariah",
    width: 960,
    height: 960,
  },
  {
    src: SITE_CONFIG.assets.logoTapera,
    alt: "BP Tapera",
    width: 2481,
    height: 2730,
  },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-on-surface text-background pt-14 pb-28 lg:pb-12">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-2 inline-flex items-center gap-3">
              <Image
                src={SITE_CONFIG.assets.logoBarokah}
                alt="Barokah Regency Jatinangor"
                width={1584}
                height={396}
                className="h-8 w-auto object-contain"
              />
              <span
                className="h-5 w-px bg-outline-variant shrink-0"
                aria-hidden="true"
              />
              <Image
                src={SITE_CONFIG.assets.logoDeveloper}
                alt="PT. Barokah Abadi Mulialand"
                width={2152}
                height={1169}
                className="h-6 w-auto object-contain"
              />
            </div>

            <div className="space-y-2">
              <p className="font-display text-lg font-bold text-white">
                {SITE_CONFIG.developerName}
              </p>
              <p className="text-sm text-background/80 leading-relaxed">
                Hunian subsidi Tipe 30/60 berkualitas di lereng sejuk
                Cinanjung, Jatinangor. Lingkungan asri, one gate system, bebas
                banjir, dan terintegrasi akses pendidikan serta Tol Cisumdawu.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-secondary">
              Kantor Pemasaran &amp; Layanan
            </h3>

            <ul className="space-y-3 text-sm text-background/85">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="h-4 w-4 text-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.address}</span>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock
                  className="h-4 w-4 text-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>Galeri Pemasaran: {SITE_CONFIG.galleryHours}</span>
              </li>

              <li className="flex items-start gap-2.5">
                <Phone
                  className="h-4 w-4 text-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <a
                  href={buildSurveiWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-4 decoration-white/30 tabular-nums transition"
                >
                  Marketing Office: {SITE_CONFIG.whatsappDisplay}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <ExternalLink
                  className="h-4 w-4 text-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-4 decoration-white/30 transition"
                >
                  Instagram: {SITE_CONFIG.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-secondary">
              Mitra Perbankan &amp; Pembiayaan
            </h3>

            <div className="bg-white rounded-xl p-3 inline-flex items-center gap-4 flex-wrap">
              {FOOTER_BANK_PARTNERS.map((partner) => (
                <Image
                  key={partner.alt}
                  src={partner.src}
                  alt={partner.alt}
                  width={partner.width}
                  height={partner.height}
                  className="h-8 w-auto object-contain"
                />
              ))}
            </div>

            <p className="text-sm text-background/80 leading-relaxed">
              Didukung program KPR FLPP Subsidi Pemerintah dengan suku bunga{" "}
              <span className="font-semibold text-white">
                flat 5% tetap hingga lunas
              </span>{" "}
              melalui Bank BTN, Bank BTN Syariah, dan BP Tapera.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-background/70">
          <p className="tabular-nums">
            © {currentYear} PT. Barokah Abadi Mulialand — Barokah Regency
            Jatinangor
          </p>
          <p>Rumah Subsidi Tipe 30/60 • Cinanjung, Kab. Sumedang</p>
        </div>
      </div>
    </footer>
  );
}
