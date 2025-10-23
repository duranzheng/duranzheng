import React from 'react';

const AgentIcon = ({ label, color }: { label: string; color: string }) => (
  <div className={`flex-shrink-0 w-10 h-10 rounded-full ${color} text-white flex items-center justify-center font-bold text-sm shadow-md`}>
    {label}
  </div>
);

const Arrow = ({ className = ''}: { className?: string }) => (
  <svg className={`w-8 h-8 text-slate-400 mx-2 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const Pattern: React.FC<{ title: string; children: React.ReactNode; }> = ({ title, children }) => (
    <div className="p-4 bg-white rounded-lg shadow-sm border border-slate-200">
        <h3 className="font-bold text-center text-neutral-focus mb-4">{title}</h3>
        <div className="flex items-center justify-center min-h-[6rem]">{children}</div>
    </div>
);

const AgentOrchestrationPatternsDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-4xl p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Pattern title="流水线模式 (Pipeline)">
                <AgentIcon label="A1" color="bg-secondary" />
                <Arrow />
                <AgentIcon label="A2" color="bg-secondary" />
                <Arrow />
                <AgentIcon label="A3" color="bg-secondary" />
            </Pattern>
            <Pattern title="广播模式 (Broadcast)">
                <AgentIcon label="M" color="bg-primary" />
                <div className="relative mx-4">
                    <div className="absolute top-1/2 left-0 w-4 h-px bg-slate-400"></div>
                    <div className="absolute top-1/2 left-4 w-px h-20 bg-slate-400 -translate-y-1/2"></div>
                </div>
                <div className="flex flex-col space-y-2">
                    <div className="flex items-center"><div className="w-4 h-px bg-slate-400 mr-2"></div><AgentIcon label="W1" color="bg-accent text-neutral-focus" /></div>
                    <div className="flex items-center"><div className="w-4 h-px bg-slate-400 mr-2"></div><AgentIcon label="W2" color="bg-accent text-neutral-focus" /></div>
                    <div className="flex items-center"><div className="w-4 h-px bg-slate-400 mr-2"></div><AgentIcon label="W3" color="bg-accent text-neutral-focus" /></div>
                </div>
            </Pattern>
             <Pattern title="层级模式 (Manager-Worker)">
                 <div className="flex flex-col items-center space-y-2">
                    <AgentIcon label="M" color="bg-primary" />
                    <Arrow className="rotate-90 !mx-0" />
                    <div className="flex space-x-2">
                        <AgentIcon label="W1" color="bg-accent text-neutral-focus" />
                        <AgentIcon label="W2" color="bg-accent text-neutral-focus" />
                        <AgentIcon label="W3" color="bg-accent text-neutral-focus" />
                    </div>
                 </div>
            </Pattern>
            <Pattern title="辩论模式 (Socratic Method)">
                <div className="flex items-center space-x-2">
                    <AgentIcon label="A1" color="bg-slate-500" />
                    <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                    <AgentIcon label="A2" color="bg-slate-500" />
                </div>
                 <Arrow />
                 <div className="text-4xl">🏆</div>
            </Pattern>
        </div>
    );
};

export default AgentOrchestrationPatternsDiagram;