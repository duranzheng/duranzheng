import React from 'react';

const Arrow = () => (
  <svg className="w-8 h-8 text-slate-400 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const StageBox = ({ title, description, color }: { title: string, description: string, color: string }) => (
  <div className={`flex-1 p-4 rounded-lg border ${color} text-center shadow-sm`}>
    <h3 className="font-bold text-sm text-neutral-focus">{title}</h3>
    <p className="text-xs text-slate-500 mt-1">{description}</p>
  </div>
);

const LLMLifecycleDiagram: React.FC = () => {
  return (
    <div className="flex items-center justify-center p-4 bg-base-100 rounded-lg w-full">
      <StageBox title="1. 预训练" description="构建通用知识基础" color="border-primary/50 bg-primary/10" />
      <Arrow />
      <StageBox title="2. 中间训练" description="注入推理与世界模型" color="border-secondary/50 bg-secondary/10" />
      <Arrow />
      <StageBox title="3. 后训练" description="微调与对齐" color="border-accent/50 bg-accent/10" />
    </div>
  );
};

export default LLMLifecycleDiagram;