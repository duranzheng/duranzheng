import React from 'react';

const CycleStep = ({ icon, title, description, rotation, color }: { icon: string; title: string; description: string; rotation: number, color: string; }) => {
    const angle = (rotation * Math.PI) / 180;
    const x = 50 + 40 * Math.cos(angle);
    const y = 50 + 40 * Math.sin(angle);

    return (
        <div className="absolute w-28 text-center" style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}>
            <div className={`mx-auto w-16 h-16 rounded-full bg-white border-4 ${color} flex items-center justify-center text-3xl shadow-lg`}>
                {icon}
            </div>
            <h3 className="mt-2 font-bold text-neutral-focus">{title}</h3>
            <p className="text-xs text-slate-500">{description}</p>
        </div>
    );
};

const ReActCycleDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-sm h-96 p-4 font-sans relative flex items-center justify-center">
            {/* Dashed circle and arrows */}
            <svg className="absolute w-full h-full" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4" fill="none" />
                {/* Arrows */}
                <path d="M 85 32 A 40 40 0 0 1 85 68" stroke="transparent" fill="none" id="arrow1" />
                <text fill="#94a3b8" fontSize="12"><textPath href="#arrow1" startOffset="50%" textAnchor="middle">➤</textPath></text>

                <path d="M 85 68 A 40 40 0 0 1 15 68" stroke="transparent" fill="none" id="arrow2" />
                <text fill="#94a3b8" fontSize="12"><textPath href="#arrow2" startOffset="50%" textAnchor="middle">➤</textPath></text>

                <path d="M 15 68 A 40 40 0 0 1 15 32" stroke="transparent" fill="none" id="arrow3" />
                <text fill="#94a3b8" fontSize="12"><textPath href="#arrow3" startOffset="50%" textAnchor="middle">➤</textPath></text>
            </svg>

            <div className="text-center">
                <h2 className="text-2xl font-extrabold text-neutral-focus">ReAct</h2>
                <p className="text-sm text-slate-500">推理 + 行动</p>
            </div>

            <CycleStep icon="🤔" title="思考" description="分析与计划" rotation={-90} color="border-primary" />
            <CycleStep icon="🛠️" title="行动" description="使用工具/API" rotation={30} color="border-accent" />
            <CycleStep icon="🔬" title="观察" description="获取工具结果" rotation={150} color="border-secondary" />
        </div>
    );
};

export default ReActCycleDiagram;