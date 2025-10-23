import React from 'react';

const Box: React.FC<{ className?: string; children: React.ReactNode; }> = ({ children, className }) => (
  <div className={`p-4 border rounded-lg text-center shadow-sm ${className}`}>
    {children}
  </div>
);

const Arrow = () => (
    <svg className="w-8 h-8 text-slate-400 mx-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
);

const SFTDiagram: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center p-4 bg-base-100 rounded-lg w-full gap-4">
      <Box className="border-secondary/50 bg-secondary/10">
        <div className="text-2xl mb-2">🧠</div>
        <h3 className="font-bold text-sm text-secondary">基座模型</h3>
        <p className="text-xs text-slate-500">知识渊博，但未“驯化”</p>
      </Box>
      
      <div className="flex flex-col items-center">
        <Arrow />
        <div className="px-2 py-1 bg-base-200 text-neutral rounded-md text-xs font-medium -mt-2 mb-2">
            投喂高质量问答对
        </div>
      </div>

      <div className="text-xs text-left bg-base-200 p-3 rounded-lg border border-base-300 w-full md:w-auto">
        <p><strong className="text-primary-dark">指令:</strong> "总结这篇文章..."</p>
        <p><strong className="text-secondary">响应:</strong> "这篇文章的核心观点是..."</p>
        <hr className="my-1 border-base-300"/>
        <p><strong className="text-primary-dark">指令:</strong> "翻译'Hello'..."</p>
        <p><strong className="text-secondary">响应:</strong> "'你好'..."</p>
      </div>
      
      <Arrow />

      <Box className="border-primary/50 bg-primary/10">
        <div className="text-2xl mb-2">🎓</div>
        <h3 className="font-bold text-sm text-primary-dark">微调后的模型</h3>
        <p className="text-xs text-slate-500">遵循指令的“专家”</p>
      </Box>
    </div>
  );
};

export default SFTDiagram;