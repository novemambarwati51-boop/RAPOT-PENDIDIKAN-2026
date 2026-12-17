import React from 'react';
import { SCHOOL_INFO } from '../data/raporData';

interface SlideFrameProps {
  slideNumber: number;
  totalSlides: number;
  sectionKicker: string;
  title: string;
  subtitle?: string;
  variant?: 'light' | 'navy';
  children: React.ReactNode;
}

export const SlideFrame: React.FC<SlideFrameProps> = ({
  slideNumber,
  totalSlides,
  sectionKicker,
  title,
  subtitle,
  variant = 'light',
  children,
}) => {
  const isNavy = variant === 'navy';

  return (
    <section
      className={`print-slide w-full rounded-xl border transition-colors ${
        isNavy
          ? 'bg-[#0F243E] text-white border-[#1E3A5F]'
          : 'bg-white text-stone-900 border-stone-200/90 shadow-sm'
      } flex flex-col justify-between p-6 sm:p-8 lg:p-10 min-h-[600px] lg:min-h-[660px]`}
    >
      <div>
        <div
          className={`flex flex-wrap items-center justify-between gap-2 pb-4 border-b ${
            isNavy ? 'border-white/15' : 'border-stone-200'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide">
            <span className={isNavy ? 'text-sky-200' : 'text-[#1E3A8A]'}>
              {sectionKicker}
            </span>
            <span aria-hidden="true" className={isNavy ? 'text-white/30' : 'text-stone-300'}>
              ·
            </span>
            <span className={isNavy ? 'text-slate-300' : 'text-stone-500'}>
              {SCHOOL_INFO.nama}
            </span>
          </div>
          <div
            className={`font-mono text-xs tabular-nums ${
              isNavy ? 'text-slate-300' : 'text-stone-500'
            }`}
          >
            Slide {String(slideNumber).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </div>
        </div>

        <div className="mt-5 mb-6">
          <h2
            className={`text-2xl sm:text-[28px] lg:text-[32px] font-bold tracking-tight leading-tight ${
              isNavy ? 'text-white' : 'text-stone-900'
            }`}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={`mt-2 text-sm sm:text-[15px] leading-relaxed max-w-4xl ${
                isNavy ? 'text-slate-300' : 'text-stone-600'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between">{children}</div>

      <footer
        className={`mt-6 pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-[11px] ${
          isNavy
            ? 'border-white/10 text-slate-400'
            : 'border-stone-100 text-stone-500'
        }`}
      >
        <span>
          Sumber: {SCHOOL_INFO.sumber} · Pembaruan {SCHOOL_INFO.diperbarui}
        </span>
        <span className="font-mono tabular-nums">
          Tahun Anggaran / Evaluasi {SCHOOL_INFO.tahun}
        </span>
      </footer>
    </section>
  );
};
