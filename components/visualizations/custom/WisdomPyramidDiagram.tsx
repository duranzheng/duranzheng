import React from 'react';

const PyramidLayer = ({ label, color, textColor, height, isTop = false }: { label: string; color: string; textColor: string; height: string; isTop?: boolean; }) => (
    <div 
        className={`flex items-center justify-center font-bold text-sm ${textColor}`}
        style={{ 
            height,
            backgroundColor: color,
            clipPath: isTop ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'polygon(15% 0, 85% 0, 100% 100%, 0% 100%)',
            width: '100%'
        }}
    >
        {label}
    </div>
);

const ZoneLabel = ({ label, position, icon, borderColor }: { label: string; position: 'left' | 'right'; icon: string; borderColor: string; }) => (
    <div className={`absolute top-1/2 ${position === 'left' ? 'left-0 -translate-x-full' : 'right-0 translate-x-full'} -translate-y-1/2 flex items-center space-x-2 p-2`}>
        <div className={`text-4xl ${borderColor}`}>{icon}</div>
        <div className="text-center">
            <div className={`w-20 h-px ${borderColor === 'border-primary' ? 'bg-primary' : 'bg-secondary'}`}></div>
            <div className={`font-bold text-sm ${borderColor === 'border-primary' ? 'text-primary' : 'text-secondary'}`}>{label}</div>
        </div>
    </div>
);


const WisdomPyramidDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-md p-4 font-sans flex flex-col items-center">
            <div className="text-center mb-4">
                <h2 className="text-lg font-bold text-neutral-focus">从知识到智慧</h2>
                <p className="text-sm text-slate-500">AI时代的核心价值转移</p>
            </div>
            <div className="relative w-64">
                <div className="flex flex-col items-center w-full">
                    <div className="w-8/12"><PyramidLayer label="智慧" color="#ffc800" textColor="text-neutral-focus" height="3rem" isTop={true} /></div>
                    <div className="w-10/12 -mt-2"><PyramidLayer label="知识" color="#58cc02" textColor="white" height="3rem" /></div>
                    <div className="w-full -mt-2"><PyramidLayer label="信息 & 数据" color="#1cb0f6" textColor="white" height="3rem" /></div>
                </div>

                {/* Zone Labels */}
                <div className="absolute top-[18%] right-[-1rem] text-right">
                    <p className="font-bold text-accent-dark">人类价值高地</p>
                    <p className="text-xs text-slate-500">判断力, 品鉴力</p>
                </div>

                <div className="absolute top-[65%] left-[-1rem] text-left">
                    <p className="font-bold text-secondary">AI优势领域</p>
                    <p className="text-xs text-slate-500">执行性能力</p>
                </div>

                {/* Dotted lines */}
                <svg className="absolute w-full h-full top-0 left-0" viewBox="0 0 100 100">
                    <line x1="50" y1="35" x2="100" y2="20" stroke="#ffc800" strokeWidth="1" strokeDasharray="2" />
                    <line x1="50" y1="65" x2="0" y2="70" stroke="#1cb0f6" strokeWidth="1" strokeDasharray="2" />
                </svg>
            </div>
        </div>
    );
};

export default WisdomPyramidDiagram;