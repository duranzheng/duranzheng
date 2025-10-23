import React from 'react';

const Expert = ({ label, active }: { label: string, active: boolean }) => (
    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${active ? 'bg-primary text-white shadow-lg scale-110' : 'bg-slate-200 text-slate-500'}`}>
        {label}
    </div>
);

const MixtureOfExpertsDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-lg p-6 font-sans bg-white rounded-2xl border-2 border-slate-200 shadow-lg text-center">
             <div className="text-center mb-6">
                <h2 className="text-lg font-bold text-neutral-focus">混合专家模型 (MoE)</h2>
                <p className="text-sm text-slate-500">为每个任务仅激活必要的“专家”。</p>
            </div>

            <div className="flex flex-col items-center">
                <div className="px-3 py-1 bg-slate-100 rounded-md font-medium">输入词元</div>
                <svg className="w-6 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
                <div className="px-6 py-2 bg-secondary text-white rounded-full font-bold shadow-md">路由器</div>

                <div className="relative w-full my-6">
                    <svg className="absolute w-full h-full top-0 left-0" viewBox="0 0 100 50">
                        <path d="M 50 0 V 10" stroke="#94a3b8" strokeWidth="1" />
                        <path d="M 50 10 C 20 10, 20 20, 20 20" stroke="#1cb0f6" strokeWidth="2" fill="none" />
                        <path d="M 50 10 C 80 10, 80 20, 80 20" stroke="#1cb0f6" strokeWidth="2" fill="none" />
                        <path d="M 20 20 V 25" stroke="#1cb0f6" strokeWidth="2" fill="none" />
                        <path d="M 80 20 V 25" stroke="#1cb0f6" strokeWidth="2" fill="none" />
                    </svg>
                </div>

                <div className="grid grid-cols-4 gap-4 w-full">
                    <Expert label="E1" active={false} />
                    <Expert label="E2" active={true} />
                    <Expert label="E3" active={false} />
                    <Expert label="E4" active={false} />
                    <Expert label="E5" active={false} />
                    <Expert label="E6" active={true} />
                    <Expert label="E7" active={false} />
                    <Expert label="E8" active={false} />
                </div>
                <p className="text-xs text-slate-500 mt-2">8个专家中只有2个被激活。</p>

                 <svg className="w-6 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
                 <div className="px-3 py-1 bg-slate-100 rounded-md font-medium">组合输出</div>
            </div>
        </div>
    );
};

export default MixtureOfExpertsDiagram;