import React from 'react';

const Arrow = ({ slim }: { slim?: boolean }) => (
  <svg className={`text-slate-400 ${slim ? 'w-4 h-4 mx-1' : 'w-6 h-6 mx-2'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

const ParadigmPath = ({ title, stages }: { title: string, stages: string[] }) => (
  <div className="p-4 border border-base-300 rounded-lg bg-base-100 shadow-sm">
    <h4 className="text-sm font-semibold text-center text-neutral-focus mb-3">{title}</h4>
    <div className="flex items-center justify-center">
      {stages.map((stage, index) => (
        <React.Fragment key={stage}>
          <div className="px-3 py-1 bg-base-200 text-neutral rounded-md text-xs font-medium">{stage}</div>
          {index < stages.length - 1 && <Arrow slim />}
        </React.Fragment>
      ))}
    </div>
  </div>
);

const TrainingParadigmsDiagram: React.FC = () => {
  return (
    <div className="space-y-4 p-4">
      <ParadigmPath title="传统两阶段范式" stages={['预训练', '微调']} />
      <div className="flex justify-center">
         <svg className="w-5 h-5 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
        </svg>
      </div>
      <ParadigmPath title="前沿三阶段范式" stages={['预训练', '中间训练', '后训练']} />
    </div>
  );
};

export default TrainingParadigmsDiagram;