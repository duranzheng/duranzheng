import React from 'react';

const MemoryTypeCard: React.FC<{ icon: string; title: string; description: string; color: string; children: React.ReactNode; }> = ({ icon, title, description, color, children }) => (
    <div className={`p-4 bg-white rounded-2xl shadow-lg border-t-8 ${color} h-full flex flex-col items-center text-center`}>
        <div className="text-6xl">{icon}</div>
        <h3 className="font-extrabold text-lg text-neutral-focus mt-2">{title}</h3>
        <p className="text-xs text-slate-500 font-semibold">{description}</p>
        <div className="mt-4 text-sm text-slate-600 flex-grow">
            {children}
        </div>
    </div>
);

const MemoryTypesDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-3xl p-4 font-sans">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <MemoryTypeCard
                    icon="🗒️"
                    title="短期记忆 (STM)"
                    description="上下文窗口"
                    color="border-secondary"
                >
                    <p>临时的、容量有限的“便签条”，用于维持当前对话的连贯性。一旦信息移出窗口就会被遗忘。</p>
                </MemoryTypeCard>
                <MemoryTypeCard
                    icon="📚"
                    title="长期记忆 (LTM)"
                    description="向量数据库 + RAG"
                    color="border-accent"
                >
                    <p>持久的、海量的“知识库”，用于存储用户偏好和历史信息，实现真正的个性化体验。</p>
                </MemoryTypeCard>
            </div>
        </div>
    );
};

export default MemoryTypesDiagram;