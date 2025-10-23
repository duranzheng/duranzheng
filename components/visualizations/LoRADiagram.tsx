import React from 'react';

const LoRADiagram: React.FC = () => {
  return (
    <div className="p-6 bg-base-100 rounded-lg flex flex-col items-center w-full">
      <div className="relative border-2 border-base-300 rounded-lg p-6 w-full max-w-md text-center">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-base-200 px-2 text-sm font-semibold text-neutral">
          Transformer层
        </div>
        
        <div className="flex items-center justify-center">
          {/* Main Path */}
          <div className="text-sm font-semibold">输入</div>
          <svg className="w-6 h-6 mx-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          
          <div className="relative p-8 bg-secondary/10 border border-secondary/50 rounded-lg">
            <div className="flex items-center justify-center text-secondary font-bold">
              <svg className="w-5 h-5 mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" /></svg>
              冻结的预训练权重
            </div>
            
            {/* LoRA Adapters */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 flex items-center">
                <div className="px-2 py-1 bg-primary/20 border border-primary/50 text-primary-dark rounded-md text-xs font-bold shadow-md">LoRA A</div>
                <svg className="w-4 h-4 mx-1 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                <div className="px-2 py-1 bg-primary/20 border border-primary/50 text-primary-dark rounded-md text-xs font-bold shadow-md">LoRA B</div>
            </div>
          </div>
          
          <svg className="w-6 h-6 mx-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>

          <div className="text-sm font-semibold">输出</div>
        </div>
      </div>
       <p className="text-xs text-slate-500 mt-10">仅训练绿色的 LoRA 适配器，蓝色部分保持不变。</p>
    </div>
  );
};

export default LoRADiagram;