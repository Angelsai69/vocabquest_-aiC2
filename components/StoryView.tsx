import React from 'react';
import { Word } from '../types';
import { BookOpen, CheckCircle } from 'lucide-react';

interface StoryViewProps {
  story: string;
  words: Word[];
  onComplete: () => void;
}

export const StoryView: React.FC<StoryViewProps> = ({ story, words, onComplete }) => {
  
  // Helper to parse the markdown bolding from Gemini (**word**) into React nodes
  const renderStory = () => {
    const parts = story.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const word = part.slice(2, -2);
        // Clean punctuation for matching logic if needed, but here just styling
        return (
          <span key={index} className="bg-accent px-1 rounded text-dark font-bold border-b-2 border-primary">
            {word}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-4 flex flex-col h-full max-h-[85vh]">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col flex-grow border-4 border-secondary">
        <div className="bg-secondary p-6 flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-white" />
          <h2 className="text-2xl font-bold text-white">Story Time</h2>
        </div>
        
        <div className="p-8 overflow-y-auto custom-scroll flex-grow">
          <p className="text-xl leading-loose text-gray-800 font-medium">
            {renderStory()}
          </p>
        </div>

        <div className="p-6 bg-gray-50 border-t flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-2 flex-wrap justify-center">
                {words.map((w, i) => (
                    <span key={i} className="text-xs font-bold bg-white border border-gray-300 px-2 py-1 rounded-full text-gray-500">
                        {w.term}
                    </span>
                ))}
            </div>
          <button 
            onClick={onComplete}
            className="px-8 py-3 bg-primary text-white rounded-xl font-bold text-lg shadow-lg hover:bg-red-500 transform active:scale-95 transition-all flex items-center gap-2 whitespace-nowrap"
          >
            Take the Quiz <CheckCircle className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};