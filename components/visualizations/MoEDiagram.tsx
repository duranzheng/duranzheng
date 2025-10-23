import React, { useState, useEffect } from 'react';

const Tooltip: React.FC<{ text: string; children: React.ReactNode; }> = ({ text, children }) => (
    <div className="relative group">
        {children}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs p-2 text-xs text-white bg-neutral-focus rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
            {text}
        </div>
    </div>
);

const Expert = ({ active, id }: { active: boolean; id: number }) => (
  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-500 ${
    active ? 'bg-primary text-primary-content' : 'bg-base-300 text-slate-500'
  }`}>
    E{id}
  </div>
);

const MoEDiagram: React.FC = () => {
    const totalExperts = 8;
    const [activeExperts, setActiveExperts] = useState<Set<number>>(new Set());

    const selectExperts = () => {
        const newActive = new Set<number>();
        while (newActive.size < 2) {
            newActive.add(Math.floor(Math.random() * totalExperts) + 1);
        }
        setActiveExperts(newActive);
    };

    useEffect(() => {
        selectExperts();
    }, []);

    return (
        <div className="flex flex-col items-center p-6 bg-base-100 rounded-lg">
            <Tooltip text="模型接收一个输入单元，例如一个单词或一个字符。">
                <div className="text-sm font-semibold mb-2">输入 (Token)</div>
            </Tooltip>
            <svg className="w-6 h-6 text-slate-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>

            <Tooltip text="路由器是一个小型网络，它根据输入决定将任务分配给哪些专家。">
                 <div className="p-3 bg-secondary text-primary-content rounded-full text-sm font-bold mb-4 shadow-lg">路由器</div>
            </Tooltip>
            
            <div className="w-full h-px bg-base-300 relative my-4"><div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-base-100 px-2 text-xs text-slate-500">选择专家</div></div>
            
            <div className="grid grid-cols-4 gap-4 w-full max-w-sm">
                {Array.from({ length: totalExperts }, (_, i) => i + 1).map(id => (
                    <Tooltip key={id} text={`专家 ${id}: 一个小型的、专精于特定任务（如代码、诗歌）的神经网络。`}>
                        <Expert id={id} active={activeExperts.has(id)} />
                    </Tooltip>
                ))}
            </div>

            <div className="w-full h-px bg-base-300 relative my-4"><div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-base-100 px-2 text-xs text-slate-500">组合输出</div></div>
            <svg className="w-6 h-6 text-slate-400 mt-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>

            <Tooltip text="被激活的专家的输出被组合起来，形成最终的、高质量的输出结果。">
                <div className="text-sm font-semibold mt-2">输出</div>
            </Tooltip>

            <button 
              onClick={selectExperts} 
              className="mt-6 px-4 py-2 bg-base-200 text-neutral-focus text-sm font-bold uppercase rounded-lg border-b-4 border-base-300 transition-all duration-150 active:translate-y-1 active:border-b-0"
            >
                模拟新输入
            </button>
        </div>
    );
};

export default MoEDiagram;