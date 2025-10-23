import React, { useState } from 'react';

const steps = [
  {
    id: 1,
    name: '思考',
    icon: '🤔',
    position: 'top-0 left-1/2 -translate-x-1/2',
    explanation: '模型首先生成“内心独白”，分析任务、分解问题并制定下一步计划。这是推理过程的核心。'
  },
  {
    id: 2,
    name: '行动',
    icon: '🛠️',
    position: 'bottom-0 left-0 -translate-y-1/4',
    explanation: '基于“思考”的结果，模型决定调用一个外部工具（如API或搜索引擎）来获取信息或执行操作。'
  },
  {
    id: 3,
    name: '观察',
    icon: '🔬',
    position: 'bottom-0 right-0 -translate-y-1/4',
    explanation: '模型接收并处理工具返回的结果。这个新信息将作为下一轮“思考”的输入，形成闭环。'
  }
];

const Arrow = ({ rotation }: { rotation: string }) => (
    <div className={`absolute top-1/2 left-1/2 w-8 h-8 -translate-x-1/2 -translate-y-1/2 ${rotation}`}>
        <svg className="text-slate-400" viewBox="0 0 100 100">
            <path d="M 50,0 A 50,50 0 0 1 100,50" stroke="currentColor" strokeWidth="6" fill="none" strokeDasharray="10 10" />
            <polygon points="100,40 100,60 90,50" fill="currentColor" />
        </svg>
    </div>
);

const ReActLoopDiagram: React.FC = () => {
  const [activeStep, setActiveStep] = useState(steps[0]);

  return (
    <div className="w-full flex flex-col items-center justify-center p-4">
      <div className="relative w-56 h-56 mb-4">
        {steps.map(step => (
          <button 
            key={step.id}
            onClick={() => setActiveStep(step)}
            className={`absolute ${step.position} flex flex-col items-center cursor-pointer group transition-transform duration-200 hover:scale-110`}
            aria-label={`查看 ${step.name} 阶段详情`}
          >
            <div className={`w-16 h-16 bg-base-100 border-2 rounded-full flex flex-col items-center justify-center shadow-lg transition-all duration-300 ${activeStep.id === step.id ? 'border-primary scale-110' : 'border-base-300'}`}>
              <div className="text-2xl">{step.icon}</div>
              <div className="text-xs font-bold text-neutral-focus">{step.name}</div>
            </div>
          </button>
        ))}
        
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <Arrow rotation="-rotate-[30deg] scale-[1.3]" />
            <Arrow rotation="rotate-90 scale-[1.3]" />
            <Arrow rotation="rotate-[210deg] scale-[1.3]" />
        </div>
      </div>
      
      <div className="w-full max-w-md p-4 bg-primary/10 border border-primary/20 rounded-lg text-center transition-all duration-300">
        <h4 className="font-bold text-primary-dark">第 {activeStep.id} 步: {activeStep.name}</h4>
        <p className="text-sm text-neutral mt-2">{activeStep.explanation}</p>
      </div>
    </div>
  );
};

export default ReActLoopDiagram;