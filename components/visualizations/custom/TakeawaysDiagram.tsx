import React from 'react';

const TakeawaysDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-sm p-6 font-sans bg-white rounded-2xl border-2 border-slate-200 shadow-lg">
            <div className="flex flex-col items-center text-center">
                 <div className="relative w-24 h-24 flex items-center justify-center">
                     <div className="text-7xl text-primary opacity-80">💡</div>
                     <div className="absolute top-0 right-0 text-3xl animate-pulse">✨</div>
                </div>
                <h2 className="text-lg font-bold text-neutral-focus mt-4">给产品经理的启示</h2>
                <ul className="text-sm text-slate-600 mt-2 space-y-1 text-left">
                    <li className="flex items-start"><span className="mr-2 text-primary">✅</span> <span>战略定位与决策</span></li>
                    <li className="flex items-start"><span className="mr-2 text-primary">✅</span> <span>用户体验与价值</span></li>
                    <li className="flex items-start"><span className="mr-2 text-primary">✅</span> <span>风险管理与壁垒</span></li>
                </ul>
            </div>
        </div>
    );
};

export default TakeawaysDiagram;