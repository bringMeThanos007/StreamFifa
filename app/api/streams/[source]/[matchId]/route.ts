import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { source: string; matchId: string } }
) {
  const { source, matchId } = params;

  if (!source || !matchId) {
    return NextResponse.json({ error: 'Missing source or matchId' }, { status: 400 });
  }

  try {
    // Use environment variable - set in Vercel settings
    const apiUrl = process.env.STREAM_API_URL || 'https://streamed.pk';
    const url = `${apiUrl}/api/stream/${source}/${matchId}`;
    console.log(url)
    const response = await fetch(url, {
      timeout: 120000, // 2 minutes
      headers: {
        "Content-Type": "application/json"
      },
    });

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
