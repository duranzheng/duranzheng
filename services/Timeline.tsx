
import React, { useState, useEffect, useRef } from 'react';
import type { Course, Day } from '../types';
import Icons from '../components/Icons';

interface TimelineProps {
  courseData: Course;
  activeDay: Day;
  setActiveDay: (day: Day) => void;
  completedDays: Set<number>;
}

const Timeline: React.FC<TimelineProps> = ({ courseData, activeDay, setActiveDay, completedDays }) => {
  const [expandedUnits, setExpandedUnits] = useState<Set<number>>(new Set());
  const timelineRef = useRef<HTMLDivElement>(null);
  const lastScrollTime = useRef<number>(Date.now());

  useEffect(() => {
    if (activeDay) {
      const activeUnit = courseData.units.find(unit => unit.days.some(d => d.day === activeDay.day));
      if (activeUnit && !expandedUnits.has(activeUnit.unit)) {
         setExpandedUnits(prev => new Set(prev).add(activeUnit.unit));
      }
    }
  }, [activeDay, courseData.units, expandedUnits]);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();

      const now = Date.now();
      if (now - lastScrollTime.current < 200) { // Throttle scroll events
        return;
      }
      lastScrollTime.current = now;

      const allDays = courseData.units.flatMap(unit => unit.days);
      const currentIndex = allDays.findIndex(d => d.day === activeDay.day);

      if (e.deltaY > 0) { // Scrolling down
        if (currentIndex < allDays.length - 1) {
          setActiveDay(allDays[currentIndex + 1]);
        }
      } else { // Scrolling up
        if (currentIndex > 0) {
          setActiveDay(allDays[currentIndex - 1]);
        }
      }
    };
    
    const timelineElement = timelineRef.current;
    if (timelineElement) {
      timelineElement.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      if (timelineElement) {
        timelineElement.removeEventListener('wheel', handleWheel);
      }
    };
  }, [activeDay, courseData, setActiveDay]);

  const handleToggleUnit = (unitNumber: number) => {
    setExpandedUnits(prevExpanded => {
      const newExpanded = new Set(prevExpanded);
      if (newExpanded.has(unitNumber)) {
        newExpanded.delete(unitNumber);
      } else {
        newExpanded.add(unitNumber);
      }
      return newExpanded;
    });
  };

  return (
    <div ref={timelineRef}>
      {courseData.units.map((unit) => {
        const isExpanded = expandedUnits.has(unit.unit);
        return (
          <div key={unit.unit} className="mb-6 border-b-2 border-base-200 last:border-b-0 last:mb-0">
            <button
              onClick={() => handleToggleUnit(unit.unit)}
              className="w-full flex items-center justify-between p-4 bg-secondary text-white rounded-t-lg shadow-md hover:bg-secondary-dark transition-colors duration-200"
              aria-expanded={isExpanded}
              aria-controls={`unit-content-${unit.unit}`}
            >
              <div>
                <p className="text-sm font-bold uppercase">Unit {unit.unit}</p>
                <h3 className="text-lg font-bold text-left">{unit.title}</h3>
              </div>
              <Icons name="ChevronDown" className={`w-6 h-6 transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
            </button>
            
            <div
              id={`unit-content-${unit.unit}`}
              className={`grid transition-all duration-500 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden bg-white rounded-b-lg shadow-md">
                <div className="flex flex-col p-2">
                  {unit.days.map((day, index) => {
                    const isActive = activeDay.day === day.day;
                    const isCompleted = completedDays.has(day.day);
                    const isPreviousDayCompleted = index > 0 && completedDays.has(unit.days[index - 1].day);

                    return (
                      <button
                        key={day.day}
                        onClick={() => setActiveDay(day)}
                        className="flex items-center w-full text-left group p-1 sm:p-2 rounded-lg hover:bg-base-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary transition-colors"
                        aria-current={isActive}
                      >
                        <div className="relative w-16 h-24 flex-shrink-0 flex items-center justify-center">
                          {/* Top connector line */}
                          {index !== 0 && (
                            <div className={`absolute bottom-1/2 w-1 h-1/2 mb-8 ${isPreviousDayCompleted ? 'bg-primary' : 'bg-base-300'} transition-colors duration-300`}></div>
                          )}
                          {/* Bottom connector line */}
                          {index !== unit.days.length - 1 && (
                            <div className={`absolute top-1/2 w-1 h-1/2 mt-8 ${isCompleted ? 'bg-primary' : 'bg-base-300'} transition-colors duration-300`}></div>
                          )}
                          
                          {/* Inlined DayNode Visual */}
                          <div
                            className="relative w-16 h-16 flex items-center justify-center transition-transform duration-300"
                            style={{ transform: isActive ? 'scale(1.1)' : 'scale(1)', transition: 'transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                          >
                            <svg className="absolute w-full h-full" viewBox="0 0 64 64" fill="none">
                              <path 
                                d="M32 2 L60 18 V50 L32 62 L4 50 V18 Z" 
                                className={`transition-all duration-300 ${
                                  isActive ? 'fill-secondary' : 
                                  isCompleted ? 'fill-primary' : 
                                  'fill-base-300 group-hover:fill-secondary/20'
                                }`}
                              />
                              <path 
                                d="M32 2 L60 18 V50 L32 62 L4 50 V18 Z" 
                                strokeWidth="4"
                                className={`transition-all duration-300 ${
                                  isActive || isCompleted ? 'stroke-white' : 'stroke-base-200'
                                }`}
                              />
                            </svg>
                            <div className="relative z-10 flex flex-col items-center justify-center leading-none">
                              {isCompleted && !isActive ? (
                                  <Icons name="CheckCircle" className="w-8 h-8 text-white" />
                              ) : (
                                  <>
                                      <span className={`font-bold text-[10px] uppercase transition-colors duration-300 ${
                                        isActive || isCompleted ? 'text-white' : 'text-slate-500'
                                      }`}>课程</span>
                                      <span className={`font-extrabold text-lg transition-colors duration-300 ${
                                        isActive || isCompleted ? 'text-white' : 'text-slate-500'
                                      }`}>{day.day}</span>
                                  </>
                              )}
                            </div>
                            {isActive && (
                              <div className={`absolute -bottom-2.5 bg-white text-secondary px-3 py-1 rounded-full text-xs font-bold shadow-md`}>
                                  当前
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex-1 ml-1 sm:ml-4">
                            <p className={`font-bold text-base md:text-lg transition-colors ${isActive ? 'text-secondary' : 'text-neutral'} group-hover:text-secondary`}>{day.title}</p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  );
};

export default Timeline;
