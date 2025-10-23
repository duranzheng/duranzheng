import React from 'react';

const Agent = ({ name, color = 'bg-secondary/20 text-secondary' }: { name: string, color?: string }) => (
    <div className={`w-8 h-8 rounded-full ${color} flex items-center justify-center text-lg font-mono shadow-sm`}>
        {name}
    </div>
);

const Arrow = () => (
    <svg className="w-6 h-6 text-slate-400 mx-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m-5-5h10" />
    </svg>
);

const Flow: React.FC<{ title: string; children: React.ReactNode; }> = ({ title, children }) => (
    <div className="p-4 border border-base-300 rounded-lg bg-base-100">
        <h4 className="text-sm font-semibold text-center text-neutral-focus mb-3">{title}</h4>
        <div className="flex items-center justify-center">{children}</div>
    </div>
);

const MultiAgentCollaborationDiagram: React.FC = () => {
  return (
    <div className="space-y-4 p-4">
      <Flow title="顺序模式 (流水线)">
        <Agent name="A" /> <Arrow /> <Agent name="B" /> <Arrow /> <Agent name="C" />
      </Flow>
      <Flow title="并发模式 (广播)">
        <Agent name="M" color="bg-primary/20 text-primary-dark" />
        <div className="flex flex-col items-center mx-2">
            <svg className="w-5 h-5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14m0-14l-4 4m4-4l4 4"/></svg>
            <div className="w-px h-4 bg-base-300"></div>
            <svg className="w-5 h-5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14m0 14l-4-4m4 4l4-4"/></svg>
        </div>
        <div className="flex flex-col space-y-2">
            <Agent name="A" />
            <Agent name="B" />
            <Agent name="C" />
        </div>
      </Flow>
      <Flow title="切换模式 (动态切换)">
        <Agent name="A" />
        <svg className="w-8 h-8 text-slate-400 mx-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
        <Agent name="B" />
      </Flow>
    </div>
  );
};

export default MultiAgentCollaborationDiagram;