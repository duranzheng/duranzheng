import React from 'react';
import Icons from './Icons';
import type { StoredPodcast, PodcastGenerationStatus } from '../types';

interface PodcastGeneratorProps {
  day: number;
  title: string;
  content: string;
  onGeneratePodcast: (day: number, title: string, content: string) => void;
  storedPodcast: StoredPodcast | null;
  generationStatus: PodcastGenerationStatus | null;
  playAudio: (audioBase64: string, day: number) => void;
  isPlaying: boolean;
  currentlyPlayingId: number | null;
}

const PodcastGenerator: React.FC<PodcastGeneratorProps> = ({ 
  day,
  title,
  content, 
  onGeneratePodcast, 
  storedPodcast,
  generationStatus,
  playAudio, 
  isPlaying, 
  currentlyPlayingId 
}) => {
  const isThisPodcastPlaying = isPlaying && currentlyPlayingId === day;
  const isGenerating = generationStatus?.status === 'generating';
  const hasError = generationStatus?.status === 'error';

  const handleGenerate = () => {
    if (!isGenerating) {
        onGeneratePodcast(day, title, content);
    }
  };

  const handlePlayPause = () => {
    if (storedPodcast) {
        playAudio(storedPodcast.audioBase64, day);
    }
  };

  const renderContent = () => {
    if (isGenerating) {
      return (
        <button 
          disabled
          className="w-full py-3 px-4 bg-primary text-primary-content font-bold uppercase rounded-xl border-b-4 border-primary-dark shadow-duo-button shadow-primary-dark"
        >
          <span className="flex items-center justify-center">
            <Icons name="Spinner" className="w-5 h-5 mr-2" />
            生成中... (离开页面也不会中断)
          </span>
        </button>
      );
    }

    if (hasError) {
      return (
        <div>
          <p className="mb-4 text-sm text-error bg-error/10 p-3 rounded-lg">{`错误: ${generationStatus.errorMessage}`}</p>
          <button 
            onClick={handleGenerate} 
            className="w-full py-3 px-4 bg-primary text-primary-content font-bold uppercase rounded-xl border-b-4 border-primary-dark shadow-duo-button shadow-primary-dark transition-all duration-150 active:translate-y-1 active:border-b-0"
          >
            重试
          </button>
        </div>
      );
    }
    
    if (storedPodcast) {
      return (
        <div className="mt-4 flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={handlePlayPause}
            className="w-full sm:w-auto flex-grow py-3 px-4 bg-primary text-primary-content font-bold uppercase rounded-xl border-b-4 border-primary-dark shadow-duo-button shadow-primary-dark transition-all duration-150 active:translate-y-1 active:border-b-0 flex items-center justify-center gap-2"
          >
            {isThisPodcastPlaying ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M6.75 5.25a.75.75 0 00-.75.75v12a.75.75 0 001.5 0V6a.75.75 0 00-.75-.75zm9 0a.75.75 0 00-.75.75v12a.75.75 0 001.5 0V6a.75.75 0 00-.75-.75z" clipRule="evenodd" /></svg>
                暂停
              </>
            ) : (
              <>
                <Icons name="Play" className="w-5 h-5" />
                播放播客
              </>
            )}
          </button>
          <button
            onClick={handleGenerate} 
            className="w-full sm:w-auto py-3 px-4 bg-base-200 text-secondary font-bold uppercase rounded-xl border-b-4 border-base-300 transition-all duration-150 active:translate-y-1 active:border-b-0"
          >
            重新生成
          </button>
        </div>
      );
    }

    // Default state: show generate button
    return (
      <button 
        onClick={handleGenerate} 
        className="w-full py-3 px-4 bg-primary text-primary-content font-bold uppercase rounded-xl border-b-4 border-primary-dark shadow-duo-button shadow-primary-dark transition-all duration-150 active:translate-y-1 active:border-b-0"
      >
        生成今日播客
      </button>
    );
  };


  return (
    <section className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-t-secondary">
      <div className="flex items-center gap-3 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-neutral-focus">
            <path d="M7.5 3A4.5 4.5 0 003 7.5v.75a.75.75 0 001.5 0V7.5a3 3 0 013-3h9a3 3 0 013 3v9a3 3 0 01-3 3h-2.25a.75.75 0 000 1.5H16.5a4.5 4.5 0 004.5-4.5v-9A4.5 4.5 0 0016.5 3h-9z" />
            <path d="M.75 12.75a.75.75 0 000 1.5h1.5a.75.75 0 000-1.5H.75zM3 9.75A.75.75 0 013.75 9h1.5a.75.75 0 010 1.5H3.75A.75.75 0 013 9.75zM5.25 12a.75.75 0 00-.75.75v1.5a.75.75 0 001.5 0v-1.5a.75.75 0 00-.75-.75zM7.5 6.75a.75.75 0 00-.75.75v5.25a.75.75 0 001.5 0V7.5a.75.75 0 00-.75-.75z" />
        </svg>
        <h2 className="text-2xl font-bold text-neutral-focus">生成播客</h2>
      </div>
      <p className="text-slate-600 text-sm mb-6">随时随地学习！生成一份音频播客，总结今天的核心概念，巩固你的知识。</p>
      
      {renderContent()}

    </section>
  );
};

export default PodcastGenerator;