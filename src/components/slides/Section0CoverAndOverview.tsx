import React from 'react';
import { SlideFrame } from '../SlideFrame';
import { LAPORAN_RAPOR, REKOM_KESELURUHAN, REKOM_PRIORITAS } from '../../data/raporData';
import { findLaporanByNo, parseDelta } from '../../utils/raporHelpers';
import { ArrowRight } from 'lucide-react';

interface CoverSlideProps {
  totalSlides: number;
  onJumpToSlide: (index: number) => void;
}

export const Slide01Cover: React.FC<CoverSlideProps> = ({ totalSlides, onJumpToSlide }) => {
  const lit = findLaporanByNo(LAPORAN_RAPOR, 'A.1');
  const num = findLaporanByNo(LAPORAN_RAPOR, 'A.2');
  const kar = findLaporanByNo(LAPORAN_RAPOR, 'A.3');
  const pem = findLaporanByNo(LAPORAN_RAPOR, 'D.1');
  const aman = findLaporanByNo(LAPORAN_RAPOR, 'D.4');
  const bhin = findLaporanByNo(LAPORAN_RAPOR, 'D.8');

  const headlineMetrics = [
    {
      code: 'A.1',
      label: 'Kemampuan Literasi',
      value: lit?.skor2026 || '71,11%',
      status: 'Sedang',
      delta: parseDelta(lit?.perubahan || '').label + ' vs 2025',
      tone: 'text-amber-300',
    },
    {
      code: 'A.2',
      label: 'Kemampuan Numerasi',
      value: num?.skor2026 || '68,89%',
      status: 'Sedang',
      delta: parseDelta(num?.perubahan || '').label + ' vs 2025',
      tone: 'text-amber-300',
    },
    {
      code: 'A.3',
      label: 'Indeks Karakter',
      value: kar?.skor2026 || '53,06',
      status: 'Baik',
      delta: 'Peringkat Atas Kab/Kota (1-20%)',
      tone: 'text-emerald-300',
    },
    {
      code: 'D.1',
      label: 'Kualitas Pembelajaran',
      value: pem?.skor2026 || '63,81',
      status: 'Baik',
      delta: 'Peringkat Atas Nasional (1-20%)',
      tone: 'text-emerald-300',
    },
  ];

  const roadmap = [
    {
      step: 'Bagian 01',
      title: 'Laporan Rapor Pendidikan',
      desc: 'Capaian menyeluruh dimensi A (Hasil Belajar), C (PTK), D (Pembelajaran & Iklim), dan E (Pengelolaan & Sarpras) beserta perbandingan 2025–2026.',
      slides: 'Slide 02 – 06',
      targetIdx: 1,
    },
    {
      step: 'Bagian 02',
      title: 'Rekomendasi Keseluruhan',
      desc: `Pemetaan ${REKOM_KESELURUHAN.length} butir rekomendasi Kemendikdasmen lintas 6 indikator prioritas, lengkap dengan akar masalah dan padanan kegiatan ARKAS.`,
      slides: 'Slide 07 – 08',
      targetIdx: 6,
    },
    {
      step: 'Bagian 03',
      title: 'Rekomendasi Prioritas & RKJP',
      desc: `${REKOM_PRIORITAS.length} fokus perbaikan paling mendesak dari capaian terendah sebagai dasar langsung penyusunan RKJP dan Rancangan ARKAS.`,
      slides: 'Slide 09 – 12',
      targetIdx: 8,
    },
  ];

  return (
    <SlideFrame
      slideNumber={1}
      totalSlides={totalSlides}
      sectionKicker="Presentasi Eksekutif · Perencanaan Berbasis Data (PBD)"
      title="Hasil Rapor Pendidikan SMPN 3 Puger Tahun 2026"
      subtitle="Paparan sistematis capaian mutu satuan pendidikan, pemetaan akar masalah menyeluruh, serta penetapan prioritas pembenahan menuju penyusunan RKJP dan ARKAS."
      variant="navy"
    >
      <div className="space-y-7">
        {/* 4 Key Headline Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {headlineMetrics.map((m) => (
            <div
              key={m.code}
              className="rounded-lg border border-white/15 bg-white/5 p-4 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span className="font-mono tabular-nums">{m.code}</span>
                <span className={`font-semibold ${m.tone}`}>{m.status}</span>
              </div>
              <div className="mt-2">
                <div className="font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                  {m.value}
                </div>
                <div className="mt-1 text-sm font-medium text-slate-100">{m.label}</div>
              </div>
              <div className="mt-2 pt-2 border-t border-white/10 text-[11px] text-slate-300 font-mono tabular-nums">
                {m.delta}
              </div>
            </div>
          ))}
        </div>

        {/* Sequential Presentation Structure */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-200">
              Alur Sajian Presentasi Berurutan
            </h3>
            <span className="text-xs text-slate-300">
              Iklim Keamanan {aman?.skor2026} (Baik) · Iklim Kebinekaan {bhin?.skor2026} (Baik)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {roadmap.map((r) => (
              <button
                key={r.step}
                onClick={() => onJumpToSlide(r.targetIdx)}
                className="group text-left rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] transition-colors p-5 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-sky-200 font-mono tabular-nums">
                    <span>{r.step}</span>
                    <span>{r.slides}</span>
                  </div>
                  <div className="mt-2 text-base font-bold text-white flex items-center justify-between gap-2">
                    <span>{r.title}</span>
                    <ArrowRight className="w-4 h-4 text-sky-300 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{r.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};
