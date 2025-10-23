import React from 'react';
import type { Day, StoredPodcast, PodcastGenerationStatus } from '../types';
import Icons from './Icons';
import VisualizationRenderer from './visualizations/VisualizationRenderer';
import GeminiQA from './GeminiQA';
import PodcastGenerator from './PodcastGenerator';

interface DayViewProps {
  day: Day;
  completedDays: Set<number>;
  onMarkAsCompleted: (dayNumber: number) => void;
  onGeneratePodcast: (day: number, title: string, content: string) => void;
  storedPodcast: StoredPodcast | null;
  generationStatus: PodcastGenerationStatus | null;
  playAudio: (audioBase64: string, day: number) => void;
  isPlaying: boolean;
  currentlyPlayingId: number | null;
}

const SectionCard: React.FC<{ section: Day['sections'][0], className?: string }> = ({ section, className }) => {
  const renderContent = (content: string) => {
    return content.split('\n\n').map((paragraph, pIndex) => (
      <p key={pIndex}>
        {paragraph.split(/(\*\*.*?\*\*)/).filter(Boolean).map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={i} className="font-bold text-neutral-focus">{part.slice(2, -2)}</strong>;
          }
          return part;
        })}
      </p>
    ));
  };

  const colorMap = {
    BookOpen: 'border-secondary',
    Case: 'border-accent',
    Lightbulb: 'border-primary',
  };

  const borderColor = colorMap[section.icon] || 'border-base-300';
  
  // Handle both single and array of visualizations
  const visualizations = Array.isArray(section.visualization) 
    ? section.visualization 
    : (section.visualization ? [section.visualization] : []);

  return (
    <section className={`bg-white rounded-lg shadow-sm overflow-hidden border-t-4 ${borderColor} ${className}`}>
      <div className="p-5 sm:p-6 border-b border-base-200">
        <div className="flex items-center gap-4">
          <Icons name={section.icon} className="w-6 h-6 text-neutral-focus flex-shrink-0" />
          <h3 className="text-xl md:text-2xl font-bold text-neutral-focus leading-tight">{section.title}</h3>
        </div>
      </div>
      
      <div className="p-5 sm:p-6">
        {visualizations.length > 0 && (
          <div className="space-y-6 mb-6">
            {visualizations.map((viz, index) => (
              <div key={index} className="-mx-5 sm:-mx-6 p-4 bg-base-100">
                <VisualizationRenderer 
                  componentName={viz.componentName}
                  alt={viz.alt}
                />
              </div>
            ))}
          </div>
        )}
        <div className="prose max-w-none text-slate-700 space-y-4 text-base leading-relaxed">
          {renderContent(section.content)}
        </div>
      </div>
    </section>
  );
};

const DayView: React.FC<DayViewProps> = ({ 
    day, 
    completedDays, 
    onMarkAsCompleted,
    onGeneratePodcast,
    storedPodcast,
    generationStatus,
    playAudio,
    isPlaying,
    currentlyPlayingId
}) => {
  const geminiContext = `
    课程 ${day.day}: ${day.title}
    ${day.sections.map(section => `
      Section: ${section.title}
      Content: ${section.content}
    `).join('\n')}
  `.trim();

  const isCompleted = completedDays.has(day.day);
  
  return (
    <div className="space-y-8 md:space-y-12">
      <article>
        <header className="mb-6 md:mb-8 border-b border-base-300 pb-4 md:pb-6">
          <p className="text-sm md:text-base font-semibold uppercase text-secondary mb-2">课程 {day.day}</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-focus leading-tight tracking-tight">{day.title}</h2>
        </header>

        <div className="space-y-8">
          {day.sections.map((section, index) => (
            <SectionCard key={index} section={section} />
          ))}
        </div>

        {day.resources && day.resources.length > 0 && (
          <section className="mt-8 md:mt-12">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <Icons name="Link" className="w-6 h-6 text-neutral" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-focus">学习资源</h3>
            </div>
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <ul className="divide-y divide-base-200">
                {day.resources.map((resource, index) => (
                  <li key={index}>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-5 hover:bg-base-100 group transition-colors duration-150"
                    >
                      <Icons 
                        name={resource.type === 'video' ? 'VideoCamera' : 'DocumentText'} 
                        className="w-5 h-5 text-slate-400 group-hover:text-secondary flex-shrink-0" 
                      />
                      <span className="flex-1 font-semibold text-neutral-focus group-hover:text-secondary">{resource.title}</span>
                       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-slate-400 flex-shrink-0 group-hover:text-secondary transition-colors duration-150">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </article>
      
      <div className="space-y-8 mt-8">
        <GeminiQA context={geminiContext} />
        <PodcastGenerator 
          day={day.day}
          title={day.title}
          content={geminiContext}
          onGeneratePodcast={onGeneratePodcast}
          storedPodcast={storedPodcast}
          generationStatus={generationStatus}
          playAudio={playAudio}
          isPlaying={isPlaying}
          currentlyPlayingId={currentlyPlayingId}
        />
      </div>

      <section className="mt-8 md:mt-12 py-6 text-center">
        {isCompleted ? (
          <div className="inline-flex items-center gap-3 p-4 bg-primary/10 text-primary-dark font-bold rounded-lg border-2 border-primary/20">
            <Icons name="CheckCircle" className="w-8 h-8" />
            <span className="text-xl">课程已完成</span>
          </div>
        ) : (
          <button
            onClick={() => onMarkAsCompleted(day.day)}
            className="px-8 py-4 text-lg text-white bg-primary rounded-xl border-b-4 border-primary-dark font-extrabold uppercase transition-all duration-150 active:translate-y-1 active:border-b-0 hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary shadow-lg hover:shadow-xl"
          >
            标记为已完成并继续
          </button>
        )}
      </section>
    </div>
  );
};

export default DayView;