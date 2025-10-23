import React from 'react';

const WeightBox = ({ title, value, size, color }: { title: string; value: string; size: string; color: string; }) => (
    <div className="flex flex-col items-center">
        <div className={`flex items-center justify-center bg-white rounded-xl shadow-lg border-2 ${color} p-4`} style={{ width: size, height: size }}>
            <span className="font-mono text-sm break-all">{value}</span>
        </div>
        <h3 className="font-bold text-neutral-focus mt-2">{title}</h3>
    </div>
);

const QuantizationDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-lg p-6 font-sans bg-white rounded-2xl border-2 border-slate-200 shadow-lg">
            <div className="text-center mb-6">
                <h2 className="text-lg font-bold text-neutral-focus">模型量化</h2>
                <p className="text-sm text-slate-500">通过降低数字精度来压缩模型。</p>
            </div>
            <div className="flex items-center justify-around">
                <WeightBox
                    title="FP32 (32位浮点数)"
                    value="0.12345678"
                    size="8rem"
                    color="border-secondary"
                />
                <div className="flex flex-col items-center text-center mx-4">
                    <div className="font-bold text-accent-dark">量化</div>
                    <svg className="w-12 h-12 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                    </svg>
                </div>
                 <WeightBox
                    title="INT8 (8位整数)"
                    value="16"
                    size="4rem"
                    color="border-accent"
                />
            </div>
             <div className="mt-6 p-3 bg-primary/10 rounded-lg text-center text-sm font-semibold text-primary-dark">
                结果: 模型更小、内存更省、速度更快
            </div>
        </div>
    );
};

export default QuantizationDiagram;