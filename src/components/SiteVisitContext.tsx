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
  hasTouchedTenor: boolean;
  selectedProfession: ProfessionKey;
  setSelectedProfession: (profession: ProfessionKey) => void;
  activeProfessionTab: ProfessionTabConfig;
  hasTouchedChecklist: boolean;
  checkedDocIds: string[];
  toggleDoc: (docId: string) => void;
  readyDocsCount: number;
  totalDocsCount: number;
  dynamicWhatsAppUrl: string;
}

const SiteVisitContext = createContext<SiteVisitContextValue | null>(null);

export function SiteVisitProvider({ children }: { children: ReactNode }) {
  const [selectedTenor, setSelectedTenorState] = useState<TenorYears>(20);
  const [hasTouchedTenor, setHasTouchedTenor] = useState(false);
  const [selectedProfession, setSelectedProfessionState] =
    useState<ProfessionKey>("pns");
  const [hasTouchedChecklist, setHasTouchedChecklist] = useState(false);
  const [checkedDocIds, setCheckedDocIds] = useState<string[]>([]);

  const setSelectedTenor = useCallback((tenor: TenorYears) => {
    setSelectedTenorState(tenor);
    setHasTouchedTenor(true);
  }, []);

  const setSelectedProfession = useCallback((profession: ProfessionKey) => {
    setSelectedProfessionState(profession);
    setHasTouchedChecklist(true);
  }, []);

  const toggleDoc = useCallback((docId: string) => {
    setHasTouchedChecklist(true);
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
        ...(hasTouchedTenor
          ? {
              tenorYears: selectedTenorOption.years,
              monthlyInstallment: selectedTenorOption.monthlyInstallment,
            }
          : {}),
        ...(hasTouchedChecklist
          ? {
              professionLabel: activeProfessionTab.label,
              readyDocs: readyDocsCount,
              totalDocs: totalDocsCount,
            }
          : {}),
      }),
    [
      hasTouchedTenor,
      hasTouchedChecklist,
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
      hasTouchedTenor,
      selectedProfession,
      setSelectedProfession,
      activeProfessionTab,
      hasTouchedChecklist,
      checkedDocIds,
      toggleDoc,
      readyDocsCount,
      totalDocsCount,
      dynamicWhatsAppUrl,
    }),
    [
      selectedTenor,
      setSelectedTenor,
      selectedTenorOption,
      hasTouchedTenor,
      selectedProfession,
      setSelectedProfession,
      activeProfessionTab,
      hasTouchedChecklist,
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
