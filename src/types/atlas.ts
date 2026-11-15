export type MacroRegionId = 'norte' | 'centro' | 'lisboa_tejo' | 'alentejo_algarve' | 'ilhus';

export type Lens = 'none' | 'discoveries' | 'history' | 'corridors' | 'unesco' | 'korea';

export type UnitType = '현(Distrito)' | '자치구(Região Autónoma)';

export interface CityItem {
  id: string;
  nameKo: string;
  nameEn: string;
  role: 'capital_largest' | 'capital' | 'major';
  populationMan: number;
  populationText: string;
  coord: [number, number]; // [lng, lat]
  note: string;
  landmarks?: string[];
}

export interface HistoricalEvent {
  era: string;
  title: string;
  detail: string;
}

export interface FamousPerson {
  name: string;
  nameEn: string;
  era: string;
  role: string;
  connectionType: string;
  description: string;
}

export interface KoreanHistoryLink {
  category: '고지도·항해기록' | '외교·문화교류' | '스포츠·인물' | '경제·관광';
  title: string;
  year: string;
  description: string;
}

export interface AdminUnitInfo {
  id: string;
  code: string;
  nameKo: string;
  shortNameKo: string;
  nameEn: string;
  nameLocal: string;
  regionId: MacroRegionId;
  type: UnitType;
  nicknameKo: string;
  slogan: string;
  capitalKo: string;
  capitalEn: string;
  capitalPopText: string;
  largestCityKo: string;
  largestCityEn: string;
  largestCityPopText: string;
  isCapitalLargest: boolean;
  highlightStory: string;
  coord: [number, number];
  populationMan: number;
  populationText: string;
  areaKm2: number;
  gdpPerCapitaUsd: number;
  specialMetricLabel: string;
  specialMetricValue: number; // Number of Concelhos (municipalities)
  unescoCount: number;
  discoveryRole?: string;
  eraGroup: 'foundation' | 'discoveries' | 'earthquake_empire' | 'republic_carnation';
  corridors: string[];
  cities: CityItem[];
  historicalRoleSummary: string;
  historicalEvents: HistoricalEvent[];
  famousPeople: FamousPerson[];
  characteristicsSummary: string;
  keyIndustries: string[];
  landmarks: string[];
  nationalParksAndHeritage: string[];
  specialtyAndCulture: string[];
  koreanHistory?: KoreanHistoryLink[];
}

export interface MacroRegionMeta {
  id: MacroRegionId;
  nameKo: string;
  nameLocal: string;
  subtitle: string;
  description: string;
  color: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
  badgeClass: string;
}

export interface HistoricalEraMeta {
  id: AdminUnitInfo['eraGroup'];
  label: string;
  period: string;
  color: string;
  summary: string;
}

export interface CorridorMeta {
  id: string;
  nameKo: string;
  subtitle: string;
  color: string;
  description: string;
  unitIds: string[];
}

export interface TraditionalProvinceRow {
  provinceKo: string;
  provinceLocal: string;
  eraNote: string;
  districts: string[];
  nuts2_2024: string;
  signatureCulture: string;
}

export interface AdminHierarchyLevel {
  tier: string;
  nameKo: string;
  nameLocal: string;
  count: string;
  role: string;
  examples: string;
}

export interface ComparePreset {
  id: string;
  label: string;
  unitIds: string[];
  description: string;
}
