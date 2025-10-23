import React from 'react';

const Pillar = ({ title, description, icon }: { title: string, description: string, icon: string }) => (
  <div className="flex flex-col items-center justify-center p-4 border border-base-300 bg-base-100 rounded-lg text-center">
    <div className="text-3xl mb-2">{icon}</div>
    <h3 className="font-bold text-sm text-neutral-focus">{title}</h3>
    <p className="text-xs text-slate-500 mt-1">{description}</p>
  </div>
);

const AgentInfraDiagram: React.FC = () => {
  return (
    <div className="p-4 bg-base-100 rounded-lg w-full">
      <div className="grid grid-cols-2 gap-4">
        <Pillar title="环境 (Environment)" description="智能体的“身体”与“世界”" icon="🌍" />
        <Pillar title="上下文与记忆 (Context & Memory)" description="智能体的“心智”" icon="🧠" />
        <Pillar title="工具 (Tools)" description="智能体的“双手”" icon="🛠️" />
        <Pillar title="安全与可观测性" description="智能体的“神经系统”" icon="🛡️" />
      </div>
    </div>
  );
};

export default AgentInfraDiagram;