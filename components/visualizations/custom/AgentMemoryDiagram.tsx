import React from 'react';

const MemoryCard = ({ title, icon, mechanism, characteristics, role, color, borderColor }: { title: string, icon: string, mechanism: string, characteristics: string[], role: string, color: string, borderColor: string }) => (
    <div className={`w-full md:w-5/12 p-4 border-t-4 ${borderColor} bg-base-100 rounded-lg shadow-md`}>
        <div className="flex items-center mb-3">
            <div className="text-3xl mr-3">{icon}</div>
            <div>
                <h3 className={`font-bold text-lg ${color}`}>{title}</h3>
                <p className="text-xs font-semibold text-neutral-focus">{mechanism}</p>
            </div>
        </div>
        <div className="space-y-2 text-sm">
            {characteristics.map((char, i) => (
                <p key={i} className="text-neutral-focus"><span className="font-semibold">{char.split(':')[0]}:</span> {char.split(':')[1]}</p>
            ))}
            <div className="pt-2 border-t border-base-200">
                <p className="text-slate-500"><span className="font-semibold">作用:</span> {role}</p>
            </div>
        </div>
    </div>
);

const AgentMemoryDiagram: React.FC = () => {
    return (
        <div className="p-4 bg-base-200 rounded-lg w-full flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            <MemoryCard
                title="短期记忆"
                icon="💬"
                mechanism="上下文窗口"
                characteristics={['特性: 临时的', '容量: 有限的', '速度: 快速访问']}
                role="维持当前对话的连贯性。"
                color="text-secondary"
                borderColor="border-secondary"
            />

            <div className="flex-shrink-0 flex items-center justify-center p-4 rounded-full bg-base-100 shadow-inner">
                <div className="text-center">
                    <div className="text-4xl">🧠</div>
                    <div className="text-sm font-bold text-neutral-focus mt-1">智能体</div>
                </div>
            </div>

            <MemoryCard
                title="长期记忆"
                icon="📚"
                mechanism="向量数据库 + RAG"
                characteristics={['特性: 持久的', '容量: 海量的', '速度: 需要检索']}
                role="存储用户偏好、历史知识。"
                color="text-accent-dark"
                borderColor="border-accent"
            />
        </div>
    );
};

export default AgentMemoryDiagram;
