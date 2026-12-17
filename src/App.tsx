import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Printer,
  FileText,
  X,
} from 'lucide-react';
import { Slide01Cover } from './components/slides/Section0CoverAndOverview';
import {
  Slide02PetaCapaian,
  Slide03LiterasiNumerasi,
  Slide04KarakterDanKAIH,
  Slide05PembelajaranDanIklim,
  Slide06TataKelolaDanSarpras,
} from './components/slides/Section1LaporanSlides';
import {
  Slide07PetaRekomKeseluruhan,
  Slide08ExplorerRekomKeseluruhan,
} from './components/slides/Section2RekomKeseluruhanSlides';
import {
  Slide09MatriksPrioritas,
  Slide10PrioritasAkademik,
  Slide11PrioritasIklimKarakter,
  Slide12TindakLanjutRKJP,
} from './components/slides/Section3RekomPrioritasSlides';

interface SlideMeta {
  index: number;
  section: 'ringkasan' | 'laporan' | 'keseluruhan' | 'prioritas';
  sectionLabel: string;
  title: string;
  talkingPoint: string;
}

const SLIDE_META: SlideMeta[] = [
  {
    index: 0,
    section: 'ringkasan',
    sectionLabel: 'Ringkasan',
    title: 'Sampul & Ringkasan Eksekutif',
    talkingPoint:
      'Buka paparan dengan menyampaikan posisi umum sekolah: karakter dan iklim sekolah sudah Baik, sementara Literasi (71,11%) dan Numerasi (68,89%) berada di kategori Sedang dan menjadi fokus utama PBD 2026.',
  },
  {
    index: 1,
    section: 'laporan',
    sectionLabel: 'Laporan Rapor',
    title: 'Peta Capaian Indikator Utama & Dinamika Skor',
    talkingPoint:
      'Soroti kontras perubahan 2025–2026: lompatan besar pada Pemanfaatan Sumber Daya (+48,79) dan Fasilitas (+47,50), namun perlu kewaspadaan pada penurunan Kesetaraan Gender (-29,90), Literasi (-17,78), dan Numerasi (-17,78).',
  },
  {
    index: 2,
    section: 'laporan',
    sectionLabel: 'Laporan Rapor',
    title: 'Kemampuan Literasi (A.1) & Numerasi (A.2)',
    talkingPoint:
      'Jelaskan bahwa penurunan 17,78% dipicu bergesernya sebagian murid dari level Mencapai ke Di bawah/Jauh di bawah. Titik paling lemah ada pada Teks Informasi (64,79) dan Domain Geometri (58,81).',
  },
  {
    index: 3,
    section: 'laporan',
    sectionLabel: 'Laporan Rapor',
    title: 'Karakter (A.3) & 7 Kebiasaan Anak Indonesia Hebat',
    talkingPoint:
      'Indeks Karakter masuk 20% atas Kab/Kota (53,06), dengan keimanan dan kemandirian tertinggi. Namun dimensi Komunikasi (51,39) serta kebiasaan Bermasyarakat (4,67/10) perlu diperkuat lewat aktivitas kolaboratif.',
  },
  {
    index: 4,
    section: 'laporan',
    sectionLabel: 'Laporan Rapor',
    title: 'Pembelajaran, Kepemimpinan & Iklim Sekolah',
    talkingPoint:
      'Kualitas Pembelajaran (63,81), Refleksi Guru (67,70), dan Kepemimpinan (67,18) sudah Baik. Fokus perbaikan di kelas ada pada Manajemen Kelas (59,71) dan Bahasa Daerah (58,40), sedangkan di iklim sekolah ada pada Kesetaraan Gender (52,26 · Kurang).',
  },
  {
    index: 5,
    section: 'laporan',
    sectionLabel: 'Laporan Rapor',
    title: 'Tata Kelola Anggaran, Sarpras & Catatan Data',
    talkingPoint:
      'Tekankan dua catatan teknis untuk ARKAS & Dapodik: belanja peningkatan mutu GTK masih 1,10% (Kurang), kelayakan fisik ruang 44,44, dan indikator C.3, C.4, serta E.6 berstatus belum tersedia datanya.',
  },
  {
    index: 6,
    section: 'keseluruhan',
    sectionLabel: 'Rekom. Keseluruhan',
    title: 'Peta 120 Rekomendasi Keseluruhan (6 Pilar Fokus)',
    talkingPoint:
      'Masuk ke bagian kedua: seluruh 120 rekomendasi Kemendikdasmen dikelompokkan dalam 6 pilar. Tunjukkan bahwa pembenahan Refleksi Guru (D.2) dan Kepemimpinan Instruksional (D.3) memberi efek berantai pada semua pilar.',
  },
  {
    index: 7,
    section: 'keseluruhan',
    sectionLabel: 'Rekom. Keseluruhan',
    title: 'Penjelajah Interaktif Rekomendasi & Padanan ARKAS',
    talkingPoint:
      'Gunakan slide ini saat diskusi kelompok guru untuk menelusuri rincian akar masalah Level 2, inspirasi kegiatan benahi, tautan modul Rumah Pendidikan, dan nama kegiatan ARKAS yang sesuai.',
  },
  {
    index: 8,
    section: 'prioritas',
    sectionLabel: 'Rekom. Prioritas',
    title: 'Matriks 12 Rekomendasi Prioritas Utama PBD 2026',
    talkingPoint:
      'Masuk ke bagian ketiga: dari 120 rekomendasi, Kemendikdasmen menyaring 12 pasangan prioritas paling mendesak (2 akar masalah untuk setiap 6 indikator utama) untuk diprioritaskan tahun ini.',
  },
  {
    index: 9,
    section: 'prioritas',
    sectionLabel: 'Rekom. Prioritas',
    title: 'Rencana Aksi Prioritas: Akademik & Pembelajaran',
    talkingPoint:
      'Fokus pada 6 prioritas akademik: penggunaan alat peraga Geometri, integrasi Teks Informasi di soal Numerasi & Literasi, penguatan Kombel mingguan, dan pembelajaran Bahasa Daerah.',
  },
  {
    index: 10,
    section: 'prioritas',
    sectionLabel: 'Rekom. Prioritas',
    title: 'Rencana Aksi Prioritas: Karakter, Kebinekaan & Keamanan',
    talkingPoint:
      'Fokus pada 6 prioritas non-akademik: penyusunan kebijakan & edukasi Kesetaraan Gender (skor terendah 45,42), pencegahan kekerasan seksual, forum komunikasi murid, dan kesiapsiagaan bencana (SPAB).',
  },
  {
    index: 11,
    section: 'prioritas',
    sectionLabel: 'Rekom. Prioritas',
    title: 'Peta Langkah Menuju RKJP & Rancangan ARKAS',
    talkingPoint:
      'Tutup presentasi dengan membagi tindak lanjut ke dalam aksi Tanpa Biaya (segera dimulai) dan aksi Berbiaya BOS Reguler untuk disepakati dan diisikan pada Sheet 3 (RKJP) serta Sheet 4 (ARKAS).',
  },
];

