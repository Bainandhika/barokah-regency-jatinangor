import { CheckCircle2, FileText, Landmark, ShieldAlert } from "lucide-react";
import type { OFFICIAL_BANK_ACCOUNT } from "@/data/propertyData";
import { formatRupiah } from "@/lib/whatsapp";
import type { CostBreakdownItem } from "@/types/property";
import { CopyAccountButton } from "./CopyAccountButton";

interface CostAndSecurityPanelProps {
  costs: CostBreakdownItem[];
  hookPricePerSqm: number;
  terms: string[];
  bankAccount: typeof OFFICIAL_BANK_ACCOUNT;
}

export function CostAndSecurityPanel({
  costs,
  hookPricePerSqm,
  terms,
  bankAccount,
}: CostAndSecurityPanelProps) {
  const totalEstimatedCost = costs.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 rounded-3xl bg-surface-container-lowest border border-outline-variant shadow-sm p-5 sm:p-6 space-y-5">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <FileText className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-on-surface">
                Rincian Biaya Awal Hingga Akad
              </h3>
              <p className="text-xs text-on-surface-variant">
                Seluruh komponen dijumlahkan secara transparan sesuai estimasi
                akad
              </p>
            </div>
          </div>

          <dl className="divide-y divide-outline-variant/80 rounded-2xl border border-outline-variant overflow-hidden">
            {costs.map((item) => (
              <div
                key={item.label}
                className="px-4 py-3 bg-surface-container-lowest flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
              >
                <div>
                  <dt className="text-sm font-medium text-on-surface">
                    {item.label}
                  </dt>
                  {item.note ? (
                    <p className="text-xs text-on-surface-variant">
                      {item.note}
                    </p>
                  ) : null}
                </div>
                <dd className="text-sm sm:text-base font-bold text-on-surface tabular-nums shrink-0">
                  {formatRupiah(item.amount)}
                </dd>
              </div>
            ))}

            <div className="px-4 py-3.5 bg-primary/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <dt className="text-sm font-bold text-primary">
                Total Estimasi Biaya s/d Akad
              </dt>
              <dd className="text-base sm:text-lg font-extrabold text-primary tabular-nums shrink-0">
                {formatRupiah(totalEstimatedCost)}
              </dd>
            </div>
          </dl>

          <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-xl px-3.5 py-2.5 border border-outline-variant/70">
            <strong className="text-on-surface">Catatan opsional:</strong>{" "}
            Kelebihan tanah sudut / hook dikenakan{" "}
            <strong className="text-on-surface tabular-nums">
              {formatRupiah(hookPricePerSqm)}/m²
            </strong>{" "}
            (hanya untuk kavling hook, di luar estimasi unit standar di atas).
          </p>
        </div>

        <div className="space-y-3 pt-2 border-t border-outline-variant/80">
          <h4 className="text-sm font-bold uppercase tracking-wider text-on-surface">
            Ketentuan Umum
          </h4>
          <ul className="space-y-2.5">
            {terms.map((term) => (
              <li
                key={term}
                className="flex items-start gap-2.5 text-sm text-on-surface-variant leading-relaxed"
              >
                <CheckCircle2
                  className="h-4 w-4 text-emerald-cta shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{term}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <aside className="lg:col-span-5 bg-amber-warning-bg border-2 border-amber-300 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-sm">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-full bg-amber-200/80 text-amber-900 flex items-center justify-center shrink-0">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-lg sm:text-xl font-bold text-on-surface leading-snug">
                Keamanan Transaksi &amp; Rekening Resmi
              </h3>
              <p className="text-xs font-semibold text-amber-900 uppercase tracking-wide">
                Wajib Verifikasi Sebelum Transfer
              </p>
            </div>
          </div>

          <div className="space-y-2 text-sm text-on-surface">
            <div className="flex items-center gap-2 text-on-surface-variant font-medium">
              <Landmark
                className="h-4 w-4 text-primary shrink-0"
                aria-hidden="true"
              />
              <span>
                Bank Rekanan:{" "}
                <strong className="text-on-surface">
                  {bankAccount.bankName}
                </strong>
              </span>
            </div>
            <p className="text-sm text-on-surface-variant">
              Atas Nama:{" "}
              <strong className="text-on-surface">
                {bankAccount.accountHolder}
              </strong>
            </p>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-900">
              Nomor Rekening Resmi
            </p>
            <div className="bg-white border border-amber-200 rounded-xl p-2 pl-3.5 flex items-center justify-between gap-2">
              <span className="font-mono text-base sm:text-lg font-bold tracking-wide tabular-nums text-on-surface select-all truncate">
                {bankAccount.accountNumber}
              </span>
              <CopyAccountButton accountNumber={bankAccount.accountNumber} />
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-amber-950/90 leading-relaxed border-t border-amber-200 pt-4">
          {bankAccount.securityNote}
        </p>
      </aside>
    </div>
  );
}
