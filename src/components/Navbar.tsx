"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG, TOUR_CHECKPOINTS } from "@/data/propertyData";
import type { TourCheckpoint } from "@/types/property";
import { useSiteVisit } from "./SiteVisitContext";
import { useActiveCheckpoint } from "./useActiveCheckpoint";

interface NavbarProps {
  checkpoints?: TourCheckpoint[];
}

const BANK_PARTNERS = [
  {
    src: SITE_CONFIG.assets.logoBtn,
    alt: "Logo Bank BTN",
    width: 182,
    height: 84,
  },
  {
    src: SITE_CONFIG.assets.logoBtnSyariah,
    alt: "Logo Bank BTN Syariah",
    width: 960,
    height: 960,
  },
  {
    src: SITE_CONFIG.assets.logoTapera,
    alt: "Logo BP Tapera",
    width: 2481,
    height: 2730,
  },
] as const;

export function Navbar({ checkpoints = TOUR_CHECKPOINTS }: NavbarProps) {
  const { dynamicWhatsAppUrl } = useSiteVisit();
  const activeCheckpointId = useActiveCheckpoint(checkpoints);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 h-20 bg-background/95 backdrop-blur-xl border-b border-outline-variant">
      <div className="w-full h-full px-4 sm:px-6 lg:px-10 xl:px-12 flex items-center justify-between gap-4 lg:gap-6">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0 shrink-0">
          <a
            href="#beranda"
            className="flex items-center shrink-0"
            aria-label="Kembali ke beranda Barokah Regency Jatinangor"
          >
            <Image
              src={SITE_CONFIG.assets.logoBarokah}
              alt="Barokah Regency Jatinangor"
              width={1584}
              height={396}
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </a>

          <span
            className="hidden sm:block h-6 w-px bg-outline-variant shrink-0"
            aria-hidden="true"
          />

          <div
            className="hidden sm:flex items-center gap-2.5 xl:gap-3.5 rounded-full bg-surface-container-lowest/90 border border-outline-variant/80 px-3 py-1.5"
            aria-label="Mitra Perbankan Resmi"
          >
            {BANK_PARTNERS.map((partner) => (
              <Image
                key={partner.alt}
                src={partner.src}
                alt={partner.alt}
                width={partner.width}
                height={partner.height}
                className="h-5 xl:h-6 w-auto object-contain"
              />
            ))}
          </div>
        </div>

        <nav
          aria-label="Menu Navigasi Utama"
          className="hidden lg:flex items-center gap-1 rounded-full bg-surface-container-lowest border border-outline-variant p-1 shadow-xs"
        >
          {checkpoints.map((checkpoint) => {
            const isActive = checkpoint.id === activeCheckpointId;
            return (
              <a
                key={checkpoint.id}
                href={checkpoint.href}
                aria-current={isActive ? "step" : undefined}
                className={
                  isActive
                    ? "bg-primary text-white rounded-full px-4 xl:px-5 py-2 text-sm xl:text-base font-semibold uppercase tracking-wide whitespace-nowrap transition"
                    : "text-on-surface-variant hover:text-primary rounded-full px-4 xl:px-5 py-2 text-sm xl:text-base font-semibold uppercase tracking-wide whitespace-nowrap transition"
                }
              >
                {checkpoint.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={dynamicWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-emerald-cta hover:bg-primary text-white rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition shadow-sm"
          >
            <Image
              src="/images/logo-whatsapp.png"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="h-4 w-4 shrink-0 object-contain"
            />
            <span>Hubungi Marketing</span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary hover:text-primary transition"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isOpen ? (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden absolute top-20 inset-x-0 bg-surface-container-lowest border-b border-outline-variant shadow-lg px-4 py-5 space-y-5"
        >
          <nav aria-label="Menu Tur Virtual" className="grid grid-cols-1 gap-1.5">
            {checkpoints.map((checkpoint) => (
              <a
                key={checkpoint.id}
                href={checkpoint.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center rounded-xl px-3.5 py-2.5 text-base font-semibold uppercase tracking-wide text-on-surface hover:bg-surface-container-low hover:text-primary transition"
              >
                <span>{checkpoint.label}</span>
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-outline-variant space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
              Mitra Perbankan Resmi
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              {BANK_PARTNERS.map((partner) => (
                <Image
                  key={partner.alt}
                  src={partner.src}
                  alt={partner.alt}
                  width={partner.width}
                  height={partner.height}
                  className="h-6 w-auto object-contain"
                />
              ))}
            </div>
          </div>

          <a
            href={dynamicWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-cta hover:bg-primary text-white rounded-xl px-4 py-3 text-sm font-bold transition shadow-sm"
          >
            <Image
              src="/images/logo-whatsapp.png"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="h-4 w-4 shrink-0 object-contain"
            />
            <span>Jadwalkan Survei via WhatsApp</span>
          </a>
        </div>
      ) : null}
    </header>
  );
}
