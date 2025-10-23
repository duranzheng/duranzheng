import React from 'react';

const SystemCard: React.FC<{ title: string; description: string; color: string; children: React.ReactNode; }> = ({ title, description, color, children }) => (
    <div className={`p-4 bg-white rounded-2xl shadow-lg border-t-8 ${color} h-full flex flex-col items-center text-center`}>
        <h3 className="font-extrabold text-lg text-neutral-focus mt-2">{title}</h3>
        <p className="text-xs text-slate-500 font-semibold">{description}</p>
        <div className="mt-4 flex-grow flex flex-col items-center justify-center w-full">
            {children}
        </div>
    </div>
);

const System1VsSystem2Diagram: React.FC = () => {
    return (
        <div className="w-full max-w-3xl p-4 font-sans">
             <div className="text-center mb-6">
                <h2 className="text-xl font-extrabold text-neutral-focus">两种推理模式</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SystemCard
                    title="快思 (System 1)"
                    description="直觉、快速、廉价"
                    color="border-secondary"
                >
                    <div className="text-6xl">🧠</div>
                    <svg className="w-12 h-16 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <div className="text-6xl">💡</div>
                </SystemCard>
                <SystemCard
                    title="慢想 (System 2)"
                    description="逻辑、缓慢、昂贵"
                    color="border-accent"
                >
                    <div className="text-6xl">🧠</div>
                     <div className="my-4 space-y-2 text-left text-xs font-mono p-2 bg-slate-100 rounded-md">
                        <div>1. 首先...</div>
                        <div>2. 然后...</div>
                        <div>3. 因此...</div>
                    </div>
                    <div className="text-6xl">🎯</div>
                </SystemCard>
            </div>
        </div>
    );
};

export default System1VsSystem2Diagram;