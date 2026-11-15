import React, { useState } from 'react';
import { Flag, Layers, Network, X } from 'lucide-react';
import { ADMIN_HIERARCHY_LEVELS, KOREA_PORTUGAL_OVERVIEW } from '../data/countryConfig';
import { TRADITIONAL_PROVINCES_MATRIX } from '../data/signatureTopic';

interface HierarchyModalProps {
  onClose: () => void;
}

export const HierarchyModal: React.FC<HierarchyModalProps> = ({ onClose }) => {
  const [tab, setTab] = useState<'provinces' | 'hierarchy' | 'korea'>('provinces');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-6 py-4 text-white">
          <div>
            <h2 className="text-lg font-extrabold">포르투갈 행정체계 · 옛 지방 대조표 · 한-포르투갈사</h2>
            <p className="text-xs text-slate-300">
              1976년 이전 11개 전통 지방(Províncias)과 현재 18현·2자치구·NUTS II 비교
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 bg-slate-50 px-6 py-3">
          <button
            type="button"
            onClick={() => setTab('provinces')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              tab === 'provinces'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>옛 지방 vs 18현·NUTS II 대조표 (11행)</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('hierarchy')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              tab === 'hierarchy'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Network className="h-3.5 w-3.5" />
            <span>4단계 행정 계층 구조</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('korea')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              tab === 'korea'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Flag className="h-3.5 w-3.5" />
            <span>한국-포르투갈 교류사</span>
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6">
          {tab === 'provinces' && (
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-slate-600">
                포르투갈 와인 라벨(미뉴, 도루, 당, 알렌테주)이나 역사서에는 1936~1976년 쓰이던{' '}
                <strong>전통 지방(Províncias Tradicionais)</strong> 이름이 자주 등장합니다. 아래 표에서
                현재의 18개 현(Distrito)·2개 자치구 및 2024년 개정 EU NUTS II 권역과의 대응 관계를 한눈에
                확인하세요.
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      <th className="px-3.5 py-2.5 font-bold">전통 지방 (한글 / 포르투갈어)</th>
                      <th className="px-3.5 py-2.5 font-bold">포함 현(Distritos) · 자치구</th>
                      <th className="px-3.5 py-2.5 font-bold">NUTS II (2024)</th>
                      <th className="px-3.5 py-2.5 font-bold">대표 문화 · 와인 · 특산물</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {TRADITIONAL_PROVINCES_MATRIX.map((row) => (
                      <tr key={row.provinceLocal} className="hover:bg-slate-50">
                        <td className="px-3.5 py-2.5">
                          <div className="font-bold text-slate-900">{row.provinceKo}</div>
                          <div className="text-[11px] text-slate-500">{row.provinceLocal}</div>
                        </td>
                        <td className="px-3.5 py-2.5">
                          <div className="flex flex-wrap gap-1">
                            {row.districts.map((d) => (
                              <span
                                key={d}
                                className="rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-800"
                              >
                                {d}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-3.5 py-2.5 font-medium text-blue-700">{row.nuts2_2024}</td>
                        <td className="px-3.5 py-2.5 text-slate-600">{row.signatureCulture}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'hierarchy' && (
            <div className="space-y-3">
              {ADMIN_HIERARCHY_LEVELS.map((lvl) => (
                <div
                  key={lvl.tier}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[11px] font-bold text-white">
                        {lvl.tier}
                      </span>
                      <span className="text-sm font-extrabold text-slate-900">{lvl.nameKo}</span>
                      <span className="text-xs text-slate-500">({lvl.nameLocal})</span>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                      {lvl.count}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">{lvl.role}</p>
                  <div className="mt-1.5 text-[11px] text-slate-500">
                    <strong>예시:</strong> {lvl.examples}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'korea' && (
            <div className="space-y-3">
              {KOREA_PORTUGAL_OVERVIEW.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-rose-200 bg-rose-50/40 p-4"
                >
                  <div className="text-[11px] font-bold text-rose-700">{item.era}</div>
                  <div className="mt-0.5 text-sm font-extrabold text-slate-900">{item.title}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{item.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
