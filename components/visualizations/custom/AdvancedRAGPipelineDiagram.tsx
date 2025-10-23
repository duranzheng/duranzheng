import React from 'react';

const Step = ({ icon, title, description, color }: { icon: string; title: string; description: string; color: string; }) => (
    <div className="flex items-start">
        <div className={`mt-1 mr-4 flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center text-3xl shadow-md border-2 ${color}`}>
            {icon}
        </div>
        <div>
            <h3 className="font-bold text-neutral-focus">{title}</h3>
            <p className="text-sm text-slate-500">{description}</p>
        </div>
    </div>
);

const Arrow = () => (
    <div className="h-10 w-px bg-slate-300 ml-6 my-1 border-r border-dashed" />
);

const AdvancedRAGPipelineDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-md p-6 bg-white rounded-2xl border-2 border-slate-200 shadow-lg">
            <div className="text-center mb-6">
                 <h2 className="text-lg font-bold text-neutral-focus">高级RAG管线</h2>
                 <p className="text-sm text-slate-500">将RAG从单一功能升级为模块化系统。</p>
            </div>
            <div className="flex flex-col">
                <Step icon="✍️" title="查询优化" description="重写、分解或路由用户问题。" color="border-secondary" />
                <Arrow />
                <Step icon="🔍" title="混合搜索" description="结合向量与关键词搜索，提高召回率。" color="border-accent" />
                <Arrow />
                <Step icon="🏅" title="重排序" description="用专门模型对结果进行精排，提高精度。" color="border-primary" />
                <Arrow />
                <Step icon="✍️" title="合成生成" description="基于最优上下文，生成最终答案。" color="border-secondary" />
            </div>
        </div>
    );
};

export default AdvancedRAGPipelineDiagram;
