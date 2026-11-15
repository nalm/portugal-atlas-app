import { AdminUnitInfo, MacroRegionId } from '../types/atlas';
import { UNITS_PART_1 } from './unitsPart1';
import { UNITS_PART_2 } from './unitsPart2';
import { UNITS_PART_3 } from './unitsPart3';

export const ALL_UNITS: AdminUnitInfo[] = [
  ...UNITS_PART_1,
  ...UNITS_PART_2,
  ...UNITS_PART_3,
];

export const UNIT_MAP: Record<string, AdminUnitInfo> = ALL_UNITS.reduce(
  (acc, unit) => {
    acc[unit.id] = unit;
    return acc;
  },
  {} as Record<string, AdminUnitInfo>
);

function makeRankMap(selector: (u: AdminUnitInfo) => number): Record<string, number> {
  const sorted = [...ALL_UNITS].sort((a, b) => selector(b) - selector(a));
  const map: Record<string, number> = {};
  sorted.forEach((u, idx) => {
    map[u.id] = idx + 1;
  });
  return map;
}

export const POPULATION_RANK = makeRankMap((u) => u.populationMan);
export const AREA_RANK = makeRankMap((u) => u.areaKm2);
export const GDP_RANK = makeRankMap((u) => u.gdpPerCapitaUsd);
export const CONCELHO_RANK = makeRankMap((u) => u.specialMetricValue);

export const TOTAL_POPULATION_MAN = ALL_UNITS.reduce((s, u) => s + u.populationMan, 0);
export const TOTAL_AREA_KM2 = ALL_UNITS.reduce((s, u) => s + u.areaKm2, 0);
export const TOTAL_CONCELHOS = ALL_UNITS.reduce((s, u) => s + u.specialMetricValue, 0);

export function getUnitsByRegion(regionId: MacroRegionId | 'all'): AdminUnitInfo[] {
  if (regionId === 'all') return ALL_UNITS;
  return ALL_UNITS.filter((u) => u.regionId === regionId);
}

export function formatAreaKm2(area: number): string {
  return `${area.toLocaleString('ko-KR')} km²`;
}

export function formatUsd(usd: number): string {
  return `$${usd.toLocaleString('ko-KR')}`;
}
