import React, { useState } from 'react';
import { GitCompare, X } from 'lucide-react';
import { AdminUnitInfo } from '../types/atlas';
import { COMPARE_PRESETS } from '../data/signatureTopic';
import { MACRO_REGION_MAP } from '../data/countryConfig';
import { formatAreaKm2, formatUsd } from '../data/atlasData';

interface CompareModalProps {
  units: AdminUnitInfo[];
  onClose: () => void;
  onSelectUnit: (unitId: string) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({ units, onClose, onSelectUnit }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(['lisboa', 'porto', 'coimbra']);

  const toggleUnit = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const selectedUnits = selectedIds
    .map((id) => units.find((u) => u.id === id))
    .filter((u): u is AdminUnitInfo => Boolean(u));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-6 py-4 text-white">
          <div className="flex items-center gap-2">
            <GitCompare className="h-5 w-5 text-emerald-400" />
            <div>
              <h2 className="text-lg font-extrabold">지역 비교 (최대 3개 현·자치구)</h2>
              <p className="text-xs text-slate-300">인구·면적·1인당 GDP·자치시 수·핵심 산업을 나란히 비교합니다.</p>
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

        {/* Presets & Selector */}
        <div className="space-y-3 border-b border-slate-200 bg-slate-50 px-6 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500">추천 비교 프리셋:</span>
            {COMPARE_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedIds(p.unitIds)}
                className="rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
                title={p.description}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {units.map((u) => {
              const active = selectedIds.includes(u.id);
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => toggleUnit(u.id)}
                  className={`rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {u.shortNameKo}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Grid */}
        <div className="overflow-y-auto p-6">
          {selectedUnits.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-500">비교할 지역을 1~3개 선택하세요.</p>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {selectedUnits.map((u) => {
                const reg = MACRO_REGION_MAP[u.regionId];
                return (
                  <div key={u.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold ${reg.badgeClass}`}>
                          {reg.nameKo}
                        </span>
                        <h3 className="mt-1.5 text-lg font-extrabold text-slate-900">{u.nameKo}</h3>
                        <div className="text-xs text-slate-500">{u.nameEn} · {u.type}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectUnit(u.id);
                          onClose();
                        }}
                        className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-200"
                      >
                        상세 보기
                      </button>
                    </div>

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">주도 / 최대도시</span>
                        <span className="font-bold text-slate-900">{u.capitalKo} / {u.largestCityKo}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">인구</span>
                        <span className="font-bold text-slate-900">{u.populationText}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">면적</span>
                        <span className="font-bold text-slate-900">{formatAreaKm2(u.areaKm2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">1인당 GDP</span>
                        <span className="font-bold text-emerald-700">{formatUsd(u.gdpPerCapitaUsd)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">자치시(Concelhos)</span>
                        <span className="font-bold text-slate-900">{u.specialMetricValue}개</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">유네스코 세계유산</span>
                        <span className="font-bold text-violet-700">{u.unescoCount}곳</span>
                      </div>
                    </div>

                    <div className="mt-3 border-t border-slate-100 pt-3">
                      <div className="text-[11px] font-bold text-slate-500">핵심 산업</div>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {u.keyIndustries.map((ind) => (
                          <span key={ind} className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-700">
                            {ind}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
