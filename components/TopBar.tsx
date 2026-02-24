import React from 'react';
import { Calendar, Diamond, Target } from 'lucide-react';

interface TopBarProps {
  grade: string;
  streak: number;
  gems: number;
}

export const TopBar: React.FC<TopBarProps> = ({ grade, streak, gems }) => {
  // Extract number from grade string (e.g., "1st Grade" -> "1", "Kindergarten" -> "K")
  const getGradeDisplay = (g: string) => {
    if (!g) return "?";
    if (g.toLowerCase().includes('kinder')) return "K";
    const match = g.match(/\d+/);
    return match ? match[0] : g.charAt(0);
  };

  return (
    <div className="fixed top-4 left-4 right-4 z-50 flex justify-center pointer-events-none">
      <div className="bg-yellow-100/90 backdrop-blur-md border border-yellow-200/50 shadow-xl rounded-full px-5 py-2 flex items-center justify-between w-full max-w-2xl h-16 pointer-events-auto">
        
        {/* Grade Indicator */}
        <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-primary text-white rounded-full flex items-center justify-center font-black text-xl shadow-md border-2 border-white ring-2 ring-primary/20">
                {getGradeDisplay(grade)}
            </div>
            <span className="text-xs font-bold text-gray-600 uppercase hidden sm:block tracking-widest">Level</span>
        </div>

        {/* Center Stats */}
        <div className="flex items-center gap-6 md:gap-10">
            <div className="flex flex-col items-center group cursor-pointer">
                <div className="flex items-center gap-1.5 text-orange-500 font-black text-lg leading-none group-hover:scale-110 transition-transform">
                    <Calendar className="w-5 h-5" />
                    <span>{streak}</span>
                </div>
                <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mt-0.5">Days</span>
            </div>

            <div className="flex flex-col items-center group cursor-pointer">
                <div className="flex items-center gap-1.5 text-blue-500 font-black text-lg leading-none group-hover:scale-110 transition-transform">
                    <Diamond className="w-5 h-5 fill-current" />
                    <span>{gems}</span>
                </div>
                <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mt-0.5">Gems</span>
            </div>
        </div>

        {/* Daily Mission */}
        <div className="flex items-center gap-3 pl-2 border-l border-yellow-200/50">
            <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Mission</span>
                <span className="text-xs font-bold text-dark">1/3</span>
            </div>
             <div className="w-10 h-10 bg-accent text-dark rounded-full flex items-center justify-center shadow-md border-2 border-white cursor-pointer hover:rotate-12 transition-transform">
                <Target className="w-5 h-5" />
            </div>
        </div>

      </div>
    </div>
  );
};