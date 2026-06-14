import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ source: string; matchId: string }> }
) {
  const { source, matchId } = await params;

  if (!source || !matchId) {
    return NextResponse.json({ error: 'Missing source or matchId' }, { status: 400 });
  }

  try {
    // Use environment variable - set in Vercel settings
    const apiUrl = process.env.STREAM_API_URL || 'https://streamed.pk';
    const url = `${apiUrl}/api/stream/${source}/${matchId}`;
    console.log(url)
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 120000);

    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json"
      },
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      return NextResponse.json(
        { error: `API error: ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: `Failed to fetch stream: ${message}` },
      { status: 500 }
    );
  }
}
