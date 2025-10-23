import React, { useState } from 'react';
import { askQuestion } from '../services/geminiService';
import Icons from './Icons';

interface GeminiQAProps {
  context: string;
}

interface Message {
  sender: 'user' | 'bot';
  text: string;
}

const GeminiQA: React.FC<GeminiQAProps> = ({ context }) => {
  const [question, setQuestion] = useState('');
  const [history, setHistory] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || isLoading) return;

    const newHistory: Message[] = [...history, { sender: 'user', text: question }];
    setHistory(newHistory);
    setQuestion('');
    setIsLoading(true);

    const answer = await askQuestion(context, question);
    setHistory([...newHistory, { sender: 'bot', text: answer }]);
    setIsLoading(false);
  };

  return (
    <section className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-t-accent">
      <div className="flex items-center gap-3 mb-4">
        <Icons name="Chat" className="w-8 h-8 text-neutral-focus" />
        <h2 className="text-2xl font-bold text-neutral-focus">与Gemini对话</h2>
      </div>
      <p className="text-slate-600 text-sm mb-4">对今天的主题有疑问吗？让 Gemini 为你提供更深入的解释。</p>

      <div className="space-y-4 max-h-80 overflow-y-auto pr-2 mb-4 p-1">
        {history.map((msg, index) => (
          <div key={index} className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
             <div className={`flex flex-col w-full max-w-md leading-1.5 p-4 border-2 rounded-xl ${msg.sender === 'user' ? 'bg-secondary text-primary-content border-secondary-dark' : 'bg-base-100 text-neutral-focus border-base-300'}`}>
              <p className="text-sm font-normal">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
            <div className="flex items-center justify-start gap-2.5">
               <div className="flex flex-col w-full max-w-xs leading-1.5 p-4 border-2 rounded-xl bg-base-100 border-base-300">
                    <Icons name="Spinner" className="w-5 h-5 text-neutral"/>
               </div>
            </div>
        )}
      </div>

      <form onSubmit={handleAsk} className="flex items-center gap-3">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="例如：用一个比喻解释一下RLHF..."
          className="flex-grow bg-base-100 border-2 border-base-300 text-neutral text-sm rounded-lg focus:ring-secondary focus:border-secondary block w-full p-3 transition"
          disabled={isLoading}
        />
        <button 
          type="submit" 
          className="px-6 py-3 text-white bg-secondary rounded-lg border-b-4 border-secondary-dark font-bold uppercase transition-all duration-150 active:translate-y-1 active:border-b-0 disabled:bg-slate-300 disabled:border-slate-400 disabled:cursor-not-allowed"
          disabled={isLoading || !question.trim()}
        >
          发送
        </button>
      </form>
    </section>
  );
};

export default GeminiQA;