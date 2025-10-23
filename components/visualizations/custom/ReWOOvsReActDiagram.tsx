import React from 'react';

const Card: React.FC<{ title: string; description: string; color: string; children: React.ReactNode; }> = ({ title, description, color, children }) => (
    <div className={`p-4 bg-white rounded-2xl shadow-lg border-t-8 ${color} h-full flex flex-col items-center text-center`}>
        <h3 className="font-extrabold text-lg text-neutral-focus mt-2">{title}</h3>
        <p className="text-xs text-slate-500 font-semibold">{description}</p>
        <div className="mt-4 flex-grow flex flex-col items-center justify-center w-full">
            {children}
        </div>
    </div>
);

const LLMCall = () => (
    <div className="text-xs font-bold text-red-600 bg-red-100 px-2 py-1 rounded-full shadow-sm my-1">
        LLM Call
    </div>
);

const ReWOOvsReActDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-4xl p-4 font-sans">
             <div className="text-center mb-6">
                <h2 className="text-xl font-extrabold text-neutral-focus">两种高级推理模式</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card
                    title="ReAct (边干边想)"
                    description="一步一思考，灵活但昂贵"
                    color="border-secondary"
                >
                    <div className="flex flex-col items-center space-y-2">
                        <div className="font-bold">🤔 思考</div>
                        <LLMCall/>
                        <div className="text-2xl">↓</div>
                        <div className="font-bold">🛠️ 行动</div>
                        <div className="text-2xl">↓</div>
                        <div className="font-bold">🔬 观察</div>
                         <svg className="w-8 h-8 text-slate-400 my-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M4 20L10 14M20 4l-6 6" /></svg>
                        <p className="text-xs text-slate-500">(重复循环...)</p>
                    </div>
                </Card>
                <Card
                    title="ReWOO (先规划再干)"
                    description="一次性规划，高效但刻板"
                    color="border-accent"
                >
                     <div className="space-y-2 text-center w-full">
                        <div className="font-bold">📜 规划器</div>
                        <LLMCall/>
                        <div className="text-2xl">↓</div>
                        <div className="font-bold">⚙️ 工作器 (并行)</div>
                        <div className="flex justify-around w-full p-2 bg-slate-100 rounded-lg">
                           <span>🛠️ API 1</span>
                           <span>🛠️ API 2</span>
                           <span>🛠️ API 3</span>
                        </div>
                        <div className="text-2xl">↓</div>
                        <div className="font-bold">✍️ 解决器</div>
                        <LLMCall/>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default ReWOOvsReActDiagram;
