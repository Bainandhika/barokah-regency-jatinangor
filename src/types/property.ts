export type TenorYears = 10 | 15 | 20;

export type ProfessionKey = "pns" | "swasta" | "wiraswasta";

export type TourCheckpointId =
  | "kawasan"
  | "lokasi"
  | "unit"
  | "kpr"
  | "survei";

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  iconName: "MapPin" | "Route" | "Trees" | "Building2" | "Home";
}

export interface LocationLandmark {
  id: string;
  minutes: number;
  label: string;
  category: string;
}

export interface FloorplanHotspot {
  id: string;
  name: string;
  shortLabel: string;
  dimensions: string;
  functionSummary: string;
  materials: string[];
  images: {
    src: string;
    alt: string;
    label?: string;
    objectPosition?: string;
  }[];
  xPercent: number;
  yPercent: number;
}

export interface BuildingSpec {
  label: string;
  value: string;
}

export interface KprTenorOption {
  years: TenorYears;
  months: number;
  monthlyInstallment: number;
  isFavorite?: boolean;
  badgeText?: string;
}

export interface KprDocumentItem {
  id: string;
  label: string;
  note?: string;
}

export interface ProfessionTabConfig {
  key: ProfessionKey;
  label: string;
  shortLabel: string;
  documentIds: string[];
}

export interface TourCheckpoint {
  id: TourCheckpointId;
  stepNumber: number;
  label: string;
  href: string;
  observedSectionIds: string[];
}

export interface CostBreakdownItem {
  label: string;
  value: string;
  highlight?: boolean;
}
