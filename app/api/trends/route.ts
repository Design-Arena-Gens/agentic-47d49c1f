import { NextResponse } from 'next/server';
import { fetchInstagramTrends } from '@/lib/trend-fetcher';

export const revalidate = 60;

export async function GET() {
  const trends = await fetchInstagramTrends();
  return NextResponse.json({ trends, generatedAt: new Date().toISOString() });
}
