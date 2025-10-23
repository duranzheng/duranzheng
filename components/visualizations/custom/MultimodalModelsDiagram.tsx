import React from 'react';

const ModalityIcon = ({ icon, label, className }: { icon: string; label: string; className?: string }) => (
    <div className={`flex flex-col items-center space-y-1 ${className}`}>
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-3xl shadow-md border-2 border-slate-200">
            {icon}
        </div>
        <span className="text-xs font-semibold text-slate-600">{label}</span>
    </div>
);

const MultimodalModelsDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-2xl p-6 font-sans bg-white rounded-2xl border-2 border-slate-200 shadow-lg">
            <div className="text-center mb-6">
                <h2 className="text-lg font-bold text-neutral-focus">多模态模型</h2>
                <p className="text-sm text-slate-500">一个模型，多种感知。</p>
            </div>
            <div className="relative flex items-center justify-center">
                {/* Inputs */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 space-y-4">
                    <ModalityIcon icon="📝" label="文本" />
                    <ModalityIcon icon="🖼️" label="图像" />
                </div>

                {/* Central AI */}
                <div className="z-10 flex flex-col items-center">
                    <div className="text-8xl text-secondary">🧠</div>
                    <div className="font-bold text-lg text-secondary -mt-2">GPT-4o</div>
                </div>

                {/* Outputs */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 space-y-4">
                    <ModalityIcon icon="🗣️" label="语音" />
                    <ModalityIcon icon="🎬" label="视频" />
                </div>
                
                {/* Connecting Lines */}
                <svg className="absolute w-full h-full top-0 left-0 -z-10" viewBox="0 0 200 100">
                    {/* Input Lines */}
                    <path d="M 40 30 C 60 40, 80 45, 100 50" stroke="#cbd5e1" strokeWidth="2" fill="none" strokeDasharray="4" />
                    <path d="M 40 70 C 60 60, 80 55, 100 50" stroke="#cbd5e1" strokeWidth="2" fill="none" strokeDasharray="4" />
                    {/* Output Lines */}
                    <path d="M 100 50 C 120 45, 140 40, 160 30" stroke="#cbd5e1" strokeWidth="2" fill="none" strokeDasharray="4" />
                    <path d="M 100 50 C 120 55, 140 60, 160 70" stroke="#cbd5e1" strokeWidth="2" fill="none" strokeDasharray="4" />
                </svg>
            </div>
        </div>
    );
};

export default MultimodalModelsDiagram;