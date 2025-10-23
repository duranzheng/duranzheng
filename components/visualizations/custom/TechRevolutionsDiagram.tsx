import React from 'react';

const Era: React.FC<{ year: string; title: string; children: React.ReactNode; }> = ({ year, title, children }) => (
    <div className="flex flex-col items-center text-center">
        <div className="flex items-center justify-center h-20 text-4xl space-x-2">
            {children}
        </div>
        <div className="relative w-full h-1 bg-neutral-focus my-2">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-neutral-focus rounded-full"></div>
        </div>
        <div className="px-4 py-1 bg-yellow-300 border-2 border-neutral-focus rounded-lg shadow-sm">
            <span className="font-bold text-xl">{year}</span>
        </div>
        <p className="text-xs text-slate-600 mt-2 font-semibold w-24">{title}</p>
    </div>
);

const TechRevolutionsDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-4xl p-6 font-sans">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-extrabold text-neutral-focus">技术革命与GDP增长</h2>
            </div>
            <div className="grid grid-cols-4 gap-4">
                <Era year="1780s" title="工业革命开始">
                    <span>🏭</span><span>⚙️</span>
                </Era>
                <Era year="1940s" title="第一台计算机诞生">
                    <span>📻</span><span>💡</span>
                </Era>
                <Era year="1990s" title="互联网公之于众">
                     <span>🌐</span><span>💻</span>
                </Era>
                <Era year="2020s" title="AI广泛普及">
                    <span className="text-green-500">👻</span>
                    <span className="text-blue-500">👻</span>
                    <span className="text-yellow-500">👻</span>
                </Era>
            </div>
            <div className="relative mt-4 h-12">
                 <svg className="absolute w-full h-full" viewBox="0 0 400 50">
                    <path d="M 10 40 C 100 0, 300 0, 390 40" stroke="#94a3b8" strokeWidth="2" fill="none" strokeDasharray="5" />
                </svg>
                <div className="absolute w-full h-full flex justify-between items-end">
                    {Array.from({ length: 20 }).map((_, i) => (
                        <div key={i} className="text-2xl">
                           <span className={i > 14 ? 'text-green-400' : ''}>🚶</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TechRevolutionsDiagram;