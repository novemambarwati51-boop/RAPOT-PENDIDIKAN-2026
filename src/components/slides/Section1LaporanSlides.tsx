import React from 'react';
import { SlideFrame } from '../SlideFrame';
import { LAPORAN_RAPOR } from '../../data/raporData';
import {
  findLaporanByNo,
  getStatusLabel,
  getStatusLevel,
  getStatusStyles,
  parseDelta,
  parseIndoNumber,
} from '../../utils/raporHelpers';
import {
  DivergingDeltaChart,
  HorizontalScoreBar,
  ProportionStackedComparison,
} from '../SlideCharts';

export const Slide02PetaCapaian: React.FC<{ totalSlides: number }> = ({ totalSlides }) => {
  const mainCodes = [
    'A.1',
    'A.2',
    'A.3',
    'D.1',
    'D.2',
    'D.3',
    'D.4',
    'D.6',
    'D.8',
    'D.10',
    'D.18',
    'E.1',
    'E.2',
    'E.3',
    'E.5',
    'E.7',
    'E.8',
  ];

  const mainIndicators = mainCodes
    .map((code) => findLaporanByNo(LAPORAN_RAPOR, code))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const deltaHighlights = [
    { code: 'E.2', label: 'Pemanfaatan Sumber Daya', delta: 48.79, displayDelta: '+48,79', score2026: '89,59' },
    { code: 'E.7', label: 'Indeks Fasilitas Satdik', delta: 47.5, displayDelta: '+47,50', score2026: '86,39' },
    { code: 'D.3.1', label: 'Visi-Misi Satuan Pendidikan', delta: 3.36, displayDelta: '+3,36', score2026: '70,60' },
    { code: 'D.4', label: 'Iklim Keamanan Satdik', delta: -1.43, displayDelta: '-1,43', score2026: '71,18' },
    { code: 'D.8', label: 'Iklim Kebinekaan', delta: -8.11, displayDelta: '-8,11', score2026: '65,45' },
    { code: 'D.18', label: 'Kesiapsiagaan Bencana', delta: -10.65, displayDelta: '-10,65', score2026: '66,46' },
    { code: 'E.1', label: 'Partisipasi Warga Sekolah', delta: -11.56, displayDelta: '-11,56', score2026: '65,77' },
    { code: 'A.1', label: 'Kemampuan Literasi (%)', delta: -17.78, displayDelta: '-17,78', score2026: '71,11%' },
    { code: 'A.2', label: 'Kemampuan Numerasi (%)', delta: -17.78, displayDelta: '-17,78', score2026: '68,89%' },
    { code: 'D.6', label: 'Iklim Kesetaraan Gender', delta: -29.9, displayDelta: '-29,90', score2026: '52,26' },
  ];

  const countByStatus = {
    baik: mainIndicators.filter((i) => getStatusLevel(i.capaian) === 'baik').length,
    sedang: mainIndicators.filter((i) => getStatusLevel(i.capaian) === 'sedang').length,
    kurang: mainIndicators.filter((i) => getStatusLevel(i.capaian) === 'kurang').length,
  };

  return (
    <SlideFrame
      slideNumber={2}
      totalSlides={totalSlides}
      sectionKicker="Bagian 01 · Laporan Rapor Pendidikan"
      title="Peta Capaian Indikator Utama & Dinamika Skor 2025–2026"
      subtitle="Sebagian besar indikator berada pada kategori Baik dan Sedang, namun terjadi penurunan tajam pada Kesetaraan Gender, Literasi, dan Numerasi yang kontras dengan lonjakan pada Sarpras dan Pemanfaatan Anggaran."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Table Summary of Main Indicators */}
        <div className="lg:col-span-7 border border-stone-200 rounded-lg overflow-hidden">
          <div className="px-4 py-2.5 bg-stone-50 border-b border-stone-200 flex items-center justify-between text-xs">
            <span className="font-semibold text-stone-800">Ringkasan 17 Indikator Utama (Skala 0–100)</span>
            <span className="font-mono text-stone-500 tabular-nums">
              {countByStatus.baik} Baik · {countByStatus.sedang} Sedang · {countByStatus.kurang} Kurang
            </span>
          </div>
          <div className="divide-y divide-stone-100 max-h-[385px] overflow-y-auto">
            {mainIndicators.map((item) => {
              const lvl = getStatusLevel(item.capaian);
              const styles = getStatusStyles(lvl);
              const delta = parseDelta(item.perubahan);
              return (
                <div
                  key={item.no}
                  className="grid grid-cols-12 items-center gap-2 px-4 py-1.5 text-xs hover:bg-stone-50/70"
                >
                  <div className="col-span-1 font-mono text-stone-500 tabular-nums">{item.no}</div>
                  <div className="col-span-5 font-medium text-stone-800 truncate">{item.nama}</div>
                  <div className="col-span-2 text-right font-mono font-semibold text-stone-900 tabular-nums">
                    {item.skor2026}
                  </div>
                  <div className="col-span-2 text-right font-mono text-[11px] tabular-nums">
                    <span
                      className={
                        delta.direction === 'up'
                          ? 'text-emerald-700'
                          : delta.direction === 'down'
                          ? 'text-rose-700'
                          : 'text-stone-400'
                      }
                    >
                      {delta.label}
                    </span>
                  </div>
                  <div className={`col-span-2 text-right font-semibold text-[11px] ${styles.text}`}>
                    {getStatusLabel(item.capaian)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Diverging Delta Chart & Key Insight */}
        <div className="lg:col-span-5 space-y-5">
          <div className="border border-stone-200 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-stone-900 mb-1">
              Perubahan Skor Terbesar (2025 → 2026)
            </h3>
            <p className="text-[11px] text-stone-500 mb-3">
              Perbandingan selisih poin indikator yang sebanding antar tahun
            </p>
            <DivergingDeltaChart items={deltaHighlights} />
          </div>

          <div className="rounded-lg bg-stone-50 border border-stone-200 p-4 space-y-2">
            <h4 className="text-xs font-semibold text-stone-900">Catatan Pembacaan Cepat</h4>
            <p className="text-xs leading-relaxed text-stone-600">
              Peningkatan drastis terjadi pada tata kelola fisik & anggaran (E.2 <span className="font-mono font-semibold text-emerald-700">+48,79</span> dan E.7 <span className="font-mono font-semibold text-emerald-700">+47,50</span>), sementara kualitas hasil belajar dan iklim sosial mengalami koreksi sehingga menjadi fokus utama PBD 2026.
            </p>
            <p className="text-[11px] text-stone-500">
              Catatan: D.19 (Tujuh KAIH) menggunakan skala 1–10 (skor 5,63 Sedang), sedangkan C.3, C.4, dan E.6 datanya belum tersedia.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide03LiterasiNumerasi: React.FC<{ totalSlides: number }> = ({ totalSlides }) => {
  const litSubCodes = ['A.1.1', 'A.1.2', 'A.1.3', 'A.1.4', 'A.1.5'];
  const numSubCodes = ['A.2.1', 'A.2.2', 'A.2.3', 'A.2.4', 'A.2.5', 'A.2.6', 'A.2.7'];

  const litSubs = litSubCodes
    .map((c) => findLaporanByNo(LAPORAN_RAPOR, c))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const numSubs = numSubCodes
    .map((c) => findLaporanByNo(LAPORAN_RAPOR, c))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const lit2025 = [
    { label: 'Di atas', value: 24.44, color: '#1E3A8A', textColor: 'text-white' },
    { label: 'Mencapai', value: 64.44, color: '#15803D', textColor: 'text-white' },
    { label: 'Di bawah', value: 11.11, color: '#D97706', textColor: 'text-white' },
    { label: 'Jauh di bawah', value: 0.0, color: '#BE123C', textColor: 'text-white' },
  ];
  const lit2026 = [
    { label: 'Di atas', value: 24.44, color: '#1E3A8A', textColor: 'text-white' },
    { label: 'Mencapai', value: 46.67, color: '#15803D', textColor: 'text-white' },
    { label: 'Di bawah', value: 20.0, color: '#D97706', textColor: 'text-white' },
    { label: 'Jauh di bawah', value: 8.89, color: '#BE123C', textColor: 'text-white' },
  ];

  const num2025 = [
    { label: 'Di atas', value: 35.56, color: '#1E3A8A', textColor: 'text-white' },
    { label: 'Mencapai', value: 51.11, color: '#15803D', textColor: 'text-white' },
    { label: 'Di bawah', value: 8.89, color: '#D97706', textColor: 'text-white' },
    { label: 'Jauh di bawah', value: 4.44, color: '#BE123C', textColor: 'text-white' },
  ];
  const num2026 = [
    { label: 'Di atas', value: 28.89, color: '#1E3A8A', textColor: 'text-white' },
    { label: 'Mencapai', value: 40.0, color: '#15803D', textColor: 'text-white' },
    { label: 'Di bawah', value: 24.44, color: '#D97706', textColor: 'text-white' },
    { label: 'Jauh di bawah', value: 6.67, color: '#BE123C', textColor: 'text-white' },
  ];

  return (
    <SlideFrame
      slideNumber={3}
      totalSlides={totalSlides}
      sectionKicker="Bagian 01 · Laporan Rapor Pendidikan"
      title="Mutu Hasil Belajar: Kemampuan Literasi (A.1) & Numerasi (A.2)"
      subtitle="Proporsi murid mencapai kompetensi minimum pada Literasi (71,11%) dan Numerasi (68,89%) sama-sama turun 17,78 poin persentase dari 2025. Titik terlemah berada pada Teks Informasi dan Domain Geometri."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Literasi Column */}
        <div className="border border-stone-200 rounded-lg p-5 space-y-4">
          <div className="flex items-baseline justify-between border-b border-stone-200 pb-3">
            <div>
              <span className="font-mono text-xs text-stone-500">A.1 · Asesmen Nasional 2026</span>
              <h3 className="text-lg font-bold text-stone-900">Kemampuan Literasi</h3>
            </div>
            <div className="text-right">
              <div className="font-mono text-2xl font-bold text-stone-900 tabular-nums">71,11%</div>
              <div className="text-xs font-medium text-amber-800">Sedang · Turun 17,78%</div>
            </div>
          </div>

          <ProportionStackedComparison
            title="Distribusi Proporsi Kompetensi Murid"
            year2025={lit2025}
            year2026={lit2026}
          />

          <div className="pt-2 border-t border-stone-100">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-stone-800">Subindikator Rerata Skor (Rerata: 67,61)</span>
              <span className="text-[11px] text-stone-500">Garis hitam = skor 2025</span>
            </div>
            <div className="divide-y divide-stone-100">
              {litSubs.map((s) => {
                const n26 = parseIndoNumber(s.skor2026) || 0;
                const n25 = parseIndoNumber(s.skor2025);
                const d = parseDelta(s.perubahan);
                const isWeak = s.no === 'A.1.1' || s.no === 'A.1.4';
                return (
                  <HorizontalScoreBar
                    key={s.no}
                    code={s.no}
                    label={s.nama.replace('Kompetensi ', '')}
                    score2026={n26}
                    score2026Display={s.skor2026}
                    score2025={n25}
                    status={isWeak ? 'sedang' : 'baik'}
                    statusText={isWeak ? 'Perlu Penguatan' : 'Lebih Kuat'}
                    deltaText={d.label}
                    deltaDirection={d.direction}
                    compact
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Numerasi Column */}
        <div className="border border-stone-200 rounded-lg p-5 space-y-4">
          <div className="flex items-baseline justify-between border-b border-stone-200 pb-3">
            <div>
              <span className="font-mono text-xs text-stone-500">A.2 · Asesmen Nasional 2026</span>
              <h3 className="text-lg font-bold text-stone-900">Kemampuan Numerasi</h3>
            </div>
            <div className="text-right">
              <div className="font-mono text-2xl font-bold text-stone-900 tabular-nums">68,89%</div>
              <div className="text-xs font-medium text-amber-800">Sedang · Turun 17,78%</div>
            </div>
          </div>

          <ProportionStackedComparison
            title="Distribusi Proporsi Kompetensi Murid"
            year2025={num2025}
            year2026={num2026}
          />

          <div className="pt-2 border-t border-stone-100">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-stone-800">Subindikator Rerata Skor (Rerata: 60,74)</span>
              <span className="text-[11px] text-stone-500">Garis hitam = skor 2025</span>
            </div>
            <div className="divide-y divide-stone-100">
              {numSubs.map((s) => {
                const n26 = parseIndoNumber(s.skor2026) || 0;
                const n25 = parseIndoNumber(s.skor2025);
                const d = parseDelta(s.perubahan);
                const isWeak = s.no === 'A.2.3' || s.no === 'A.2.2' || s.no === 'A.2.6';
                return (
                  <HorizontalScoreBar
                    key={s.no}
                    code={s.no}
                    label={s.nama.replace('Kompetensi pada Domain ', '').replace('Kompetensi ', '')}
                    score2026={n26}
                    score2026Display={s.skor2026}
                    score2025={n25}
                    status={s.no === 'A.2.3' ? 'kurang' : isWeak ? 'sedang' : 'baik'}
                    statusText={s.no === 'A.2.3' ? 'Terendah' : isWeak ? 'Perlu Penguatan' : 'Stabil/Naik'}
                    deltaText={d.label}
                    deltaDirection={d.direction}
                    compact
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide04KarakterDanKAIH: React.FC<{ totalSlides: number }> = ({ totalSlides }) => {
  const karCodes = ['A.3.7', 'A.3.8', 'A.3.9', 'A.3.10', 'A.3.11', 'A.3.12', 'A.3.13', 'A.3.14'];
  const kaihCodes = ['D.19.1', 'D.19.2', 'D.19.3', 'D.19.4', 'D.19.5', 'D.19.6', 'D.19.7'];

  const karItems = karCodes
    .map((c) => findLaporanByNo(LAPORAN_RAPOR, c))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const kaihItems = kaihCodes
    .map((c) => findLaporanByNo(LAPORAN_RAPOR, c))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <SlideFrame
      slideNumber={4}
      totalSlides={totalSlides}
      sectionKicker="Bagian 01 · Laporan Rapor Pendidikan"
      title="Profil Karakter Murid (A.3) & Tujuh Kebiasaan Anak Indonesia Hebat (D.19)"
      subtitle="Karakter murid secara umum berada pada kategori Baik (53,06; peringkat atas Kab/Kota 1-20%), namun subdimensi Komunikasi (51,39) serta kebiasaan Bermasyarakat (4,67) memerlukan pembiasaan lebih konsisten."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* A.3 Karakter */}
        <div className="lg:col-span-6 border border-stone-200 rounded-lg p-5">
          <div className="flex items-baseline justify-between border-b border-stone-200 pb-3 mb-3">
            <div>
              <span className="font-mono text-xs text-stone-500">A.3 · Survei Karakter 2026</span>
              <h3 className="text-base font-bold text-stone-900">8 Dimensi Karakter Murid</h3>
            </div>
            <div className="text-right">
              <div className="font-mono text-xl font-bold text-stone-900 tabular-nums">53,06</div>
              <div className="text-xs font-medium text-emerald-800">Baik · Top 20% Kab/Kota</div>
            </div>
          </div>

          <div className="divide-y divide-stone-100">
            {karItems.map((item) => {
              const lvl = getStatusLevel(item.capaian);
              const n26 = parseIndoNumber(item.skor2026) || 0;
              return (
                <HorizontalScoreBar
                  key={item.no}
                  code={item.no}
                  label={item.nama.replace(' terhadap Tuhan Yang Maha Esa', ' & Ketakwaan')}
                  score2026={n26}
                  score2026Display={item.skor2026}
                  status={lvl}
                  statusText={getStatusLabel(item.capaian)}
                  compact
                />
              );
            })}
          </div>
          <p className="mt-3 pt-2 border-t border-stone-100 text-[11px] text-stone-500">
            Kekuatan utama: Keimanan (55,01) & Kemandirian (53,09). Fokus penguatan prioritas: Komunikasi (51,39) & Kesehatan (51,86).
          </p>
        </div>

        {/* D.19 Tujuh Kebiasaan */}
        <div className="lg:col-span-6 border border-stone-200 rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between border-b border-stone-200 pb-3 mb-3">
              <div>
                <span className="font-mono text-xs text-stone-500">D.19 · Skala Persepsi 1–10</span>
                <h3 className="text-base font-bold text-stone-900">7 Kebiasaan Anak Indonesia Hebat</h3>
              </div>
              <div className="text-right">
                <div className="font-mono text-xl font-bold text-stone-900 tabular-nums">5,63</div>
                <div className="text-xs font-medium text-amber-800">Sedang · Top 20% Nasional</div>
              </div>
            </div>

            <div className="divide-y divide-stone-100">
              {kaihItems.map((item) => {
                const lvl = getStatusLevel(item.capaian);
                const n26 = parseIndoNumber(item.skor2026) || 0;
                return (
                  <HorizontalScoreBar
                    key={item.no}
                    code={item.no}
                    label={item.nama}
                    score2026={n26}
                    score2026Display={`${item.skor2026} / 10`}
                    status={lvl}
                    statusText={getStatusLabel(item.capaian)}
                    maxScale={10}
                    compact
                  />
                );
              })}
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-rose-50/70 border border-rose-200 p-3.5">
            <div className="flex items-center justify-between text-xs font-semibold text-rose-900">
              <span>Perhatian Khusus: D.19.6 Bermasyarakat</span>
              <span className="font-mono tabular-nums">4,67 (Kurang)</span>
            </div>
            <p className="mt-1 text-xs text-rose-800 leading-relaxed">
              Murid perlu ruang kontribusi sosial yang lebih terstruktur (aksi sosial OSIS, gotong royong lingkungan, dan kegiatan kemasyarakatan bersama orang tua).
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide05PembelajaranDanIklim: React.FC<{ totalSlides: number }> = ({ totalSlides }) => {
  const d1 = findLaporanByNo(LAPORAN_RAPOR, 'D.1');
  const d2 = findLaporanByNo(LAPORAN_RAPOR, 'D.2');
  const d3 = findLaporanByNo(LAPORAN_RAPOR, 'D.3');
  const d4 = findLaporanByNo(LAPORAN_RAPOR, 'D.4');
  const d6 = findLaporanByNo(LAPORAN_RAPOR, 'D.6');
  const d8 = findLaporanByNo(LAPORAN_RAPOR, 'D.8');
  const d10 = findLaporanByNo(LAPORAN_RAPOR, 'D.10');
  const d18 = findLaporanByNo(LAPORAN_RAPOR, 'D.18');

  const pedagogySub = [
    findLaporanByNo(LAPORAN_RAPOR, 'D.1.1'),
    findLaporanByNo(LAPORAN_RAPOR, 'D.1.2'),
    findLaporanByNo(LAPORAN_RAPOR, 'D.1.3'),
    findLaporanByNo(LAPORAN_RAPOR, 'D.1.4'),
    findLaporanByNo(LAPORAN_RAPOR, 'D.1.5'),
    findLaporanByNo(LAPORAN_RAPOR, 'D.1.6'),
  ].filter((x): x is NonNullable<typeof x> => Boolean(x));

  const climateCards = [
    { item: d4, note: 'Perlu perhatian: Keamanan kekerasan seksual 50% (Sedang) & hukuman fisik 66,67% (Sedang)' },
    { item: d8, note: 'Toleransi agama & budaya 61,10 (Baik), Komitmen kebangsaan 69,88 (Sedang)' },
    { item: d10, note: 'Sikap terhadap disabilitas 62,98 (Baik), namun Layanan Disabilitas 59,63 (Kurang)' },
    { item: d18, note: 'Manajemen bencana 74,13 (Baik), namun Sarpras keselamatan turun 30,14 poin & risiko bencana 58,63' },
  ];

  return (
    <SlideFrame
      slideNumber={5}
      totalSlides={totalSlides}
      sectionKicker="Bagian 01 · Laporan Rapor Pendidikan"
      title="Kualitas Pembelajaran, Kepemimpinan & Iklim Satuan Pendidikan (Dimensi D)"
      subtitle="Fondasi pembelajaran (D.1, D.2, D.3) berpredikat Baik secara agregat, tetapi Manajemen Kelas, Bahasa Daerah, dan terutama Iklim Kesetaraan Gender (52,26 · Kurang) memerlukan intervensi segera."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: D.1 + D.2 + D.3 */}
        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {[d1, d2, d3].map((d) =>
              d ? (
                <div key={d.no} className="border border-stone-200 rounded-lg p-3">
                  <div className="flex items-center justify-between text-[11px] text-stone-500 font-mono">
                    <span>{d.no}</span>
                    <span className="font-sans font-semibold text-emerald-800">{getStatusLabel(d.capaian)}</span>
                  </div>
                  <div className="mt-1 font-mono text-xl font-bold text-stone-900 tabular-nums">
                    {d.skor2026}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-stone-700 leading-snug">{d.nama}</div>
                </div>
              ) : null
            )}
          </div>

          <div className="border border-stone-200 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-stone-900 mb-2">
              Rincian Subindikator Kualitas Pembelajaran (D.1)
            </h3>
            <div className="divide-y divide-stone-100">
              {pedagogySub.map((s) => {
                const lvl = getStatusLevel(s.capaian);
                const d = parseDelta(s.perubahan);
                return (
                  <HorizontalScoreBar
                    key={s.no}
                    code={s.no}
                    label={s.nama
                      .replace(' dalam Pembelajaran', '')
                      .replace(' untuk Perbaikan Pembelajaran', '')
                      .replace(' dengan Standar Isi', '')}
                    score2026={parseIndoNumber(s.skor2026) || 0}
                    score2026Display={s.skor2026}
                    score2025={parseIndoNumber(s.skor2025)}
                    status={lvl}
                    statusText={getStatusLabel(s.capaian)}
                    deltaText={d.label}
                    deltaDirection={d.direction}
                    compact
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Iklim Sekolah + Alert D.6 */}
        <div className="lg:col-span-6 space-y-4">
          {d6 && (
            <div className="rounded-lg border border-rose-300 bg-rose-50/80 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-mono text-xs text-rose-700">D.6 · Peringkat Menengah Bawah Nasional</span>
                  <h3 className="text-base font-bold text-rose-950">Iklim Kesetaraan Gender</h3>
                </div>
                <div className="text-right">
                  <span className="font-mono text-2xl font-bold text-rose-900 tabular-nums">{d6.skor2026}</span>
                  <div className="text-xs font-semibold text-rose-800">
                    Kurang · Turun 29,90 (dari 82,16)
                  </div>
                </div>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-3 pt-2 border-t border-rose-200/80 text-xs text-rose-900">
                <div>
                  <span className="font-mono font-semibold">D.6.1 Pemahaman & Sikap:</span>{' '}
                  <span className="font-mono font-bold tabular-nums">46,42</span> (Turun 26,92)
                </div>
                <div>
                  <span className="font-mono font-semibold">D.6.2 Perilaku Warga:</span>{' '}
                  <span className="font-mono font-bold tabular-nums">55,41</span> (Turun 31,50)
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {climateCards.map(({ item, note }) => {
              if (!item) return null;
              const lvl = getStatusLevel(item.capaian);
              const styles = getStatusStyles(lvl);
              const delta = parseDelta(item.perubahan);
              return (
                <div key={item.no} className="border border-stone-200 rounded-lg p-3.5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-stone-500">{item.no}</span>
                      <span className={`font-semibold ${styles.text}`}>{getStatusLabel(item.capaian)}</span>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between gap-2">
                      <h4 className="text-sm font-bold text-stone-900 leading-snug">{item.nama.replace(' Satuan Pendidikan', '')}</h4>
                      <span className="font-mono text-lg font-bold text-stone-900 tabular-nums shrink-0">{item.skor2026}</span>
                    </div>
                    <div className="text-[11px] font-mono text-rose-700 mt-0.5 tabular-nums">
                      {delta.label} vs 2025
                    </div>
                  </div>
                  <p className="mt-2 pt-2 border-t border-stone-100 text-[11px] leading-relaxed text-stone-600">
                    {note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide06TataKelolaDanSarpras: React.FC<{ totalSlides: number }> = ({ totalSlides }) => {
  const highlights = [
    { no: 'E.2', label: 'Pemanfaatan Sumber Daya untuk Mutu', val: '89,59%', delta: '+48,79', status: 'Baik' },
    { no: 'E.3.2', label: 'Ketepatan Pelaporan SDS / BOS', val: '100', delta: 'Tetap 100', status: 'Baik' },
    { no: 'E.7', label: 'Indeks Fasilitas Satuan Pendidikan', val: '86,39', delta: '+47,50', status: 'Baik' },
    { no: 'E.8', label: 'Kesesuaian Penyelenggaraan Rombel', val: '100', delta: 'Sesuai SNP', status: 'Baik' },
  ];

  const attentionRows = [
    {
      no: 'E.2.1',
      indikator: 'Proporsi Pembelanjaan Mutu GTK',
      skor: '1,10%',
      status: 'Kurang',
      catatan: 'Belanja peningkatan mutu guru & tendik baru 1,10% dari total BOS (mayoritas 88,50% di non-personil).',
    },
    {
      no: 'E.5.5',
      indikator: 'Program & Kebijakan Kesetaraan Gender',
      skor: '45,42',
      status: 'Kurang',
      catatan: 'Turun 35,37 poin dari 80,79 (2025). Peringkat bawah nasional (81–100%).',
    },
    {
      no: 'E.7.6',
      indikator: 'Indeks Kelayakan Ruang Satdik',
      skor: '44,44',
      status: 'Kurang',
      catatan: 'Kelengkapan ruang sudah 100, namun kelayakan fisik ruang baru 44,44 (naik dari 11,11).',
    },
    {
      no: 'E.1.2',
      indikator: 'Partisipasi Murid dalam Pengelolaan',
      skor: '64,69',
      status: 'Sedang',
      catatan: 'Turun 19,87 poin dari 84,56. Pelibatan murid dalam perencanaan kegiatan perlu ditingkatkan.',
    },
  ];

  const missingData = [
    { no: 'C.3', nama: 'Pengalaman Pelatihan PTK', ket: 'Satdik tidak menjawab pertanyaan indikator ini' },
    { no: 'C.4', nama: 'Kompetensi Pendidik (C.4.1–C.4.4)', ket: 'Data Belum Tersedia pada Asesmen Nasional 2026' },
    { no: 'E.6', nama: 'Ketersediaan Buku Pendidikan (Teks & Nonteks)', ket: 'Satdik tidak mengisi pendataan buku di Dapodik' },
  ];

  return (
    <SlideFrame
      slideNumber={6}
      totalSlides={totalSlides}
      sectionKicker="Bagian 01 · Laporan Rapor Pendidikan"
      title="Tata Kelola Anggaran, Sarpras, Partisipasi (Dimensi E) & Catatan Data (C)"
      subtitle="Pengelolaan anggaran BOS dan ketersediaan fasilitas meningkat sangat signifikan, namun alokasi pengembangan kompetensi GTK (1,10%), kelayakan ruang, dan kelengkapan isian Dapodik/Sulingjar perlu pembenahan."
    >
      <div className="space-y-5">
        {/* Top 4 achievements */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {highlights.map((h) => (
            <div key={h.no} className="border border-stone-200 rounded-lg p-4 bg-stone-50/50">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-stone-500">{h.no}</span>
                <span className="font-semibold text-emerald-800">{h.status}</span>
              </div>
              <div className="mt-1.5 font-mono text-2xl font-bold text-stone-900 tabular-nums">{h.val}</div>
              <div className="mt-0.5 text-xs font-medium text-stone-700">{h.label}</div>
              <div className="mt-1.5 text-[11px] font-mono text-emerald-700 tabular-nums">{h.delta}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Attention table */}
          <div className="lg:col-span-7 border border-stone-200 rounded-lg overflow-hidden">
            <div className="px-4 py-2.5 bg-stone-50 border-b border-stone-200 text-xs font-semibold text-stone-900">
              Area Perhatian pada Tata Kelola & Kebijakan Sekolah
            </div>
            <div className="divide-y divide-stone-100">
              {attentionRows.map((row) => (
                <div key={row.no} className="px-4 py-3 text-xs">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-stone-500">{row.no}</span>
                      <span className="font-semibold text-stone-900">{row.indikator}</span>
                    </div>
                    <div className="flex items-baseline gap-2 shrink-0">
                      <span className="font-mono font-bold text-stone-900 tabular-nums">{row.skor}</span>
                      <span
                        className={`font-semibold ${
                          row.status === 'Kurang' ? 'text-rose-800' : 'text-amber-800'
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                  </div>
                  <p className="mt-1 text-[11px] text-stone-600 leading-relaxed">{row.catatan}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Missing data note */}
          <div className="lg:col-span-5 border border-stone-200 rounded-lg p-4 flex flex-col justify-between bg-stone-50/60">
            <div>
              <h3 className="text-xs font-semibold text-stone-900">
                Indikator dengan Status Data Belum Tersedia
              </h3>
              <p className="mt-1 text-[11px] text-stone-600 leading-relaxed">
                Tiga kelompok indikator penting tidak memiliki skor pada Rapor Pendidikan 2026 dan perlu dipastikan kelengkapan pelaporannya untuk siklus berikutnya:
              </p>
              <div className="mt-3 divide-y divide-stone-200/80 border-t border-stone-200">
                {missingData.map((m) => (
                  <div key={m.no} className="py-2.5 text-xs">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono font-semibold text-stone-700">{m.no}</span>
                      <span className="font-semibold text-stone-900">{m.nama}</span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-stone-600">{m.ket}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-stone-200 text-[11px] text-stone-700">
              <span className="font-semibold">Implikasi:</span> Ketersediaan buku teks/nonteks (E.6) muncul sebagai salah satu akar masalah pada Rekomendasi Keseluruhan Literasi (A.1).
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};
