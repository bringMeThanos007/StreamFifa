'use client';

/**
 * Match Detail Page
 * Displays the stream for a specific match
 */

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { CustomPlayer } from '@/components/CustomPlayer';
import { Footer } from '@/components/Footer';
import { getFootballMatches, getStreams, getBestStream } from '@/lib/matches';
import { Match, Stream } from '@/lib/types';

export default function MatchPage() {
  const params = useParams();
  const router = useRouter();
  const matchId = params?.id as string;

  const [match, setMatch] = useState<Match | null>(null);
  const [stream, setStream] = useState<Stream | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMatchAndStream = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch all matches to find the current one
        const matchesResult = await getFootballMatches();

        if (!matchesResult.success || !matchesResult.matches) {
          throw new Error('Failed to fetch matches');
        }

        const currentMatch = matchesResult.matches.find((m) => m.id === matchId);

        if (!currentMatch) {
          throw new Error('Match not found');
        }

        setMatch(currentMatch);

        // Use the first available source to fetch streams
        if (!currentMatch.sources || currentMatch.sources.length === 0) {
          throw new Error('No sources available for this match');
        }

        const firstSource = currentMatch.sources[0];
        const streamsResult = await getStreams(firstSource.source, firstSource.id);

        if (streamsResult.success && streamsResult.streams) {
          // Get the best stream (highest viewers)
          const bestStream = getBestStream(streamsResult.streams);

          if (bestStream) {
            setStream(bestStream);
          } else {
            throw new Error('No suitable streams found');
          }
        } else {
          throw new Error(streamsResult.error || 'Failed to fetch streams');
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'An unexpected error occurred';
        setError(errorMessage);
        console.error('Match fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    if (matchId) {
      fetchMatchAndStream();
    }
  }, [matchId]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-dark-950 relative overflow-hidden">
        <div 
          className="fixed inset-0 bg-cover bg-center opacity-100 pointer-events-none"
          style={{
            backgroundImage: 'url("/background.jpg")'
          }}
        />
        <div className="fixed inset-0 bg-gradient-to-b from-dark-950/50 via-dark-950/40 to-dark-950/50 pointer-events-none" />
        <Navbar />
        <main className="flex-grow pt-20 px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-7xl mx-auto py-12">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-dark-700 rounded w-1/3"></div>
              <div className="h-96 bg-dark-700 rounded-xl"></div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-dark-950 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="fixed inset-0 bg-cover bg-center opacity-100 pointer-events-none"
        style={{
          backgroundImage: 'url("/background.jpg")'
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-dark-950/50 via-dark-950/40 to-dark-950/50 pointer-events-none" />

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow pt-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto py-12">
          {/* Back Button */}
          <button
            onClick={() => router.back()}
            className="mb-6 inline-flex items-center space-x-2 text-dark-300 hover:text-white transition-colors group"
          >
            <svg
              className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span>Back</span>
          </button>

          {/* Match Title */}
          {match && (
            <div className="mb-8">
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-3">
                {match.title}
              </h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-dark-300">
                  <span className="font-semibold">{match.teams.home.name}</span>
                  <span className="text-dark-400">vs</span>
                  <span className="font-semibold">{match.teams.away.name}</span>
                </div>
                {match.popular && (
                  <span className="inline-flex items-center space-x-1 px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-xs font-bold text-purple-400">
                    <svg
                      className="w-3 h-3"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    Popular
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Video Player Container */}
          <div className="rounded-2xl overflow-hidden shadow-2xl mb-8">
            <CustomPlayer stream={stream} loading={false} error={error} />
          </div>

          {/* Stream Info */}
          {stream && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Language */}
              <div className="bg-gradient-to-br from-dark-800/40 to-dark-900/40 backdrop-blur-md border border-dark-700/30 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/30">
                    <svg
                      className="w-5 h-5 text-blue-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M4.3 12.92l10.88-1.23L4.3 10.5V12.92zM2.6 4.9h14.8M2.6 15.1h14.8" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-dark-400 uppercase tracking-wider">
                      Language
                    </p>
                    <p className="text-base font-semibold text-white">
                      {stream.language}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quality */}
              <div className="bg-gradient-to-br from-dark-800/40 to-dark-900/40 backdrop-blur-md border border-dark-700/30 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/30">
                    <svg
                      className="w-5 h-5 text-purple-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zm12 2v4m0 0v4m0-4h4m-4 0h-4" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-dark-400 uppercase tracking-wider">
                      Quality
                    </p>
                    <p className="text-base font-semibold text-white">
                      {stream.hd ? '1080p HD' : 'SD'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Source */}
              <div className="bg-gradient-to-br from-dark-800/40 to-dark-900/40 backdrop-blur-md border border-dark-700/30 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-green-500/10 border border-green-500/30">
                    <svg
                      className="w-5 h-5 text-green-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-dark-400 uppercase tracking-wider">
                      Source
                    </p>
                    <p className="text-base font-semibold text-white capitalize">
                      {stream.source}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
