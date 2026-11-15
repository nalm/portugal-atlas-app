import React from 'react';
import {
  Award,
  Building2,
  Compass,
  Flag,
  Landmark,
  MapPin,
  Sparkles,
  Trees,
  Users,
  X,
} from 'lucide-react';
import { AdminUnitInfo } from '../types/atlas';
import { MACRO_REGION_MAP } from '../data/countryConfig';
import {
  AREA_RANK,
  CONCELHO_RANK,
  formatAreaKm2,
  formatUsd,
  GDP_RANK,
  POPULATION_RANK,
} from '../data/atlasData';

interface UnitDetailProps {
  unit: AdminUnitInfo;
  selectedCityId: string | null;
  onSelectCity: (cityId: string) => void;
  onClose: () => void;
}

export const UnitDetail: React.FC<UnitDetailProps> = ({
  unit,
  selectedCityId,
  onSelectCity,
  onClose,
}) => {
  const region = MACRO_REGION_MAP[unit.regionId];
  const activeCity = unit.cities.find((c) => c.id === selectedCityId) || unit.cities[0];

  return (
    <section
      id="detail-section"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      {/* Header Banner */}
      <div className="border-b border-slate-200 bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 px-6 py-5 text-white">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-white/15 px-2 py-0.5 text-xs font-bold tracking-wider text-emerald-200">
                {unit.code}
              </span>
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${region.badgeClass}`}>
                {region.nameKo}
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-slate-200">
                {unit.type}
              </span>
              {unit.unescoCount > 0 && (
                <span className="rounded-full bg-violet-500/25 px-2.5 py-0.5 text-xs font-semibold text-violet-200">
                  UNESCO 유산 {unit.unescoCount}곳
                </span>
              )}
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {unit.nameKo}{' '}
              <span className="text-lg font-medium text-slate-300">({unit.nameLocal})</span>
            </h2>
            <p className="mt-1 text-sm font-medium text-emerald-300">{unit.nicknameKo}</p>
            <p className="mt-1 text-xs text-slate-300">{unit.slogan}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20"
          >
            <X className="h-4 w-4" />
            <span>전체 개요로</span>
          </button>
        </div>

        {/* 4 Core Metric Cards */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-white/10 px-3.5 py-2.5 backdrop-blur-sm">
            <div className="text-[11px] text-slate-300">인구 (전국 {POPULATION_RANK[unit.id]}위)</div>
            <div className="mt-0.5 text-lg font-bold">{unit.populationText}</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/10 px-3.5 py-2.5 backdrop-blur-sm">
            <div className="text-[11px] text-slate-300">면적 (전국 {AREA_RANK[unit.id]}위)</div>
            <div className="mt-0.5 text-lg font-bold">{formatAreaKm2(unit.areaKm2)}</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/10 px-3.5 py-2.5 backdrop-blur-sm">
            <div className="text-[11px] text-slate-300">1인당 GDP ({GDP_RANK[unit.id]}위)</div>
            <div className="mt-0.5 text-lg font-bold">{formatUsd(unit.gdpPerCapitaUsd)}</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/10 px-3.5 py-2.5 backdrop-blur-sm">
            <div className="text-[11px] text-slate-300">
              {unit.specialMetricLabel} ({CONCELHO_RANK[unit.id]}위)
            </div>
            <div className="mt-0.5 text-lg font-bold">{unit.specialMetricValue}개</div>
          </div>
        </div>
      </div>

      {/* Signature Highlight Story Banner */}
      <div className="border-b border-amber-100 bg-amber-50/70 px-6 py-3.5">
        <div className="flex items-start gap-2.5 text-sm text-amber-950">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <p className="leading-relaxed">
            <strong className="font-bold">핵심 하이라이트: </strong>
            {unit.highlightStory}
          </p>
        </div>
      </div>

      {/* City Quick Selector Tabs */}
      <div className="border-b border-slate-200 bg-slate-50 px-6 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold text-slate-500">주요 도시 스포트라이트:</span>
          {unit.cities.map((city) => {
            const active = activeCity?.id === city.id;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => onSelectCity(city.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <MapPin className="h-3 w-3" />
                <span>{city.nameKo}</span>
                {city.role !== 'major' && (
                  <span className={`text-[10px] ${active ? 'text-emerald-300' : 'text-emerald-700'}`}>
                    ★ 중심
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Dashboard */}
      <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-3">
        {/* Column 1: Cities & Geography */}
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Building2 className="h-4 w-4 text-emerald-600" />
              <span>선택 도시: {activeCity.nameKo}</span>
              <span className="text-xs font-normal text-slate-500">({activeCity.nameEn})</span>
            </div>
            <div className="mt-2 text-xs font-semibold text-emerald-700">
              인구 {activeCity.populationText} · 좌표 {activeCity.coord[1].toFixed(2)}°N,{' '}
              {Math.abs(activeCity.coord[0]).toFixed(2)}°W
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">{activeCity.note}</p>
            {activeCity.landmarks && activeCity.landmarks.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {activeCity.landmarks.map((lm) => (
                  <span
                    key={lm}
                    className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700"
                  >
                    {lm}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Compass className="h-4 w-4 text-blue-600" />
              <span>지리 · 산업 특징</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">{unit.characteristicsSummary}</p>
            <div className="mt-3">
              <div className="text-[11px] font-bold text-slate-500">핵심 산업</div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {unit.keyIndustries.map((ind) => (
                  <span
                    key={ind}
                    className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-800"
                  >
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Column 2: History & People */}
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Landmark className="h-4 w-4 text-amber-600" />
              <span>역사적 역할 & 연표</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">{unit.historicalRoleSummary}</p>
            <div className="mt-3 space-y-2.5">
              {unit.historicalEvents.map((ev, idx) => (
                <div key={idx} className="border-l-2 border-amber-400 pl-3">
                  <div className="text-[11px] font-bold text-amber-700">{ev.era}</div>
                  <div className="text-xs font-bold text-slate-800">{ev.title}</div>
                  <div className="text-[11px] leading-relaxed text-slate-600">{ev.detail}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Users className="h-4 w-4 text-indigo-600" />
              <span>대표 인물</span>
            </div>
            <div className="mt-2.5 space-y-2.5">
              {unit.famousPeople.map((p) => (
                <div key={p.name} className="rounded-lg bg-slate-50 p-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900">{p.name}</span>
                    <span className="text-[10px] font-medium text-indigo-700">{p.era}</span>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {p.role} · {p.connectionType}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Column 3: Heritage, Culture & Korean Ties */}
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Trees className="h-4 w-4 text-emerald-600" />
              <span>명소 · 자연유산 · 미식문화</span>
            </div>
            <div className="mt-2.5 space-y-2.5 text-xs">
              <div>
                <div className="text-[11px] font-bold text-slate-500">대표 명소 & 유네스코</div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-700">
                  {unit.landmarks.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-[11px] font-bold text-slate-500">특산품 & 문화</div>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {unit.specialtyAndCulture.map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-rose-900">
              <Flag className="h-4 w-4 text-rose-600" />
              <span>한국과의 인연 (한-포르투갈)</span>
            </div>
            {unit.koreanHistory && unit.koreanHistory.length > 0 ? (
              <div className="mt-2.5 space-y-2">
                {unit.koreanHistory.map((k, idx) => (
                  <div key={idx} className="rounded-lg border border-rose-100 bg-white p-2.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-rose-700">{k.category}</span>
                      <span className="text-slate-400">{k.year}</span>
                    </div>
                    <div className="mt-0.5 text-xs font-bold text-slate-900">{k.title}</div>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{k.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                현재 특별 기록된 직접 교류 외에, 산티아고 순례길·포르투갈 와인·코르크 산업 및
                유네스코 유산 탐방을 통해 한국과의 문화·관광 접점이 확대되고 있습니다.
              </p>
            )}
          </div>

          {unit.discoveryRole && (
            <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3.5 text-xs text-sky-900">
              <div className="flex items-center gap-1.5 font-bold">
                <Award className="h-4 w-4 text-sky-600" />
                <span>대항해시대 역할</span>
              </div>
              <p className="mt-1 leading-relaxed">{unit.discoveryRole}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
