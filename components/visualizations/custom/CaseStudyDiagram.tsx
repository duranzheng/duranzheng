import React from 'react';

const CaseStudyDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-sm p-6 font-sans bg-white rounded-2xl border-2 border-slate-200 shadow-lg">
            <div className="flex flex-col items-center text-center">
                <div className="relative w-24 h-24 flex items-center justify-center">
                    <div className="absolute text-6xl -rotate-12 opacity-80">📄</div>
                    <div className="absolute text-7xl text-accent/80 backdrop-blur-sm">🔍</div>
                </div>
                <h2 className="text-lg font-bold text-neutral-focus mt-4">案例研究</h2>
                <p className="text-sm text-slate-500">将理论应用于真实场景。</p>
            </div>
        </div>
    );
};

export default CaseStudyDiagram;