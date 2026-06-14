/**
 * Matches API integration layer
 * Handles fetching football matches from the API
 */

import { Match, MatchesResponse } from './types';

const API_BASE_URL = '/api'; // Call local Next.js routes instead of external API
const MAX_RETRIES = 5;
const RETRY_DELAY = 1000;
const API_TIMEOUT = 120000; // 2 minutes

/**
 * Fetch all football matches from the API
 */
export async function getFootballMatches(): Promise<MatchesResponse> {
  const url = `${API_BASE_URL}/matches/football`;
  console.log(url);
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const response = await fetchWithTimeout(url, API_TIMEOUT);

      if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();

      // Handle both array and object responses
      let matchesArray: Match[];
      if (Array.isArray(data)) {
        matchesArray = data;
      } else if (data.matches && Array.isArray(data.matches)) {
        matchesArray = data.matches;
      } else {
        throw new Error('Invalid response format');
      }

      if (!Array.isArray(matchesArray) || matchesArray.length === 0) {
        return {
          success: false,
          error: 'No matches available',
        };
      }

      return {
        success: true,
        matches: matchesArray,
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';

      // If this is the last attempt, return the error
      if (attempt === MAX_RETRIES - 1) {
        return {
          success: false,
          error: `Failed to fetch matches after ${MAX_RETRIES} attempts: ${errorMessage}`,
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
 * Fetch streams for a specific match source
 */
export async function getStreams(
  source: string,
  matchId: string
): Promise<any> {
  const url = `${API_BASE_URL}/stream/${source}/${matchId}`;

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const response = await fetchWithTimeout(url, API_TIMEOUT);

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();

      // Handle array format response
      if (Array.isArray(data)) {
        return {
          success: true,
          streams: data,
        };
      }

      // Handle object format response
      const streamsArray = Object.values(data).flat();
      if (Array.isArray(streamsArray) && streamsArray.length > 0) {
        return {
          success: true,
          streams: streamsArray,
        };
      }

      throw new Error('No streams found');
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';

      if (attempt === MAX_RETRIES - 1) {
        return {
          success: false,
          error: `Failed to fetch streams: ${errorMessage}`,
        };
      }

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
 * Get the best stream from an array (highest viewers)
 */
export function getBestStream(streams: any[]): any {
  if (!Array.isArray(streams) || streams.length === 0) {
    return null;
  }

  // Sort by viewers count (descending) and return first
  return streams.sort((a, b) => (b.viewers || 0) - (a.viewers || 0))[0];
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
      setTimeout(() => reject(new Error('Request timeout')), timeout)
    ),
  ]);
}
