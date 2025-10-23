import React from 'react';

const Card: React.FC<{ title: string, className?: string; children: React.ReactNode; }> = ({ title, children, className }) => (
    <div className={`p-4 border border-base-300 rounded-lg bg-base-100 shadow-sm ${className}`}>
        <h3 className="font-bold text-neutral-focus text-center mb-4">{title}</h3>
        {children}
    </div>
);

const AgentBox = ({ text, color }: { text: string, color: string }) => (
    <div className={`p-2 rounded-md text-center text-xs font-semibold text-primary-content ${color} shadow`}>
        {text}
    </div>
);

const MonoVsMultiAgentDiagram: React.FC = () => {
    return (
        <div className="p-4 bg-base-200 rounded-lg w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card title="单体智能体">
                    <div className="p-6 bg-error/10 border border-error/30 rounded-lg flex flex-col items-center justify-center space-y-2">
                        <h4 className="font-bold text-error">巨无霸智能体</h4>
                        <p className="text-xs text-error/80">处理所有事情...</p>
                        <ul className="text-xs text-error list-disc list-inside text-left">
                           <li>需求分析</li>
                           <li>前端编码</li>
                           <li>后端逻辑</li>
                           <li>测试</li>
                           <li>部署</li>
                        </ul>
                    </div>
                </Card>
                <Card title="多智能体系统 (团队协作)">
                    <div className="space-y-3">
                        <AgentBox text="产品经理智能体" color="bg-secondary" />
                        <div className="flex justify-center">
                            <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <AgentBox text="前端智能体" color="bg-primary" />
                            <AgentBox text="后端智能体" color="bg-primary" />
                            <AgentBox text="测试智能体" color="bg-primary" />
                            <AgentBox text="项目经理智能体" color="bg-accent text-neutral" />
                        </div>
                    </div>
                </Card>
            </div>
            <p className="text-center text-xs text-slate-500 mt-4">类似软件工程中从 **单体应用** 到 **微服务** 的演进</p>
        </div>
    );
};

export default MonoVsMultiAgentDiagram;