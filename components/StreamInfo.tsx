'use client';

/**
 * StreamInfo Component
 * Displays stream metadata (language, quality, source)
 */

import { Stream } from '@/lib/types';

interface StreamInfoProps {
  stream: Stream | null;
  loading: boolean;
}

export const StreamInfo = ({ stream, loading }: StreamInfoProps) => {
  if (!stream && !loading) {
    return null;
  }

  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Language */}
      <div className="bg-gradient-to-br from-dark-800/40 to-dark-900/40 backdrop-blur-md border border-dark-700/30 rounded-lg p-4 hover:border-dark-600/50 transition-colors">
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
            <p className="text-base font-semibold text-white capitalize">
              {stream?.language || '-'}
            </p>
          </div>
        </div>
      </div>

      {/* Quality */}
      <div className="bg-gradient-to-br from-dark-800/40 to-dark-900/40 backdrop-blur-md border border-dark-700/30 rounded-lg p-4 hover:border-dark-600/50 transition-colors">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/30">
            <svg
              className="w-5 h-5 text-purple-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H7a1 1 0 01-1-1v-6z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <p className="text-xs text-dark-400 uppercase tracking-wider">
              Quality
            </p>
            <p className="text-base font-semibold text-white">
              <span className="inline-block px-2 py-1 rounded bg-green-500/20 text-green-400 text-sm">
                {stream?.hd ? 'HD' : 'SD'}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Source */}
      <div className="bg-gradient-to-br from-dark-800/40 to-dark-900/40 backdrop-blur-md border border-dark-700/30 rounded-lg p-4 hover:border-dark-600/50 transition-colors">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30">
            <svg
              className="w-5 h-5 text-amber-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10.5 1.5H5.75A2.25 2.25 0 003.5 3.75v12.5A2.25 2.25 0 005.75 18.5h8.5a2.25 2.25 0 002.25-2.25V6.5m-7-5v5h5M7 13.5h6M7 16h6" />
            </svg>
          </div>
          <div>
            <p className="text-xs text-dark-400 uppercase tracking-wider">
              Source
            </p>
            <p className="text-base font-semibold text-white capitalize">
              {stream?.source || '-'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
