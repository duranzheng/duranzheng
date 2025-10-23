import React from 'react';

const Component = ({ icon, title, description, color, position }: { icon: string; title: string; description: string; color: string; position: string; }) => (
  <div className={`absolute ${position} flex flex-col items-center text-center w-28`}>
    <div className={`w-16 h-16 rounded-full bg-white border-4 ${color} flex items-center justify-center text-3xl shadow-lg`}>
        {icon}
    </div>
    <h3 className="mt-2 font-bold text-neutral-focus text-sm">{title}</h3>
    <p className="text-xs text-slate-500">{description}</p>
  </div>
);

const AgentSystemArchitectureDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-lg h-80 p-4 font-sans relative flex items-center justify-center">
            {/* Central LLM */}
            <div className="flex flex-col items-center text-center z-10">
                 <div className="w-24 h-24 rounded-full bg-secondary text-white flex items-center justify-center text-5xl shadow-xl border-4 border-white">
                    🧠
                </div>
                <h3 className="mt-2 font-extrabold text-lg text-secondary">大语言模型 (LLM)</h3>
                <p className="text-xs text-slate-500 font-semibold">核心处理中枢</p>
            </div>

            {/* Connecting Lines */}
            <svg className="absolute w-full h-full" viewBox="0 0 200 150">
                <line x1="100" y1="75" x2="35" y2="30" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4" />
                <line x1="100" y1="75" x2="165" y2="30" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4" />
                <line x1="100" y1="75" x2="35" y2="120" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4" />
                <line x1="100" y1="75" x2="165" y2="120" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4" />
            </svg>

            {/* Outer components */}
            <Component icon="📜" title="规划" description="任务分解与优化" color="border-primary" position="top-0 left-0" />
            <Component icon="🛠️" title="工具" description="连接外部世界" color="border-accent" position="top-0 right-0" />
            <Component icon="💾" title="记忆" description="持续学习与感知" color="border-primary" position="bottom-0 left-0" />
            <Component icon="🎬" title="行动" description="决策输出终端" color="border-accent" position="bottom-0 right-0" />
        </div>
    );
};

export default AgentSystemArchitectureDiagram;
