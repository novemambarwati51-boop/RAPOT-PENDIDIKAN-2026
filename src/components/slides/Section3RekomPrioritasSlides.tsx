import React, { useState } from 'react';
import { SlideFrame } from '../SlideFrame';
import { REKOM_PRIORITAS } from '../../data/raporData';
import { getStatusLabel, getStatusLevel, getStatusStyles } from '../../utils/raporHelpers';
import { ExternalLink } from 'lucide-react';

export const Slide09MatriksPrioritas: React.FC<{ totalSlides: number }> = ({ totalSlides }) => {
  return (
    <SlideFrame
      slideNumber={9}
      totalSlides={totalSlides}
      sectionKicker="Bagian 03 · Rekomendasi Prioritas"
      title="Matriks 12 Rekomendasi Prioritas Utama PBD Tahun 2026"
      subtitle="Berdasarkan capaian indikator terendah dan dampak paling besar bagi peserta didik, Kemendikdasmen menetapkan 2 akar masalah utama untuk setiap dari 6 indikator prioritas untuk langsung masuk ke RKJP."
    >
      <div className="border border-stone-200 rounded-lg overflow-hidden">
        <div className="grid grid-cols-12 gap-2 px-4 py-2.5 bg-stone-50 border-b border-stone-200 text-[11px] font-semibold text-stone-700">
          <div className="col-span-1 font-mono">No</div>
          <div className="col-span-3">Indikator Prioritas (Identifikasi)</div>
          <div className="col-span-2 text-right">Skor & Status</div>
          <div className="col-span-3">Akar Masalah Level 1</div>
          <div className="col-span-3">Akar Masalah Level 2 (Fokus Utama)</div>
        </div>
        <div className="divide-y divide-stone-100">
          {REKOM_PRIORITAS.map((item) => {
            const lvl = getStatusLevel(item.capaian);
            const styles = getStatusStyles(lvl);
            return (
              <div
                key={item.no}
                className="grid grid-cols-12 gap-2 px-4 py-2 text-xs items-center hover:bg-stone-50/70"
              >
                <div className="col-span-1 font-mono font-semibold text-[#1E3A8A] tabular-nums">
                  #{String(item.no).padStart(2, '0')}
                </div>
                <div className="col-span-3 font-semibold text-stone-900">{item.identifikasi}</div>
                <div className="col-span-2 text-right">
                  <span className="font-mono font-bold text-stone-900 tabular-nums">{item.skor}</span>
                  <span className="mx-1 text-stone-300">·</span>
                  <span className={`text-[11px] font-semibold ${styles.text}`}>
                    {getStatusLabel(item.capaian)}
                  </span>
                </div>
                <div className="col-span-3 text-stone-600">{item.akarMasalah1}</div>
                <div className="col-span-3 font-medium text-stone-900">{item.akarMasalah2}</div>
              </div>
            );
          })}
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide10PrioritasAkademik: React.FC<{ totalSlides: number }> = ({ totalSlides }) => {
  const academicIds = [1, 2, 3, 4, 9, 10];
  const items = REKOM_PRIORITAS.filter((i) => academicIds.includes(i.no));
  const [selectedNo, setSelectedNo] = useState<number>(1);
  const active = items.find((i) => i.no === selectedNo) || items[0];

  const conciseActions = [
    {
      no: 1,
      fokus: 'Numerasi → Domain Geometri (58,81)',
      aksi: 'Gunakan pengamatan objek sekitar, alat peraga konkret, dan aktivitas pengukuran di kelas.',
      arkas: 'Penguatan numerasi guru, penyediaan media pembelajaran, pembelajaran mendalam.',
    },
    {
      no: 2,
      fokus: 'Numerasi → Teks Informasi (64,79)',
      aksi: 'Integrasikan soal cerita numerasi berbasis infografis, tabel, data, dan artikel kontekstual.',
      arkas: 'Pengembangan literasi-numerasi, pemberdayaan perpustakaan.',
    },
    {
      no: 3,
      fokus: 'Literasi → Teks Informasi (64,79)',
      aksi: 'Latih strategi membaca, menelaah, dan mengevaluasi teks non-fiksi + optimalkan buku nonteks.',
      arkas: 'Pengadaan buku nonteks/referensi/pengayaan, penguatan literasi guru.',
    },
    {
      no: 4,
      fokus: 'Literasi → Belajar tentang Pembelajaran (65,79)',
      aksi: 'Rutin melaksanakan diskusi kelompok belajar (Kombel) strategi pemahaman teks & berpikir kritis.',
      arkas: 'Pelaksanaan kelompok belajar di satdik, pelatihan pembelajaran mendalam.',
    },
    {
      no: 9,
      fokus: 'Kualitas Pembelajaran → Bahasa Daerah (58,40)',
      aksi: 'Petakan & integrasikan muatan bahasa daerah dalam pembelajaran dan pembiasaan harian.',
      arkas: 'Penyusunan kurikulum, pengembangan konten/media pembelajaran, lomba.',
    },
    {
      no: 10,
      fokus: 'Kualitas Pembelajaran → Belajar tentang Pembelajaran',
      aksi: 'Jadwalkan Kombel mingguan (1 jam/pekan) + observasi sejawat uji coba strategi ajar baru.',
      arkas: 'Kegiatan kelompok belajar, pelatihan peningkatan kompetensi pedagogik.',
    },
  ];

  return (
    <SlideFrame
      slideNumber={10}
      totalSlides={totalSlides}
      sectionKicker="Bagian 03 · Rekomendasi Prioritas"
      title="Rencana Aksi Prioritas: Penguatan Akademik & Pembelajaran (#1–#4, #9–#10)"
      subtitle="Fokus pembenahan langsung pada akar masalah Literasi, Numerasi, dan Kualitas Pembelajaran beserta padanan kegiatan ARKAS."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 space-y-2.5">
          {conciseActions.map((act) => {
            const isSel = act.no === active.no;
            return (
              <button
                key={act.no}
                onClick={() => setSelectedNo(act.no)}
                className={`w-full text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                  isSel
                    ? 'border-[#1E3A8A] bg-[#1E3A8A]/[0.04]'
                    : 'border-stone-200 hover:bg-stone-50'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-bold text-stone-900">
                    <span className="font-mono text-[#1E3A8A] mr-1.5">#{String(act.no).padStart(2, '0')}</span>
                    {act.fokus}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-stone-600 leading-relaxed">{act.aksi}</p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-6 border border-stone-200 rounded-lg p-5 bg-stone-50/40 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-2 border-b border-stone-200 pb-2.5">
              <div>
                <div className="text-[11px] font-mono text-stone-500">
                  Prioritas #{String(active.no).padStart(2, '0')} · {active.identifikasi} ({active.skor})
                </div>
                <h3 className="text-base font-bold text-stone-900 mt-0.5">{active.akarMasalah2}</h3>
              </div>
              {active.tautan && (
                <a
                  href={active.tautan}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] hover:underline shrink-0"
                >
                  <span>Modul</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <div>
              <div className="text-xs font-semibold text-stone-800">Inspirasi Kegiatan Benahi Resmi</div>
              <p className="mt-1 text-xs text-stone-700 leading-relaxed whitespace-pre-line max-h-[205px] overflow-y-auto pr-1">
                {active.inspirasiBenahi}
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-stone-200">
            <div className="text-xs font-semibold text-stone-800">Padanan Kegiatan ARKAS</div>
            <p className="mt-1 font-mono text-[11px] text-stone-700 whitespace-pre-line leading-relaxed">
              {active.kegiatanArkas}
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide11PrioritasIklimKarakter: React.FC<{ totalSlides: number }> = ({ totalSlides }) => {
  const socialIds = [5, 6, 7, 8, 11, 12];
  const items = REKOM_PRIORITAS.filter((i) => socialIds.includes(i.no));
  const [selectedNo, setSelectedNo] = useState<number>(6);
  const active = items.find((i) => i.no === selectedNo) || items[0];

  const conciseActions = [
    {
      no: 5,
      fokus: 'Iklim Kebinekaan → Toleransi Agama & Budaya (61,10)',
      aksi: 'Integrasikan nilai toleransi dalam projek intrakurikuler/kokurikuler dan kebijakan anti-diskriminasi.',
    },
    {
      no: 6,
      fokus: 'Iklim Kebinekaan → Kebijakan Kesetaraan Gender (45,42 · Kurang)',
      aksi: 'Susun kebijakan dan sosialisasi kesetaraan hak & kesempatan laki-laki dan perempuan di sekolah.',
    },
    {
      no: 7,
      fokus: 'Karakter → Komunikasi Murid (51,39 · Sedang)',
      aksi: 'Biasakan forum dialog murid, diskusi buku, bercerita, dan presentasi santun di kelas.',
    },
    {
      no: 8,
      fokus: 'Karakter → Belajar tentang Pembelajaran (Penguatan Karakter)',
      aksi: 'Pelatihan & Kombel guru tentang strategi diskusi dilema moral dan pembiasaan karakter positif.',
    },
    {
      no: 11,
      fokus: 'Iklim Keamanan → Keamanan Kekerasan Seksual (50% · Sedang)',
      aksi: 'Edukasi batasan diri murid, kanal pelaporan aman & rahasia, serta penguatan Tim Pencegahan (TPPK / Roots).',
    },
    {
      no: 12,
      fokus: 'Iklim Keamanan → Risiko Bencana SPAB (58,63 · Sedang)',
      aksi: 'Pemetaan risiko bencana bersama murid, pemasangan rambu jalur evakuasi & poster keselamatan.',
    },
  ];

  return (
    <SlideFrame
      slideNumber={11}
      totalSlides={totalSlides}
      sectionKicker="Bagian 03 · Rekomendasi Prioritas"
      title="Rencana Aksi Prioritas: Karakter, Kebinekaan & Keamanan (#5–#8, #11–#12)"
      subtitle="Menangani indikator paling rentan pada aspek non-akademik: Kesetaraan Gender (45,42), Keamanan dari Kekerasan Seksual (50%), Komunikasi Murid, serta Kesiapsiagaan Bencana."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 space-y-2.5">
          {conciseActions.map((act) => {
            const isSel = act.no === active.no;
            return (
              <button
                key={act.no}
                onClick={() => setSelectedNo(act.no)}
                className={`w-full text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                  isSel
                    ? 'border-[#1E3A8A] bg-[#1E3A8A]/[0.04]'
                    : 'border-stone-200 hover:bg-stone-50'
                }`}
              >
                <div className="text-xs font-bold text-stone-900">
                  <span className="font-mono text-[#1E3A8A] mr-1.5">#{String(act.no).padStart(2, '0')}</span>
                  {act.fokus}
                </div>
                <p className="mt-1 text-[11px] text-stone-600 leading-relaxed">{act.aksi}</p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-6 border border-stone-200 rounded-lg p-5 bg-stone-50/40 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-2 border-b border-stone-200 pb-2.5">
              <div>
                <div className="text-[11px] font-mono text-stone-500">
                  Prioritas #{String(active.no).padStart(2, '0')} · {active.identifikasi} ({active.skor})
                </div>
                <h3 className="text-base font-bold text-stone-900 mt-0.5">{active.akarMasalah2}</h3>
              </div>
              {active.tautan && (
                <a
                  href={active.tautan}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] hover:underline shrink-0"
                >
                  <span>Modul</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <div>
              <div className="text-xs font-semibold text-stone-800">Inspirasi Kegiatan Benahi Resmi</div>
              <p className="mt-1 text-xs text-stone-700 leading-relaxed whitespace-pre-line max-h-[205px] overflow-y-auto pr-1">
                {active.inspirasiBenahi}
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-stone-200">
            <div className="text-xs font-semibold text-stone-800">Padanan Kegiatan ARKAS</div>
            <p className="mt-1 font-mono text-[11px] text-stone-700 whitespace-pre-line leading-relaxed">
              {active.kegiatanArkas}
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide12TindakLanjutRKJP: React.FC<{ totalSlides: number }> = ({ totalSlides }) => {
  const nonBudget = [
    'Menetapkan jadwal rutin Komunitas Belajar (Kombel) 1 jam/pekan untuk refleksi pembelajaran literasi, numerasi, dan karakter.',
    'Menyusun tata tertib & SOP pencegahan kekerasan seksual, disiplin positif (anti-hukuman fisik), dan kesetaraan gender.',
    'Mengintegrasikan teks informasi dan konteks geometri lingkungan sekitar ke dalam modul ajar & asesmen harian guru.',
    'Mengaktifkan forum dialog murid, OSIS, dan pembiasaan 7 KAIH (khususnya dimensi Bermasyarakat).',
    'Melengkapi pendataan Dapodik (E.6 Ketersediaan Buku) & partisipasi penuh Sulingjar/Pelatihan PTK (C.3).',
  ];

  const withBudget = [
    {
      kegiatan: 'Peningkatan Kompetensi Guru (Literasi, Numerasi, Inklusivitas, TPPK)',
      catatan: 'Menaikkan porsi belanja mutu GTK dari 1,10% (E.2.1) melalui workshop/narasumber atau bimtek.',
    },
    {
      kegiatan: 'Pengadaan Alat Peraga Geometri & Media Pembelajaran Kontekstual',
      catatan: 'Mendukung perbaikan langsung Domain Geometri (58,81) dan pembelajaran interaktif.',
    },
    {
      kegiatan: 'Pengadaan Buku Nonteks, Referensi & Pemberdayaan Perpustakaan',
      catatan: 'Menjawab kesenjangan membaca Teks Informasi (64,79) dan kelengkapan data E.6.',
    },
    {
      kegiatan: 'Sarana Keselamatan Bencana (SPAB), Rambu Evakuasi & Program Roots',
      catatan: 'Mengatasi penurunan sarana keselamatan bencana (-30,14) dan keamanan murid (D.4.8).',
    },
  ];

  return (
    <SlideFrame
      slideNumber={12}
      totalSlides={totalSlides}
      sectionKicker="Bagian 03 · Tindak Lanjut Perencanaan Berbasis Data"
      title="Peta Langkah Menuju Lembar Kerja RKJP & Rancangan ARKAS"
      subtitle="Sesuai Panduan PBD (Sheet 3 & 4), seluruh kegiatan benahi dari Rekomendasi Prioritas dipilah menjadi aksi non-anggaran dan aksi berbiaya BOS Reguler agar langsung siap diinput ke RKJP dan ARKAS."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Non-Budget Actions */}
        <div className="lg:col-span-6 border border-stone-200 rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-3">
              <h3 className="text-sm font-bold text-stone-900">1. Kegiatan Benahi Tanpa Biaya</h3>
              <span className="font-mono text-xs text-emerald-800 font-semibold">RKJP · Biaya: Tidak</span>
            </div>
            <ol className="space-y-2.5 text-xs text-stone-700 leading-relaxed list-decimal list-inside">
              {nonBudget.map((item, i) => (
                <li key={i} className="pl-1">
                  {item}
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-4 pt-3 border-t border-stone-100 text-[11px] text-stone-500">
            Dapat langsung dijalankan segera pasca rapat dewan guru tanpa menunggu perubahan anggaran.
          </div>
        </div>

        {/* Budget Actions */}
        <div className="lg:col-span-6 border border-stone-200 rounded-lg p-5 bg-stone-50/50 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-3">
              <h3 className="text-sm font-bold text-stone-900">2. Kegiatan Benahi Membutuhkan Anggaran</h3>
              <span className="font-mono text-xs text-[#1E3A8A] font-semibold">RKJP → Rancangan ARKAS</span>
            </div>
            <div className="divide-y divide-stone-200/80">
              {withBudget.map((b, i) => (
                <div key={i} className="py-2.5">
                  <div className="text-xs font-semibold text-stone-900">{b.kegiatan}</div>
                  <div className="mt-0.5 text-[11px] text-stone-600 leading-relaxed">{b.catatan}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-stone-200 text-[11px] text-stone-700">
            <span className="font-semibold">Agenda Rapat Berikutnya:</span> Pengisian baris prioritas pada <span className="font-medium">Sheet 3 (RKJP)</span> dan rincian volume, satuan, bulan & harga pada <span className="font-medium">Sheet 4 (ARKAS)</span> bersama Kepala Sekolah, Bendahara BOS, Guru, dan Komite.
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};
