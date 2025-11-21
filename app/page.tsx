import { Suspense } from 'react';
import { fetchInstagramTrends } from '@/lib/trend-fetcher';
import { MemeDashboard } from '@/components/MemeDashboard';

async function TrendsLoader() {
  const trends = await fetchInstagramTrends();
  return <MemeDashboard initialTrends={trends} />;
}

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#1f2333] via-[#141824] to-[#0b0f18] p-6 sm:p-10">
      <div className="mx-auto max-w-6xl space-y-12">
        <header className="space-y-4 text-center sm:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-1 text-xs font-medium uppercase tracking-widest text-accent/80">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            Live Trend Intelligence
          </p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">
            Find today&apos;s Instagram pulse.
            <span className="block text-2xl text-white/60 sm:text-3xl">
              Generate a meme that rides the viral wave.
            </span>
          </h1>
        </header>

        <Suspense
          fallback={
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-10 text-white/70">
              Loading trends and meme blueprints...
            </div>
          }
        >
          <TrendsLoader />
        </Suspense>
      </div>
    </main>
  );
}
