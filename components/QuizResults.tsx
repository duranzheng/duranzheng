import React from 'react';
import type { Question } from '../types';
import Icons from './Icons';

interface QuizResultsProps {
  questions: Question[];
  userAnswers: Record<number, number>;
  score: number;
  onRetry: () => void;
}

const QuizResults: React.FC<QuizResultsProps> = ({ questions, userAnswers, score, onRetry }) => {
  const totalQuestions = questions.length;
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <section className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-t-primary">
       <div className="flex items-center gap-3 mb-4">
        <Icons name="Quiz" className="w-8 h-8 text-neutral-focus" />
        <h2 className="text-2xl font-bold text-neutral-focus">测验结果</h2>
      </div>

      <div className="text-center p-6 bg-base-100 rounded-lg my-6">
        <h3 className="text-xl font-semibold text-neutral-focus">你的得分</h3>
        <p className="text-6xl font-extrabold text-primary my-2">{percentage}%</p>
        <p className="font-semibold text-slate-600">你答对了 {score} / {totalQuestions} 题。</p>
      </div>

      <div className="space-y-6">
        {questions.map((question, index) => {
          const userAnswerIndex = userAnswers[index];
          const isCorrect = userAnswerIndex === question.correctAnswerIndex;

          return (
            <div key={index} className={`p-4 border-l-4 rounded-r-lg bg-base-100/50 ${isCorrect ? 'border-primary' : 'border-error'}`}>
              <h4 className="font-semibold text-neutral-focus mb-3">{index + 1}. {question.question}</h4>
              <div className="space-y-2">
                {question.options.map((option, optIndex) => {
                    let style = 'border-base-300';
                    let icon = null;

                    if (optIndex === question.correctAnswerIndex) {
                        style = 'bg-primary/10 border-primary text-primary-dark font-semibold';
                        icon = '✅';
                    }
                    if (optIndex === userAnswerIndex && !isCorrect) {
                        style = 'bg-error/10 border-error text-error font-semibold';
                        icon = '❌';
                    }
                    
                  return (
                    <div key={optIndex} className={`p-3 border rounded-md text-sm ${style}`}>
                       {icon && <span className="mr-2">{icon}</span>} {option}
                    </div>
                  );
                })}
              </div>
               {!isCorrect && question.explanation && (
                  <div className="mt-3 p-3 bg-accent/10 border-l-4 border-accent text-sm text-accent-dark rounded-r-md">
                      <strong className="font-bold">解析：</strong>{question.explanation}
                  </div>
              )}
            </div>
          );
        })}
      </div>

       <div className="mt-8 text-center">
        <button 
            onClick={onRetry}
            className="px-8 py-4 text-lg text-white bg-secondary rounded-xl border-b-4 border-secondary-dark font-extrabold uppercase transition-all duration-150 active:translate-y-1 active:border-b-0 hover:bg-secondary-dark"
        >
            再试一次
        </button>
      </div>
    </section>
  );
};

export default QuizResults;