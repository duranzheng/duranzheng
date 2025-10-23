import React from 'react';

const Side = ({ title, icon, description, color, children }: { title: string; icon: string; description: string; color: string; children: React.ReactNode }) => (
    <div className={`w-1/2 p-4 text-center border-t-8 rounded-2xl bg-white shadow-lg h-full flex flex-col ${color}`}>
        <div className="text-5xl">{icon}</div>
        <h3 className="font-extrabold text-lg text-neutral-focus mt-2">{title}</h3>
        <p className="text-xs text-slate-500 font-semibold">{description}</p>
        <div className="mt-3 text-sm text-left text-slate-600 flex-grow space-y-1">
            {children}
        </div>
    </div>
);

const IntelligenceDualityDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-2xl p-4 font-sans relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-7xl z-10 bg-white p-3 rounded-full shadow-inner">
                🧠
            </div>
            <div className="flex justify-center gap-1">
                <Side 
                    title="升智"
                    icon="🚀"
                    description="增强人类"
                    color="border-primary"
                >
                    <p>✅ 拉平能力分布</p>
                    <p>✅ 提升生产力</p>
                    <p>✅ 增强创造力</p>
                </Side>
                <Side 
                    title="降智"
                    icon="🛋️"
                    description="削弱人类"
                    color="border-error"
                >
                    <p>❌ 削弱自主思考</p>
                    <p>❌ 导致心智退化</p>
                    <p>❌ 产生过度依赖</p>
                </Side>
            </div>
        </div>
    );
};

export default IntelligenceDualityDiagram;
