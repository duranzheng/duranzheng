import React from 'react';

const ModelCard = ({ icon, title, description, color, children }: { icon: string; title: string; description: string; color: string; children?: React.ReactNode }) => (
    <div className={`p-4 bg-white rounded-2xl shadow-lg border-t-8 ${color} h-full flex flex-col items-center text-center w-48`}>
        <div className="text-6xl">{icon}</div>
        <h3 className="font-extrabold text-lg text-neutral-focus mt-2">{title}</h3>
        <p className="text-xs text-slate-500 font-semibold">{description}</p>
        <div className="mt-3 text-xs text-slate-600 space-y-1 text-left list-disc list-inside flex-grow">
            {children}
        </div>
    </div>
);

const ModelDistillationDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-xl p-4 font-sans flex items-center justify-center gap-4">
            <ModelCard
                icon="🧑‍🏫"
                title="教师模型"
                description="庞大、精确、昂贵"
                color="border-secondary"
            >
                <ul>
                    <li>知识渊博</li>
                    <li>推理能力强</li>
                </ul>
            </ModelCard>

            <div className="flex flex-col items-center text-center">
                <div className="font-bold text-primary-dark">知识传递</div>
                <div className="text-xs text-slate-500 mb-1">(软标签)</div>
                <svg className="w-16 h-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                </svg>
            </div>

            <ModelCard
                icon="👨‍🎓"
                title="学生模型"
                description="轻量、快速、高效"
                color="border-primary"
            >
                 <ul>
                    <li>体积小</li>
                    <li>速度快</li>
                </ul>
            </ModelCard>
        </div>
    );
};

export default ModelDistillationDiagram;