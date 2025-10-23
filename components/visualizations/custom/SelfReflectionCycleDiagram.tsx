import React from 'react';

const CycleStep: React.FC<{ icon: string; title: string; description: string; rotation: number, color: string; }> = ({ icon, title, description, rotation, color }) => {
    const angle = (rotation * Math.PI) / 180;
    const x = 50 + 38 * Math.cos(angle);
    const y = 50 + 38 * Math.sin(angle);

    return (
        <div className="absolute w-28 text-center" style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}>
            <div className={`mx-auto w-16 h-16 rounded-full bg-white border-4 ${color} flex items-center justify-center text-3xl shadow-lg`}>
                {icon}
            </div>
            <h3 className="mt-2 font-bold text-neutral-focus text-sm">{title}</h3>
            <p className="text-xs text-slate-500">{description}</p>
        </div>
    );
};

const SelfReflectionCycleDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-md h-96 p-4 font-sans relative flex items-center justify-center">
            {/* Dashed circle and arrows */}
            <svg className="absolute w-full h-full" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="38" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4" fill="none" />
                 {/* Arrows */}
                <path d="M 50 12 A 38 38 0 0 1 88 50" stroke="transparent" fill="none" id="arrow-sr-1" />
                <text fill="#94a3b8" fontSize="12"><textPath href="#arrow-sr-1" startOffset="50%" textAnchor="middle">➤</textPath></text>

                <path d="M 88 50 A 38 38 0 0 1 50 88" stroke="transparent" fill="none" id="arrow-sr-2" />
                <text fill="#94a3b8" fontSize="12"><textPath href="#arrow-sr-2" startOffset="50%" textAnchor="middle">➤</textPath></text>

                <path d="M 50 88 A 38 38 0 0 1 12 50" stroke="transparent" fill="none" id="arrow-sr-3" />
                <text fill="#94a3b8" fontSize="12"><textPath href="#arrow-sr-3" startOffset="50%" textAnchor="middle">➤</textPath></text>
                
                <path d="M 12 50 A 38 38 0 0 1 50 12" stroke="transparent" fill="none" id="arrow-sr-4" />
                <text fill="#94a3b8" fontSize="12"><textPath href="#arrow-sr-4" startOffset="50%" textAnchor="middle">➤</textPath></text>
            </svg>

            <div className="text-center">
                <h2 className="text-2xl font-extrabold text-neutral-focus">自我反思</h2>
                <p className="text-sm text-slate-500">从失败中学习</p>
            </div>
            
            <CycleStep icon="🚀" title="行动" description="执行任务" rotation={-90} color="border-secondary" />
            <CycleStep icon="⚖️" title="评估" description="给结果打分" rotation={0} color="border-accent" />
            <CycleStep icon="🤔" title="反思" description="分析原因，提出改进" rotation={90} color="border-primary" />
            <CycleStep icon="💾" title="记忆" description="存储经验，指导未来" rotation={180} color="border-slate-400" />
        </div>
    );
};

export default SelfReflectionCycleDiagram;
