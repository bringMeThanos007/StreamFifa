/**
 * TypeScript interfaces for the sports streaming application
 */

export interface Team {
  name: string;
  logo?: string;
}

export interface StreamSource {
  source: string;
  id: string;
}

export interface Match {
  id: string;
  title: string;
  category: string;
  date: number;
  poster: string;
  popular: boolean;
  teams: {
    home: Team;
    away: Team;
  };
  sources: StreamSource[];
}

export interface Stream {
  id: string;
  streamNo: number;
  language: string;
  hd: boolean;
  embedUrl: string;
  source: string;
  viewers?: number;
}

export interface StreamResponse {
  streams: Stream[];
  matchId: string;
  source: string;
}

export interface FetchStreamResult {
  success: boolean;
  stream?: Stream;
  error?: string;
}

export interface MatchesResponse {
  success: boolean;
  matches?: Match[];
  error?: string;
}

export interface StreamContextType {
  stream: Stream | null;
  loading: boolean;
  error: string | null;
}
