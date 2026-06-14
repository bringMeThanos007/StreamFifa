/**
 * Streamed API integration layer
 * Handles fetching stream data from the Streamed API
 */

import { Stream, FetchStreamResult } from './types';

const MAX_RETRIES = 5;
const RETRY_DELAY = 1000;
const API_TIMEOUT = 120000;

type ApiResponse = Stream[] | { [key: string]: Stream[] };

/**
 * Fetch stream data from the Streamed API
 * @param streamSource - The stream source (e.g., 'alpha')
 * @param matchId - The match ID
 * @returns The first available stream or error
 */
export async function getStream(
  streamSource: string,
  matchId: string
): Promise<FetchStreamResult> {
  if (!streamSource || !matchId) {
    return {
      success: false,
      error: 'Missing required environment variables: STREAM_SOURCE and MATCH_ID',
    };
  }

  // Call your Next.js backend route instead of external API directly
  // This avoids CORS issues and works with Vercel + Cloudflare
  const url = `/api/streams/${streamSource}/${matchId}`;

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const response = await fetchWithTimeout(url, API_TIMEOUT);

      if (!response.ok) {
        if (response.status === 404) {
          return {
            success: false,
            error: `Match not found. Invalid MATCH_ID: ${matchId}`,
          };
        }
        throw new Error(`API error: ${response.status} ${response.statusText}`);
      }

      const data: ApiResponse = await response.json();

      // Extract streams array from response (handle both array and object formats)
      let streamsArray: Stream[];
      if (Array.isArray(data)) {
        streamsArray = data;
      } else {
        streamsArray = Object.values(data).flat();
      }

      if (!Array.isArray(streamsArray) || streamsArray.length === 0) {
        return {
          success: false,
          error: 'No streams available for this match',
        };
      }

      // Validate and select the first available stream
      const stream = validateStream(streamsArray[0]);
      if (!stream) {
        return {
          success: false,
          error: 'Invalid stream data format',
        };
      }

      return {
        success: true,
        stream,
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';

      // If this is the last attempt, return the error
      if (attempt === MAX_RETRIES - 1) {
        return {
          success: false,
          error: `Failed to fetch stream after ${MAX_RETRIES} attempts: ${errorMessage}`,
        };
      }

      // Wait before retrying
      await new Promise((resolve) =>
        setTimeout(resolve, RETRY_DELAY * (attempt + 1))
      );
    }
  }

  return {
    success: false,
    error: 'Maximum retries exceeded',
  };
}

/**
 * Validate stream data structure
 */
function validateStream(data: unknown): Stream | null {
  if (typeof data !== 'object' || data === null) {
    return null;
  }

  const stream = data as Record<string, unknown>;

  // Validate required fields
  if (
    typeof stream.id !== 'string' ||
    typeof stream.embedUrl !== 'string' ||
    typeof stream.language !== 'string' ||
    typeof stream.source !== 'string' ||
    typeof stream.streamNo !== 'number'
  ) {
    return null;
  }

  return {
    id: stream.id,
    streamNo: stream.streamNo,
    language: stream.language,
    hd: Boolean(stream.hd),
    embedUrl: stream.embedUrl,
    source: stream.source,
  };
}

/**
 * Fetch with timeout
 */
function fetchWithTimeout(
  url: string,
  timeout: number
): Promise<Response> {
  return Promise.race([
    fetch(url),
    new Promise<Response>((_, reject) =>
      setTimeout(
        () => reject(new Error('Request timeout')),
        timeout
      )
    ),
  ]);
}
