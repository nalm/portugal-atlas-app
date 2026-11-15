import { useMemo, useState } from 'react';
import { BarChart3, Compass, GitCompare, Globe, Layers, Search, X } from 'lucide-react';
import { Lens, MacroRegionId } from './types/atlas';
import { ALL_UNITS, UNIT_MAP } from './data/atlasData';
import { LENS_OPTIONS, MACRO_REGIONS } from './data/countryConfig';
import { CountryMap } from './components/CountryMap';
import { UnitDetail } from './components/UnitDetail';
import { OverviewPanel } from './components/OverviewPanel';
import { HierarchyModal } from './components/HierarchyModal';
import { CompareModal } from './components/CompareModal';
import { StatsModal } from './components/StatsModal';

export function App() {
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null);
  const [activeRegion, setActiveRegion] = useState<MacroRegionId | 'all'>('all');
  const [activeLens, setActiveLens] = useState<Lens>('none');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const [showHierarchy, setShowHierarchy] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [showStats, setShowStats] = useState(false);

  const selectedUnit = selectedUnitId ? UNIT_MAP[selectedUnitId] ?? null : null;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { type: 'unit' | 'city'; unitId: string; cityId?: string; title: string; sub: string }[] = [];

    for (const u of ALL_UNITS) {
      if (
        u.nameKo.toLowerCase().includes(q) ||
        u.nameEn.toLowerCase().includes(q) ||
        u.code.toLowerCase().includes(q) ||
        u.nicknameKo.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'unit',
          unitId: u.id,
          title: u.nameKo,
          sub: `${u.nameEn} · ${u.capitalKo}`,
        });
      }
      for (const c of u.cities) {
        if (c.nameKo.toLowerCase().includes(q) || c.nameEn.toLowerCase().includes(q)) {
          results.push({
            type: 'city',
            unitId: u.id,
            cityId: c.id,
            title: `${c.nameKo} (${c.nameEn})`,
            sub: `${u.nameKo} 소속 · ${c.populationText}`,
          });
        }
      }
    }
    return results.slice(0, 10);
  }, [searchQuery]);

  const handleSelectUnit = (unitId: string) => {
    const u = UNIT_MAP[unitId];
    if (!u) return;
    setSelectedUnitId(unitId);
    setSelectedCityId(u.cities[0]?.id ?? null);
    setSearchOpen(false);
    setSearchQuery('');
    setTimeout(() => {
      document.getElementById('detail-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleSelectCity = (unitId: string, cityId: string) => {
    setSelectedUnitId(unitId);
    setSelectedCityId(cityId);
    setSearchOpen(false);
    setSearchQuery('');
    setTimeout(() => {
      document.getElementById('detail-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const filteredUnits = useMemo(() => {
    if (activeRegion === 'all') return ALL_UNITS;
    return ALL_UNITS.filter((u) => u.regionId === activeRegion);
  }, [activeRegion]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => {
              setSelectedUnitId(null);
              setSelectedCityId(null);
              setActiveRegion('all');
              setActiveLens('none');
            }}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-rose-600 text-white shadow-sm">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                포르투갈 역사·지리 아틀라스
              </h1>
              <p className="text-[11px] text-slate-500">
                18개 현(Distrito) + 2개 대서양 자치구 · 60개 주요 도시 인터랙티브 백과
              </p>
            </div>
          </button>

          {/* Search & 3 Modals */}
          <div className="flex flex-1 flex-wrap items-center justify-end gap-2">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="리스본, 포르투, 나자레, 사그레스..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-7 text-xs text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchOpen(false);
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}

              {searchOpen && searchResults.length > 0 && (
                <div className="absolute left-0 right-0 top-full z-50 mt-1.5 max-h-72 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                  {searchResults.map((res, idx) => (
                    <button
                      key={`${res.unitId}-${res.cityId || idx}`}
                      type="button"
                      onClick={() =>
                        res.type === 'city' && res.cityId
                          ? handleSelectCity(res.unitId, res.cityId)
                          : handleSelectUnit(res.unitId)
                      }
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs hover:bg-emerald-50"
                    >
                      <div>
                        <div className="font-bold text-slate-900">{res.title}</div>
                        <div className="text-[11px] text-slate-500">{res.sub}</div>
                      </div>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                        {res.type === 'city' ? '도시' : '현·자치구'}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowHierarchy(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <Layers className="h-3.5 w-3.5 text-emerald-600" />
              <span>옛 지방·행정체계</span>
            </button>
            <button
              type="button"
              onClick={() => setShowCompare(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <GitCompare className="h-3.5 w-3.5 text-blue-600" />
              <span>지역 비교</span>
            </button>
            <button
              type="button"
              onClick={() => setShowStats(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
            >
              <BarChart3 className="h-3.5 w-3.5 text-emerald-400" />
              <span>통계 순위</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl space-y-5 px-4 py-5 sm:px-6">
        {/* 2-Row Filter & Lens Bar */}
        <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
          {/* Row 1: Macro-regions */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-bold text-slate-500">권역 필터:</span>
            <button
              type="button"
              onClick={() => setActiveRegion('all')}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                activeRegion === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              전체 (20)
            </button>
            {MACRO_REGIONS.map((r) => {
              const active = activeRegion === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setActiveRegion(active ? 'all' : r.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: r.color }} />
                  <span>{r.nameKo}</span>
                </button>
              );
            })}
          </div>

          {/* Row 2: Thematic Lenses */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2.5">
            <span className="mr-1 text-[11px] font-bold text-slate-500">테마 렌즈:</span>
            {LENS_OPTIONS.map((l) => {
              const active = activeLens === l.id;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setActiveLens(l.id)}
                  title={l.description}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                    active
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {l.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive SVG Map */}
        <CountryMap
          units={ALL_UNITS}
          selectedUnitId={selectedUnitId}
          selectedCityId={selectedCityId}
          activeRegion={activeRegion}
          activeLens={activeLens}
          onSelectUnit={handleSelectUnit}
          onSelectCity={handleSelectCity}
        />

        {/* Quick Selector Bar */}
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">
              빠른 지역 선택 ({filteredUnits.length}개 표시 중)
            </span>
            {selectedUnit && (
              <button
                type="button"
                onClick={() => setSelectedUnitId(null)}
                className="text-xs font-semibold text-emerald-700 hover:underline"
              >
                선택 해제 (전체 개요 보기)
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {filteredUnits.map((u) => {
              const active = selectedUnitId === u.id;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => handleSelectUnit(u.id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {u.shortNameKo}
                </button>
              );
            })}
          </div>
        </div>

        {/* Unit Detail or Overview */}
        {selectedUnit ? (
          <UnitDetail
            unit={selectedUnit}
            selectedCityId={selectedCityId}
            onSelectCity={(cityId) => setSelectedCityId(cityId)}
            onClose={() => {
              setSelectedUnitId(null);
              setSelectedCityId(null);
            }}
          />
        ) : (
          <OverviewPanel
            units={ALL_UNITS}
            activeLens={activeLens}
            activeRegion={activeRegion}
            onSelectRegion={setActiveRegion}
            onSelectUnit={handleSelectUnit}
          />
        )}
      </main>

      {/* Footer Cross-Links */}
      <footer className="mt-10 border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5 text-emerald-600" />
            <span>
              <strong>Portugal Atlas</strong> · 포르투갈 역사·지리 인터랙티브 아틀라스 (Zero-Runtime-API)
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-slate-400">자매 아틀라스:</span>
            <a href="https://korea.nalm.info" target="_blank" rel="noreferrer" className="hover:text-slate-900 hover:underline">
              한국
            </a>
            <a href="https://japan.nalm.info" target="_blank" rel="noreferrer" className="hover:text-slate-900 hover:underline">
              일본
            </a>
            <a href="https://china.nalm.info" target="_blank" rel="noreferrer" className="hover:text-slate-900 hover:underline">
              중국
            </a>
            <a href="https://usa.nalm.info" target="_blank" rel="noreferrer" className="hover:text-slate-900 hover:underline">
              미국
            </a>
            <a href="https://spain.nalm.info" target="_blank" rel="noreferrer" className="hover:text-slate-900 hover:underline">
              스페인
            </a>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {showHierarchy && <HierarchyModal onClose={() => setShowHierarchy(false)} />}
      {showCompare && (
        <CompareModal
          units={ALL_UNITS}
          onClose={() => setShowCompare(false)}
          onSelectUnit={handleSelectUnit}
        />
      )}
      {showStats && (
        <StatsModal
          units={ALL_UNITS}
          onClose={() => setShowStats(false)}
          onSelectUnit={handleSelectUnit}
        />
      )}
    </div>
  );
}

export default App;
