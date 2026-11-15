import React, { useRef, useState } from 'react';
import { Compass, Layers, Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { AdminUnitInfo, CityItem, Lens, MacroRegionId } from '../types/atlas';
import { INSET_BOXES, projectCoord, REGION_CENTROIDS, REGION_PATHS } from '../data/portugalMapPaths';
import { CORRIDORS, HISTORICAL_ERAS, MACRO_REGION_MAP } from '../data/countryConfig';

interface CountryMapProps {
  units: AdminUnitInfo[];
  selectedUnitId: string | null;
  selectedCityId: string | null;
  activeRegion: MacroRegionId | 'all';
  activeLens: Lens;
  onSelectUnit: (unitId: string) => void;
  onSelectCity: (unitId: string, cityId: string) => void;
}

const ERA_COLORS: Record<AdminUnitInfo['eraGroup'], string> = {
  foundation: '#059669',
  discoveries: '#2563eb',
  earthquake_empire: '#d97706',
  republic_carnation: '#dc2626',
};

export const CountryMap: React.FC<CountryMapProps> = ({
  units,
  selectedUnitId,
  selectedCityId,
  activeRegion,
  activeLens,
  onSelectUnit,
  onSelectCity,
}) => {
  const [hoveredUnitId, setHoveredUnitId] = useState<string | null>(null);
  const [hoveredCity, setHoveredCity] = useState<{ unit: AdminUnitInfo; city: CityItem } | null>(null);
  const [markerDensity, setMarkerDensity] = useState<'key' | 'all'>('key');
  const [hudCollapsed, setHudCollapsed] = useState(false);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const dragStart = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const unitById = new Map(units.map((u) => [u.id, u]));

  const getUnitFill = (unit: AdminUnitInfo, isSelected: boolean, isHovered: boolean): string => {
    const dimRegion = activeRegion !== 'all' && unit.regionId !== activeRegion;
    if (dimRegion) return '#e2e8f0';

    let base = MACRO_REGION_MAP[unit.regionId].color;

    if (activeLens === 'discoveries') {
      base = unit.discoveryRole ? '#0284c7' : '#cbd5e1';
    } else if (activeLens === 'history') {
      base = ERA_COLORS[unit.eraGroup];
    } else if (activeLens === 'corridors') {
      const c = CORRIDORS.find((cor) => cor.unitIds.includes(unit.id));
      base = c ? c.color : '#cbd5e1';
    } else if (activeLens === 'unesco') {
      if (unit.unescoCount >= 3) base = '#7c3aed';
      else if (unit.unescoCount === 2) base = '#8b5cf6';
      else if (unit.unescoCount === 1) base = '#a78bfa';
      else base = '#e2e8f0';
    } else if (activeLens === 'korea') {
      base = unit.koreanHistory && unit.koreanHistory.length > 0 ? '#e11d48' : '#cbd5e1';
    }

    if (isSelected) return base;
    if (isHovered) return base;
    return base;
  };

  const getUnitOpacity = (unit: AdminUnitInfo, isSelected: boolean, isHovered: boolean): number => {
    if (activeRegion !== 'all' && unit.regionId !== activeRegion) return 0.35;
    if (isSelected) return 0.96;
    if (isHovered) return 0.88;
    if (activeLens === 'discoveries' && !unit.discoveryRole) return 0.45;
    if (activeLens === 'unesco' && unit.unescoCount === 0) return 0.45;
    if (activeLens === 'korea' && (!unit.koreanHistory || unit.koreanHistory.length === 0)) return 0.4;
    return 0.72;
  };

  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    if ((e.target as HTMLElement).closest('[data-interactive="true"]')) return;
    setIsPanning(true);
    dragStart.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isPanning || !dragStart.current) return;
    const dx = (e.clientX - dragStart.current.x) / zoom;
    const dy = (e.clientY - dragStart.current.y) / zoom;
    setPan({ x: dragStart.current.px + dx, y: dragStart.current.py + dy });
  };

  const handleMouseUp = () => {
    setIsPanning(false);
    dragStart.current = null;
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const hoveredUnit = hoveredUnitId ? unitById.get(hoveredUnitId) ?? null : null;

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-sky-50 via-slate-50 to-indigo-50/60 shadow-sm">
      {/* Top-left collapsible HUD */}
      <div className="absolute left-3 top-3 z-20 max-w-[270px]">
        <div className="rounded-xl border border-slate-200/90 bg-white/92 px-3 py-2 shadow-sm backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
              <Compass className="h-3.5 w-3.5 text-emerald-600" />
              <span>포르투갈 행정·지리 지도</span>
            </div>
            <button
              type="button"
              onClick={() => setHudCollapsed((v) => !v)}
              className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              title={hudCollapsed ? '패널 펼치기' : '패널 접기'}
            >
              {hudCollapsed ? <Maximize2 className="h-3.5 w-3.5" /> : <Minimize2 className="h-3.5 w-3.5" />}
            </button>
          </div>
          {!hudCollapsed && (
            <div className="mt-1.5 space-y-1 text-[11px] leading-relaxed text-slate-600">
              <p>
                본토 <strong className="text-slate-900">18개 현</strong> + 대서양{' '}
                <strong className="text-violet-700">2개 자치구</strong> (총 308개 자치시)
              </p>
              <p className="text-slate-500">지역 폴리곤이나 도시 점을 클릭하면 하단 상세 리포트가 열립니다.</p>
            </div>
          )}
        </div>
      </div>

      {/* Top-center Hover Tooltip */}
      {(hoveredUnit || hoveredCity) && (
        <div className="pointer-events-none absolute left-1/2 top-3 z-20 -translate-x-1/2">
          <div className="rounded-xl border border-slate-800/10 bg-slate-900/90 px-3.5 py-2 text-xs text-white shadow-lg backdrop-blur-md">
            {hoveredCity ? (
              <div className="flex items-center gap-2">
                <span className="font-bold text-amber-300">{hoveredCity.city.nameKo}</span>
                <span className="text-slate-300">({hoveredCity.city.nameEn})</span>
                <span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px]">
                  {hoveredCity.unit.shortNameKo} · {hoveredCity.city.populationText}
                </span>
              </div>
            ) : hoveredUnit ? (
              <div className="flex items-center gap-2">
                <span className="font-bold">{hoveredUnit.nameKo}</span>
                <span className="text-slate-300">{hoveredUnit.nameEn}</span>
                <span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px]">
                  {hoveredUnit.populationText} · {hoveredUnit.specialMetricValue}개 자치시
                </span>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Top-right Controls */}
      <div className="absolute right-3 top-3 z-20 flex flex-col items-end gap-2">
        <div className="flex items-center gap-1 rounded-xl border border-slate-200/90 bg-white/92 p-1 shadow-sm backdrop-blur-md">
          <button
            type="button"
            onClick={() => setMarkerDensity((d) => (d === 'key' ? 'all' : 'key'))}
            className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
              markerDensity === 'all'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
            title="도시 마커 밀도 전환"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{markerDensity === 'all' ? '전체 도시 (60)' : '중심 도시 (20)'}</span>
          </button>
          <div className="mx-0.5 h-4 w-px bg-slate-200" />
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.6, +(z + 0.3).toFixed(2)))}
            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100"
            title="확대"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, +(z - 0.3).toFixed(2)))}
            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100"
            title="축소"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={resetView}
            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100"
            title="초기화"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main SVG Viewport */}
      <svg
        viewBox="0 0 1000 620"
        className={`h-[430px] w-full select-none sm:h-[520px] lg:h-[560px] ${
          isPanning ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <defs>
          <radialGradient id="oceanGlow" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#f0f9ff" />
            <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.45" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="1000" height="620" fill="url(#oceanGlow)" />

        <g transform={`translate(${500 + pan.x}, ${310 + pan.y}) scale(${zoom}) translate(-500, -310)`}>
          {/* Geographic context labels */}
          <text x="385" y="420" className="fill-sky-700/40 text-[13px] font-semibold tracking-[0.28em]">
            대서양 (ATLÂNTICO)
          </text>
          <text
            x="845"
            y="290"
            className="fill-slate-400/70 text-[12px] font-medium tracking-[0.2em]"
          >
            스페인 (ESPAÑA)
          </text>

          {/* Inset Boxes for Azores & Madeira */}
          {[INSET_BOXES.acores, INSET_BOXES.madeira].map((box) => (
            <g key={box.label}>
              <rect
                x={box.x}
                y={box.y}
                width={box.w}
                height={box.h}
                rx={12}
                className="fill-white/75 stroke-violet-300/80"
                strokeWidth={1.3}
                strokeDasharray="4 3"
              />
              <text
                x={box.x + 12}
                y={box.y + 18}
                className="fill-violet-800 text-[11px] font-bold"
              >
                {box.label}
              </text>
            </g>
          ))}

          {/* Unit Polygons */}
          {units.map((unit) => {
            const pathD = REGION_PATHS[unit.id];
            if (!pathD) return null;
            const isSelected = selectedUnitId === unit.id;
            const isHovered = hoveredUnitId === unit.id;
            const fill = getUnitFill(unit, isSelected, isHovered);
            const opacity = getUnitOpacity(unit, isSelected, isHovered);

            return (
              <path
                key={unit.id}
                d={pathD}
                data-interactive="true"
                fill={fill}
                fillOpacity={opacity}
                stroke={isSelected ? '#0f172a' : isHovered ? '#1e293b' : '#ffffff'}
                strokeWidth={isSelected ? 2.2 : isHovered ? 1.6 : 1.1}
                strokeLinejoin="round"
                className="cursor-pointer transition-all duration-150"
                onMouseEnter={() => setHoveredUnitId(unit.id)}
                onMouseLeave={() => setHoveredUnitId(null)}
                onClick={() => onSelectUnit(unit.id)}
              />
            );
          })}

          {/* District Labels */}
          {units.map((unit) => {
            const centroid = REGION_CENTROIDS[unit.id];
            if (!centroid) return null;
            const isSelected = selectedUnitId === unit.id;
            const isSmallCoastal =
              unit.id === 'porto' || unit.id === 'lisboa' || unit.id === 'viana_do_castelo' || unit.id === 'aveiro';
            const labelY = unit.id === 'acores' ? INSET_BOXES.acores.y + INSET_BOXES.acores.h - 12
              : unit.id === 'madeira' ? INSET_BOXES.madeira.y + INSET_BOXES.madeira.h - 12
              : centroid[1] + (isSmallCoastal ? -8 : 3);
            const labelX = unit.id === 'acores' || unit.id === 'madeira' ? centroid[0] : centroid[0];

            return (
              <text
                key={`lbl-${unit.id}`}
                x={labelX}
                y={labelY}
                textAnchor="middle"
                className={`pointer-events-none select-none font-bold ${
                  isSelected ? 'fill-slate-950 text-[10.5px]' : 'fill-slate-800/85 text-[9.5px]'
                }`}
                style={{ paintOrder: 'stroke', stroke: '#ffffff', strokeWidth: 2.5, strokeLinejoin: 'round' }}
              >
                {unit.shortNameKo}
              </text>
            );
          })}

          {/* City Markers */}
          {units.map((unit) => {
            if (activeRegion !== 'all' && unit.regionId !== activeRegion) return null;
            const citiesToShow =
              markerDensity === 'all'
                ? unit.cities
                : unit.cities.filter((c) => c.role === 'capital_largest' || c.role === 'capital');

            return citiesToShow.map((city) => {
              const [cx, cy] = projectCoord(city.coord, unit.id);
              const isCitySelected = selectedCityId === city.id;
              const isCapital = city.role === 'capital_largest' || city.role === 'capital';

              return (
                <g
                  key={city.id}
                  data-interactive="true"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredCity({ unit, city })}
                  onMouseLeave={() => setHoveredCity(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectCity(unit.id, city.id);
                  }}
                >
                  {isCitySelected && (
                    <circle cx={cx} cy={cy} r={8.5} className="fill-amber-400/35 stroke-amber-500" strokeWidth={1.5} />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isCitySelected ? 4.8 : isCapital ? 3.8 : 2.8}
                    className={
                      isCitySelected
                        ? 'fill-amber-500 stroke-white'
                        : isCapital
                        ? 'fill-slate-900 stroke-white'
                        : 'fill-white stroke-slate-700'
                    }
                    strokeWidth={1.3}
                  />
                </g>
              );
            });
          })}
        </g>
      </svg>

      {/* Bottom Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white/90 px-4 py-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          {activeLens === 'none' &&
            Object.values(MACRO_REGION_MAP).map((r) => (
              <span key={r.id} className="inline-flex items-center gap-1.5 text-slate-700">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: r.color }} />
                <span className="font-medium">{r.nameKo}</span>
              </span>
            ))}
          {activeLens === 'discoveries' && (
            <>
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <span className="h-2.5 w-2.5 rounded-full bg-sky-600" />
                <span className="font-medium">대항해시대 핵심 항만·개척 거점</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span>내륙 배후지</span>
              </span>
            </>
          )}
          {activeLens === 'history' &&
            HISTORICAL_ERAS.map((era) => (
              <span key={era.id} className="inline-flex items-center gap-1.5 text-slate-700">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: era.color }} />
                <span className="font-medium">
                  {era.label} ({era.period})
                </span>
              </span>
            ))}
          {activeLens === 'corridors' &&
            CORRIDORS.map((c) => (
              <span key={c.id} className="inline-flex items-center gap-1.5 text-slate-700">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                <span className="font-medium">{c.nameKo}</span>
              </span>
            ))}
          {activeLens === 'unesco' && (
            <>
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-700" />
                <span>유네스코 세계유산 3곳 (리스본)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
                <span>2곳 (브라가·레이리아·아소르스)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
                <span>1곳 보유</span>
              </span>
            </>
          )}
          {activeLens === 'korea' && (
            <>
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-600" />
                <span className="font-medium">한-포르투갈 역사·문화·스포츠 접점 지역</span>
              </span>
            </>
          )}
        </div>
        <div className="text-[11px] text-slate-500">
          스크롤/드래그로 지도 이동 · 확대율 {Math.round(zoom * 100)}%
        </div>
      </div>
    </div>
  );
};
