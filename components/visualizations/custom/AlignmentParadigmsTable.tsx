import React from 'react';

const paradigms = [
    {
        name: 'RLHF',
        mechanism: '训练奖励模型(RM)模仿人类偏好，再用强化学习(RL)优化LLM。',
        data: '人工排序的偏好对 ($y_w$, $y_l$)',
        advantage: '直接从真实人类反馈中学习，能捕捉复杂、主观的价值观。',
        challenge: '成本高昂、速度慢、标注不一致、RL训练不稳定。',
        strategy: '是否有足够的预算和时间投入到大规模人类标注中？适用于需要高度主观和细微差别对齐的核心产品。'
    },
    {
        name: 'RLAIF',
        mechanism: '用一个强大的LLM替代人类，生成偏好数据来训练RM和优化LLM。',
        data: 'AI生成的偏好对 ($y_w$, $y_l$)',
        advantage: '成本低、速度快、一致性高，易于规模化。',
        challenge: '依赖AI裁判的能力和偏见，可能无法完全替代人类的细微判断。',
        strategy: 'AI裁判模型的选择和“宪法”的设计成为新的核心工作。如何评估和减轻AI裁判的潜在偏见？'
    },
    {
        name: 'DPO',
        mechanism: '绕过RM和RL，直接用一个分类损失函数在偏好数据上微调LLM。',
        data: '人工或AI生成的偏好对 ($y_w$, $y_l$)',
        advantage: '流程简单、训练稳定、计算高效，易于实现和调试。',
        challenge: '理论上与RLHF等价，但在某些复杂场景下可能不如显式RM灵活。',
        strategy: '对于追求快速迭代和工程效率的团队是首选。是否能以更低的成本和复杂度达到“足够好”的对齐效果？'
    }
];

const AlignmentParadigmsTable: React.FC = () => {
    return (
        <div className="w-full max-w-6xl p-4 font-sans">
            <div className="text-center mb-6">
                <h2 className="text-xl font-extrabold text-neutral-focus">对齐范式对比</h2>
            </div>
            <div className="overflow-x-auto bg-white rounded-lg shadow-lg border-2 border-slate-200">
                <table className="w-full min-w-max text-sm text-left text-slate-500">
                    <thead className="text-xs text-slate-700 uppercase bg-slate-100">
                        <tr>
                            <th scope="col" className="px-6 py-3 font-bold">范式</th>
                            <th scope="col" className="px-6 py-3 font-bold">核心机制</th>
                            <th scope="col" className="px-6 py-3 font-bold">数据需求</th>
                            <th scope="col" className="px-6 py-3 font-bold">关键优势</th>
                            <th scope="col" className="px-6 py-3 font-bold">关键挑战</th>
                            <th scope="col" className="px-6 py-3 font-bold">PM的战略考量</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paradigms.map((p, index) => (
                            <tr key={p.name} className={`border-b ${index === paradigms.length -1 ? 'border-none' : 'border-slate-200'}`}>
                                <th scope="row" className="px-6 py-4 font-bold text-neutral-focus bg-slate-50">{p.name}</th>
                                <td className="px-6 py-4">{p.mechanism}</td>
                                <td className="px-6 py-4">{p.data}</td>
                                <td className="px-6 py-4 text-green-700">{p.advantage}</td>
                                <td className="px-6 py-4 text-red-700">{p.challenge}</td>
                                <td className="px-6 py-4 bg-slate-50">{p.strategy}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AlignmentParadigmsTable;