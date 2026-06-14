'use client';

/**
 * MatchCard Component
 * Displays a football match as a clickable card
 */

import { Match } from '@/lib/types';
import Link from 'next/link';
import Image from 'next/image';

interface MatchCardProps {
  match: Match;
  isLive: boolean;
}

export const MatchCard = ({ match, isLive }: MatchCardProps) => {
  const matchDate = new Date(match.date);
  const formattedDate = matchDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
  const formattedTime = matchDate.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const CardContent = (
    <div className="relative h-full flex flex-col group cursor-pointer">
      {/* Poster Image Container */}
      <div className="relative h-48 bg-dark-800 overflow-hidden rounded-t-xl">
        <Image
          src="/card.png"
          alt={match.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent" />

        {/* Badge */}
        <div className="absolute top-3 right-3">
          {isLive ? (
            <div className="inline-flex items-center space-x-1 px-3 py-1 bg-red-500/90 rounded-full backdrop-blur-sm">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span className="text-xs font-bold text-white">LIVE</span>
            </div>
          ) : (
            <div className="inline-flex items-center space-x-1 px-3 py-1 bg-dark-700/90 rounded-full backdrop-blur-sm">
              <span className="text-xs font-semibold text-dark-300">UPCOMING</span>
            </div>
          )}
        </div>

        {/* Popular Badge */}
        {match.popular && (
          <div className="absolute top-3 left-3">
            <div className="inline-flex items-center space-x-1 px-2 py-1 bg-purple-500/90 rounded-full backdrop-blur-sm">
              <svg
                className="w-3 h-3 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-xs font-bold text-white">POPULAR</span>
            </div>
          </div>
        )}
      </div>

      {/* Content Container */}
      <div className="flex-grow p-4 bg-gradient-to-b from-dark-900/80 to-dark-950/80 backdrop-blur-sm rounded-b-xl border border-dark-700/30 group-hover:border-dark-600/50 transition-colors">
        {/* Title */}
        <h3 className="text-base font-bold text-white mb-3 line-clamp-2 group-hover:text-blue-400 transition-colors">
          {match.title}
        </h3>

        {/* Teams */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-dark-300 font-medium">
              {match.teams.home.name}
            </span>
            <span className="text-xs text-dark-400">vs</span>
            <span className="text-dark-300 font-medium">
              {match.teams.away.name}
            </span>
          </div>
        </div>

        {/* Date and Time */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-1 text-dark-400">
            <svg
              className="w-3 h-3"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M6 2a1 1 0 00-1 1v2H4a2 2 0 00-2 2v2h16V7a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v2H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h.01a1 1 0 100-2H6zm3 0a1 1 0 000 2h.01a1 1 0 100-2H9zm3 0a1 1 0 000 2h.01a1 1 0 100-2H12zm3 0a1 1 0 000 2h.01a1 1 0 100-2H15zm-9 5a1 1 0 10-2 0 1 1 0 002 0zm3 0a1 1 0 10-2 0 1 1 0 002 0zm3 0a1 1 0 10-2 0 1 1 0 002 0z"
                clipRule="evenodd"
              />
            </svg>
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center space-x-1 text-dark-400">
            <svg
              className="w-3 h-3"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00-.447.894l1.001 5.7a1 1 0 001.894 0l1.001-5.7A1 1 0 0011 10.75V6z"
                clipRule="evenodd"
              />
            </svg>
            <span>{formattedTime}</span>
          </div>
        </div>
      </div>

      {/* Disabled Overlay for non-live matches */}
      {!isLive && (
        <div className="absolute inset-0 bg-dark-950/40 rounded-xl flex items-center justify-center backdrop-blur-sm group-hover:bg-dark-950/20 transition-colors">
          <span className="text-dark-400 text-sm font-medium">
            Match not live yet
          </span>
        </div>
      )}
    </div>
  );

  return isLive ? (
    <Link href={`/match/${match.id}`}>
      <div className="bg-gradient-to-br from-dark-800/40 to-dark-900/40 backdrop-blur-md rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-dark-700/30 overflow-hidden hover:border-blue-500/50 hover:-translate-y-1">
        {CardContent}
      </div>
    </Link>
  ) : (
    <div className="bg-gradient-to-br from-dark-800/40 to-dark-900/40 backdrop-blur-md rounded-xl shadow-lg border border-dark-700/30 overflow-hidden">
      {CardContent}
    </div>
  );
};
