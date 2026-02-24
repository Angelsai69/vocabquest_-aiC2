import React, { useEffect } from 'react';
import { Star, Trophy, Sparkles } from 'lucide-react';

interface CelebrationViewProps {
  onComplete: () => void;
}

export const CelebrationView: React.FC<CelebrationViewProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000); // Show animation for 3 seconds
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-primary/90 backdrop-blur-md flex flex-col items-center justify-center overflow-hidden">
      
      {/* Animated Stars Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Star 
            key={i}
            className="absolute text-yellow-300 animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 40 + 10}px`,
              height: `${Math.random() * 40 + 10}px`,
              animationDelay: `${Math.random() * 2}s`,
              opacity: 0.6
            }} 
            fill="currentColor"
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center animate-bounce">
         <div className="relative">
            <div className="absolute inset-0 bg-white rounded-full blur-2xl opacity-50 animate-ping"></div>
            <Trophy className="w-48 h-48 text-yellow-300 drop-shadow-2xl fill-yellow-400" />
            <Sparkles className="absolute -top-4 -right-4 w-16 h-16 text-white animate-spin-slow" />
         </div>
         <h1 className="text-5xl md:text-6xl font-black text-white mt-8 drop-shadow-lg tracking-wider uppercase">
           Level Complete!
         </h1>
      </div>

      <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
    </div>
  );
};