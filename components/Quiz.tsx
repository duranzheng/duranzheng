import React, { useState, useMemo, useEffect } from 'react';
import type { Question } from '../types';
import Icons from './Icons';
import QuizResults from './QuizResults';

interface QuizProps {
  questions: Question[];
}

const Quiz: React.FC<QuizProps> = ({ questions }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [isAnswered, setIsAnswered] = useState(false);
  
  // When questions change (e.g., navigating to a new day), reset the quiz state.
  useEffect(() => {
    handleRetry();
  }, [questions]);

  const handleAnswerSelect = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIndex]: optionIndex,
    });
    setIsAnswered(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setIsAnswered(selectedAnswers[currentQuestionIndex + 1] !== undefined);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
    setIsAnswered(false);
  };
  
  const score = useMemo(() => {
    return questions.reduce((acc, question, index) => {
      return selectedAnswers[index] === question.correctAnswerIndex ? acc + 1 : acc;
    }, 0);
  }, [questions, selectedAnswers]);

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  if (showResults) {
    return (
      <QuizResults
        questions={questions}
        userAnswers={selectedAnswers}
        score={score}
        onRetry={handleRetry}
      />
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const selectedOption = selectedAnswers[currentQuestionIndex];

  return (
    <section className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-t-primary">
      <div className="flex items-center gap-3 mb-4">
        <Icons name="Quiz" className="w-8 h-8 text-neutral-focus" />
        <h2 className="text-2xl font-bold text-neutral-focus">知识测验</h2>
      </div>
      <p className="text-slate-600 text-sm mb-6">通过几个问题来检验你今天的学习成果吧！</p>
      
      <div className="mb-4">
         <div className="flex justify-between mb-1">
            <span className="text-base font-medium text-primary-dark">进度</span>
            <span className="text-sm font-medium text-primary-dark">{currentQuestionIndex + 1} / {questions.length}</span>
        </div>
        <div className="w-full bg-base-200 rounded-full h-2.5">
            <div className="bg-primary h-2.5 rounded-full transition-all duration-300" style={{width: `${progress}%`}}></div>
        </div>
      </div>

      <div className="my-8 p-4 bg-base-100 rounded-lg min-h-[6rem] flex items-center">
        <h3 className="text-lg font-semibold text-neutral-focus leading-relaxed">{currentQuestion.question}</h3>
      </div>

      <div className="space-y-3">
        {currentQuestion.options.map((option, index) => {
            const isSelected = selectedOption === index;
            const isCorrect = isSelected && index === currentQuestion.correctAnswerIndex;
            const isIncorrect = isSelected && index !== currentQuestion.correctAnswerIndex;
            
            let buttonStyle = 'bg-white border-base-300 hover:bg-base-100';

            if (isAnswered) {
                if (index === currentQuestion.correctAnswerIndex) {
                    buttonStyle = 'bg-primary/10 border-primary text-primary-dark font-bold';
                } else if (isIncorrect) {
                    buttonStyle = 'bg-error/10 border-error text-error font-bold';
                } else {
                    buttonStyle = 'bg-slate-50 border-slate-200 text-slate-500';
                }
            } else if (isSelected) {
                buttonStyle = 'bg-secondary/20 border-secondary ring-2 ring-secondary';
            }

            return (
                 <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={isAnswered}
                    className={`w-full p-4 text-left font-semibold text-neutral-focus border-2 rounded-lg transition-all duration-200 ${buttonStyle}`}
                >
                    {option}
                </button>
            )
        })}
      </div>

      {isAnswered && (
        <div className="mt-4 p-4 rounded-lg bg-base-100">
            {selectedOption === currentQuestion.correctAnswerIndex ? (
                <p className="font-bold text-primary">回答正确！</p>
            ) : (
                <div>
                    <p className="font-bold text-error">回答错误。</p>
                    {currentQuestion.explanation && (
                        <p className="text-sm text-slate-600 mt-2"><strong className="font-semibold">解析：</strong>{currentQuestion.explanation}</p>
                    )}
                </div>
            )}
        </div>
      )}

      <div className="mt-8 flex justify-end items-center">
        {currentQuestionIndex === questions.length - 1 ? (
             <button 
                onClick={handleSubmit}
                disabled={!isAnswered}
                className="px-8 py-4 text-lg text-white bg-primary rounded-xl border-b-4 border-primary-dark font-extrabold uppercase transition-all duration-150 active:translate-y-1 active:border-b-0 hover:bg-primary-dark disabled:bg-slate-300 disabled:border-slate-400 disabled:cursor-not-allowed"
            >
                查看结果
            </button>
        ) : (
            <button 
                onClick={handleNext}
                disabled={!isAnswered}
                className="px-6 py-3 text-white bg-secondary rounded-lg border-b-4 border-secondary-dark font-bold uppercase transition-all duration-150 active:translate-y-1 active:border-b-0 disabled:bg-slate-300 disabled:border-slate-400 disabled:cursor-not-allowed"
            >
                下一题
            </button>
        )}
      </div>

    </section>
  );
};

export default Quiz;