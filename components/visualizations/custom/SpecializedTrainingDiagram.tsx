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

const Ghost = ({ specialist = false }: { specialist?: boolean }) => (
    <div className="relative w-20 h-24">
        <svg className="w-full h-full text-secondary" viewBox="0 0 54 58" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50.3 56.6C44.7 57.3 26 58.9 11.8 51.6c-9-4.7-10-14.8-10-23.8 0-14.6 11.2-27 25.5-27 15.3 0 25.5 10.9 25.5 24.3 0 9.8-3.5 19-7.5 21.5Z" stroke="currentColor" strokeWidth="2" fill="white"/>
            <path d="M5.8 51.6c.5 1.5 5.5 4.5 15.2 4.5 9.7 0 10.2-1 12.2-2.5s5-3 8.5-3.5c3.5-.5 5.5.5 6.5 2" stroke="currentColor" strokeWidth="2"/>
             <ellipse cx="23.3" cy="28.1" rx="4.5" ry="6.5" fill="currentColor"/>
            <ellipse cx="38.8" cy="28.1" rx="4.5" ry="6.5" fill="currentColor"/>
        </svg>
        {specialist && 
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/4 bg-white p-1 rounded-full shadow">
                <div className="text-2xl">🎓</div>
            </div>
        }
    </div>
);


const SpecializedTrainingDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-3xl p-4 flex flex-col md:flex-row items-center justify-center gap-4">
            <Card>
                <Ghost />
                <h3 className="font-bold text-neutral-focus mt-2">通用模型</h3>
                <p className="text-xs text-slate-500">知识渊博的“通才”。</p>
            </Card>
            
            <div className="flex flex-col items-center">
                 <div className="text-4xl">📖</div>
                 <p className="text-xs font-semibold text-slate-500">SFT 数据集</p>
                 <p className="text-xs text-slate-500">(指令-响应对)</p>
            </div>

            <Card>
                <Ghost specialist={true} />
                <h3 className="font-bold text-neutral-focus mt-2">专业模型</h3>
                <p className="text-xs text-slate-500">遵循指令的“专家”。</p>
            </Card>
        </div>
    );
};

export default SpecializedTrainingDiagram;