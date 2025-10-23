import React from 'react';

const Card: React.FC<{ className?: string; children: React.ReactNode; }> = ({ children, className }) => (
    <div className={`flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-lg border-2 border-slate-200 ${className}`}>
        {children}
    </div>
);

const Arrow = () => (
    <div className="flex items-center justify-center text-slate-400 p-2">
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
        </svg>
    </div>
);

const Brain = ({ sharp = false }: { sharp?: boolean }) => (
    <div className={`text-6xl ${sharp ? '' : 'blur-sm opacity-70'}`}>
        🧠
    </div>
);

const WorldModelRefinementDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-3xl p-4 flex flex-col md:flex-row items-center justify-center gap-4">
            <Card>
                <Brain />
                <h3 className="font-bold text-neutral-focus mt-2">基座模型</h3>
                <p className="text-xs text-slate-500">知识广，推理弱。</p>
            </Card>
            
            <div className="flex flex-col items-center">
                 <div className="px-4 py-2 border-2 border-dashed border-primary rounded-lg text-center">
                    <div className="text-2xl">📚🔬💻</div>
                    <p className="text-xs font-semibold text-primary-dark">高质量数据</p>
                    <p className="text-xs text-slate-500">(逻辑, 科学, 代码)</p>
                 </div>
            </div>

            <Card>
                <Brain sharp={true} />
                <h3 className="font-bold text-neutral-focus mt-2">精炼模型</h3>
                <p className="text-xs text-slate-500">深度推理 & 世界模型。</p>
            </Card>
        </div>
    );
};

export default WorldModelRefinementDiagram;