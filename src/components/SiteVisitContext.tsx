"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { KPR_TENORS, PROFESSION_TABS } from "../data/propertyData";
import { buildSurveiWhatsAppUrl } from "../lib/whatsapp";
import type {
  KprTenorOption,
  ProfessionKey,
  ProfessionTabConfig,
  TenorYears,
} from "../types/property";

interface SiteVisitContextValue {
  selectedTenor: TenorYears;
  setSelectedTenor: (tenor: TenorYears) => void;
  selectedTenorOption: KprTenorOption;
  selectedProfession: ProfessionKey;
  setSelectedProfession: (profession: ProfessionKey) => void;
  activeProfessionTab: ProfessionTabConfig;
  checkedDocIds: string[];
  toggleDoc: (docId: string) => void;
  readyDocsCount: number;
  totalDocsCount: number;
  dynamicWhatsAppUrl: string;
}

const SiteVisitContext = createContext<SiteVisitContextValue | null>(null);

export function SiteVisitProvider({ children }: { children: ReactNode }) {
  const [selectedTenor, setSelectedTenor] = useState<TenorYears>(20);
  const [selectedProfession, setSelectedProfession] =
    useState<ProfessionKey>("pns");
  const [checkedDocIds, setCheckedDocIds] = useState<string[]>([]);

  const toggleDoc = useCallback((docId: string) => {
    setCheckedDocIds((prev) =>
      prev.includes(docId)
        ? prev.filter((id) => id !== docId)
        : [...prev, docId],
    );
  }, []);

  const selectedTenorOption = useMemo(
    () =>
      KPR_TENORS.find((option) => option.years === selectedTenor) ??
      KPR_TENORS[KPR_TENORS.length - 1],
    [selectedTenor],
  );

  const activeProfessionTab = useMemo(
    () =>
      PROFESSION_TABS.find((tab) => tab.key === selectedProfession) ??
      PROFESSION_TABS[0],
    [selectedProfession],
  );

  const { readyDocsCount, totalDocsCount } = useMemo(() => {
    const requiredIds = activeProfessionTab.documentIds;
    const readyCount = requiredIds.filter((id) =>
      checkedDocIds.includes(id),
    ).length;
    return {
      readyDocsCount: readyCount,
      totalDocsCount: requiredIds.length,
    };
  }, [activeProfessionTab, checkedDocIds]);

  const dynamicWhatsAppUrl = useMemo(
    () =>
      buildSurveiWhatsAppUrl({
        tenorYears: selectedTenorOption.years,
        monthlyInstallment: selectedTenorOption.monthlyInstallment,
        professionLabel: activeProfessionTab.label,
        readyDocs: readyDocsCount,
        totalDocs: totalDocsCount,
      }),
    [
      selectedTenorOption,
      activeProfessionTab.label,
      readyDocsCount,
      totalDocsCount,
    ],
  );

  const value = useMemo<SiteVisitContextValue>(
    () => ({
      selectedTenor,
      setSelectedTenor,
      selectedTenorOption,
      selectedProfession,
      setSelectedProfession,
      activeProfessionTab,
      checkedDocIds,
      toggleDoc,
      readyDocsCount,
      totalDocsCount,
      dynamicWhatsAppUrl,
    }),
    [
      selectedTenor,
      selectedTenorOption,
      selectedProfession,
      activeProfessionTab,
      checkedDocIds,
      toggleDoc,
      readyDocsCount,
      totalDocsCount,
      dynamicWhatsAppUrl,
    ],
  );

  return (
    <SiteVisitContext.Provider value={value}>
      {children}
    </SiteVisitContext.Provider>
  );
}

export function useSiteVisit(): SiteVisitContextValue {
  const context = useContext(SiteVisitContext);
  if (!context) {
    throw new Error("useSiteVisit must be used within a SiteVisitProvider");
  }
  return context;
}
