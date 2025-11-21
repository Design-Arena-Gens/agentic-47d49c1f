import Image from 'next/image';
import type { MemeIdea } from '@/lib/types';

type MemePreviewProps = {
  meme: MemeIdea | null;
  isLoading?: boolean;
};

export function MemePreview({ meme, isLoading = false }: MemePreviewProps) {
  if (isLoading) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-8 text-center">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-white/20 border-t-accent" />
        <div className="space-y-1">
          <p className="text-base font-semibold text-white">Summoning meme magic…</p>
          <p className="text-sm text-white/60">
            Fetching trends, ideating punchlines, rendering the meme template.
          </p>
        </div>
      </div>
    );
  }

  if (!meme) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-10 text-center">
        <p className="text-lg font-medium text-white">Select a trend to generate a meme.</p>
        <p className="max-w-md text-sm text-white/60">
          We will pull the freshest Instagram hype, craft a meme narrative, and render a custom
          visual riff you can post right away.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.05] p-8">
      <div className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-widest text-accent/80">Meme Blueprint</p>
        <h2 className="text-2xl font-semibold text-white">{meme.title}</h2>
        <p className="text-sm text-white/70">{meme.description}</p>
      </div>

      {meme.image?.url ? (
        <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-white/10 bg-white/5">
          <Image
            src={meme.image.url}
            alt={meme.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      ) : null}

      <div className="rounded-xl border border-white/10 bg-black/40 p-5">
        <p className="text-xs uppercase tracking-widest text-white/40">Caption</p>
        <p className="mt-2 text-base text-white/90">{meme.caption}</p>
      </div>

      {meme.tags?.length ? (
        <div className="flex flex-wrap gap-2">
          {meme.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.07] px-3 py-1 text-xs text-white/80"
            >
              #{tag}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
