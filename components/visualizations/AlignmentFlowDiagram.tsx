import React from 'react';

const Step = ({ number, text, color }: { number: number, text: string, color: string }) => (
  <div className="flex items-center">
    <div className={`w-6 h-6 rounded-full ${color} text-white flex items-center justify-center text-xs font-bold mr-2 shadow`}>{number}</div>
    <span className="text-sm text-neutral-focus">{text}</span>
  </div>
);

const ArrowDown = () => (
  <div className="flex justify-center my-2">
    <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 17l-4 4m0 0l-4-4m4 4V3" />
    </svg>
  </div>
);

const AlignmentFlowDiagram: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4 bg-base-100 rounded-lg">
      {/* RLHF Column */}
      <div className="border border-base-300 p-4 rounded-lg">
        <h3 className="font-bold text-neutral-focus mb-4 text-center">RLHF (三步法)</h3>
        <div className="flex flex-col">
          <Step number={1} text="收集人类偏好数据" color="bg-secondary" />
          <ArrowDown />
          <Step number={2} text="训练奖励模型 (RM)" color="bg-secondary" />
          <ArrowDown />
          <Step number={3} text="强化学习优化 LLM" color="bg-secondary" />
        </div>
      </div>
      {/* DPO Column */}
      <div className="border border-base-300 p-4 rounded-lg flex flex-col justify-center">
        <h3 className="font-bold text-neutral-focus mb-4 text-center">DPO (一步法)</h3>
        <div className="flex flex-col">
          <Step number={1} text="直接在偏好数据上微调" color="bg-primary" />
        </div>
      </div>
    </div>
  );
};

export default AlignmentFlowDiagram;