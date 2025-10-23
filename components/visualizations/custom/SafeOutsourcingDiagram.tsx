import React from 'react';

const ScenarioCard = ({ title, icon, description, color, children }: { title: string; icon: string; description: string; color: string; children: React.ReactNode }) => (
    <div className={`p-4 bg-white rounded-2xl shadow-lg border-t-8 ${color} h-full flex flex-col items-center text-center`}>
        <div className="text-6xl">{icon}</div>
        <h3 className="font-extrabold text-lg text-neutral-focus mt-2">{title}</h3>
        <p className="text-xs text-slate-500 font-semibold">{description}</p>
        <div className="mt-4 text-sm text-slate-600 flex-grow">
            {children}
        </div>
    </div>
);

const SafeOutsourcingDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-3xl p-4 font-sans">
             <div className="text-center mb-6">
                <h2 className="text-xl font-extrabold text-neutral-focus">能力外包的安全原则</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ScenarioCard
                    icon="✅"
                    title="安全场景"
                    description="“专家”监督"
                    color="border-primary"
                >
                    <p>一位资深医生使用AI辅助诊断。他有能力判断AI的建议是否合理，并为最终决策负责。</p>
                </ScenarioCard>
                <ScenarioCard
                    icon="❌"
                    title="危险场景"
                    description="“新手”依赖"
                    color="border-error"
                >
                    <p>一位编程初学者完全依赖AI写代码而不去理解。他将永远无法掌握编程技能，能力被“反噬”。</p>
                </ScenarioCard>
            </div>
        </div>
    );
};

export default SafeOutsourcingDiagram;