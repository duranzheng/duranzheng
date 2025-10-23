import React from 'react';

const Box: React.FC<{ className?: string; children: React.ReactNode; }> = ({ children, className }) => (
    <div className={`p-2 border rounded-md text-center shadow-sm text-xs font-semibold ${className}`}>
        {children}
    </div>
);

const Arrow = () => (
    <div className="flex items-center justify-center mx-1 text-slate-400">→</div>
);

const Technique: React.FC<{ title: string; description: string; children: React.ReactNode; }> = ({ title, description, children }) => (
    <div className="p-4 bg-white rounded-lg shadow-sm border border-slate-200 w-full">
        <h3 className="font-bold text-center text-neutral-focus">{title}</h3>
        <p className="text-xs text-center text-slate-500 mb-4">{description}</p>
        <div className="flex flex-col items-center justify-center space-y-2">
            {children}
        </div>
    </div>
);

const ReasoningTechniquesDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-4xl p-4 space-y-4 font-sans">
            <Technique title="1. 思维链 (CoT)" description="单路径、线性推理">
                <div className="flex items-center">
                    <Box className="bg-blue-100 border-blue-300">思考 A</Box>
                    <Arrow />
                    <Box className="bg-blue-100 border-blue-300">思考 B</Box>
                    <Arrow />
                    <Box className="bg-blue-100 border-blue-300">思考 C</Box>
                    <Arrow />
                    <Box className="bg-primary/20 border-primary/40 text-primary-dark">答案</Box>
                </div>
            </Technique>
            
            <Technique title="2. 自我一致性 (Self-Consistency)" description="多路径并行，投票选优">
                <div className="flex items-center">
                    <Box className="bg-purple-100 border-purple-300">路径 1</Box>
                    <Arrow />
                    <Box className="bg-primary/20 border-primary/40 text-primary-dark">答案 A</Box>
                </div>
                <div className="flex items-center">
                    <Box className="bg-purple-100 border-purple-300">路径 2</Box>
                    <Arrow />
                    <Box className="bg-primary/20 border-primary/40 text-primary-dark">答案 A</Box>
                </div>
                 <div className="flex items-center">
                    <Box className="bg-purple-100 border-purple-300">路径 3</Box>
                    <Arrow />
                    <Box className="bg-error/20 border-error/40 text-error-dark">答案 B</Box>
                </div>
                <div className="text-3xl my-2">🗳️</div>
                <Box className="bg-primary/30 border-primary/50 text-primary-dark font-bold">最终答案 (A)</Box>
            </Technique>

            <Technique title="3. 思维树 (ToT)" description="多路径探索、评估与回溯">
                <div className="relative w-full h-28">
                    <svg className="absolute w-full h-full" viewBox="0 0 200 60">
                        {/* Main branches */}
                        <path d="M 100 5 L 50 25" stroke="#d1d5db" strokeWidth="2" fill="none" />
                        <path d="M 100 5 L 150 25" stroke="#d1d5db" strokeWidth="2" fill="none" />
                        {/* Sub branches */}
                        <path d="M 50 25 L 20 45" stroke="#d1d5db" strokeWidth="2" fill="none" />
                        <path d="M 50 25 L 80 45" stroke="#d1d5db" strokeWidth="2" fill="none" />
                        <path d="M 150 25 L 120 45" stroke="#d1d5db" strokeWidth="2" fill="none" />
                        {/* Dead end */}
                         <path d="M 125 45 L 115 55" stroke="#ef4444" strokeWidth="2" fill="none" />
                         <path d="M 115 45 L 125 55" stroke="#ef4444" strokeWidth="2" fill="none" />
                    </svg>
                     <div className="absolute" style={{top: '5%', left: '50%', transform: 'translate(-50%, -50%)'}}><Box className="bg-orange-100 border-orange-300">起点</Box></div>
                     <div className="absolute" style={{top: '40%', left: '25%', transform: 'translate(-50%, -50%)'}}><Box className="bg-orange-100 border-orange-300">分支A</Box></div>
                     <div className="absolute" style={{top: '40%', left: '75%', transform: 'translate(-50%, -50%)'}}><Box className="bg-orange-100 border-orange-300">分支B</Box></div>
                     <div className="absolute" style={{top: '80%', left: '10%', transform: 'translate(-50%, -50%)'}}><Box className="bg-primary/20 border-primary/40">✅</Box></div>
                     <div className="absolute" style={{top: '80%', left: '40%', transform: 'translate(-50%, -50%)'}}><Box className="bg-primary/20 border-primary/40">✅</Box></div>
                     <div className="absolute" style={{top: '80%', left: '60%', transform: 'translate(-50%, -50%)'}}><Box className="bg-error/20 border-error/40">❌</Box></div>
                </div>
            </Technique>
        </div>
    );
};

export default ReasoningTechniquesDiagram;