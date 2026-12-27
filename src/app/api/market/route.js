import { NextResponse } from 'next/server';
import { getMarketSnapshot } from '@/lib/market/marketService';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const snapshot = await getMarketSnapshot();
    return NextResponse.json(snapshot, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
      },
    });
  } catch {
    return NextResponse.json(
      { items: [], mode: 'production', lastUpdated: new Date().toISOString() },
      { status: 500 }
    );
  }
}
