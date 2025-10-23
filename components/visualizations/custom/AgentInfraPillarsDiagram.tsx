import React from 'react';

const Pillar = ({ icon, title, description }: { icon: string; title: string; description: string; }) => (
    <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-lg border-2 border-slate-100 h-full">
        <div className="text-5xl mb-3">{icon}</div>
        <h3 className="font-bold text-neutral-focus text-base">{title}</h3>
        <p className="text-sm text-slate-500 mt-1 flex-grow">{description}</p>
    </div>
);

const AgentInfraPillarsDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-4xl p-4 font-sans">
            <div className="text-center mb-6">
                <h2 className="text-xl font-extrabold text-neutral-focus">智能体基础设施的四大支柱</h2>
                <p className="text-base text-slate-500">将AI智能体变为现实的基本组成部分。</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                <Pillar 
                    icon="🌍" 
                    title="环境"
                    description="智能体行动的“世界”，如代码沙箱或浏览器。"
                />
                <Pillar 
                    icon="🧠" 
                    title="记忆"
                    description="智能体的“心智”，使其能够记住过去的交互和用户偏好。"
                />
                <Pillar 
                    icon="🛠️" 
                    title="工具"
                    description="智能体的“双手”，允许它使用API并与外部系统交互。"
                />
                <Pillar 
                    icon="🛡️" 
                    title="安全与可观测性"
                    description="智能体的“神经系统”，确保安全并洞察其行为。"
                />
            </div>
        </div>
    );
};

export default AgentInfraPillarsDiagram;