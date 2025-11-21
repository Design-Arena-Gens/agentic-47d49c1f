import { NextResponse } from 'next/server';
import { z } from 'zod';
import { generateMemeIdea } from '@/lib/meme-generator';

const TrendSchema = z.object({
  hashtag: z.string(),
  estimateReach: z.number().optional(),
  trendScore: z.number().optional(),
  samplePost: z
    .object({
      caption: z.string().optional(),
      mediaUrl: z.string().optional(),
      permalink: z.string().optional()
    })
    .optional()
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = TrendSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    const meme = await generateMemeIdea(parsed.data);
    return NextResponse.json({ meme });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to generate meme' }, { status: 500 });
  }
}
