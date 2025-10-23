import React from 'react';

const Card: React.FC<{ title: string; borderColor: string; children: React.ReactNode; }> = ({ title, children, borderColor }) => (
    <div className={`p-4 bg-white rounded-2xl shadow-lg border-t-8 ${borderColor} h-full`}>
        <h3 className="font-extrabold text-lg text-center text-neutral-focus mb-4">{title}</h3>
        {children}
    </div>
);

const Agent = ({ icon, role, bgColor }: { icon: string; role: string; bgColor: string; }) => (
    <div className="flex items-center space-x-2">
        <div className={`w-10 h-10 rounded-full ${bgColor} text-white flex items-center justify-center text-xl shadow-md`}>
            {icon}
        </div>
        <span className="font-semibold text-sm text-neutral-focus">{role}</span>
    </div>
);

const SoloVsTeamDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-3xl p-4 font-sans">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card title="独奏者" borderColor="border-error">
                    <div className="flex flex-col items-center justify-center text-center">
                        <div className="text-6xl animate-bounce">🥵</div>
                        <h4 className="font-bold text-neutral-focus mt-2">一个巨型智能体</h4>
                        <p className="text-xs text-slate-500 mt-1">试图做所有事，变得复杂且脆弱。</p>
                    </div>
                </Card>
                <Card title="交响乐团" borderColor="border-primary">
                     <div className="space-y-3">
                         <Agent icon="PM" role="产品经理" bgColor="bg-secondary" />
                         <Agent icon="FE" role="前端" bgColor="bg-primary" />
                         <Agent icon="BE" role="后端" bgColor="bg-primary" />
                         <Agent icon="QA" role="测试" bgColor="bg-primary" />
                     </div>
                </Card>
            </div>
            <p className="text-center text-sm text-slate-500 mt-4 font-semibold">从 <span className="text-error">单体应用</span> 到 <span className="text-primary-dark">微服务</span> 的演进</p>
        </div>
    );
};

export default SoloVsTeamDiagram;