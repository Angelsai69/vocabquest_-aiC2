import React from 'react';
import { Trophy, RefreshCcw, Home, List } from 'lucide-react';
import { PlayerScore } from '../types';

interface ResultViewProps {
  score: number;
  total: number;
  grade: string;
  onHome: () => void;
  onLeaderboard: () => void;
  saveScore: (name: string) => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ score, total, grade, onHome, onLeaderboard, saveScore }) => {
  const percentage = (score / total) * 100;
  let message = "";
  if (percentage === 100) message = "Perfect Score! You're a Genius!";
  else if (percentage >= 70) message = "Great Job! Keep it up!";
  else message = "Nice try! Practice makes perfect.";

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    if (name.trim()) {
      saveScore(name);
      onLeaderboard();
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto p-4 text-center">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-accent p-8">
        <div className="flex justify-center mb-6">
           <div className="relative">
             <div className="absolute inset-0 bg-yellow-200 rounded-full animate-pulse blur-xl"></div>
             <Trophy className="w-24 h-24 text-accent relative z-10 drop-shadow-md" />
           </div>
        </div>
        
        <h2 className="text-4xl font-extrabold text-dark mb-2">{score} / {total}</h2>
        <p className="text-xl text-primary font-bold mb-6">{message}</p>

        <form onSubmit={handleSave} className="mb-8 bg-gray-50 p-6 rounded-2xl border border-gray-200">
          <label className="block text-gray-600 font-bold mb-2 text-sm uppercase tracking-wide">Add to Scoreboard</label>
          <div className="flex gap-2">
            <input 
              name="name"
              type="text" 
              placeholder="Your Name" 
              maxLength={12}
              required
              className="flex-grow p-3 rounded-xl border-2 border-gray-300 focus:border-secondary focus:outline-none"
            />
            <button type="submit" className="bg-secondary text-white px-6 py-3 rounded-xl font-bold hover:bg-teal-500">
              Save
            </button>
          </div>
        </form>

        <div className="flex flex-col gap-3">
          <button onClick={onHome} className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-200">
            <Home className="w-5 h-5" /> Back to Home
          </button>
          <button onClick={onLeaderboard} className="w-full py-3 bg-transparent text-gray-500 font-semibold hover:text-dark flex items-center justify-center gap-2">
            <List className="w-5 h-5" /> View Leaderboard
          </button>
        </div>
      </div>
    </div>
  );
};