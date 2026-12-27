import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const streamUrl = process.env.SIFTINGIO_STREAM_URL || 'http://127.0.0.1:4005/quotes';

  try {
    const res = await fetch(streamUrl, {
      signal: AbortSignal.timeout(3000),
      cache: 'no-store',
    });

    if (!res.ok) {
      return NextResponse.json({ status: 'unavailable', quotes: [] }, { status: 503 });
    }

    const data = await res.json();
    return NextResponse.json(data, { status: 200 });
  } catch {
    return NextResponse.json({ status: 'disconnected', quotes: [] }, { status: 503 });
  }
}
