import { LaporanItem, REKOM_KESELURUHAN, RekomendasiItem } from '../data/raporData';

export type StatusLevel = 'baik' | 'sedang' | 'kurang' | 'unavailable';

export function parseIndoNumber(val: string): number | null {
  if (!val) return null;
  const cleaned = val.replace('%', '').replace(/\s+/g, '').replace(',', '.');
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

export function parseDelta(perubahan: string): { value: number | null; direction: 'up' | 'down' | 'flat' | 'na'; label: string } {
  if (!perubahan) return { value: null, direction: 'na', label: 'Data tidak tersedia' };
  const lower = perubahan.toLowerCase();
  if (lower.includes('tidak tersedia') || lower.includes('belum tersedia')) {
    return { value: null, direction: 'na', label: 'Instrumen berbeda / N/A' };
  }
  if (lower.includes('tidak berubah')) {
    return { value: 0, direction: 'flat', label: 'Tetap (0,00)' };
  }
  const numMatch = perubahan.match(/[\d.,]+/);
  const num = numMatch ? Number(numMatch[0].replace(',', '.')) : null;
  if (lower.includes('naik') && num !== null) {
    return { value: num, direction: 'up', label: `+${numMatch![0]}` };
  }
  if (lower.includes('turun') && num !== null) {
    return { value: -num, direction: 'down', label: `-${numMatch![0]}` };
  }
  return { value: null, direction: 'na', label: perubahan };
}

export function getStatusLevel(capaian: string): StatusLevel {
  const lower = (capaian || '').toLowerCase();
  if (lower.startsWith('baik')) return 'baik';
  if (lower.startsWith('sedang')) return 'sedang';
  if (lower.startsWith('kurang')) return 'kurang';
  return 'unavailable';
}

export function getStatusLabel(capaian: string): string {
  const level = getStatusLevel(capaian);
  if (level === 'baik') return 'Baik';
  if (level === 'sedang') return 'Sedang';
  if (level === 'kurang') return 'Kurang';
  return 'Belum Tersedia';
}

export function getStatusStyles(level: StatusLevel): {
  text: string;
  bg: string;
  border: string;
  bar: string;
} {
  switch (level) {
    case 'baik':
      return {
        text: 'text-emerald-800',
        bg: 'bg-emerald-50',
        border: 'border-emerald-200',
        bar: '#15803D',
      };
    case 'sedang':
      return {
        text: 'text-amber-800',
        bg: 'bg-amber-50',
        border: 'border-amber-200',
        bar: '#B45309',
      };
    case 'kurang':
      return {
        text: 'text-rose-800',
        bg: 'bg-rose-50',
        border: 'border-rose-200',
        bar: '#BE123C',
      };
    default:
      return {
        text: 'text-slate-600',
        bg: 'bg-slate-100',
        border: 'border-slate-200',
        bar: '#94A3B8',
      };
  }
}

export interface PillarSummary {
  identifikasi: string;
  code: string;
  title: string;
  capaian: string;
  skor: string;
  items: RekomendasiItem[];
  akarLevel1: string[];
}

export function getGroupedOverallRecommendations(): PillarSummary[] {
  const map = new Map<string, RekomendasiItem[]>();
  for (const item of REKOM_KESELURUHAN) {
    const key = item.identifikasi;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(item);
  }
  const result: PillarSummary[] = [];
  for (const [identifikasi, items] of map.entries()) {
    const spaceIdx = identifikasi.indexOf(' ');
    const code = spaceIdx > 0 ? identifikasi.slice(0, spaceIdx) : identifikasi;
    const title = spaceIdx > 0 ? identifikasi.slice(spaceIdx + 1) : identifikasi;
    const akarSet = Array.from(new Set(items.map((i) => i.akarMasalah1)));
    result.push({
      identifikasi,
      code,
      title,
      capaian: items[0]?.capaian || '',
      skor: items[0]?.skor || '',
      items,
      akarLevel1: akarSet,
    });
  }
  return result;
}

export function findLaporanByNo(items: LaporanItem[], no: string): LaporanItem | undefined {
  return items.find((item) => item.no === no);
}
