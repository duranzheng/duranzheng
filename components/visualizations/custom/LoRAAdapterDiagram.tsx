import React from 'react';

const LoRAAdapterDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-lg p-6 font-sans bg-white rounded-2xl border-2 border-slate-200 shadow-lg">
            <div className="text-center mb-6">
                <h2 className="text-lg font-bold text-neutral-focus">LoRA: 高效微调</h2>
                <p className="text-sm text-slate-500">只训练一个微小的“适配器”，而非整个模型。</p>
            </div>
            <div className="flex items-center justify-center space-x-4">
                {/* Frozen Base Model */}
                <div className="relative">
                    <svg className="w-32 h-32 text-slate-300" viewBox="0 0 100 100">
                        {/* Ghost shape */}
                        <path d="M 10 90 C 10 90, 10 50, 50 50 C 90 50, 90 90, 90 90" fill="currentColor" />
                        <path d="M 50 10 C 20 10, 20 50, 50 50 C 80 50, 80 10, 50 10" fill="currentColor" />
                        <circle cx="35" cy="40" r="5" fill="white" />
                        <circle cx="65" cy="40" r="5" fill="white" />
                    </svg>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl opacity-60">❄️</div>
                    <p className="text-center text-xs font-bold text-slate-500 mt-2">冻结的基座模型 <br />(例如 Llama 3 8B)</p>
                </div>

                <div className="text-4xl text-slate-400">+</div>

                {/* LoRA Adapter */}
                <div className="text-center">
                     <div className="relative w-20 h-20">
                         <div className="absolute inset-0 bg-primary/20 border-2 border-primary rounded-xl transform rotate-12"></div>
                         <div className="absolute inset-0 bg-primary text-white rounded-xl flex flex-col items-center justify-center shadow-lg">
                            <span className="text-xs">LoRA</span>
                            <span className="font-bold text-lg">适配器</span>
                            <span className="text-xs">(~0.01% 参数)</span>
                         </div>
                     </div>
                    <p className="text-center text-xs font-bold text-primary-dark mt-2">可训练的<br />适配器</p>
                </div>
                
                <div className="text-4xl text-slate-400">=</div>

                {/* Resulting Model */}
                 <div className="relative">
                    <svg className="w-32 h-32 text-primary" viewBox="0 0 100 100">
                        <path d="M 10 90 C 10 90, 10 50, 50 50 C 90 50, 90 90, 90 90" fill="currentColor" />
                        <path d="M 50 10 C 20 10, 20 50, 50 50 C 80 50, 80 10, 50 10" fill="currentColor" />
                        <circle cx="35" cy="40" r="5" fill="white" />
                        <circle cx="65" cy="40" r="5" fill="white" />
                    </svg>
                    <p className="text-center text-xs font-bold text-primary-dark mt-2">专业化<br />模型</p>
                </div>
            </div>
        </div>
    );
};

export default LoRAAdapterDiagram;