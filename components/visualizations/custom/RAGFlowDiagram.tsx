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


const RAGFlowDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-md p-6 bg-white rounded-2xl border-2 border-slate-200 shadow-lg">
            <div className="text-center mb-6">
                 <h2 className="text-lg font-bold text-neutral-focus">RAG: 开卷考试流程</h2>
            </div>
            <div className="flex flex-col">
                <Step 
                    icon="💬"
                    title="1. 用户提问"
                    description="“如何使用新功能X？”"
                    color="border-slate-300"
                />
                <Arrow />
                <Step 
                    icon="📚"
                    title="2. 检索"
                    description="从向量数据库中查找相关的帮助文档。"
                    color="border-accent"
                />
                <Arrow />
                <Step 
                    icon="➕"
                    title="3. 增强"
                    description="将找到的文档与原始问题合并成一个新提示。"
                    color="border-primary"
                />
                <Arrow />
                 <Step 
                    icon="🧠"
                    title="4. 生成"
                    description="LLM基于提供的上下文信息回答问题。"
                    color="border-secondary"
                />
            </div>
        </div>
    );
};

export default RAGFlowDiagram;
