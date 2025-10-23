import React from 'react';

const VerticalCard = ({ icon, title, models, color }: { icon: string; title: string; models: string; color: string; }) => (
    <div className="flex flex-col items-center text-center p-3 bg-white rounded-xl shadow-lg border-2 border-slate-100 h-full">
        <div className={`text-5xl mb-2 flex items-center justify-center h-16 ${color}`}>{icon}</div>
        <h3 className="font-bold text-neutral-focus text-base">{title}</h3>
        <p className="text-xs text-slate-500 mt-1 flex-grow font-semibold">{models}</p>
    </div>
);

const VerticalModelsDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-4xl p-4 font-sans">
            <div className="text-center mb-6">
                <h2 className="text-xl font-extrabold text-neutral-focus">垂直多模态模型</h2>
                <p className="text-base text-slate-500">在特定领域追求“专精”的AI模型。</p>
            </div>
            
            <div className="relative flex justify-center mb-6">
                 <div className="flex items-center space-x-2 p-3 bg-slate-100 rounded-lg border-2 border-dashed border-slate-300">
                    <span className="text-2xl">📝</span>
                    <p className="font-mono text-sm font-semibold">用户提示</p>
                </div>
            </div>

            <div className="relative">
                <div className="absolute top-1/2 left-0 w-full h-px bg-slate-300 border-t border-dashed"></div>
                <div className="absolute top-0 left-1/2 w-px h-full bg-slate-300 border-r border-dashed"></div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 relative">
                <VerticalCard 
                    icon="🖼️"
                    title="文生图"
                    models="Midjourney, DALL-E 3"
                    color="text-secondary"
                />
                <VerticalCard 
                    icon="🎬"
                    title="文生视频"
                    models="Sora, Veo"
                    color="text-accent"
                />
                 <VerticalCard 
                    icon="🗣️"
                    title="文生语音"
                    models="ElevenLabs, TTS"
                    color="text-primary"
                />
                <VerticalCard 
                    icon="🧊"
                    title="文生3D"
                    models="Stable Zero123"
                    color="text-slate-500"
                />
            </div>
        </div>
    );
};

export default VerticalModelsDiagram;
