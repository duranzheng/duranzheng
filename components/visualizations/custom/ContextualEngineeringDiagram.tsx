import React from 'react';

const Pillar = ({ icon, title, description, color }: { icon: string; title: string; description: string; color: string; }) => (
    <div className="flex flex-col items-center text-center">
        <div className={`w-16 h-16 rounded-full bg-white border-4 ${color} flex items-center justify-center text-3xl shadow-lg mb-2`}>
            {icon}
        </div>
        <h3 className="font-bold text-neutral-focus text-sm">{title}</h3>
        <p className="text-xs text-slate-500">{description}</p>
    </div>
);

const ContextualEngineeringDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-2xl p-6 font-sans relative flex flex-col items-center">
            <div className="text-center mb-6">
                <h2 className="text-xl font-extrabold text-neutral-focus">上下文工程</h2>
                <p className="text-base text-slate-500">为AI提供完美的“简报”，以获得最佳结果。</p>
            </div>

            <div className="flex justify-around w-full">
                <Pillar icon="✍️" title="提示工程" description="静态指令" color="border-primary" />
                <Pillar icon="📚" title="RAG" description="外部知识" color="border-accent" />
                <Pillar icon="💾" title="记忆" description="历史对话" color="border-secondary" />
            </div>

            <svg className="w-full h-16" viewBox="0 0 200 50">
                <path d="M 35 0 V 15 C 35 30, 100 30, 100 30" stroke="#58cc02" strokeWidth="2" fill="none" strokeDasharray="4" />
                <path d="M 100 0 V 30" stroke="#ffc800" strokeWidth="2" fill="none" strokeDasharray="4" />
                <path d="M 165 0 V 15 C 165 30, 100 30, 100 30" stroke="#1cb0f6" strokeWidth="2" fill="none" strokeDasharray="4" />
            </svg>
            
            <div className="flex flex-col items-center text-center z-10">
                <div className="w-24 h-24 rounded-full bg-slate-700 text-white flex items-center justify-center text-5xl shadow-xl border-4 border-white">
                    🧠
                </div>
                <h3 className="mt-2 font-extrabold text-lg text-slate-700">LLM</h3>
            </div>
        </div>
    );
};

export default ContextualEngineeringDiagram;