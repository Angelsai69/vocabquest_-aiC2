import React, { useState } from 'react';
import { Word } from '../types';
import { Volume2, ArrowRight, ArrowLeft, RotateCw, Sparkles } from 'lucide-react';
import { speakText } from '../services/geminiService';

interface CardViewProps {
  words: Word[];
  onComplete: () => void;
}

export const CardView: React.FC<CardViewProps> = ({ words, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentWord = words[currentIndex];
  const isLast = currentIndex === words.length - 1;

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      if (isLast) {
        onComplete();
      } else {
        setCurrentIndex((prev) => prev + 1);
      }
    }, 200);
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => {
        setCurrentIndex((prev) => prev - 1);
      }, 200);
    }
  };

  const playPronunciation = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakText(currentWord.term);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto p-4 min-h-[85vh]">
      
      {/* Top Controls / Header */}
      <div className="w-full max-w-md flex justify-between items-center mb-6 px-2">
        <div className="flex items-center gap-2">
            <span className="bg-dark text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Level {currentIndex + 1}
            </span>
        </div>
        <div className="text-gray-400 text-sm font-bold">
            {words.length - currentIndex - 1} Remaining
        </div>
      </div>

      {/* Card Wrapper with Fixed Height to prevent disappearing */}
      <div className="relative w-full max-w-[340px] h-[520px] sm:h-[600px] perspective-1000 group">
        <div 
          className={`relative w-full h-full duration-700 transform-style-3d transition-transform cursor-pointer ${isFlipped ? 'rotate-y-180' : ''}`}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* --- Front Side --- */}
          <div className="absolute inset-0 backface-hidden bg-white rounded-[2.5rem] shadow-2xl border-[8px] border-secondary overflow-hidden flex flex-col">
            
            {/* Card Header */}
            <div className="bg-secondary p-4 flex justify-center items-center relative overflow-hidden">
                <div className="absolute inset-0 bg-white/10"></div>
                <h3 className="text-white font-bold tracking-widest uppercase text-sm z-10 opacity-90">Vocabulary Card</h3>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col items-center p-6 relative">
              {/* Pronunciation Pill */}
              <div className="mb-4 inline-block bg-gray-100 px-4 py-1.5 rounded-full border border-gray-200 shadow-sm">
                <span className="text-gray-500 font-serif italic text-lg">/{currentWord.pronunciation}/</span>
              </div>

              {/* Word Display - prevent overlap with flex-grow and layout */}
              <div className="flex-grow flex items-center justify-center w-full mb-2">
                <h2 className="text-5xl sm:text-6xl font-black text-primary text-center break-words leading-tight drop-shadow-sm select-none">
                  {currentWord.term}
                </h2>
              </div>

              {/* Audio Button floating near word */}
              <button 
                onClick={playPronunciation}
                className="mb-6 p-3 bg-accent text-dark rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all border-2 border-dark z-20"
                aria-label="Play Pronunciation"
              >
                <Volume2 className="w-8 h-8" />
              </button>

              {/* Example Sentence Box */}
              <div className="w-full bg-light rounded-2xl p-4 border-2 border-dashed border-secondary/50 relative mt-auto">
                 <div className="absolute -top-3 left-4 bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    Example
                 </div>
                 <p className="text-dark text-center font-medium italic text-lg leading-snug">
                   "{currentWord.example}"
                 </p>
              </div>
            </div>

            {/* Bottom Hint */}
            <div className="h-12 bg-gray-50 border-t border-gray-100 flex items-center justify-center text-gray-400 text-xs font-bold uppercase tracking-widest gap-2">
                <RotateCw className="w-4 h-4" /> Tap to Flip
            </div>
          </div>

          {/* --- Back Side --- */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-dark rounded-[2.5rem] shadow-2xl border-[8px] border-dark overflow-hidden flex flex-col text-white">
            
            <div className="bg-primary p-4 flex justify-center items-center relative overflow-hidden">
                 <div className="absolute -right-4 -top-4 bg-white/20 w-16 h-16 rounded-full blur-xl"></div>
                 <h3 className="text-white font-bold tracking-widest uppercase text-sm z-10">Meaning & Context</h3>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-8">
               
               <div className="w-full">
                  <div className="flex justify-center mb-4">
                     <Sparkles className="w-12 h-12 text-accent animate-pulse" />
                  </div>
                  <h4 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-3">Definition</h4>
                  <p className="text-2xl font-medium leading-relaxed text-white">
                    {currentWord.definition}
                  </p>
               </div>

               <div className="w-full pt-6 border-t border-gray-700">
                  <h4 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Word</h4>
                  <p className="text-3xl font-bold text-primary">{currentWord.term}</p>
               </div>

            </div>

             <div className="h-12 bg-gray-800 border-t border-gray-700 flex items-center justify-center text-gray-400 text-xs font-bold uppercase tracking-widest gap-2">
                <RotateCw className="w-4 h-4" /> Tap to Flip Back
            </div>
          </div>

        </div>
      </div>

      {/* Footer Navigation */}
      <div className="w-full max-w-md flex justify-between items-center mt-8 px-4">
        <button 
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={`group flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${
            currentIndex === 0 
              ? 'opacity-0 pointer-events-none' 
              : 'bg-white text-gray-600 hover:bg-gray-100 shadow-md'
          }`}
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        <button 
          onClick={handleNext}
          className="group flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl hover:bg-red-500 hover:-translate-y-1 active:translate-y-0 transition-all"
        >
          {isLast ? "Read Story" : "Next Word"}
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};