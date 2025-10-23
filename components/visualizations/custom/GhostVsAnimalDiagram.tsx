import React from 'react';

const Doodle = ({ Svg, className }: { Svg: React.FC<any>, className: string }) => (
    <div className={`absolute ${className} text-slate-400`}>
        <Svg />
    </div>
);

// --- SVG Doodles ---
const BrainDoodle = () => <svg width="40" height="40" viewBox="0 0 55 52" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M41.86 17.55c2.83.67 5.95 2.83 5.3 5.48-.65 2.65-4.63 2.5-6.5.9-1.87-1.6-2.5-4.42-1.3-6.5.9-1.55 1.5-1.55 2.5-.88Z" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M41.86 17.55c.33-3.23-1.04-6.3-4.14-7.6-3.1-.97-6.5.17-8.27 2.8-1.78 2.62-1.6 6.13-.18 8.6l-1.3.17c-2.83.33-5.3 2.15-7.1 4.13-1.8 1.98-3.1 4.48-3.75 7.1-.65 2.63.2 5.48 1.8 7.6 1.6 2.13 4.13 3.6 6.83 3.93 2.85.34 5.8-1.2 7.43-3.4l1.3-1.78c1.6-2.18 2.83-4.48 4.3-6.68 1.48-2.2 3.1-4.3 5.14-5.48" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M29.5 22.4c-2.32 1.2-4.13 3.25-5.3 5.48-1.18 2.23-1.5 4.98-.8 7.43.7 2.45 2.5 4.48 4.63 5.65 2.13 1.17 4.8.98 6.84-.33m-12.8-21.46c-1.8-1.48-4.3-2.15-6.67-1.8-2.37.33-4.48 1.8-5.65 3.93-1.17 2.13-1.17 4.8 0 6.83l.82.67c-3.13 1.47-5.48 4.48-6.5 7.93-.84 2.98-.33 6.33 1.48 8.78 1.8 2.45 4.63 4.13 7.6 4.48h.34" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M22.9 27.2c-.33 2.82-2.3 5.13-4.96 5.98-2.64.82-5.47.16-7.28-1.8m-1.3-11.26c-1.13-2.35-3.6-3.77-6.16-3.6-2.55.17-4.63 1.98-5.3 4.48" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/></svg>;
const GhostDoodle = () => <svg width="48" height="48" viewBox="0 0 54 58" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50.3 56.6C44.7 57.3 26 58.9 11.8 51.6c-9-4.7-10-14.8-10-23.8 0-14.6 11.2-27 25.5-27 15.3 0 25.5 10.9 25.5 24.3 0 9.8-3.5 19-7.5 21.5Z" stroke="currentColor" strokeWidth="2"/><path d="M5.8 51.6c.5 1.5 5.5 4.5 15.2 4.5 9.7 0 10.2-1 12.2-2.5s5-3 8.5-3.5c3.5-.5 5.5.5 6.5 2" stroke="currentColor" strokeWidth="2"/><ellipse cx="23.3" cy="28.1" rx="4.5" ry="6.5" fill="currentColor"/><ellipse cx="38.8" cy="28.1" rx="4.5" ry="6.5" fill="currentColor"/></svg>;
const DnaDoodle = () => <svg width="32" height="60" viewBox="0 0 28 86" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 85V1M25.5 85V1" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M2.5 11c11.5-6 11.5-6 23 0m-23 10c11.5-6 11.5-6 23 0m-23 11c11.5-6 11.5-6 23 0m-23 10c11.5-6 11.5-6 23 0m-23 11c11.5-6 11.5-6 23 0m-23 10c11.5-6 11.5-6 23 0M2.5 1c11.5 6 11.5 6 23 0" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/></svg>;
const ChipDoodle = () => <svg width="48" height="48" viewBox="0 0 65 65" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M53.5 1v63M64.5 11.2H1.5M11.5 1v63M64.5 53.8H1.5M1 11.2v42.6M64 11.2v42.6M11.5 1H54m-42.5 63H54" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M22.5 22.2h20v21h-20v-21Z" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M22.5 25.2h-11m-3 3h-7m23 0h-2m20 0h-2m-11 3h-9m29-12h-7m-3 15h-2m14-12h-2m-11-3h-9m29-3h-7" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/></svg>;
const BooksDoodle = () => <svg width="40" height="40" viewBox="0 0 54 41" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 21.6v12l21 7 31-11V18.4l-31-7-21 7Z" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M22 40.6l31-11" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M1 10.6v12l21 7 31-11V8.4l-31-7-21 7Z" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M22 29.6l31-11" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/></svg>;
const TreeDoodle = () => <svg width="40" height="40" viewBox="0 0 49 57" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24.5 56V31.8" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M1 56h47" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M24.5 31.8C15.2 31.8 1 25.2 1 16.4 1 7.6 11.7 1 24.5 1c12.8 0 23.5 6.6 23.5 15.4 0 8.8-14.2 15.4-23.5 15.4Z" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/><path d="M11.3 31.8c0 5.4 5.2 9.8 11.7 9.8 6.5 0 11.7-4.4 11.7-9.8" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/></svg>;
const CloudDoodle = () => <svg width="40" height="40" viewBox="0 0 57 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M43.2 38.6c-7-.1-11.3-3.2-15-7.3-5.2-5.7-3.8-15.3 2.1-19.5 5.2-3.7 12.6-2.5 17.5 1.5 5.2 4.2 7.1 11 4.5 16.9-1.9 4.3-5.6 7.5-10.2 8.3l1.1-.1Z" stroke="currentColor" strokeWidth="2"/><path d="M28.2 27.6c-4.3-.1-6.9-2-9.2-4.5-3.2-3.5-2.3-9.4 1.3-12 3.2-2.3 7.7-1.5 10.7 1 3.2 2.6 4.3 6.8 2.8 10.4-1.2 2.7-3.4 4.6-6.3 5.1Z" stroke="currentColor" strokeWidth="2"/><path d="m17.5 12.3 2-2.4m-4.5 7.2-3.8.4" stroke="currentColor" strokeWidth="2"/><path d="M45.2 8.6a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z" fill="currentColor"/><path d="M48.2 3.6h8" stroke="currentColor" strokeWidth="2"/></svg>;

