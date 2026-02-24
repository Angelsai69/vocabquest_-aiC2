import React from 'react';
import { Home, Users, Trophy, Heart, Settings } from 'lucide-react';
import { AppState } from '../types';

interface BottomBarProps {
  currentView: AppState;
  onNavigate: (view: AppState) => void;
}

export const BottomBar: React.FC<BottomBarProps> = ({ currentView, onNavigate }) => {
  
  const NavItem = ({ icon: Icon, target }: { icon: any, target: AppState }) => {
    // Determine active state
    const isGameFlow = [AppState.HOME, AppState.LOADING, AppState.CARDS, AppState.STORY, AppState.QUIZ, AppState.CELEBRATION, AppState.RESULT].includes(currentView);
    const isActive = target === AppState.HOME ? isGameFlow : currentView === target;

    return (
      <button 
        onClick={() => onNavigate(target)}
        className={`flex items-center justify-center w-full h-full transition-all duration-300 group ${isActive ? 'text-primary' : 'text-gray-500 hover:text-gray-700'}`}
      >
        <div className={`relative p-3 rounded-2xl transition-all duration-300 ${isActive ? 'bg-white shadow-sm -translate-y-4 scale-110' : 'hover:bg-yellow-50/50'}`}>
             <Icon className={`w-7 h-7 ${isActive ? 'fill-current stroke-[2.5px]' : 'stroke-2'}`} />
             {isActive && <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full"></div>}
        </div>
      </button>
    );
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-yellow-100/90 backdrop-blur-xl border-t border-yellow-200/50 shadow-[0_-8px_30px_rgba(0,0,0,0.04)] h-20 px-2 pb-4">
      <div className="max-w-4xl mx-auto h-full flex items-center justify-around">
        <NavItem icon={Home} target={AppState.HOME} />
        <NavItem icon={Users} target={AppState.BUDDIES} />
        <NavItem icon={Trophy} target={AppState.LEADERBOARD} />
        <NavItem icon={Heart} target={AppState.FAVORS} />
        <NavItem icon={Settings} target={AppState.SETTINGS} />
      </div>
    </div>
  );
};