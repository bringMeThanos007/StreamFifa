'use client';

/**
 * CustomPlayer Component
 * Responsive video player with fullscreen support and error handling
 */

import { useState, useRef } from 'react';
import { Stream } from '@/lib/types';

interface CustomPlayerProps {
  stream: Stream | null;
  loading: boolean;
  error: string | null;
}

export const CustomPlayer = ({
  stream,
  loading,
  error,
}: CustomPlayerProps) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [iframeError, setIframeError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleFullscreen = () => {
    if (containerRef.current) {
      if (!isFullscreen) {
        containerRef.current
          .requestFullscreen?.()
          .catch(() => setIsFullscreen(false));
        setIsFullscreen(true);
      } else {
        document.exitFullscreen?.();
        setIsFullscreen(false);
      }
    }
  };

  const handleIframeError = () => {
    setIframeError(true);
  };

  return (
    <div
      ref={containerRef}
      className={`w-full bg-dark-950 rounded-xl overflow-hidden shadow-2xl border border-dark-700/30 transition-all duration-300 ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''
      }`}
    >
      {/* Loading State */}
      {loading && (
        <div className="w-full aspect-video bg-gradient-to-br from-dark-800 to-dark-900 flex items-center justify-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="relative w-12 h-12">
              <div className="absolute inset-0 rounded-full border-4 border-dark-700"></div>
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-500 animate-spin"></div>
            </div>
            <p className="text-dark-400 text-sm animate-pulse">
              Loading stream...
            </p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="w-full aspect-video bg-gradient-to-br from-red-950 to-dark-900 flex items-center justify-center p-6">
          <div className="text-center">
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-500/10 border border-red-500/30">
              <svg
                className="w-6 h-6 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="text-red-400 font-medium mb-2">Stream Error</p>
            <p className="text-dark-400 text-sm mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors text-sm font-medium border border-blue-500/30"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Iframe Error State */}
      {iframeError && stream && (
        <div className="w-full aspect-video bg-gradient-to-br from-amber-950 to-dark-900 flex items-center justify-center p-6">
          <div className="text-center">
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30">
              <svg
                className="w-6 h-6 text-amber-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="text-amber-400 font-medium mb-2">
              Embedding Not Supported
            </p>
            <p className="text-dark-400 text-sm mb-4">
              This stream source does not allow embedding. Please{' '}
              <a
                href={stream.embedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                open it directly
              </a>
              .
            </p>
          </div>
        </div>
      )}

      {/* Video Player */}
      {stream && !error && !loading && !iframeError && (
        <div className="relative group bg-dark-950">
          <iframe
            src={stream.embedUrl}
            title="Live Stream Player"
            allowFullScreen
            className="w-full aspect-video"
            onError={handleIframeError}
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          />

          {/* Player Controls Overlay */}
          <div className="absolute top-4 right-4 flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleFullscreen}
              className="p-2 bg-dark-900/50 hover:bg-dark-900/80 rounded-lg transition-colors backdrop-blur-sm border border-dark-700/50"
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            >
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isFullscreen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 20v-4m0 4h4m-4-4l5-5m11 5v4m0-4h-4m4 0l-5-5"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Stream Status Indicator */}
          <div className="absolute top-4 left-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-red-500/20 border border-red-500/30 rounded-full backdrop-blur-sm">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-red-400">LIVE</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
