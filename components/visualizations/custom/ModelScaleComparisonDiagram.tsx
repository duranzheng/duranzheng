import React from 'react';

const ModelBar = ({ name, params, height, color }: { name: string; params: string; height: string; color: string; }) => (
    <div className="flex flex-col items-center">
        <div className={`w-16 rounded-t-lg ${color} transition-all duration-500`} style={{ height }}></div>
        <div className="text-center mt-2">
            <h4 className="font-bold text-sm text-neutral-focus">{name}</h4>
            <p className="text-xs text-slate-500">{params}</p>
        </div>
    </div>
);

const ModelScaleComparisonDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-lg p-6 font-sans bg-white rounded-2xl border-2 border-slate-200 shadow-lg">
            <div className="text-center mb-6">
                <h2 className="text-lg font-bold text-neutral-focus">模型参数规模对比</h2>
                <p className="text-sm text-slate-500">参数量决定了模型的“脑容量”。</p>
            </div>
            <div className="flex items-end justify-around h-48">
                <ModelBar name="BERT-Large" params="340M" height="2rem" color="bg-slate-300" />
                <ModelBar name="Llama 3 8B" params="8B" height="5rem" color="bg-secondary" />
                <ModelBar name="Llama 3 70B" params="70B" height="10rem" color="bg-primary" />
                <ModelBar name="GPT-4 (est.)" params="~1.7T" height="12rem" color="bg-accent" />
            </div>
        </div>
    );
};

export default ModelScaleComparisonDiagram;
