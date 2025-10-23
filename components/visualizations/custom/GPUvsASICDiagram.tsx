import React from 'react';

const ChipCard = ({ title, description, icon, characteristics, color }: { title: string; description: string; icon: string; characteristics: string[]; color: string; }) => (
    <div className={`p-4 bg-white rounded-2xl shadow-lg border-t-8 ${color} h-full flex flex-col items-center text-center`}>
        <div className="text-6xl">{icon}</div>
        <h3 className="font-extrabold text-lg text-neutral-focus mt-2">{title}</h3>
        <p className="text-xs text-slate-500 font-semibold">{description}</p>
        <ul className="mt-4 text-sm text-slate-600 space-y-2 text-left list-disc list-inside flex-grow">
            {characteristics.map(char => <li key={char}>{char}</li>)}
        </ul>
    </div>
);

const GPUvsASICDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-3xl p-4 font-sans">
             <div className="text-center mb-6">
                <h2 className="text-xl font-extrabold text-neutral-focus">AI芯片的两大路径</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ChipCard
                    icon="🎛️"
                    title="GPU"
                    description="通用处理器"
                    characteristics={['大规模并行，核心多', '灵活性高，适用多种任务', '拥有强大的软件生态 (CUDA)']}
                    color="border-secondary"
                />
                <ChipCard
                    icon="🎯"
                    title="ASIC"
                    description="专用处理器"
                    characteristics={['为特定任务定制', '性能和能效极高', '灵活性差，开发成本高']}
                    color="border-accent"
                />
            </div>
        </div>
    );
};

export default GPUvsASICDiagram;