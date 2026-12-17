import React from 'react';
import { StatusLevel, getStatusStyles } from '../utils/raporHelpers';

interface HorizontalScoreBarProps {
  code: string;
  label: string;
  score2026: number;
  score2026Display: string;
  score2025?: number | null;
  status: StatusLevel;
  statusText: string;
  deltaText?: string;
  deltaDirection?: 'up' | 'down' | 'flat' | 'na';
  maxScale?: number;
  compact?: boolean;
}

export const HorizontalScoreBar: React.FC<HorizontalScoreBarProps> = ({
  code,
  label,
  score2026,
  score2026Display,
  score2025,
  status,
  statusText,
  deltaText,
  deltaDirection = 'na',
  maxScale = 100,
  compact = false,
}) => {
  const styles = getStatusStyles(status);
  const pct2026 = Math.min(100, Math.max(0, (score2026 / maxScale) * 100));
  const pct2025 =
    score2025 !== undefined && score2025 !== null
      ? Math.min(100, Math.max(0, (score2025 / maxScale) * 100))
      : null;

  return (
    <div className={compact ? 'py-1.5' : 'py-2'}>
      <div className="flex items-baseline justify-between gap-3 mb-1">
        <div className="min-w-0 flex items-baseline gap-2">
          <span className="font-mono text-xs font-medium text-stone-500 shrink-0 tabular-nums">
            {code}
          </span>
          <span className="text-xs sm:text-[13px] font-medium text-stone-800 truncate">
            {label}
          </span>
        </div>
        <div className="flex items-baseline gap-2 shrink-0">
          {deltaText && deltaDirection !== 'na' && (
            <span
              className={`font-mono text-[11px] tabular-nums ${
                deltaDirection === 'up'
                  ? 'text-emerald-700'
                  : deltaDirection === 'down'
                  ? 'text-rose-700'
                  : 'text-stone-500'
              }`}
            >
              {deltaText}
            </span>
          )}
          <span className="font-mono text-xs sm:text-[13px] font-semibold text-stone-900 tabular-nums">
            {score2026Display}
          </span>
          <span className={`text-[11px] font-medium ${styles.text}`}>
            {statusText}
          </span>
        </div>
      </div>
      <div className="relative h-2 bg-stone-200/80 rounded-sm overflow-visible">
        <div
          className="h-full rounded-sm transition-all duration-300"
          style={{ width: `${pct2026}%`, backgroundColor: styles.bar }}
        />
        {pct2025 !== null && (
          <div
            title={`Skor 2025: ${score2025}`}
            className="absolute -top-0.5 w-0.5 h-3 bg-stone-900/70"
            style={{ left: `${pct2025}%` }}
          />
        )}
      </div>
    </div>
  );
};

interface ProportionSegment {
  label: string;
  value: number;
  color: string;
  textColor: string;
}

interface ProportionComparisonProps {
  title: string;
  year2025: ProportionSegment[];
  year2026: ProportionSegment[];
}

export const ProportionStackedComparison: React.FC<ProportionComparisonProps> = ({
  title,
  year2025,
  year2026,
}) => {
  const renderRow = (year: string, segments: ProportionSegment[]) => (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono font-semibold text-stone-700 tabular-nums">{year}</span>
        <span className="text-[11px] text-stone-500 font-mono tabular-nums">
          Mencapai Min+: {(segments[0].value + segments[1].value).toFixed(2).replace('.', ',')}%
        </span>
      </div>
      <div className="flex h-6 w-full rounded-sm overflow-hidden border border-stone-200">
        {segments.map((seg) =>
          seg.value > 0 ? (
            <div
              key={seg.label}
              style={{ width: `${seg.value}%`, backgroundColor: seg.color }}
              className="flex items-center justify-center overflow-hidden px-1"
              title={`${seg.label}: ${seg.value.toFixed(2).replace('.', ',')}%`}
            >
              {seg.value >= 10 && (
                <span className={`font-mono text-[10px] font-semibold tabular-nums ${seg.textColor}`}>
                  {seg.value.toFixed(1).replace('.', ',')}%
                </span>
              )}
            </div>
          ) : null
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-2.5">
      <div className="text-xs font-semibold text-stone-800">{title}</div>
      {renderRow('2025', year2025)}
      {renderRow('2026', year2026)}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[11px] text-stone-600">
        {year2026.map((seg) => (
          <div key={seg.label} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs inline-block" style={{ backgroundColor: seg.color }} />
            <span>{seg.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

interface DeltaItem {
  code: string;
  label: string;
  delta: number;
  displayDelta: string;
  score2026: string;
}

export const DivergingDeltaChart: React.FC<{ items: DeltaItem[] }> = ({ items }) => {
  const maxAbs = Math.max(...items.map((i) => Math.abs(i.delta)), 50);

  return (
    <div className="space-y-2">
      {items.map((item) => {
        const isPos = item.delta >= 0;
        const barWidthPct = (Math.abs(item.delta) / maxAbs) * 50;
        return (
          <div key={item.code} className="grid grid-cols-12 items-center gap-2 text-xs">
            <div className="col-span-5 flex items-baseline gap-1.5 min-w-0">
              <span className="font-mono text-[11px] text-stone-500 shrink-0 tabular-nums">
                {item.code}
              </span>
              <span className="text-stone-800 truncate font-medium">{item.label}</span>
            </div>
            <div className="col-span-5 relative h-3.5 flex items-center">
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-stone-300 z-10" />
              <div className="w-full h-2 bg-stone-100 rounded-sm relative overflow-hidden">
                {isPos ? (
                  <div
                    className="absolute top-0 bottom-0 bg-emerald-700 rounded-r-sm"
                    style={{ left: '50%', width: `${barWidthPct}%` }}
                  />
                ) : (
                  <div
                    className="absolute top-0 bottom-0 bg-rose-700 rounded-l-sm"
                    style={{ right: '50%', width: `${barWidthPct}%` }}
                  />
                )}
              </div>
            </div>
            <div className="col-span-2 text-right font-mono text-[11px] font-semibold tabular-nums">
              <span className={isPos ? 'text-emerald-700' : 'text-rose-700'}>
                {item.displayDelta}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
