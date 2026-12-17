import React, { useMemo, useState } from 'react';
import { SlideFrame } from '../SlideFrame';
import { REKOM_KESELURUHAN } from '../../data/raporData';
import {
  getGroupedOverallRecommendations,
  getStatusLabel,
  getStatusLevel,
  getStatusStyles,
} from '../../utils/raporHelpers';
import { ExternalLink, Search } from 'lucide-react';

export const Slide07PetaRekomKeseluruhan: React.FC<{
  totalSlides: number;
  onSelectPillarSlide: (code: string) => void;
}> = ({ totalSlides, onSelectPillarSlide }) => {
  const pillars = useMemo(() => getGroupedOverallRecommendations(), []);

  // Count how many times each Akar Masalah Level 1 appears across all 120 rows
  const akarCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of REKOM_KESELURUHAN) {
      map.set(item.akarMasalah1, (map.get(item.akarMasalah1) || 0) + 1);
    }
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, []);

  return (
    <SlideFrame
      slideNumber={7}
      totalSlides={totalSlides}
      sectionKicker="Bagian 02 · Rekomendasi Keseluruhan"
      title="Peta Rekomendasi Keseluruhan PBD (120 Pasangan Masalah–Benahi)"
      subtitle="Kemendikdasmen memetakan 120 rekomendasi pembenahan ke dalam 6 indikator prioritas yang diurutkan dari skor terendah/paling berdampak, lengkap dengan akar masalah Level 1, Level 2, inspirasi kegiatan, dan padanan ARKAS."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 6 Pillars Grid */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-stone-900">
              6 Indikator Prioritas dalam Rekomendasi Keseluruhan
            </span>
            <span className="text-stone-500">Klik pilar untuk membuka rincian di Slide 08</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {pillars.map((p, idx) => {
              const lvl = getStatusLevel(p.capaian);
              const styles = getStatusStyles(lvl);
              return (
                <button
                  key={p.identifikasi}
                  onClick={() => onSelectPillarSlide(p.code)}
                  className="text-left border border-stone-200 hover:border-[#1E3A8A]/50 hover:bg-stone-50/80 transition-colors rounded-lg p-4 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-[#1E3A8A] tabular-nums">
                        Pilar {idx + 1} · {p.code}
                      </span>
                      <span className={`font-semibold ${styles.text}`}>
                        {getStatusLabel(p.capaian)}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-baseline justify-between gap-2">
                      <h4 className="text-sm font-bold text-stone-900 leading-snug">{p.title}</h4>
                      <span className="font-mono text-base font-bold text-stone-900 tabular-nums shrink-0">
                        {p.skor}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-600">
                    <span className="font-mono tabular-nums">{p.items.length} rekomendasi</span>
                    <span>{p.akarLevel1.length} kelompok akar masalah →</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Cross-cutting Root Causes */}
        <div className="lg:col-span-5 border border-stone-200 rounded-lg p-5 flex flex-col justify-between bg-stone-50/40">
          <div>
            <h3 className="text-xs font-semibold text-stone-900">
              Akar Masalah Level 1 yang Paling Sering Muncul
            </h3>
            <p className="mt-1 text-[11px] text-stone-600">
              Distribusi 120 baris rekomendasi berdasarkan akar masalah utama lintas pilar:
            </p>

            <div className="mt-4 space-y-2.5">
              {akarCounts.slice(0, 8).map((a) => {
                const pct = Math.round((a.count / REKOM_KESELURUHAN.length) * 100);
                return (
                  <div key={a.name} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="text-stone-800 font-medium truncate">{a.name}</span>
                      <span className="font-mono text-[11px] text-stone-600 shrink-0 tabular-nums">
                        {a.count} butir ({pct}%)
                      </span>
                    </div>
                    <div className="h-1.5 bg-stone-200 rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-[#1E3A8A] rounded-sm"
                        style={{ width: `${Math.min(100, pct * 3)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-stone-200 text-xs text-stone-700 leading-relaxed">
            <span className="font-semibold text-stone-900">Pola Penting:</span> Perbaikan pada <span className="font-medium">D.2 Refleksi Guru</span>, <span className="font-medium">D.3 Kepemimpinan Instruksional</span>, dan <span className="font-medium">D.1 Kualitas Pembelajaran</span> berdampak ganda pada Numerasi, Literasi, dan Karakter sekaligus.
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

interface Slide08Props {
  totalSlides: number;
  selectedPillarCode: string;
  onChangePillarCode: (code: string) => void;
}

export const Slide08ExplorerRekomKeseluruhan: React.FC<Slide08Props> = ({
  totalSlides,
  selectedPillarCode,
  onChangePillarCode,
}) => {
  const pillars = useMemo(() => getGroupedOverallRecommendations(), []);
  const activePillar = pillars.find((p) => p.code === selectedPillarCode) || pillars[0];

  const [akarFilter, setAkarFilter] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');
  const [selectedItemNo, setSelectedItemNo] = useState<number>(activePillar.items[0]?.no || 1);

  const filteredItems = useMemo(() => {
    return activePillar.items.filter((item) => {
      const matchAkar = akarFilter === 'ALL' || item.akarMasalah1 === akarFilter;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.akarMasalah2.toLowerCase().includes(q) ||
        item.kegiatanBenahi.toLowerCase().includes(q) ||
        item.kegiatanArkas.toLowerCase().includes(q);
      return matchAkar && matchQuery;
    });
  }, [activePillar, akarFilter, query]);

  const activeItem =
    filteredItems.find((i) => i.no === selectedItemNo) || filteredItems[0] || activePillar.items[0];

  const handleSelectPillar = (code: string) => {
    onChangePillarCode(code);
    setAkarFilter('ALL');
    setQuery('');
    const nextPillar = pillars.find((p) => p.code === code);
    if (nextPillar && nextPillar.items[0]) {
      setSelectedItemNo(nextPillar.items[0].no);
    }
  };

  return (
    <SlideFrame
      slideNumber={8}
      totalSlides={totalSlides}
      sectionKicker="Bagian 02 · Rekomendasi Keseluruhan"
      title="Penjelajah Lengkap Rekomendasi Keseluruhan (Per Pilar & Padanan ARKAS)"
      subtitle="Telusuri seluruh 120 rekomendasi dari Kemendikdasmen beserta inspirasi kegiatan benahi spesifik dan padanan nama kegiatan BOS Reguler di ARKAS."
    >
      <div className="space-y-4">
        {/* Pillar Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-stone-100 rounded-lg border border-stone-200">
          {pillars.map((p) => {
            const isActive = p.code === activePillar.code;
            return (
              <button
                key={p.code}
                onClick={() => handleSelectPillar(p.code)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#1E3A8A] shadow-xs font-semibold'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <span className="font-mono">{p.code}</span> · {p.title.split(' ')[0]} ({p.items.length})
              </button>
            );
          })}
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="akar-filter" className="text-xs font-medium text-stone-600">
              Akar Masalah Level 1:
            </label>
            <select
              id="akar-filter"
              value={akarFilter}
              onChange={(e) => {
                setAkarFilter(e.target.value);
                const first = activePillar.items.find(
                  (i) => e.target.value === 'ALL' || i.akarMasalah1 === e.target.value
                );
                if (first) setSelectedItemNo(first.no);
              }}
              className="text-xs border border-stone-200 rounded-md px-2.5 py-1.5 bg-white text-stone-800 max-w-xs"
            >
              <option value="ALL">Semua Akar Masalah ({activePillar.items.length})</option>
              {activePillar.akarLevel1.map((ak) => (
                <option key={ak} value={ak}>
                  {ak}
                </option>
              ))}
            </select>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari subindikator / ARKAS..."
              className="pl-8 pr-3 py-1.5 text-xs border border-stone-200 rounded-md bg-white text-stone-800 w-56 focus:outline-none focus:border-[#1E3A8A]"
            />
          </div>
        </div>

        {/* Master-Detail View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* List */}
          <div className="lg:col-span-5 border border-stone-200 rounded-lg overflow-hidden flex flex-col">
            <div className="px-3.5 py-2 bg-stone-50 border-b border-stone-200 text-[11px] font-semibold text-stone-700 flex justify-between">
              <span>Daftar Akar Masalah Level 2</span>
              <span className="font-mono tabular-nums">{filteredItems.length} item</span>
            </div>
            <div className="divide-y divide-stone-100 max-h-[300px] overflow-y-auto">
              {filteredItems.length === 0 ? (
                <div className="p-4 text-xs text-stone-500">
                  Tidak ada rekomendasi yang sesuai kata kunci pencarian.
                </div>
              ) : (
                filteredItems.map((item) => {
                  const isSel = activeItem?.no === item.no;
                  return (
                    <button
                      key={item.no}
                      onClick={() => setSelectedItemNo(item.no)}
                      className={`w-full text-left px-3.5 py-2.5 transition-colors cursor-pointer ${
                        isSel ? 'bg-[#1E3A8A]/[0.06]' : 'hover:bg-stone-50'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2 text-[11px] text-stone-500 font-mono">
                        <span>No. {item.no}</span>
                        <span className="truncate">{item.akarMasalah1}</span>
                      </div>
                      <div
                        className={`mt-0.5 text-xs leading-snug ${
                          isSel ? 'font-bold text-[#1E3A8A]' : 'font-medium text-stone-800'
                        }`}
                      >
                        {item.akarMasalah2}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-7 border border-stone-200 rounded-lg p-4 bg-stone-50/40 flex flex-col justify-between max-h-[340px] overflow-y-auto">
            {activeItem ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-2.5">
                  <div>
                    <div className="text-[11px] font-mono text-stone-500">
                      Baris #{activeItem.no} · {activeItem.identifikasi} ({activeItem.skor})
                    </div>
                    <h4 className="text-sm font-bold text-stone-900 mt-0.5">
                      {activeItem.akarMasalah2}
                    </h4>
                  </div>
                  {activeItem.tautan && (
                    <a
                      href={activeItem.tautan}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1E3A8A] hover:underline shrink-0"
                    >
                      <span>Referensi Rumah Pendidikan</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div>
                  <div className="text-[11px] font-semibold text-stone-700">Kegiatan Benahi</div>
                  <p className="mt-0.5 text-xs text-stone-700 leading-relaxed">
                    {activeItem.kegiatanBenahi}
                  </p>
                </div>

                <div>
                  <div className="text-[11px] font-semibold text-stone-700">
                    Inspirasi Kegiatan Benahi Spesifik
                  </div>
                  <p className="mt-0.5 text-xs text-stone-700 leading-relaxed whitespace-pre-line">
                    {activeItem.inspirasiBenahi}
                  </p>
                </div>

                <div className="pt-2 border-t border-stone-200">
                  <div className="text-[11px] font-semibold text-stone-700">
                    Padanan Kegiatan ARKAS (BOS Reguler)
                  </div>
                  <p className="mt-0.5 text-xs text-stone-700 leading-relaxed whitespace-pre-line font-mono text-[11px]">
                    {activeItem.kegiatanArkas}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-xs text-stone-500">Pilih item untuk melihat detail.</div>
            )}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};
