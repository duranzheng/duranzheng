import React from 'react';

const Pillar = ({ title, description, icon }: { title: string; description: string; icon: string; }) => (
    <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm border border-slate-200 h-full">
        <div className="text-4xl mb-3">{icon}</div>
        <h3 className="font-bold text-secondary text-base">{title}</h3>
        <p className="text-xs text-slate-500 mt-1 flex-grow">{description}</p>
    </div>
);

const AIPMNewPillarsDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-4xl p-4">
            <div className="text-center mb-6">
                <h2 className="text-lg font-bold text-neutral-focus">AI产品经理的四大支柱</h2>
                <p className="text-sm text-slate-500">核心职责的根本性转变。</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Pillar 
                    icon="🏗️" 
                    title="系统架构师"
                    description="从管理功能到设计复杂的、互联的智能系统。"
                />
                <Pillar 
                    icon="🎭" 
                    title="行为设计师"
                    description="从设计UI到塑造AI的个性、伦理和行为。"
                />
                <Pillar 
                    icon="📈" 
                    title="投资组合经理"
                    description="从产品路线图到管理模型和数据等AI“资产”组合。"
                />
                <Pillar 
                    icon="⚖️" 
                    title="伦理治理者"
                    description="从规避风险到主动将安全和伦理护栏嵌入系统。"
                />
            </div>
        </div>
    );
};

export default AIPMNewPillarsDiagram;