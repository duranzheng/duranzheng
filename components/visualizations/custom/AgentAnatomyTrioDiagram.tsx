import React from 'react';

const ComponentCard = ({ icon, title, description, color }: { icon: string, title: string, description: string, color: string }) => (
    <div className="text-center p-1">
        <div className={`mx-auto w-16 h-16 rounded-full border-4 ${color} bg-white flex items-center justify-center text-3xl shadow-md`}>
            {icon}
        </div>
        <h3 className="mt-2 font-bold text-neutral-focus">{title}</h3>
        <p className="text-xs text-slate-500 px-2">{description}</p>
    </div>
);

const AgentAnatomyTrioDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-2xl p-6 bg-white rounded-2xl border-2 border-slate-200 shadow-lg">
            <div className="relative flex justify-between items-center">
                <ComponentCard icon="🧠" title="大脑" description="用于推理与决策的LLM" color="border-secondary" />
                <ComponentCard icon="💾" title="记忆" description="短期与长期知识" color="border-primary" />
                <ComponentCard icon="🛠️" title="工具" description="与世界交互的API" color="border-accent" />
                
                {/* Connectors */}
                <svg className="absolute w-full h-full top-0 left-0 -z-10" viewBox="0 0 200 50">
                    <line x1="40" y1="20" x2="100" y2="20" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4" />
                    <line x1="160" y1="20" x2="100" y2="20" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4" />
                </svg>
            </div>
        </div>
    );
};

export default AgentAnatomyTrioDiagram;