import React from 'react';

const Card = ({ icon, title, description, borderColor }: { icon: string; title: string; description: string; borderColor: string; }) => (
    <div className={`flex flex-col items-center text-center p-3 bg-white rounded-xl shadow-md border-2 ${borderColor} w-36`}>
        <div className="text-4xl">{icon}</div>
        <h3 className="font-bold text-sm text-neutral-focus mt-2">{title}</h3>
        <p className="text-xs text-slate-500">{description}</p>
    </div>
);

const Arrow = () => (
    <svg className="w-8 h-8 text-slate-400 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
);

const NaiveRAGLimitationsDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-2xl p-4 font-sans flex flex-col items-center">
             <div className="text-center mb-4">
                <h2 className="text-lg font-bold text-neutral-focus">“天真”RAG的瓶颈</h2>
                <p className="text-sm text-slate-500 font-semibold text-error">垃圾进，垃圾出 (Garbage In, Garbage Out)</p>
            </div>
            <div className="flex items-center justify-center">
                <Card icon="❓" title="模糊的查询" description="用户问题不清晰" borderColor="border-slate-300" />
                <Arrow />
                <Card icon="🗑️" title="无关的文档" description="检索到错误信息" borderColor="border-slate-300" />
                <Arrow />
                <Card icon="❌" title="错误的答案" description="生成无用的回答" borderColor="border-error" />
            </div>
        </div>
    );
};

export default NaiveRAGLimitationsDiagram;
