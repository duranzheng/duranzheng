import React from 'react';

const Doodle = ({ Svg, className }: { Svg: React.FC<any>, className: string }) => (
    <div className={`absolute ${className} text-slate-400 opacity-70`}>
        <Svg />
    </div>
);

// --- SVG Doodles ---
const GhostDoodle = () => <svg width="60" height="60" viewBox="0 0 54 58" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50.3 56.6C44.7 57.3 26 58.9 11.8 51.6c-9-4.7-10-14.8-10-23.8 0-14.6 11.2-27 25.5-27 15.3 0 25.5 10.9 25.5 24.3 0 9.8-3.5 19-7.5 21.5Z" stroke="currentColor" strokeWidth="2"/><path d="M5.8 51.6c.5 1.5 5.5 4.5 15.2 4.5 9.7 0 10.2-1 12.2-2.5s5-3 8.5-3.5c3.5-.5 5.5.5 6.5 2" stroke="currentColor" strokeWidth="2"/><ellipse cx="23.3" cy="28.1" rx="4.5" ry="6.5" fill="currentColor"/><ellipse cx="38.8" cy="28.1" rx="4.5" ry="6.5" fill="currentColor"/><path d="M11.8 4c-2 2-3 4-3 4m-1-1v4m-3-2h4" stroke="currentColor" strokeWidth="1"/></svg>;
const RoboDogDoodle = () => <svg width="80" height="80" viewBox="0 0 102 75" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M101 40.8c-7-2-12-11-12-11s-5-8-12-8-11 2-11 2-8 3-21 3-10-1-10-1-10-2-14 5c-4 7 2 15 2 15l-6 16h22s1 2 4 2 3-2 3-2h43s3 2 5 2 4-2 4-2l7-17Z" stroke="currentColor" strokeWidth="2"/><path d="M78 21.8c0-5-5-5-5-5s-4-6-10-6-10 6-10 6-1 2-1 5" stroke="currentColor" strokeWidth="2"/><path d="M38 41.8v22h-6v-22m35 0v22h-6v-22" stroke="currentColor" strokeWidth="2"/><path d="M78 21.8s3 4 5 4" stroke="currentColor" strokeWidth="2"/></svg>;
const CandleDoodle = () => <svg width="24" height="24" viewBox="0 0 24 33" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.5 31.8V12.2h12v19.6" stroke="currentColor" strokeWidth="2"/><path d="M1 31.8h21" stroke="currentColor" strokeWidth="2"/><path d="M11.5 12.2a6 6 0 0 0-2.3-11c-.8.8-1 2.3.2 3.3.7.6 1.4.3 2.1.2.6-.1 1.2-.5 1.2-1.2 0-.8-1.5-1-2.3-1.3-.8-.3-1.8-1-1.3-2 .5-1 2-1 2.8-.2" stroke="currentColor" strokeWidth="2"/></svg>;
const SealDoodle = () => <svg width="60" height="60" viewBox="0 0 76 76" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="38" cy="38" r="37" stroke="currentColor" strokeWidth="2"/><path d="M38 11.5c-3-2-8-4-12-2s-7 6-7 6m25 2c-3-3-9-4-13-2s-6 6-6 6M19 38c-3-3-4-8-2-12s6-7 6-7m2 25c-3-3-4-8-2-12s6-7 6-7M38 61c3-3 4-8 2-12s-6-7-6-7m-7-24c3-3 8-4 12-2s7 6 7 6m12 25c3-3 4-8 2-12s-6-7-6-7m-19-1c-2 2-2 5 0 7s5 2 7 0m-7-25c-2 2-2 5 0 7s5 2 7 0m25 7c-2 2-2 5 0 7s5 2 7 0" stroke="currentColor" strokeWidth="1.5"/></svg>;

const Highlight: React.FC<{ children: React.ReactNode; }> = ({ children }) => (
    <span className="bg-blue-200/80 px-2 rounded-sm">{children}</span>
);

const SummoningGhostsQuote: React.FC = () => {
    return (
        <div className="w-full max-w-2xl p-4">
            <div className="relative border-2 border-neutral-focus rounded-2xl bg-white/80 backdrop-blur-sm">
                {/* Doodles */}
                <Doodle Svg={GhostDoodle} className="top-0 left-0 -translate-x-1/3 -translate-y-1/3" />
                <Doodle Svg={RoboDogDoodle} className="bottom-0 right-0 translate-x-1/12 translate-y-1/4" />
                <Doodle Svg={CandleDoodle} className="bottom-0 left-1/2 -translate-x-full" />
                <Doodle Svg={SealDoodle} className="bottom-0 left-0 -translate-x-1/4 translate-y-1/4" />

                <div className="p-10 lg:p-16 text-center">
                     <p className="font-bold text-4xl lg:text-5xl text-neutral-focus leading-tight tracking-tight">
                        <Highlight>我们正在召唤</Highlight>
                        <br />
                        <Highlight>幽灵</Highlight>，而非构建
                        <br />
                        动物。
                    </p>
                </div>

                <div className="absolute top-4 right-4 text-xs font-bold text-slate-500">
                    - Andrej Karpathy
                </div>
            </div>
        </div>
    );
};

export default SummoningGhostsQuote;