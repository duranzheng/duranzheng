import React from 'react';
import type { StoredPodcast, PodcastGenerationStatus } from '../types';
import Icons from './Icons';

interface PodcastPlaylistProps {
  podcasts: StoredPodcast[];
  generationStatus: Record<number, PodcastGenerationStatus>;
  onPlay: (audioBase64: string, day: number) => void;
  currentlyPlayingId: number | null;
  isPlaying: boolean;
}

const PodcastPlaylist: React.FC<PodcastPlaylistProps> = ({ podcasts, generationStatus, onPlay, currentlyPlayingId, isPlaying }) => {
  const generatingItems = Object.values(generationStatus)
    .filter((status: PodcastGenerationStatus) => status.status === 'generating' && !podcasts.some(p => p.day === status.day));
    
  const hasContent = podcasts.length > 0 || generatingItems.length > 0;

  return (
    <div className="mt-10">
      <div className="p-4 bg-primary text-white rounded-lg mb-6 shadow-md">
        <h3 className="text-lg font-bold">我的播客列表</h3>
      </div>
      
      {!hasContent ? (
        <div className="p-4 text-center bg-white rounded-lg shadow-sm">
            <p className="text-sm text-slate-500">您生成的播客将显示在这里。</p>
        </div>
      ) : (
        <div className="space-y-2">
          {podcasts.map((podcast) => {
            const isCurrentlyPlaying = isPlaying && currentlyPlayingId === podcast.day;
            return (
              <div key={`podcast-${podcast.day}`} className="flex items-center gap-3 p-2 bg-white rounded-lg shadow-sm">
                <button
                  onClick={() => onPlay(podcast.audioBase64, podcast.day)}
                  className="p-2 rounded-full hover:bg-base-200 transition-colors"
                  aria-label={isCurrentlyPlaying ? `暂停 ${podcast.title}` : `播放 ${podcast.title}`}
                >
                  {isCurrentlyPlaying ? (
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-secondary"><path fillRule="evenodd" d="M6.75 5.25a.75.75 0 00-.75.75v12a.75.75 0 001.5 0V6a.75.75 0 00-.75-.75zm9 0a.75.75 0 00-.75.75v12a.75.75 0 001.5 0V6a.75.75 0 00-.75-.75z" clipRule="evenodd" /></svg>
                  ) : (
                    <Icons name="Play" className="w-6 h-6 text-secondary" />
                  )}
                </button>
                <div className="flex-grow min-w-0">
                  <p className="font-bold text-sm text-neutral-focus truncate" title={`课程 ${podcast.day}: ${podcast.title}`}>
                    课程 {podcast.day}: {podcast.title}
                  </p>
                </div>
              </div>
            );
          })}
          {generatingItems.map((status: PodcastGenerationStatus) => (
             <div key={`generating-${status.day}`} className="flex items-center gap-3 p-2 bg-white rounded-lg shadow-sm opacity-70">
                <div className="p-2">
                    <Icons name="Spinner" className="w-6 h-6 text-secondary" />
                </div>
                <div className="flex-grow min-w-0">
                    <p className="font-bold text-sm text-neutral-focus truncate" title={`课程 ${status.day}: ${status.title}`}>
                        课程 {status.day}: {status.title}
                    </p>
                    <p className="text-xs text-slate-500">生成中...</p>
                </div>
             </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PodcastPlaylist;
