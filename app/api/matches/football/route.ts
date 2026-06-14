import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Use environment variable - set in Vercel settings
    const apiUrl = process.env.STREAM_API_URL || 'https://streamed.pk';
    const url = `${apiUrl}/api/matches/football`;

    const response = await fetch(url, {
      timeout: 120000, // 2 minutes
      headers: {
        'User-Agent': 'StreamFifa-App/1.0',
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
      { error: `Failed to fetch matches: ${message}` },
      { status: 500 }
    );
  }
}
