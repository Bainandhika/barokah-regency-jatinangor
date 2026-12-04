import { SITE_CONFIG } from "../data/propertyData.ts";
import type { TenorYears } from "../types/property";

export interface WhatsAppSurveiContext {
  tenorYears?: TenorYears;
  monthlyInstallment?: number;
  professionLabel?: string;
  readyDocs?: number;
  totalDocs?: number;
}

const rupiahNumberFormatter = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 0,
});

export function formatRupiah(amount: number): string {
  return `Rp\u00A0${rupiahNumberFormatter.format(Math.round(amount))}`;
}

export function buildSurveiWhatsAppUrl(
  context?: WhatsAppSurveiContext,
): string {
  const lines = [
    "Halo Marketing Barokah Regency Jatinangor,",
    "Saya tertarik dengan unit rumah subsidi Tipe 30/60 dan ingin menjadwalkan survei lokasi.",
  ];

  if (context?.tenorYears !== undefined) {
    const installmentText =
      context.monthlyInstallment !== undefined
        ? ` (${formatRupiah(context.monthlyInstallment)}/bln)`
        : "";
    lines.push(
      `• Pilihan simulasi KPR: Tenor ${context.tenorYears} Tahun${installmentText}`,
    );
  }

  if (context?.professionLabel) {
    const docsText =
      context.readyDocs !== undefined && context.totalDocs !== undefined
        ? ` — ${context.readyDocs}/${context.totalDocs} berkas siap`
        : "";
    lines.push(
      `• Profil & kesiapan KPR: ${context.professionLabel}${docsText}`,
    );
  } else if (
    context?.readyDocs !== undefined &&
    context?.totalDocs !== undefined
  ) {
    lines.push(
      `• Kesiapan berkas KPR: ${context.readyDocs}/${context.totalDocs} berkas siap`,
    );
  }

  lines.push(
    "Mohon informasi jadwal kunjungan & ketersediaan unitnya. Terima kasih.",
  );

  return `https://wa.me/${SITE_CONFIG.whatsappE164}?text=${encodeURIComponent(
    lines.join("\n"),
  )}`;
}

export function buildSharelocWhatsAppUrl(): string {
  const text =
    "Halo Marketing Barokah Regency Jatinangor, mohon kirim shareloc Google Maps lokasi perumahan untuk survei. Terima kasih.";
  return `https://wa.me/${SITE_CONFIG.whatsappE164}?text=${encodeURIComponent(
    text,
  )}`;
}
