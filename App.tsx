import React, { useState, useRef, useEffect } from 'react';
import { courseData } from './data/courseData';
import type { Day, StoredPodcast, PodcastGenerationStatus } from './types';
import Timeline from './services/Timeline';
import DayView from './components/DayView';
import Icons from './components/Icons';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import PodcastPlaylist from './components/PodcastPlaylist';

const App: React.FC = () => {
  const [activeDay, setActiveDay] = useState<Day | null>(null);
  const [completedDays, setCompletedDays] = useState<Set<number>>(new Set());
  const [storedPodcasts, setStoredPodcasts] = useState<StoredPodcast[]>([]);
  const [podcastGenerationStatus, setPodcastGenerationStatus] = useState<Record<number, PodcastGenerationStatus>>({});
  const mainRef = useRef<HTMLElement>(null);
  
  const { playAudio, stopAudio, isPlaying, currentlyPlayingId } = useAudioPlayer();

  useEffect(() => {
    try {
      // Load completed days
      const storedCompleted = localStorage.getItem('completedDays');
      const loadedCompletedDays = storedCompleted ? new Set(JSON.parse(storedCompleted) as number[]) : new Set<number>();
      setCompletedDays(loadedCompletedDays);

      // Load stored podcasts
      const storedPodcastsRaw = localStorage.getItem('storedPodcasts');
      const loadedPodcasts = storedPodcastsRaw ? (JSON.parse(storedPodcastsRaw) as StoredPodcast[]) : [];
      loadedPodcasts.sort((a, b) => a.day - b.day);
      setStoredPodcasts(loadedPodcasts);

      // Determine starting day
      const allDays: Day[] = courseData.units.flatMap(unit => unit.days);
      let lastCompletedDay = 0;
      if (loadedCompletedDays.size > 0) {
        lastCompletedDay = Math.max(...Array.from(loadedCompletedDays.values()));
      }
      const nextDayNumber = lastCompletedDay + 1;
      let initialDay = allDays.find(d => d.day === nextDayNumber);
      if (!initialDay) {
        initialDay = allDays.find(d => d.day === lastCompletedDay) || allDays[0];
      }
      setActiveDay(initialDay);

    } catch (error) {
      console.error("Failed to load course progress:", error);
      setActiveDay(courseData.units[0].days[0]);
    }
  }, []);

  const handleSetActiveDay = (day: Day) => {
    setActiveDay(day);
    mainRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleMarkAsCompleted = (dayNumber: number) => {
    const newCompletedDays = new Set(completedDays);
    newCompletedDays.add(dayNumber);
    setCompletedDays(newCompletedDays);
    localStorage.setItem('completedDays', JSON.stringify(Array.from(newCompletedDays)));

    const allDays: Day[] = courseData.units.flatMap(unit => unit.days);
    const nextDay = allDays.find(d => d.day === dayNumber + 1);
    if (nextDay) {
      handleSetActiveDay(nextDay);
    }
  };
  
  const handleGeneratePodcast = async (day: number, title: string, content: string) => {
    // If this podcast is playing, stop it before regenerating.
    if (isPlaying && currentlyPlayingId === day) {
      stopAudio();
    }
    
    setPodcastGenerationStatus(prev => ({
      ...prev,
      [day]: { day, title, status: 'generating' }
    }));

    try {
      const { generatePodcastScript, generatePodcastAudio } = await import('./services/geminiService');
      
      const script = await generatePodcastScript(content);
      if (!script || script.startsWith("Sorry")) {
        throw new Error("未能成功生成播客文稿。");
      }

      const base64Audio = await generatePodcastAudio(script);
      if (base64Audio) {
        const newPodcast: StoredPodcast = { day, title, audioBase64: base64Audio };
        
        // Add to stored podcasts
        setStoredPodcasts(prevPodcasts => {
          const otherPodcasts = prevPodcasts.filter(p => p.day !== newPodcast.day);
          const updatedPodcasts = [...otherPodcasts, newPodcast];
          updatedPodcasts.sort((a, b) => a.day - b.day);
          localStorage.setItem('storedPodcasts', JSON.stringify(updatedPodcasts));
          return updatedPodcasts;
        });

        // Remove from generation status
        setPodcastGenerationStatus(prev => {
          const newState = { ...prev };
          delete newState[day];
          return newState;
        });

      } else {
        throw new Error("未能成功生成播客音频。");
      }
    } catch (e) {
      const errorMessage = (e as Error).message || "发生未知错误。";
      setPodcastGenerationStatus(prev => ({
        ...prev,
        [day]: { ...(prev[day] || { day, title }), status: 'error', errorMessage }
      }));
      console.error(e);
    }
  };

  if (!activeDay) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
          <Icons name="Spinner" className="w-12 h-12" />
      </div>
    );
  }

  return (
    <div className="min-h-screen font-sans">
      <header className="bg-white border-b-2 border-base-300 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center font-extrabold text-white text-2xl">
              P
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-neutral-focus">产品经理的大模型第一课</h1>
              <p className="text-sm text-slate-500">从基础模型到自主体：产品经理的战略指南</p>
            </div>
          </div>
        </div>
      </header>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <Timeline 
                courseData={courseData} 
                activeDay={activeDay} 
                setActiveDay={handleSetActiveDay}
                completedDays={completedDays} 
              />
              <PodcastPlaylist
                podcasts={storedPodcasts}
                generationStatus={podcastGenerationStatus}
                onPlay={playAudio}
                currentlyPlayingId={currentlyPlayingId}
                isPlaying={isPlaying}
              />
            </div>
          </aside>
          
          <main ref={mainRef} className="lg:col-span-3 scroll-mt-24">
            <DayView 
              day={activeDay}
              completedDays={completedDays}
              onMarkAsCompleted={handleMarkAsCompleted}
              onGeneratePodcast={handleGeneratePodcast}
              storedPodcast={storedPodcasts.find(p => p.day === activeDay.day) || null}
              generationStatus={podcastGenerationStatus[activeDay.day] || null}
              playAudio={playAudio}
              isPlaying={isPlaying}
              currentlyPlayingId={currentlyPlayingId}
            />
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;