import React from 'react';

const StepCard = ({ number, title, description, children, className }: { number: number, title: string, description: string, children?: React.ReactNode, className?: string; }) => (
    <div className={`p-4 bg-white rounded-xl shadow-lg border-2 border-slate-200 text-center ${className}`}>
        <div className="font-bold text-sm text-slate-500">第 {number} 步</div>
        <h3 className="font-bold text-lg text-neutral-focus mb-2">{title}</h3>
        <p className="text-xs text-slate-600 mb-3">{description}</p>
        {children}
    </div>
);

const Arrow = ({ className }: { className?: string }) => (
    <div className={`flex items-center justify-center ${className}`}>
        <svg className="w-10 h-10 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
        </svg>
    </div>
);

const ReinforcementLearningFlawDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-4xl p-6 font-sans bg-yellow-50/70 rounded-3xl border-2 border-yellow-200">
             <div className="text-center mb-6 relative min-h-[5rem]">
                <div className="absolute top-0 right-1/2 translate-x-1/2 text-5xl opacity-80">👻❓</div>
                <h2 className="text-2xl font-extrabold text-neutral-focus pt-14">强化学习的优势和缺陷</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-9 items-center gap-4">
                <StepCard number={1} title="探索" description="为一个问题生成数百种不同的解决方案。" className="md:col-span-2">
                    <div className="text-4xl">🔀</div>
                </StepCard>
                <Arrow className="md:col-span-1" />
                <StepCard number={2} title="成功" description="少数几次尝试偶然得到了正确答案。" className="md:col-span-2">
                    <div className="text-4xl">🎯</div>
                </StepCard>
                <Arrow className="md:col-span-1" />
                <div className="md:col-span-3 grid grid-rows-2 gap-4">
                    <StepCard number={3} title="奖励" description="整个成功的路径都得到了积极的奖励。">
                        <div className="text-4xl">🏆</div>
                    </StepCard>
                    <div className="flex items-center">
                        <svg className="w-8 h-8 text-orange-400 -rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                        </svg>
                        <StepCard number={4} title="缺陷" description="即使是成功路径上的错误步骤也被奖励了。" className="flex-grow bg-red-50 border-red-200">
                             <div className="text-4xl">❌</div>
                        </StepCard>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReinforcementLearningFlawDiagram;