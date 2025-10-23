import React from 'react';

const ShiftPillar = ({ from, to, icon }: { from: string, to: string, icon: string }) => (
  <div className="flex flex-col items-center p-3 border border-base-300 bg-base-100 rounded-lg text-center shadow-sm">
    <div className="text-3xl mb-2">{icon}</div>
    <p className="text-xs text-slate-500">{from}</p>
    <svg className="w-4 h-4 text-slate-400 my-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
    <p className="font-bold text-sm text-secondary">{to}</p>
  </div>
);


const AIPMShiftsDiagram: React.FC = () => {
  return (
    <div className="p-4 bg-base-100 rounded-lg w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <ShiftPillar from="功能所有者" to="系统架构师" icon="🏗️" />
        <ShiftPillar from="用户体验设计师" to="行为设计师" icon="🎭" />
        <ShiftPillar from="产品经理" to="投资组合经理" icon="📈" />
        <ShiftPillar from="风险规避者" to="伦理治理者" icon="⚖️" />
      </div>
    </div>
  );
};

export default AIPMShiftsDiagram;