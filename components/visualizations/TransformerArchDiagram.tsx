import React from 'react';

const Tooltip: React.FC<{ text: string; children: React.ReactNode; }> = ({ text, children }) => (
    <div className="relative group">
        {children}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs p-2 text-xs text-white bg-neutral-focus rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20">
            {text}
        </div>
    </div>
);

const Block = ({ text, color, className }: { text: string, color: string, className?: string }) => (
  <div className={`p-3 rounded-md text-center text-xs font-semibold ${color} ${className}`}>
    {text}
  </div>
);

const Arrow = ({ direction }: { direction: 'down' | 'up' | 'right' }) => {
  const rotation = {
    down: 'rotate-90',
    up: '-rotate-90',
    right: ''
  }[direction];
  return (
    <div className={`flex items-center justify-center mx-2 ${direction === 'down' || direction === 'up' ? 'my-1' : ''}`}>
      <svg className={`w-5 h-5 text-slate-400 ${rotation}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    </div>
  );
}

const TransformerArchDiagram: React.FC = () => {
  return (
    <div className="p-4 bg-base-100 rounded-lg flex flex-col items-center w-full">
      <div className="flex items-center mb-2">
        <Block text="输入" color="bg-slate-400 text-white" />
        <Arrow direction="right" />
        <div className="p-4 border-2 border-dashed border-secondary/70 rounded-lg">
          <h3 className="text-center text-sm font-bold text-secondary mb-2">编码器</h3>
          <Tooltip text="让模型理解输入文本中每个词的上下文关系。">
            <Block text="多头自注意力" color="bg-secondary text-primary-content" />
          </Tooltip>
          <Arrow direction="down" />
          <Tooltip text="一个简单的神经网络，用于对注意力机制的结果进行处理和转换。">
            <Block text="前馈网络" color="bg-secondary text-primary-content" />
          </Tooltip>
        </div>
        <Arrow direction="right" />
        <div className="p-4 border-2 border-dashed border-accent/70 rounded-lg">
          <h3 className="text-center text-sm font-bold text-accent mb-2">解码器</h3>
          <Tooltip text="在生成新词时，关注已生成的词，确保输出的连贯性。">
            <Block text="多头自注意力" color="bg-accent text-neutral-focus" />
          </Tooltip>
          <Arrow direction="down" />
          <Tooltip text="在生成新词时，关注输入文本中最相关的部分，确保输出与输入相关。">
            <Block text="编码器-解码器注意力" color="bg-accent text-neutral-focus" />
          </Tooltip>
          <Arrow direction="down" />
          <Tooltip text="对注意力结果进行最终处理，准备生成下一个词。">
            <Block text="前馈网络" color="bg-accent text-neutral-focus" />
          </Tooltip>
        </div>
        <Arrow direction="right" />
        <Block text="输出" color="bg-slate-400 text-white" />
      </div>
      <p className="text-xs text-slate-500 mt-2">悬停查看组件说明</p>
    </div>
  );
};

export default TransformerArchDiagram;