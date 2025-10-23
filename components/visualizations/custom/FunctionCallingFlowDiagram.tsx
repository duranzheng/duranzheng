import React from 'react';

const Step = ({ icon, title, description, borderColor }: { icon: string, title: string, description: string, borderColor: string }) => (
    <div className="flex items-start">
        <div className={`mt-1 mr-4 flex-shrink-0 w-10 h-10 bg-white rounded-full flex items-center justify-center text-2xl shadow-md border-2 ${borderColor}`}>
            {icon}
        </div>
        <div>
            <h3 className="font-bold text-neutral-focus">{title}</h3>
            <p className="text-sm text-slate-500">{description}</p>
        </div>
    </div>
);

const Arrow = () => (
    <div className="h-8 w-px bg-slate-300 ml-5 my-1" />
);

const FunctionCallingFlowDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-md p-6 bg-white rounded-2xl border-2 border-slate-200 shadow-lg">
            <div className="text-center mb-6">
                 <h2 className="text-lg font-bold text-neutral-focus">函数调用流程</h2>
            </div>
            <div className="flex flex-col">
                <Step 
                    icon="👤"
                    title="用户请求"
                    description="“东京的天气怎么样？”"
                    borderColor="border-slate-300"
                />
                <Arrow />
                <Step 
                    icon="🧠"
                    title="LLM 生成 JSON"
                    description={`{"function": "get_weather", "city": "Tokyo"}`}
                    borderColor="border-secondary"
                />
                <Arrow />
                <Step 
                    icon="💻"
                    title="应用程序代码"
                    description="执行 get_weather('Tokyo') API 调用。"
                    borderColor="border-accent"
                />
                <Arrow />
                 <Step 
                    icon="📊"
                    title="API 返回数据"
                    description={`{"temp": "25°C", "condition": "晴天"}`}
                    borderColor="border-primary"
                />
                <Arrow />
                <Step 
                    icon="💬"
                    title="LLM 回复"
                    description="“东京的天气是25°C，晴天。”"
                    borderColor="border-secondary"
                />
            </div>
        </div>
    );
};

export default FunctionCallingFlowDiagram;