import React, { useMemo, useState } from 'react';
import { ArrowUpDown, BarChart3, X } from 'lucide-react';
import { AdminUnitInfo } from '../types/atlas';
import { MACRO_REGIONS, MACRO_REGION_MAP } from '../data/countryConfig';
import {
  formatAreaKm2,
  formatUsd,
  TOTAL_AREA_KM2,
  TOTAL_CONCELHOS,
  TOTAL_POPULATION_MAN,
} from '../data/atlasData';

interface StatsModalProps {
  units: AdminUnitInfo[];
  onClose: () => void;
  onSelectUnit: (unitId: string) => void;
}

type SortKey = 'populationMan' | 'areaKm2' | 'gdpPerCapitaUsd' | 'specialMetricValue' | 'unescoCount';

export const StatsModal: React.FC<StatsModalProps> = ({ units, onClose, onSelectUnit }) => {
  const [sortKey, setSortKey] = useState<SortKey>('populationMan');
  const [asc, setAsc] = useState(false);

  const sorted = useMemo(() => {
    return [...units].sort((a, b) => (asc ? a[sortKey] - b[sortKey] : b[sortKey] - a[sortKey]));
  }, [units, sortKey, asc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setAsc((v) => !v);
    else {
      setSortKey(key);
      setAsc(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-6 py-4 text-white">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-emerald-400" />
            <div>
              <h2 className="text-lg font-extrabold">포르투갈 20개 행정단위 통계 순위</h2>
              <p className="text-xs text-slate-300">
                총인구 약 {TOTAL_POPULATION_MAN.toFixed(1)}만 명 · 총면적 {formatAreaKm2(TOTAL_AREA_KM2)} ·{' '}
                {TOTAL_CONCELHOS}개 자치시(Concelhos)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Macro-Region Summary Cards */}
        <div className="grid grid-cols-2 gap-2.5 border-b border-slate-200 bg-slate-50 px-6 py-3 sm:grid-cols-5">
          {MACRO_REGIONS.map((r) => {
            const rUnits = units.filter((u) => u.regionId === r.id);
            const pop = rUnits.reduce((s, u) => s + u.populationMan, 0);
            return (
              <div key={r.id} className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: r.color }} />
                  <span className="truncate">{r.nameKo}</span>
                </div>
                <div className="mt-1 text-[11px] text-slate-500">
                  {rUnits.length}개 단위 · {pop.toFixed(1)}만 명
                </div>
              </div>
            );
          })}
        </div>

        {/* Sortable Table */}
        <div className="overflow-y-auto p-6">
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th className="px-3 py-2.5 font-bold">순위</th>
                  <th className="px-3 py-2.5 font-bold">행정구역 (현 / 자치구)</th>
                  <th className="px-3 py-2.5 font-bold">권역</th>
                  <th className="px-3 py-2.5 font-bold">
                    <button
                      type="button"
                      onClick={() => handleSort('populationMan')}
                      className="inline-flex items-center gap-1 hover:text-slate-950"
                    >
                      <span>인구</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-3 py-2.5 font-bold">
                    <button
                      type="button"
                      onClick={() => handleSort('areaKm2')}
                      className="inline-flex items-center gap-1 hover:text-slate-950"
                    >
                      <span>면적</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-3 py-2.5 font-bold">
                    <button
                      type="button"
                      onClick={() => handleSort('gdpPerCapitaUsd')}
                      className="inline-flex items-center gap-1 hover:text-slate-950"
                    >
                      <span>1인당 GDP</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-3 py-2.5 font-bold">
                    <button
                      type="button"
                      onClick={() => handleSort('specialMetricValue')}
                      className="inline-flex items-center gap-1 hover:text-slate-950"
                    >
                      <span>자치시 수</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-3 py-2.5 font-bold">
                    <button
                      type="button"
                      onClick={() => handleSort('unescoCount')}
                      className="inline-flex items-center gap-1 hover:text-slate-950"
                    >
                      <span>UNESCO</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {sorted.map((u, idx) => {
                  const reg = MACRO_REGION_MAP[u.regionId];
                  return (
                    <tr
                      key={u.id}
                      onClick={() => {
                        onSelectUnit(u.id);
                        onClose();
                      }}
                      className="cursor-pointer hover:bg-emerald-50/50"
                    >
                      <td className="px-3 py-2.5 font-bold text-slate-400">{idx + 1}</td>
                      <td className="px-3 py-2.5">
                        <div className="font-bold text-slate-900">{u.nameKo}</div>
                        <div className="text-[11px] text-slate-500">주도: {u.capitalKo}</div>
                      </td>
                      <td className="px-3 py-2.5">
                        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${reg.badgeClass}`}>
                          {reg.nameKo}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 font-semibold text-slate-900">{u.populationText}</td>
                      <td className="px-3 py-2.5 text-slate-700">{formatAreaKm2(u.areaKm2)}</td>
                      <td className="px-3 py-2.5 font-semibold text-emerald-700">
                        {formatUsd(u.gdpPerCapitaUsd)}
                      </td>
                      <td className="px-3 py-2.5 text-slate-700">{u.specialMetricValue}개</td>
                      <td className="px-3 py-2.5 font-semibold text-violet-700">
                        {u.unescoCount > 0 ? `${u.unescoCount}곳` : '-'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
