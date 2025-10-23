import React from 'react';

const Ghost = ({ className, sad = false }: { className?: string, sad?: boolean }) => (
    <div className={`relative ${className}`}>
        <svg className="w-12 h-14" viewBox="0 0 54 58" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50.3 56.6C44.7 57.3 26 58.9 11.8 51.6c-9-4.7-10-14.8-10-23.8 0-14.6 11.2-27 25.5-27 15.3 0 25.5 10.9 25.5 24.3 0 9.8-3.5 19-7.5 21.5Z" className="stroke-current" strokeWidth="2"/>
            <path d="M5.8 51.6c.5 1.5 5.5 4.5 15.2 4.5 9.7 0 10.2-1 12.2-2.5s5-3 8.5-3.5c3.5-.5 5.5.5 6.5 2" className="stroke-current" strokeWidth="2"/>
        </svg>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-2">
            <div className="w-3 h-5 bg-current rounded-full"></div>
            <div className="w-3 h-5 bg-current rounded-full"></div>
        </div>
        {sad && <div className="absolute top-2/3 left-1/2 -translate-x-1/2 w-4 h-1 border-t-2 border-current rounded-full transform -rotate-12"></div>}
    </div>
);

const Arrow = () => (
    <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
);

const ModelCollapseDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-3xl p-4 font-sans space-y-6">
            <div className="p-4 bg-white rounded-2xl border-2 border-primary/50 shadow-lg">
                <h3 className="font-bold text-center text-primary-dark mb-2">健康循环：人类数据</h3>
                <div className="flex items-center justify-center space-x-2">
                    <div className="text-3xl" title="人类数据">👤📚🌐</div>
                    <Arrow/>
                    <Ghost className="text-primary"/>
                    <Arrow/>
                    <div className="font-semibold text-primary-dark">高质量输出</div>
                </div>
            </div>

            <div className="p-4 bg-white rounded-2xl border-2 border-error/50 shadow-lg">
                <h3 className="font-bold text-center text-error mb-2">退化循环：模型坍塌</h3>
                 <div className="flex items-center justify-around">
                    <Ghost className="text-slate-500"/>
                    <div className="flex flex-col items-center">
                        <svg className="w-6 h-6 text-slate-400 rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>
                        <p className="text-xs text-slate-500">训练于</p>
                    </div>
                    <Ghost className="text-slate-400 opacity-80" sad={true}/>
                     <div className="flex flex-col items-center">
                        <svg className="w-6 h-6 text-slate-400 rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>
                        <p className="text-xs text-slate-500">训练于</p>
                    </div>
                    <Ghost className="text-slate-300 opacity-60" sad={true}/>
                     <div className="flex flex-col items-center text-error font-bold">...</div>
                </div>
                <p className="text-center text-xs text-slate-500 mt-2">多样性丧失，错误累积，质量下降。</p>
            </div>
        </div>
    );
};

export default ModelCollapseDiagram;