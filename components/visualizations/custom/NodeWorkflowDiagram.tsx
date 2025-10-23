import React from 'react';

const Node = ({ title, inputs, outputs, x, y, color }: { title: string; inputs: string[]; outputs: string[]; x: number; y: number; color: string; }) => (
    <div className="absolute" style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}>
        <div className={`w-36 bg-white rounded-lg shadow-lg border-t-4 ${color}`}>
            <h3 className="px-2 py-1 font-bold text-sm text-center bg-slate-100 rounded-t-md">{title}</h3>
            <div className="flex justify-between p-2">
                <div className="text-left text-xs space-y-1">
                    {inputs.map(i => <div key={i} className="flex items-center"><div className="w-2 h-2 bg-slate-400 rounded-full mr-1"></div>{i}</div>)}
                </div>
                <div className="text-right text-xs space-y-1">
                     {outputs.map(o => <div key={o} className="flex items-center">{o}<div className="w-2 h-2 bg-slate-400 rounded-full ml-1"></div></div>)}
                </div>
            </div>
        </div>
    </div>
);

const NodeWorkflowDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-xl h-72 p-4 font-sans bg-slate-50 rounded-2xl border-2 border-slate-200 shadow-lg">
             <div className="text-center mb-4">
                <h2 className="text-lg font-bold text-neutral-focus">节点式工作流</h2>
                <p className="text-sm text-slate-500">可视化地编排AI生成流程以实现最大控制力。</p>
            </div>
            <div className="relative w-full h-48 bg-grid-pattern">
                <svg className="absolute w-full h-full top-0 left-0" viewBox="0 0 200 100">
                    <path d="M 65 30 H 85" stroke="#94a3b8" strokeWidth="2" fill="none" />
                    <path d="M 115 30 H 135" stroke="#94a3b8" strokeWidth="2" fill="none" />
                    <path d="M 100 50 V 65" stroke="#94a3b8" strokeWidth="2" fill="none" />
                </svg>

                <Node title="加载模型" inputs={[]} outputs={["模型"]} x={20} y={30} color="border-secondary" />
                <Node title="输入提示词" inputs={["模型"]} outputs={["文本"]} x={50} y={30} color="border-primary" />
                <Node title="负面提示词" inputs={[]} outputs={["文本"]} x={50} y={70} color="border-slate-400" />
                <Node title="生成" inputs={["模型", "文本"]} outputs={["图像"]} x={80} y={30} color="border-accent" />
            </div>
            <style>{`.bg-grid-pattern { background-image: radial-gradient(#d1d5db 1px, transparent 0); background-size: 1.5rem 1.5rem; }`}</style>
        </div>
    );
};

export default NodeWorkflowDiagram;