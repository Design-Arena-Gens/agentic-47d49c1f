/* eslint-disable @next/next/no-img-element */
'use client';

import { useCallback, useMemo, useState, useTransition } from 'react';
import type { Trend, MemeIdea } from '@/lib/types';
import { TrendCard } from './TrendCard';
import { MemePreview } from './MemePreview';
import { formatDistanceToNow } from '@/lib/time';

type MemeDashboardProps = {
  initialTrends: Trend[];
};

export function MemeDashboard({ initialTrends }: MemeDashboardProps) {
  const [trends, setTrends] = useState<Trend[]>(initialTrends);
  const [selectedTrend, setSelectedTrend] = useState<Trend | null>(initialTrends[0] ?? null);
  const [meme, setMeme] = useState<MemeIdea | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const lastUpdated = useMemo(() => trends[0]?.lastUpdated, [trends]);

  const refreshTrends = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const response = await fetch('/api/trends', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error('Failed to refresh trends');
      }
      const data = await response.json();
      setTrends(data.trends);
      setSelectedTrend(data.trends[0] ?? null);
    } catch (err) {
      console.error(err);
      setError('Unable to refresh Instagram trends right now.');
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  const generateMeme = useCallback(
    async (trend: Trend | null) => {
      if (!trend) return;
      setError(null);
      startTransition(async () => {
        try {
          const response = await fetch('/api/meme', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(trend)
          });

          if (!response.ok) {
            throw new Error('Meme generation failed');
          }

          const data = await response.json();
          setMeme(data.meme);
        } catch (err) {
          console.error(err);
          setError('Our meme forge is offline. Try again shortly.');
        }
      });
    },
    [startTransition]
  );

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[350px_1fr]">
      <section className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-white">Trending Hashtags</h2>
            <p className="text-xs text-white/50">
              Updated {lastUpdated ? formatDistanceToNow(lastUpdated) : 'recently'}
            </p>
          </div>
          <button
            type="button"
            onClick={refreshTrends}
            disabled={isRefreshing}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-xs font-medium text-white transition hover:bg-white/[0.12] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="h-2 w-2 rounded-full bg-accent" />
            {isRefreshing ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>

        <div className="grid gap-4">
          {trends.map((trend) => (
            <TrendCard
              key={trend.hashtag}
              trend={trend}
              isSelected={selectedTrend?.hashtag === trend.hashtag}
              onSelect={(chosen) => {
                setSelectedTrend(chosen);
                setMeme(null);
              }}
            />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-white/60">Selected trend</p>
            <h2 className="text-2xl font-semibold text-white">
              #{selectedTrend?.hashtag ?? 'None'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => generateMeme(selectedTrend)}
            disabled={!selectedTrend || isPending}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-semibold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? 'Forging Meme…' : 'Generate Meme'}
          </button>
        </div>

        {error ? (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-200">
            {error}
          </div>
        ) : null}

        <div className="min-h-[520px]">
          <MemePreview meme={meme} isLoading={isPending} />
        </div>
      </section>
    </div>
  );
}
