"use client";

import Image from "next/image";
import { Check, ClipboardCheck } from "lucide-react";
import type { KprDocumentItem, ProfessionTabConfig } from "@/types/property";
import { useSiteVisit } from "./SiteVisitContext";

interface KprDocumentChecklistProps {
  tabs: ProfessionTabConfig[];
  documentsMap: Record<string, KprDocumentItem>;
}

export function KprDocumentChecklist({
  tabs,
  documentsMap,
}: KprDocumentChecklistProps) {
  const {
    selectedProfession,
    setSelectedProfession,
    activeProfessionTab,
    checkedDocIds,
    toggleDoc,
    readyDocsCount,
    totalDocsCount,
    dynamicWhatsAppUrl,
  } = useSiteVisit();

  const remainingDocs = Math.max(0, totalDocsCount - readyDocsCount);
  const progressPercent =
    totalDocsCount > 0 ? Math.round((readyDocsCount / totalDocsCount) * 100) : 0;
  const isAllReady = totalDocsCount > 0 && readyDocsCount === totalDocsCount;

  return (
    <div className="rounded-3xl bg-surface-container-lowest border border-outline-variant shadow-sm p-5 sm:p-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div
          role="tablist"
          aria-label="Pilih Profil Profesi Pemohon KPR"
          className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full lg:w-auto"
        >
          {tabs.map((tab) => {
            const isSelected = tab.key === selectedProfession;
            return (
              <button
                key={tab.key}
                id={`tab-${tab.key}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="kpr-checklist-panel"
                onClick={() => setSelectedProfession(tab.key)}
                className={
                  isSelected
                    ? "bg-primary text-white rounded-xl px-4 py-2.5 text-sm font-bold transition shadow-xs cursor-pointer flex items-center justify-center gap-2"
                    : "bg-surface-container-lowest text-on-surface-variant border border-outline-variant hover:border-primary/50 hover:text-primary rounded-xl px-4 py-2.5 text-sm font-semibold transition cursor-pointer flex items-center justify-center gap-2"
                }
              >
                <span>{tab.label}</span>
                <span
                  className={
                    isSelected
                      ? "rounded-full bg-white/20 px-2 py-0.5 text-xs tabular-nums"
                      : "rounded-full bg-surface-container-low px-2 py-0.5 text-xs tabular-nums"
                  }
                >
                  {tab.documentIds.length}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm text-on-surface-variant">
          Berkas identitas dasar yang sudah dicentang tetap tersimpan saat
          berpindah profesi.
        </p>
      </div>

      <div
        id="kpr-checklist-panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeProfessionTab.key}`}
        className="space-y-6"
      >
        <div className="rounded-2xl bg-surface-container-low border border-outline-variant p-4 sm:p-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
            <div className="flex items-center gap-2">
              <ClipboardCheck
                className={
                  isAllReady
                    ? "h-5 w-5 text-emerald-cta shrink-0"
                    : "h-5 w-5 text-primary shrink-0"
                }
                aria-hidden="true"
              />
              <p className="text-sm sm:text-base font-bold text-on-surface tabular-nums">
                {isAllReady
                  ? `${readyDocsCount}/${totalDocsCount} Dokumen Siap — Siap Konsultasi & Pengajuan KPR!`
                  : `${readyDocsCount}/${totalDocsCount} Dokumen Siap — Lengkapi ${remainingDocs} berkas lagi`}
              </p>
            </div>

            <span className="text-xs font-bold text-primary tabular-nums self-start sm:self-center">
              {progressPercent}% Lengkap
            </span>
          </div>

          <div
            role="progressbar"
            aria-label="Progres kesiapan dokumen KPR"
            aria-valuemin={0}
            aria-valuemax={totalDocsCount}
            aria-valuenow={readyDocsCount}
            className="h-3 w-full rounded-full bg-surface-container-lowest border border-outline-variant overflow-hidden"
          >
            <div
              className="h-full bg-emerald-cta transition-all duration-300 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {activeProfessionTab.documentIds.map((docId) => {
            const doc = documentsMap[docId];
            if (!doc) return null;

            const isChecked = checkedDocIds.includes(doc.id);

            return (
              <button
                key={doc.id}
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                onClick={() => toggleDoc(doc.id)}
                className={
                  isChecked
                    ? "rounded-2xl p-4 text-left flex items-start gap-3 transition cursor-pointer bg-emerald-cta/5 border border-emerald-cta shadow-sm"
                    : "rounded-2xl p-4 text-left flex items-start gap-3 transition cursor-pointer bg-surface-container-lowest border border-outline-variant hover:border-primary/50"
                }
              >
                <span
                  aria-hidden="true"
                  className={
                    isChecked
                      ? "h-5 w-5 rounded-md bg-emerald-cta text-white flex items-center justify-center shrink-0 mt-0.5 transition"
                      : "h-5 w-5 rounded-md border-2 border-outline-variant bg-surface-container-lowest flex items-center justify-center shrink-0 mt-0.5 transition"
                  }
                >
                  {isChecked ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : null}
                </span>

                <span className="min-w-0 space-y-0.5">
                  <span className="block text-sm font-bold text-on-surface leading-snug">
                    {doc.label}
                  </span>
                  {doc.note ? (
                    <span className="block text-xs text-on-surface-variant leading-relaxed">
                      {doc.note}
                    </span>
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        <div className="pt-2 border-t border-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-xs sm:text-sm text-on-surface-variant tabular-nums">
            Profil aktif:{" "}
            <strong className="text-on-surface">
              {activeProfessionTab.label}
            </strong>{" "}
            ({readyDocsCount}/{totalDocsCount} berkas siap)
          </p>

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
            Kirim Progres Berkas ke Marketing WA
          </a>
        </div>
      </div>
    </div>
  );
}
