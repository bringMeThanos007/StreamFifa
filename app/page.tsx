'use client';

/**
 * Home Page
 * Displays all available football matches
 */

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MatchCard } from '@/components/MatchCard';
import { getFootballMatches } from '@/lib/matches';
import { Match } from '@/lib/types';

export default function Home() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        setError(null);

        const result = await getFootballMatches();

        if (!result.success) {
          throw new Error(result.error || 'Failed to fetch matches');
        }

        if (!result.matches) {
          throw new Error('No matches received');
        }

        setMatches(result.matches);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'An unexpected error occurred';
        setError(errorMessage);
        console.error('Matches fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  const isMatchLive = (matchDate: number): boolean => {
    const now = Date.now();
    return now >= matchDate - 10 * 60 * 1000;
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-950 relative overflow-hidden">
      {/* Background Image with Full Opacity */}
      <div
        className="fixed inset-0 bg-cover bg-center opacity-100 pointer-events-none"
        style={{
          backgroundImage: 'url("/background.jpg")'
        }}
      />
      {/* Light Overlay for better content visibility */}
      <div className="fixed inset-0 bg-gradient-to-b from-dark-950/50 via-dark-950/40 to-dark-950/50 pointer-events-none" />

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow pt-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto py-12">
          {/* Header */}
          <div className="mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-3">
              Football Matches
            </h2>
            <p className="text-dark-300 text-lg">
              Watch the best matches live with crystal-clear quality
            </p>
          </div>

          {/* Error State */}
          {error && (
            <div className="mb-8 p-6 bg-red-950/20 border border-red-500/30 rounded-lg backdrop-blur-sm">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <svg
                    className="h-5 w-5 text-red-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-red-400">Error</p>
                  <p className="text-sm text-red-300 mt-1">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="bg-gradient-to-br from-dark-800/40 to-dark-900/40 backdrop-blur-md rounded-xl overflow-hidden border border-dark-700/30 animate-pulse"
                >
                  <div className="h-48 bg-dark-700"></div>
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-dark-700 rounded w-3/4"></div>
                    <div className="h-3 bg-dark-700 rounded"></div>
                    <div className="h-3 bg-dark-700 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Matches Grid */}
          {!loading && matches.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
              {matches.map((match) => (
                <MatchCard
                  key={match.id}
                  match={match}
                  isLive={isMatchLive(match.date)}
                />
              ))}
            </div>
          )}

          {/* No Matches State */}
          {!loading && matches.length === 0 && !error && (
            <div className="text-center py-12">
              <svg
                className="mx-auto h-12 w-12 text-dark-500 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
              <p className="text-dark-400 text-lg">No matches available</p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
