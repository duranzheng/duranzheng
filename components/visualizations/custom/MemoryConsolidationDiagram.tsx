import React from 'react';

const Doodle = ({ Svg, className }: { Svg: React.FC<any>, className: string }) => (
    <div className={`absolute ${className} text-slate-400`}>
        <Svg />
    </div>
);

// --- SVG Doodles ---
const HeadDoodle = () => <svg width="80" height="80" viewBox="0 0 101 103" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M83.7 90.9c-2.3-1.3-4-3.5-5.9-5.3-2-1.9-4-3.6-6.3-4.9-2.2-1.2-4.8-1.9-7.2-2.3-6.2-1-12.4-.9-18.6-1.1-4.2-.1-8.3-.4-12.5-.4-3.3 0-6.6.1-9.8.8-3.3.7-6.4 2-9.1 4-1.1.8-2.2 1.8-3.2 2.7" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M11.1 84.8c-1-1.6-1.8-3.4-2.4-5.2-.6-1.8-1-3.8-1.2-5.7-.2-2-.3-4-.2-6 .2-3.8.9-7.5 2.2-11.1 1.3-3.6 3.2-7 5.6-10.1 2.4-3 5.3-5.7 8.5-7.9 3.3-2.2 6.8-4 10.6-5.1 3.8-1.1 7.7-1.5 11.6-1.2" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M53.8 32.4c1.1-1.4 2.3-2.8 3.7-4 1.4-1.2 3-2.3 4.6-3.2 1.6-.9 3.4-1.7 5.2-2.2 5.1-1.4 10.4-1.4 15.5-.2 5.1 1.2 9.8 4 13.5 7.8" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M60.1 48.9c2.3.5 4.8 1.9 6.2 3.8 1.4 1.9.9 4.7-1 6.1s-4.6 1.2-6.2-.7c-1.5-1.8-1.5-4.4 1-6.2Z" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M60.1 48.9c.3-2.4-.8-4.8-2.9-6-2.1-1.2-4.8-.7-6.5 1.1-1.7 1.8-2 4.4-.8 6.4l-1 .1c-2 .2-3.8 1.4-5.2 2.8s-2.3 3.3-2.7 5.2c-.4 1.9.2 3.9 1.3 5.4 1.1 1.5 2.8 2.6 4.7 2.9 2 .3 4.1-.7 5.5-2.2l.9-1.2c1.1-1.5 2-3.2 3.1-4.7 1-1.5 2.2-2.9 3.7-3.8" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M47.2 54.3c-1.6.8-3 2.2-3.9 3.8-.9 1.6-1 3.5-.5 5.2.5 1.7 1.7 3.2 3.2 4.1 1.5.9 3.4.7 4.9-.2m-9.1-15.1c-1.2-1-3-1.5-4.7-1.3-1.7.2-3.2 1.3-4 2.8-.8 1.5-.8 3.4 0 4.9l.6.5c-2.2 1-3.9 3.2-4.6 5.6-.5 2.1-.2 4.5 1 6.2 1.2 1.7 3.2 2.9 5.3 3.2" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M40.2 58.4c-.2 2-1.6 3.7-3.5 4.3s-3.9.2-5.1-1.3m-1-8c-.8-1.7-2.5-2.7-4.4-2.6-1.8.1-3.3 1.4-3.8 3.2" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/></svg>;
const RobotDoodle = () => <svg width="80" height="120" viewBox="0 0 74 125" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M47.4 24.1c11.5 0 21.4 8.7 22.8 20.3" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M22.8 1C10.2 1 1 11.3 1 24.1c0 12.8 10.2 23.1 22.8 23.1 12.6 0 22.8-10.3 22.8-23.1 0-6.2-2.5-11.8-6.5-16" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M37.8 47.2v17.4m-12-11.3L14.3 64m23.5-10.8 11.5 11.3M37.8 64.6V124M25.8 124h24" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M25.8 74.8H1v-9.3h24.8v9.3Zm24 0h23.2v-9.3H49.8v9.3Z" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/></svg>;
const QuestionDoodle = () => <svg width="32" height="40" viewBox="0 0 32 46" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.8 45.4V34.6M15.8 28.3c0-1-.1-1.9.2-2.8.3-1 .8-1.8 1.5-2.6 1.8-2 4.3-3.2 7-3.9 2.7-.6 5.5-.3 7.8 1s4 3.7 4.5 6.4c.5 2.7.2 5.5-1 7.9s-3.2 4.4-5.7 5.7c-2.5 1.3-5.3 2-8.1 2H16" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><ellipse cx="15.5" cy="38.5" rx="3.5" ry="3.5" fill="currentColor"/></svg>;

const TableRow = ({ label, val1, val2, missing = false }: { label: string; val1: string; val2: string; missing?: boolean }) => (
    <tr className={missing ? "bg-red-50" : ""}>
        <td className={`px-4 py-3 font-bold text-sm text-blue-600 bg-blue-100/50`}>{label}</td>
        <td className="px-4 py-3 text-sm text-slate-700">{val1}</td>
        <td className={`px-4 py-3 text-sm ${missing ? "text-red-600 font-bold" : "text-slate-700"}`}>{val2}</td>
    </tr>
);

const MemoryConsolidationDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-4xl p-4 font-sans relative">
            <Doodle Svg={HeadDoodle} className="-top-5 left-0 transform -translate-x-1/4" />
            <Doodle Svg={RobotDoodle} className="top-1/4 right-0 transform translate-x-1/4" />
            <Doodle Svg={QuestionDoodle} className="bottom-8 left-1/4" />
            
            <div className="border-2 border-neutral-focus rounded-2xl overflow-hidden shadow-lg bg-white/80 backdrop-blur-sm">
                <table className="w-full border-collapse">
                    <thead>
                        <tr>
                            <th className="w-1/4"></th>
                            <th className="w-3/8 p-3 text-lg font-bold text-center text-neutral-focus border-b-2 border-neutral-focus">人脑</th>
                            <th className="w-3/8 p-3 text-lg font-bold text-center text-neutral-focus border-b-2 border-neutral-focus">大语言模型</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                        <TableRow label="短期" val1="工作记忆" val2="上下文窗口" />
                        <TableRow label="长期" val1="存储记忆" val2="权重" />
                        <TableRow label="缺失环节" val1="记忆巩固" val2="无" missing={true} />
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MemoryConsolidationDiagram;