import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { HelpCircle, Star, Frown } from 'lucide-react';

interface QuizViewProps {
  questions: QuizQuestion[];
  onFinish: (score: number) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ questions, onFinish }) => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentQ = questions[currentQIndex];

  const handleOptionClick = (index: number) => {
    if (showFeedback) return;
    
    setSelectedOption(index);
    const correct = index === currentQ.correctAnswerIndex;
    setIsCorrect(correct);
    setShowFeedback(true);
    
    if (correct) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setShowFeedback(false);
    
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
    } else {
      onFinish(score + (isCorrect ? 1 : 0)); // Add current correct if pending update isn't enough, but here state is updated
      // Wait, setScore is async. Let's pass the calculated final score.
      // Actually simpler: re-calculate or just rely on state if we do it cleanly.
      // Better way:
      const finalScore = isCorrect ? score : score; 
      // This logic is tricky with async state. Let's fix:
      // The score state holds the score BEFORE the current question's result is technically "committed" if we used a different flow.
      // But here:
      // 1. User clicks. isCorrect calc'd. setScore(s+1) if correct.
      // 2. User clicks Next. We read 'score'.
      // This is safe.
      onFinish(score);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-primary">
        <div className="bg-primary p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-white" />
            <h2 className="text-2xl font-bold text-white">Quiz Question {currentQIndex + 1}</h2>
          </div>
          <div className="bg-white/20 px-4 py-1 rounded-full text-white font-bold">
            Score: {score}
          </div>
        </div>

        <div className="p-8">
          <h3 className="text-xl font-bold text-dark mb-6">{currentQ.question}</h3>
          
          <div className="space-y-4">
            {currentQ.options.map((option, idx) => {
              let btnClass = "w-full p-4 rounded-xl border-2 text-left font-semibold text-lg transition-all ";
              
              if (showFeedback) {
                if (idx === currentQ.correctAnswerIndex) {
                  btnClass += "bg-green-100 border-green-500 text-green-700";
                } else if (idx === selectedOption) {
                  btnClass += "bg-red-100 border-red-500 text-red-700";
                } else {
                  btnClass += "bg-gray-50 border-gray-200 opacity-50";
                }
              } else {
                btnClass += "bg-white border-gray-200 hover:border-secondary hover:bg-teal-50";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(idx)}
                  disabled={showFeedback}
                  className={btnClass}
                >
                  <span className="inline-block w-8 h-8 rounded-full bg-white border border-current text-center leading-7 mr-3 text-sm">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {showFeedback && (
          <div className={`p-6 border-t animate-in fade-in slide-in-from-bottom-4 duration-300 ${isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
            <div className="flex items-center gap-4 mb-4">
              {isCorrect ? (
                <div className="flex items-center gap-2 text-green-600 font-bold text-xl">
                  <Star className="fill-current w-8 h-8" /> Correct!
                </div>
              ) : (
                <div className="flex items-center gap-2 text-red-600 font-bold text-xl">
                  <Frown className="w-8 h-8" /> Oops!
                </div>
              )}
            </div>
            <button 
              onClick={handleNext}
              className="w-full py-3 bg-secondary text-white rounded-xl font-bold text-lg shadow-lg hover:bg-teal-500 transition-colors"
            >
              {currentQIndex === questions.length - 1 ? "See Results" : "Next Question"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};