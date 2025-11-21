import Image from 'next/image';
import { clsx } from 'clsx';
import type { Trend } from '@/lib/types';

type TrendCardProps = {
  trend: Trend;
  isSelected?: boolean;
  onSelect?: (trend: Trend) => void;
};

export function TrendCard({ trend, isSelected = false, onSelect }: TrendCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(trend)}
      className={clsx(
        'flex w-full flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-left transition hover:-translate-y-0.5 hover:bg-white/[0.07]',
        isSelected && 'border-accent/70 bg-white/[0.12]'
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-white/50">Hashtag</p>
          <h3 className="text-xl font-semibold text-white">#{trend.hashtag}</h3>
        </div>
        {trend.samplePost?.mediaUrl ? (
          <div className="relative h-16 w-16 overflow-hidden rounded-lg">
            <Image
              src={trend.samplePost.mediaUrl}
              alt={trend.samplePost.caption ?? trend.hashtag}
              fill
              className="object-cover"
              sizes="64px"
            />
          </div>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm text-white/80">
        <div>
          <p className="text-xs uppercase tracking-widest text-white/40">Estimated Reach</p>
          <p className="mt-1 text-base font-medium">
            {trend.estimateReach ? trend.estimateReach.toLocaleString() : 'Unknown'}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-white/40">Trend Score</p>
          <p className="mt-1 text-base font-medium">
            {trend.trendScore ? `${trend.trendScore.toFixed(1)}` : 'N/A'}
          </p>
        </div>
      </div>

      {trend.samplePost?.caption ? (
        <p className="line-clamp-3 text-sm text-white/70">“{trend.samplePost.caption}”</p>
      ) : null}
    </button>
  );
}
