import React from 'react';

const Word: React.FC<{ highlight?: boolean; children: React.ReactNode; }> = ({ children, highlight = false }) => (
    <span className={`px-2 py-1 rounded-md text-lg font-medium ${highlight ? 'bg-accent/30 text-accent-dark' : 'bg-slate-100'}`}>
        {children}
    </span>
);

const AttentionMechanismDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-2xl p-6 bg-white rounded-2xl border-2 border-slate-200 shadow-lg text-center">
            <h3 className="text-lg font-bold text-neutral-focus mb-2">自注意力机制</h3>
            <p className="text-sm text-slate-500 mb-6">连接词语以理解上下文，无论距离多远。</p>
            <div className="relative">
                <div className="flex justify-center items-center flex-wrap gap-x-2 gap-y-2 text-center relative z-10">
                    <span>那个</span>
                    <Word>机器人</Word>
                    <span>捡起了</span>
                    <span>球</span>
                    <span>，因为它</span>
                    <Word highlight={true}>很</Word>
                    <span>重。</span>
                </div>
                <svg className="absolute w-full h-12 top-0 left-0 z-0" style={{ transform: 'translateY(-20px)' }}>
                   <path 
                     d="M 120 28 C 160 -10, 240 -10, 280 28" 
                     stroke="#fbbf24" 
                     strokeWidth="2" 
                     fill="none" 
                     strokeDasharray="4"
                   />
                   <circle cx="120" cy="28" r="4" fill="#fbbf24" />
                   <circle cx="280" cy="28" r="4" fill="#fbbf24" />
                </svg>
                <div className="mt-8 text-sm text-neutral-focus">
                    模型学习到 <strong className="text-accent-dark">"它"</strong> 指的是 <strong className="text-accent-dark">"机器人"</strong>。
                </div>
            </div>
        </div>
    );
};

export default AttentionMechanismDiagram;