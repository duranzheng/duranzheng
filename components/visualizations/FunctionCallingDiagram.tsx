import React from 'react';

const StepBox = ({ title, content, icon, color }: { title: string, content: string, icon: string, color: string }) => (
  <div className={`p-4 border-l-4 ${color} bg-base-200 rounded-r-lg`}>
    <div className="flex items-center">
      <div className="text-2xl mr-3">{icon}</div>
      <div>
        <h4 className="font-bold text-sm text-neutral-focus">{title}</h4>
        <p className="text-xs text-slate-600">{content}</p>
      </div>
    </div>
  </div>
);

const Arrow = () => (
    <div className="h-6 w-px bg-base-300 ml-8 my-1" />
);

const FunctionCallingDiagram: React.FC = () => {
  return (
    <div className="p-4 bg-base-100 rounded-lg w-full flex justify-center">
      <div className="flex flex-col">
        <StepBox 
          icon="👤" 
          title="1. 用户" 
          content="发出自然语言指令" 
          color="border-primary"
        />
        <Arrow />
        <StepBox 
          icon="🧠" 
          title="2. LLM" 
          content="识别意图并生成结构化的 JSON 调用请求" 
          color="border-secondary"
        />
        <Arrow />
        <StepBox 
          icon="💻" 
          title="3. 应用代码" 
          content="解析 JSON 并执行相应的本地函数或 API 调用" 
          color="border-accent"
        />
        <Arrow />
        <StepBox 
          icon="🔄" 
          title="4. 返回" 
          content="API 结果被传回给 LLM" 
          color="border-yellow-500"
        />
        <Arrow />
        <StepBox 
          icon="💬" 
          title="5. LLM" 
          content="基于 API 结果生成最终的自然语言回复" 
          color="border-secondary"
        />
      </div>
    </div>
  );
};

export default FunctionCallingDiagram;