"use client";

import Image from "next/image";
import { CheckCircle2, Circle, Sparkles } from "lucide-react";
import { formatRupiah } from "@/lib/whatsapp";
import type { KprTenorOption } from "@/types/property";
import { useSiteVisit } from "./SiteVisitContext";

interface KprSimulatorProps {
  sellingPrice: number;
  downPayment: number;
  interestRateLabel: string;
  tenors: KprTenorOption[];
}

export function KprSimulator({
  sellingPrice,
  downPayment,
  interestRateLabel,
  tenors,
}: KprSimulatorProps) {
  const {
    selectedTenor,
    setSelectedTenor,
    selectedTenorOption,
    dynamicWhatsAppUrl,
  } = useSiteVisit();

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-surface-container-lowest border border-outline-variant shadow-sm p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:divide-x sm:divide-outline-variant">
        <div className="space-y-1 sm:pr-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
            Harga Jual Resmi
          </p>
          <p className="text-xl sm:text-2xl font-extrabold text-on-surface tabular-nums">
            {formatRupiah(sellingPrice)},-
          </p>
        </div>

        <div className="space-y-1 sm:px-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-outline-variant">
          <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
            Uang Muka (DP)
          </p>
          <p className="text-xl sm:text-2xl font-extrabold text-primary tabular-nums">
            {formatRupiah(downPayment)},-
          </p>
        </div>

        <div className="space-y-1 sm:pl-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-outline-variant">
          <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
            Suku Bunga KPR FLPP
          </p>
          <p className="text-base sm:text-lg font-extrabold text-secondary leading-snug">
            {interestRateLabel}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
          <h3 className="font-display text-xl font-bold text-on-surface">
            Pilih Simulasi Tenor Angsuran
          </h3>
          <p className="text-xs sm:text-sm text-on-surface-variant">
            Ketuk kartu tenor untuk memperbarui estimasi konsultasi WhatsApp
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tenors.map((option) => {
            const isSelected = option.years === selectedTenor;

            return (
              <button
                key={option.years}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedTenor(option.years)}
                className={
                  isSelected
                    ? "rounded-2xl p-5 text-left transition cursor-pointer bg-surface-container-lowest border-2 border-primary shadow-md ring-2 ring-primary/10 flex flex-col justify-between gap-4"
                    : "rounded-2xl p-5 text-left transition cursor-pointer bg-surface-container-lowest border border-outline-variant shadow-sm hover:border-primary/60 flex flex-col justify-between gap-4"
                }
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-bold text-on-surface tabular-nums">
                        {option.years} Tahun ({option.months} bln)
                      </span>
                      {option.badgeText ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-secondary text-white text-xs font-bold px-3 py-1">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          {option.badgeText}
                        </span>
                      ) : null}
                    </div>
                    <p className="text-xs text-on-surface-variant">
                      Angsuran tetap hingga lunas
                    </p>
                  </div>

                  {isSelected ? (
                    <CheckCircle2
                      className="h-6 w-6 text-emerald-cta shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="h-6 w-6 text-outline-variant shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="pt-2 border-t border-outline-variant/70 flex items-baseline justify-between gap-2">
                  <span className="text-2xl font-extrabold text-primary tabular-nums">
                    {formatRupiah(option.monthlyInstallment)}
                  </span>
                  <span className="text-xs font-semibold text-on-surface-variant">
                    / bulan
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl bg-surface-container-low border border-outline-variant p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
            Ringkasan Simulasi Terpilih
          </p>
          <p className="text-sm sm:text-base font-bold text-on-surface tabular-nums">
            Pilihan Anda: Tenor {selectedTenorOption.years} Tahun —{" "}
            <span className="text-primary">
              {formatRupiah(selectedTenorOption.monthlyInstallment)}/bln
            </span>
          </p>
        </div>

        <a
          href={dynamicWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-emerald-cta hover:bg-primary text-white rounded-xl px-5 py-3 text-sm font-bold transition shadow-sm shrink-0"
        >
          <Image
            src="/images/logo-whatsapp.png"
            alt=""
            width={16}
            height={16}
            aria-hidden="true"
            className="h-4 w-4 shrink-0 object-contain"
          />
          Konsultasi Simulasi Ini via WhatsApp
        </a>
      </div>
    </div>
  );
}
