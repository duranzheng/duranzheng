import React from 'react';

const PhaseCard = ({ title, description, icon, details, color }: { title: string; description: string; icon: string; details: string[]; color: string; }) => (
    <div className={`p-4 bg-white rounded-2xl shadow-lg border-t-8 ${color} h-full flex flex-col items-center text-center`}>
        <div className="text-6xl">{icon}</div>
        <h3 className="font-extrabold text-lg text-neutral-focus mt-2">{title}</h3>
        <p className="text-xs text-slate-500 font-semibold">{description}</p>
        <ul className="mt-4 text-sm text-slate-600 space-y-2 text-left list-disc list-inside flex-grow">
            {details.map(detail => <li key={detail}>{detail}</li>)}
        </ul>
    </div>
);

const TrainingVsInferenceDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-3xl p-4 font-sans">
             <div className="text-center mb-6">
                <h2 className="text-xl font-extrabold text-neutral-focus">机器学习的两个阶段</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <PhaseCard
                    icon="🏋️‍♂️"
                    title="训练 (Training)"
                    description="“创造”模型"
                    details={['目标: 学习知识', '资源: 大规模GPU集群', '耗时: 数周到数月', '特点: 成本高，对延迟不敏感']}
                    color="border-accent"
                />
                <PhaseCard
                    icon="💡"
                    title="推理 (Inference)"
                    description="“使用”模型"
                    details={['目标: 生成答案', '资源: 单个/少量GPU', '耗时: 毫秒到秒级', '特点: 追求低延迟和高并发']}
                    color="border-secondary"
                />
            </div>
        </div>
    );
};

export default TrainingVsInferenceDiagram;