import React from 'react';

const CompassPoint = ({ label, position }: { label: string; position: string; }) => (
    <div className={`absolute ${position} flex flex-col items-center`}>
        <span className="font-bold text-sm text-neutral-focus">{label}</span>
    </div>
);

const HumanitiesCompassDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-sm p-4 font-sans relative flex flex-col items-center justify-center min-h-[300px]">
             <div className="text-center mb-4 absolute top-0">
                <h2 className="text-lg font-bold text-neutral-focus">人文社科：AI的价值罗盘</h2>
            </div>

            <div className="relative w-56 h-56">
                {/* Compass background */}
                <div className="absolute inset-0 border-4 border-slate-300 rounded-full"></div>
                <div className="absolute inset-2 border-2 border-slate-300 border-dashed rounded-full"></div>
                
                {/* AI Ship */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                    <div className="text-5xl">🚢</div>
                    <div className="font-bold text-secondary">AI</div>
                </div>

                {/* Cardinal Points */}
                <CompassPoint label="伦理" position="top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                <CompassPoint label="文化" position="bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" />
                <CompassPoint label="社会" position="top-1/2 right-0 -translate-y-1/2 translate-x-1/2" />
                <CompassPoint label="心理" position="top-1/2 left-0 -translate-y-1/2 -translate-x-1/2" />

                 {/* Directional lines */}
                <div className="absolute top-1/2 left-1/2 w-px h-full bg-slate-300 -translate-y-1/2"></div>
                <div className="absolute top-1/2 left-1/2 w-full h-px bg-slate-300 -translate-x-1/2"></div>
            </div>
             <p className="text-center text-xs text-slate-500 mt-6">计算机是实现手段，人文社科提供原则、标准、目标与边界。</p>
        </div>
    );
};

export default HumanitiesCompassDiagram;