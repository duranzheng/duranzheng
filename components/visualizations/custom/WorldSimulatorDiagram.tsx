import React from 'react';

const WorldSimulatorDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-lg p-6 font-sans bg-white rounded-2xl border-2 border-slate-200 shadow-lg">
            <div className="text-center mb-6">
                <h2 className="text-lg font-bold text-neutral-focus">从内容生成到世界模拟</h2>
                <p className="text-sm text-slate-500">AI学习我们世界的物理规律来创造动态现实。</p>
            </div>
            <div className="flex flex-col items-center">
                {/* Prompt */}
                <div className="flex items-center space-x-2 p-3 bg-slate-100 rounded-lg border border-slate-200">
                    <span className="text-2xl">📝</span>
                    <p className="font-mono text-sm">"一只猫在玩滑板"</p>
                </div>

                <svg className="w-8 h-12 text-slate-400 my-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>

                {/* AI Model */}
                 <div className="relative text-center">
                    <div className="text-6xl text-secondary">🧠</div>
                    <div className="font-bold text-secondary -mt-2">Sora</div>
                </div>

                <svg className="w-8 h-12 text-slate-400 my-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
                
                {/* Video Output */}
                <div className="p-2 bg-slate-800 rounded-lg shadow-inner w-full">
                     <div className="flex items-center justify-center h-24 bg-slate-600 rounded text-4xl">
                        <span className="animate-pulse">🛹</span>
                        <span className="animate-pulse" style={{ animationDelay: '0.2s' }}>🐈</span>
                        <span className="animate-pulse" style={{ animationDelay: '0.4s' }}>💨</span>
                     </div>
                     <div className="text-center text-xs text-white mt-2 font-mono">
                        ▶ 0:05 / 1:00
                     </div>
                </div>

            </div>
        </div>
    );
};

export default WorldSimulatorDiagram;