const TableRow = ({ label, val1, val2 }: { label: string; val1: string; val2: string; }) => (
    <tr>
        <td className="px-4 py-3 font-bold text-sm text-yellow-600 bg-yellow-100/50">{label}</td>
        <td className="px-4 py-3 text-sm text-slate-700">{val1}</td>
        <td className="px-4 py-3 text-sm text-slate-700">{val2}</td>
    </tr>
);

const GhostVsAnimalDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-3xl p-4 font-sans relative">
            {/* Doodles positioned absolutely */}
            <Doodle Svg={BrainDoodle} className="-top-5 left-0 transform -translate-x-1/2" />
            <Doodle Svg={GhostDoodle} className="-top-5 right-0 translate-x-1/4" />
            <Doodle Svg={DnaDoodle} className="top-1/4 -left-4 -translate-x-1/2" />
            <Doodle Svg={DnaDoodle} className="bottom-0 -left-2 -translate-x-1/2 scale-y-[-1]" />
            <Doodle Svg={TreeDoodle} className="bottom-0 -left-8 -translate-x-1/2" />
            <Doodle Svg={ChipDoodle} className="bottom-0 right-1/2 translate-x-1/2" />
            <Doodle Svg={BooksDoodle} className="bottom-0 -right-4 translate-x-1/2" />
            <Doodle Svg={CloudDoodle} className="top-1/3 right-0 translate-x-1/4" />
            
            <div className="border-2 border-neutral-focus rounded-2xl overflow-hidden shadow-lg bg-white/80 backdrop-blur-sm">
                <table className="w-full border-collapse">
                    <thead>
                        <tr>
                            <th className="w-1/5"></th>
                            <th className="w-2/5 p-3 text-lg font-bold text-center text-neutral-focus border-b-2 border-neutral-focus">动物 (生物学)</th>
                            <th className="w-2/5 p-3 text-lg font-bold text-center text-neutral-focus border-b-2 border-neutral-focus">幽灵 (AI)</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                        <TableRow label="起源" val1="演化的产物" val2="模仿的产物" />
                        <TableRow label="形态" val1="DNA与肉身" val2="数字与无形" />
                        <TableRow label="知识" val1="先天程序" val2="从数据中学习" />
                        <TableRow label="过程" val1="数十亿年" val2="大规模预训练" />
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default GhostVsAnimalDiagram;