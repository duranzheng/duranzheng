import React, { useState } from 'react';

const componentsData = [
    {
        id: 'brain',
        title: '大脑',
        icon: '🧠',
        color: 'primary',
        shortDescription: 'LLM, 推理与决策',
        detailedExplanation: '核心是强大的大语言模型（LLM），负责运行ReAct认知循环，进行推理、规划和最终决策。它是智能体的中央处理器。'
    },
    {
        id: 'memory',
        title: '记忆',
        icon: '💾',
        color: 'secondary',
        shortDescription: '短期 & 长期',
        detailedExplanation: '分为两部分：\n- **短期记忆**: 由模型的上下文窗口管理，维持当前对话的连贯性。\n- **长期记忆**: 通过向量数据库等技术实现，持久化存储用户偏好和历史信息，实现个性化。'
    },
    {
        id: 'tools',
        title: '工具',
        icon: '🛠️',
        color: 'accent',
        shortDescription: 'API & 外部世界',
        detailedExplanation: '智能体的“感官”和“双手”。它是一系列外部能力的集合，如API调用、数据库查询、代码执行或搜索引擎，让智能体能够获取实时信息并对世界产生实际影响。'
    }
];

const ComponentBox = ({ title, icon, color, description, isActive, onClick }: { title: string, icon: string, color: string, description: string, isActive: boolean, onClick: () => void }) => {
  const colorClasses = {
    primary: 'border-primary/60',
    secondary: 'border-secondary/60',
    accent: 'border-accent/60'
  };
  const activeColorClasses = {
    primary: 'border-primary bg-primary/10',
    secondary: 'border-secondary bg-secondary/10',
    accent: 'border-accent bg-accent/10'
  }

  return (
    <button 
      onClick={onClick}
      className={`p-4 rounded-lg border-2 text-center bg-base-100 shadow-md transition-all duration-300 transform hover:scale-105 ${isActive ? `${activeColorClasses[color]} scale-105` : `${colorClasses[color]}`}`}
    >
      <div className="text-4xl">{icon}</div>
      <h3 className="font-bold text-lg text-neutral-focus mt-2">{title}</h3>
      <p className="text-xs text-slate-500">{description}</p>
    </button>
  );
};


const Connector = ({ className }: { className?: string }) => (
    <div className={`absolute bg-base-300 ${className}`} />
);

const AgentAnatomyDiagram: React.FC = () => {
    const [activeComponentId, setActiveComponentId] = useState(componentsData[0].id);

    const activeComponent = componentsData.find(c => c.id === activeComponentId) || componentsData[0];
    
    const activeColorBorder = {
        primary: 'border-primary',
        secondary: 'border-secondary',
        accent: 'border-accent'
    }[activeComponent.color];


    return (
        <div className="p-4 bg-base-100 rounded-lg w-full flex flex-col items-center">
            <div className="relative w-full max-w-lg h-48 mb-8">
                <Connector className="top-1/2 left-0 w-full h-0.5 -translate-y-1/2" />
                
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <ComponentBox 
                        {...componentsData[0]}
                        description={componentsData[0].shortDescription}
                        isActive={activeComponentId === componentsData[0].id}
                        onClick={() => setActiveComponentId(componentsData[0].id)}
                    />
                </div>

                <div className="absolute top-1/2 left-0 -translate-y-1/2 z-10">
                     <ComponentBox 
                        {...componentsData[1]}
                        description={componentsData[1].shortDescription}
                        isActive={activeComponentId === componentsData[1].id}
                        onClick={() => setActiveComponentId(componentsData[1].id)}
                    />
                </div>

                <div className="absolute top-1/2 right-0 -translate-y-1/2 z-10">
                    <ComponentBox 
                        {...componentsData[2]}
                        description={componentsData[2].shortDescription}
                        isActive={activeComponentId === componentsData[2].id}
                        onClick={() => setActiveComponentId(componentsData[2].id)}
                    />
                </div>
            </div>

            <div key={activeComponent.id} className={`w-full max-w-lg p-4 bg-base-100 border-t-4 ${activeColorBorder} rounded-b-lg shadow-md animate-fade-in`}>
                <h4 className={`font-bold text-lg mb-2 text-neutral-focus`}>{activeComponent.title} {activeComponent.icon}</h4>
                <p className="text-sm text-neutral whitespace-pre-line">
                    {activeComponent.detailedExplanation.split('**').map((part, index) => 
                        index % 2 === 1 ? <strong key={index} className="font-semibold text-neutral-focus">{part}</strong> : part
                    )}
                </p>
            </div>
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default AgentAnatomyDiagram;