import React from 'react';

const ConceptCard = ({ icon, title, description, analogy }: { icon: string; title: string; description: string; analogy: string; }) => (
    <div className="p-4 bg-white rounded-xl shadow-lg border-2 border-slate-100 h-full flex flex-col items-center text-center">
        <div className="text-5xl mb-3">{icon}</div>
        <h3 className="font-bold text-neutral-focus text-base">{title}</h3>
        <p className="text-sm text-slate-500 mt-1 flex-grow">{description}</p>
        <div className="mt-3 pt-3 border-t-2 border-dashed w-full">
             <p className="text-xs font-semibold text-primary-dark">"{analogy}"</p>
        </div>
    </div>
);

const ParametersTokensFLOPSDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-4xl p-4 font-sans">
            <div className="text-center mb-6">
                <h2 className="text-xl font-extrabold text-neutral-focus">AI大脑的比喻</h2>
                <p className="text-base text-slate-500">理解衡量模型的三个核心指标。</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <ConceptCard 
                    icon="🧠"
                    title="参数 (Parameters)"
                    description="模型的大小和知识容量。通常以十亿(B)为单位。"
                    analogy="脑容量 / 神经元数量"
                />
                <ConceptCard 
                    icon="🗣️"
                    title="Token"
                    description="模型处理语言的基本单位。所有输入和输出都按此计费。"
                    analogy="词汇 / 语言"
                />
                <ConceptCard 
                    icon="⚡️"
                    title="FLOPs"
                    description="执行一次计算所需的“能量”。衡量推理的速度和成本。"
                    analogy="思考 effort / 脑力消耗"
                />
            </div>
        </div>
    );
};

export default ParametersTokensFLOPSDiagram;