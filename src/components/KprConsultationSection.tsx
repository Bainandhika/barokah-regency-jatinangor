import {
  COST_BREAKDOWN,
  FLPP_FAQ,
  GENERAL_TERMS,
  HOOK_LAND_PRICE_PER_SQM,
  KPR_DOCUMENTS_MAP,
  KPR_SUMMARY,
  KPR_TENORS,
  OFFICIAL_BANK_ACCOUNT,
  PROFESSION_TABS,
} from "@/data/propertyData";
import { CostAndSecurityPanel } from "./CostAndSecurityPanel";
import { FaqSection } from "./FaqSection";
import { KprDocumentChecklist } from "./KprDocumentChecklist";
import { KprSimulator } from "./KprSimulator";

export function KprConsultationSection() {
  return (
    <>
      <section
        id="simulasi"
        className="bg-background py-12 md:py-16 scroll-mt-24"
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <span className="inline-flex items-center rounded-full bg-secondary/15 text-secondary border border-secondary/30 px-3.5 py-1 text-xs font-bold tracking-wide uppercase">
              Checkpoint 4 • Simulasi &amp; Biaya KPR FLPP
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface leading-snug">
              Simulasi Angsuran, Rincian Biaya &amp; Keamanan Transaksi
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant">
              Hitung cicilan dengan bunga subsidi flat 5% hingga lunas, periksa
              rincian biaya hingga akad, dan pastikan transfer hanya ke rekening
              resmi perusahaan.
            </p>
          </div>

          <KprSimulator
            sellingPrice={KPR_SUMMARY.sellingPrice}
            downPayment={KPR_SUMMARY.downPayment}
            interestRateLabel={KPR_SUMMARY.interestRateLabel}
            tenors={KPR_TENORS}
          />

          <CostAndSecurityPanel
            costs={COST_BREAKDOWN}
            hookPricePerSqm={HOOK_LAND_PRICE_PER_SQM}
            terms={GENERAL_TERMS}
            bankAccount={OFFICIAL_BANK_ACCOUNT}
          />
        </div>
      </section>

      <section
        id="syarat-kpr"
        className="bg-surface-container-low py-12 md:py-16 scroll-mt-24"
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <span className="inline-flex items-center rounded-full bg-primary/10 text-primary px-3.5 py-1 text-xs font-bold tracking-wide uppercase">
              Ceklis Persyaratan KPR
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface leading-snug">
              Cek Kesiapan Berkas Pengajuan KPR Anda
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant">
              Pilih kategori pekerjaan lalu centang dokumen yang sudah tersedia
              agar tim marketing bisa langsung memandu proses akad.
            </p>
          </div>

          <KprDocumentChecklist
            tabs={PROFESSION_TABS}
            documentsMap={KPR_DOCUMENTS_MAP}
          />
        </div>
      </section>

      <FaqSection items={FLPP_FAQ} />
    </>
  );
}
