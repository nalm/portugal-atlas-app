import React from 'react';
import { BookOpen, Compass, Globe2, HelpCircle, Map } from 'lucide-react';
import { AdminUnitInfo, Lens, MacroRegionId } from '../types/atlas';
import { LENS_OPTIONS, MACRO_REGIONS } from '../data/countryConfig';

interface OverviewPanelProps {
  units: AdminUnitInfo[];
  activeLens: Lens;
  activeRegion: MacroRegionId | 'all';
  onSelectRegion: (region: MacroRegionId | 'all') => void;
  onSelectUnit: (unitId: string) => void;
}

const PORTUGAL_TRIVIA = [
  {
    title: '나라 이름 "포르투갈"은 포르투에서 유래!',
    body: '고대 로마가 도루강 하구의 항구를 "포르투스 칼레(Portus Cale)"라 부른 것이 "포르투칼레(Portucale)" → "포르투갈(Portugal)"로 변했습니다. 리스본이 수도이지만 국명의 뿌리는 북부 포르투입니다.',
  },
  {
    title: '본토 18현 vs 옛 지방 vs 2024 NUTS II',
    body: '포르투갈 여행 중 자주 듣는 "미뉴, 알렌테주, 알가르브"는 1976년 이전 옛 지방(Províncias) 명칭이고, 행정·선거·지도의 뼈대는 18개 현(Distrito) + 2개 자치구(아소르스·마데이라)입니다.',
  },
  {
    title: '포르투보다 인구가 많은 "가이아"',
    body: '도루강 북안의 포르투 시 인구는 약 23만 명이지만, 강 건너 포트와인 저장고가 밀집한 빌라 노바 드 가이아(Vila Nova de Gaia) 시 인구는 약 30만 명으로 단일 자치시 기준 더 큽니다.',
  },
  {
    title: '유럽 대륙 최서단 호카 곶과 대서양 자치구',
    body: '리스본 근교 신트라의 호카 곶(Cabo da Roca)이 유라시아 대륙의 최서단이며, 그 서쪽 대서양 한가운데 아소르스(9개 화산섬)와 마데이라 자치구가 포르투갈 영토로 이어집니다.',
  },
];

export const OverviewPanel: React.FC<OverviewPanelProps> = ({
  units,
  activeLens,
  activeRegion,
  onSelectRegion,
  onSelectUnit,
}) => {
  const lensMeta = LENS_OPTIONS.find((l) => l.id === activeLens) || LENS_OPTIONS[0];

  return (
    <div className="space-y-6">
      {/* Active Lens Guide */}
      <div className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50/90 via-white to-sky-50/80 p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-emerald-600 p-2.5 text-white shadow-sm">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              현재 탐색 렌즈: {lensMeta.label}
            </div>
            <h3 className="mt-0.5 text-lg font-extrabold text-slate-900">{lensMeta.guideTitle}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{lensMeta.guideBody}</p>
          </div>
        </div>
      </div>

      {/* 5 Macro-Regions */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
            <Map className="h-4 w-4 text-emerald-600" />
            <span>포르투갈 5대 권역별 탐색</span>
          </h3>
          {activeRegion !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectRegion('all')}
              className="text-xs font-semibold text-emerald-700 hover:underline"
            >
              전체 권역 보기
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
          {MACRO_REGIONS.map((reg) => {
            const regUnits = units.filter((u) => u.regionId === reg.id);
            const totalPop = regUnits.reduce((s, u) => s + u.populationMan, 0);
            const isSelected = activeRegion === reg.id;

            return (
              <div
                key={reg.id}
                className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                  isSelected
                    ? 'border-slate-900 bg-white ring-2 ring-slate-900/10 shadow-md'
                    : 'border-slate-200 bg-white hover:border-slate-300 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectRegion(isSelected ? 'all' : reg.id)}
                      className="text-left"
                    >
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-full mr-1.5"
                        style={{ backgroundColor: reg.color }}
                      />
                      <span className="text-sm font-extrabold text-slate-900">{reg.nameKo}</span>
                    </button>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                      {regUnits.length}개 단위
                    </span>
                  </div>
                  <div className="mt-1 text-[11px] font-semibold text-slate-500">{reg.subtitle}</div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{reg.description}</p>
                </div>

                <div className="mt-3 border-t border-slate-100 pt-2.5">
                  <div className="mb-1.5 text-[11px] font-semibold text-slate-500">
                    권역 인구 약 {totalPop.toFixed(1)}만 명
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {regUnits.map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => onSelectUnit(u.id)}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:border-slate-400 hover:bg-slate-100"
                      >
                        {u.shortNameKo}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trivia / Confusing Names */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 text-base font-extrabold text-slate-900">
          <HelpCircle className="h-4 w-4 text-amber-600" />
          <span>알아두면 유익한 포르투갈 지리·역사 상식</span>
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PORTUGAL_TRIVIA.map((t) => (
            <div key={t.title} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                <BookOpen className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                <span>{t.title}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{t.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-xs text-slate-600">
        <Globe2 className="h-4 w-4 shrink-0 text-slate-500" />
        <span>
          인구·면적·자치시 수치는 포르투갈 통계청(INE) 최신 인구조사 및 행정구역 기준을 바탕으로
          구성되었습니다.
        </span>
      </div>
    </div>
  );
};