const TOTAL_SLIDES = SLIDE_META.length;

export default function App() {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [showOverview, setShowOverview] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [selectedPillarCode, setSelectedPillarCode] = useState<string>('A.2');

  const deckContainerRef = useRef<HTMLDivElement | null>(null);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(TOTAL_SLIDES - 1, prev + 1));
  }, []);

  const jumpToSlide = useCallback((idx: number) => {
    setCurrentSlide(Math.max(0, Math.min(TOTAL_SLIDES - 1, idx)));
    setShowOverview(false);
  }, []);

  const handleOpenPillarInExplorer = useCallback((code: string) => {
    setSelectedPillarCode(code);
    setCurrentSlide(7);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && deckContainerRef.current) {
        await deckContainerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback gracefully if fullscreen is blocked inside iframe
      setIsFullscreen((v) => !v);
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Escape' && showOverview) {
        setShowOverview(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, showOverview]);

  const currentMeta = SLIDE_META[currentSlide];

  const renderSlide = (idx: number) => {
    switch (idx) {
      case 0:
        return <Slide01Cover totalSlides={TOTAL_SLIDES} onJumpToSlide={jumpToSlide} />;
      case 1:
        return <Slide02PetaCapaian totalSlides={TOTAL_SLIDES} />;
      case 2:
        return <Slide03LiterasiNumerasi totalSlides={TOTAL_SLIDES} />;
      case 3:
        return <Slide04KarakterDanKAIH totalSlides={TOTAL_SLIDES} />;
      case 4:
        return <Slide05PembelajaranDanIklim totalSlides={TOTAL_SLIDES} />;
      case 5:
        return <Slide06TataKelolaDanSarpras totalSlides={TOTAL_SLIDES} />;
      case 6:
        return (
          <Slide07PetaRekomKeseluruhan
            totalSlides={TOTAL_SLIDES}
            onSelectPillarSlide={handleOpenPillarInExplorer}
          />
        );
      case 7:
        return (
          <Slide08ExplorerRekomKeseluruhan
            totalSlides={TOTAL_SLIDES}
            selectedPillarCode={selectedPillarCode}
            onChangePillarCode={setSelectedPillarCode}
          />
        );
      case 8:
        return <Slide09MatriksPrioritas totalSlides={TOTAL_SLIDES} />;
      case 9:
        return <Slide10PrioritasAkademik totalSlides={TOTAL_SLIDES} />;
      case 10:
        return <Slide11PrioritasIklimKarakter totalSlides={TOTAL_SLIDES} />;
      case 11:
        return <Slide12TindakLanjutRKJP totalSlides={TOTAL_SLIDES} />;
      default:
        return <Slide01Cover totalSlides={TOTAL_SLIDES} onJumpToSlide={jumpToSlide} />;
    }
  };

  const navSections: Array<{
    key: SlideMeta['section'];
    label: string;
    firstIndex: number;
  }> = [
    { key: 'ringkasan', label: 'Ringkasan', firstIndex: 0 },
    { key: 'laporan', label: 'Laporan Rapor', firstIndex: 1 },
    { key: 'keseluruhan', label: 'Rekom. Keseluruhan', firstIndex: 6 },
    { key: 'prioritas', label: 'Rekom. Prioritas', firstIndex: 8 },
  ];

  return (
    <div
      ref={deckContainerRef}
      className={`min-h-screen flex flex-col bg-[#F5F4F0] text-stone-900 ${
        isFullscreen ? 'overflow-y-auto' : ''
      }`}
    >
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="no-print bg-white border-b border-stone-200 px-6 py-3.5">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-8">
          {/* Zone 1: Brand Title */}
          <button
            onClick={() => jumpToSlide(0)}
            className="text-base sm:text-lg font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Rapor Pendidikan SMPN 3 Puger
          </button>

          {/* Zone 2: 4 concise single-line section links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
            {navSections.map((sec) => {
              const isActive = currentMeta.section === sec.key;
              return (
                <button
                  key={sec.key}
                  onClick={() => jumpToSlide(sec.firstIndex)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                    isActive
                      ? 'text-[#1E3A8A] border-[#1E3A8A] font-semibold'
                      : 'border-transparent hover:text-stone-900'
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172D6B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Keluar Layar Penuh</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Layar Penuh</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Presentation Stage */}
      <main className="no-print flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-5 flex flex-col gap-4">
        {/* Slide Controls Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={goPrev}
              disabled={currentSlide === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-200 bg-white text-stone-800 hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <span className="px-3 py-1.5 font-mono text-xs font-semibold text-stone-700 tabular-nums whitespace-nowrap shrink-0">
              {String(currentSlide + 1).padStart(2, '0')} / {String(TOTAL_SLIDES).padStart(2, '0')}
            </span>

            <button
              onClick={goNext}
              disabled={currentSlide === TOTAL_SLIDES - 1}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-200 bg-white text-stone-800 hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Berikutnya</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Progress Dots / Sequential Stepper */}
          <div className="hidden lg:flex items-center gap-1.5" aria-label="Navigasi Slide">
            {SLIDE_META.map((m) => {
              const isCurrent = m.index === currentSlide;
              return (
                <button
                  key={m.index}
                  onClick={() => jumpToSlide(m.index)}
                  title={`Slide ${m.index + 1}: ${m.title}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    isCurrent
                      ? 'w-7 bg-[#1E3A8A]'
                      : 'w-2 bg-stone-300 hover:bg-stone-400'
                  }`}
                />
              );
            })}
          </div>

          {/* Secondary Utility Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowNotes((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showNotes
                  ? 'border-[#1E3A8A]/40 bg-[#1E3A8A]/5 text-[#1E3A8A]'
                  : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Catatan Penyaji</span>
            </button>

            <button
              onClick={() => setShowOverview((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showOverview
                  ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                  : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Daftar Slide</span>
            </button>

            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-stone-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / PDF</span>
            </button>
          </div>
        </div>

        {/* Mobile Section Switcher */}
        <div className="flex md:hidden items-center gap-1.5 overflow-x-auto pb-1">
          {navSections.map((sec) => {
            const isActive = currentMeta.section === sec.key;
            return (
              <button
                key={sec.key}
                onClick={() => jumpToSlide(sec.firstIndex)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#1E3A8A] text-white'
                    : 'bg-white border border-stone-200 text-stone-700'
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </div>

        {/* Overview Grid OR Active Slide */}
        {showOverview ? (
          <div className="bg-white border border-stone-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div>
                <h2 className="text-lg font-bold text-stone-900">
                  Daftar Lengkap Slide Presentasi (12 Slide)
                </h2>
                <p className="text-xs text-stone-500">
                  Disusun berurutan: Ringkasan → Laporan Rapor → Rekomendasi Keseluruhan → Rekomendasi Prioritas
                </p>
              </div>
              <button
                onClick={() => setShowOverview(false)}
                className="p-2 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 cursor-pointer"
                aria-label="Tutup daftar slide"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {SLIDE_META.map((m) => {
                const isCurrent = m.index === currentSlide;
                return (
                  <button
                    key={m.index}
                    onClick={() => jumpToSlide(m.index)}
                    className={`text-left rounded-lg border p-4 transition-colors cursor-pointer ${
                      isCurrent
                        ? 'border-[#1E3A8A] bg-[#1E3A8A]/[0.05]'
                        : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-stone-500">
                      <span>Slide {String(m.index + 1).padStart(2, '0')}</span>
                      <span className="font-sans font-medium text-[#1E3A8A]">{m.sectionLabel}</span>
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-stone-900">{m.title}</div>
                    <p className="mt-1 text-xs text-stone-600 line-clamp-2 leading-relaxed">
                      {m.talkingPoint}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <>
            {renderSlide(currentSlide)}

            {showNotes && (
              <div className="bg-white border border-stone-200 rounded-lg px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-[11px] font-semibold text-[#1E3A8A]">
                    Panduan Narasi Penyaji · Slide {String(currentSlide + 1).padStart(2, '0')}
                  </div>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    {currentMeta.talkingPoint}
                  </p>
                </div>
                <div className="text-[11px] text-stone-400 font-mono shrink-0">
                  Gunakan tombol ← / → pada keyboard
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Print-only full sequential deck (all 12 slides) */}
      <div className="hidden print-only-deck">
        {SLIDE_META.map((m) => (
          <div key={m.index}>{renderSlide(m.index)}</div>
        ))}
      </div>
    </div>
  );
}
