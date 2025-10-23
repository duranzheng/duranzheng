import React from 'react';

const ParadigmCard: React.FC<{ title: string; description: string; initiator: string; communication: string; analogy: string; color: string; }> = ({ title, description, initiator, communication, analogy, color }) => (
    <div className={`p-4 bg-white rounded-2xl shadow-lg border-t-8 ${color} h-full flex flex-col text-center`}>
        <h3 className="font-extrabold text-lg text-neutral-focus mt-2">{title}</h3>
        <p className="text-xs text-slate-500 font-semibold mb-4">{description}</p>
        <div className="space-y-3 text-sm text-left flex-grow">
            <p><strong className="font-semibold text-neutral-focus">发起方:</strong> {initiator}</p>
            <p><strong className="font-semibold text-neutral-focus">通信:</strong> {communication}</p>
        </div>
        <div className="mt-4 pt-3 border-t-2 border-dashed w-full">
             <p className="text-xs font-semibold text-slate-600">"{analogy}"</p>
        </div>
    </div>
);

const MCPvsFunctionCallingDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-3xl p-4 font-sans">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ParadigmCard
                    title="函数调用 (FC)"
                    description="应用驱动"
                    initiator="应用代码"
                    communication="结构化的 JSON"
                    analogy="给厨师一份精确的食谱"
                    color="border-secondary"
                />
                <ParadigmCard
                    title="模型上下文协议 (MCP)"
                    description="模型驱动"
                    initiator="模型 (LLM)"
                    communication="自然语言协议"
                    analogy="给厨师一个满是食材的储藏室和一个目标"
                    color="border-accent"
                />
            </div>
        </div>
    );
};

export default MCPvsFunctionCallingDiagram;