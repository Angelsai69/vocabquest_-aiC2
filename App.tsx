import React, { useState, useEffect } from 'react';
import { AppState, LessonData, PlayerScore } from './types';
import { generateLesson } from './services/geminiService';
import { LoadingOverlay } from './components/LoadingOverlay';
import { CardView } from './components/CardView';
import { StoryView } from './components/StoryView';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';
import { LeaderboardView } from './components/LeaderboardView';
import { BuddiesView } from './components/BuddiesView';
import { SettingsView } from './components/SettingsView';
import { CelebrationView } from './components/CelebrationView';
import { TopBar } from './components/TopBar';
import { BottomBar } from './components/BottomBar';
import { GRADES, INITIAL_SCORES, AVATARS } from './constants';
import { Book, Hammer, Wrench } from 'lucide-react';

interface UserProfile {
  name: string;
  avatar: string;
  location: string;
  favoriteBooks: string[];
  activeBookIndex: number;
}

const DEFAULT_PROFILE: UserProfile = {
  name: 'Explorer',
  avatar: '🦁',
  location: '',
  favoriteBooks: ['Harry Potter', 'Charlotte\'s Web', 'The Hobbit'],
  activeBookIndex: 0
};

const App: React.FC = () => {
  const [view, setView] = useState<AppState>(AppState.HOME);
  const [selectedGrade, setSelectedGrade] = useState<string>("");
  const [lessonData, setLessonData] = useState<LessonData | null>(null);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [scores, setScores] = useState<PlayerScore[]>(INITIAL_SCORES);
  const [error, setError] = useState<string | null>(null);

  // User Stats & Profile
  const [streak, setStreak] = useState(12);
  const [gems, setGems] = useState(850);
  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_PROFILE);

  // Load scores and profile from local storage
  useEffect(() => {
    const savedScores = localStorage.getItem('vocabQuestScores');
    if (savedScores) {
      setScores(JSON.parse(savedScores));
    }
    const savedProfile = localStorage.getItem('vocabQuestProfile');
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    }
  }, []);

  const handleGradeSelect = async (grade: string) => {
    setSelectedGrade(grade);
    setView(AppState.LOADING);
    setError(null);

    try {
      // Get the active book style
      const activeStyle = userProfile.favoriteBooks[userProfile.activeBookIndex];
      const data = await generateLesson(grade, activeStyle);
      setLessonData(data);
      setView(AppState.CARDS);
    } catch (err) {
      setError("Oops! The AI story bots are sleeping. Try again!");
      setView(AppState.HOME);
    }
  };

  const handleQuizFinish = (score: number) => {
    setQuizScore(score);
    // Transition to celebration animation first
    setView(AppState.CELEBRATION);
    setGems(prev => prev + (score * 10)); // Award gems
  };

  const handleCelebrationComplete = () => {
    setView(AppState.RESULT);
  };

  const handleSaveScore = (name: string) => {
    // Score calculation logic
    const points = quizScore * 10 + Math.floor(Math.random() * 5); 
    
    const newScore: PlayerScore = {
      id: Date.now().toString(),
      name: name || userProfile.name,
      score: points,
      grade: selectedGrade || '?',
      avatar: userProfile.avatar
    };

    const updatedScores = [...scores, newScore];
    setScores(updatedScores);
    localStorage.setItem('vocabQuestScores', JSON.stringify(updatedScores));
  };

  const handleUpdateProfile = (newProfile: UserProfile) => {
    setUserProfile(newProfile);
    localStorage.setItem('vocabQuestProfile', JSON.stringify(newProfile));
  };

  // Helper for placeholder views
  const PlaceholderView = ({ title, icon: Icon }: { title: string, icon: any }) => (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center opacity-60">
      <div className="bg-white p-6 rounded-full shadow-lg mb-6">
        <Icon className="w-16 h-16 text-gray-400" />
      </div>
      <h2 className="text-3xl font-bold text-gray-500 mb-2">{title}</h2>
      <p className="text-gray-400">This feature is coming soon to your adventure!</p>
    </div>
  );

  const renderContent = () => {
    switch (view) {
      case AppState.LOADING:
        return <LoadingOverlay message={`Building ${selectedGrade} Adventure...`} />;

      case AppState.CARDS:
        if (!lessonData) return null;
        return <CardView words={lessonData.words} onComplete={() => setView(AppState.STORY)} />;

      case AppState.STORY:
        if (!lessonData) return null;
        return <StoryView story={lessonData.story} words={lessonData.words} onComplete={() => setView(AppState.QUIZ)} />;

      case AppState.QUIZ:
        if (!lessonData) return null;
        return <QuizView questions={lessonData.quiz} onFinish={handleQuizFinish} />;

      case AppState.CELEBRATION:
        return <CelebrationView onComplete={handleCelebrationComplete} />;

      case AppState.RESULT:
        if (!lessonData) return null;
        return (
          <ResultView 
            score={quizScore} 
            total={lessonData.quiz.length} 
            grade={selectedGrade}
            onHome={() => setView(AppState.HOME)}
            onLeaderboard={() => setView(AppState.LEADERBOARD)}
            saveScore={handleSaveScore}
          />
        );

      case AppState.LEADERBOARD:
        return <LeaderboardView scores={scores} onHome={() => setView(AppState.HOME)} />;

      case AppState.BUDDIES:
        return <BuddiesView />;
      
      case AppState.FAVORS:
        return <PlaceholderView title="Favors" icon={Book} />;

      case AppState.SETTINGS:
        return <SettingsView userProfile={userProfile} onUpdateProfile={handleUpdateProfile} />;

      case AppState.HOME:
      default:
        return (
          <div className="w-full max-w-4xl mx-auto p-6 flex flex-col items-center">
            <header className="mb-8 mt-4 text-center">
               <h1 className="text-5xl md:text-6xl font-extrabold text-primary drop-shadow-lg mb-4 flex items-center justify-center gap-4 flex-wrap">
                 <Book className="w-12 h-12 md:w-16 md:h-16" /> VocabQuest
               </h1>
               <p className="text-xl md:text-2xl text-gray-600 font-medium">Pick your grade level to start!</p>
               {userProfile.location && (
                 <p className="text-sm text-gray-400 font-bold mt-2 uppercase tracking-wide">
                   Playing from {userProfile.location}
                 </p>
               )}
            </header>

            {error && (
              <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-8 rounded w-full max-w-md">
                <p className="font-bold">Error</p>
                <p>{error}</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full pb-8">
              {GRADES.map((grade) => (
                <button
                  key={grade}
                  onClick={() => handleGradeSelect(grade)}
                  className="bg-white border-b-8 border-secondary rounded-3xl p-6 text-xl font-bold text-gray-700 shadow-xl hover:translate-y-1 hover:border-b-4 hover:bg-teal-50 transition-all flex flex-col items-center gap-2 group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/10 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
                  <span className="text-4xl group-hover:scale-110 transition-transform relative z-10">🎓</span>
                  <span className="relative z-10">{grade}</span>
                </button>
              ))}
            </div>
            
            <footer className="mt-8 text-gray-400 text-sm font-semibold opacity-50">
              Powered by Google Gemini AI
            </footer>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-light font-sans text-dark flex flex-col relative overflow-hidden">
       {/* Background Decoration */}
       <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-50 to-transparent pointer-events-none -z-10"></div>

       <TopBar grade={selectedGrade} streak={streak} gems={gems} />

       <main className="flex-grow flex flex-col pt-24 pb-32 px-4 overflow-y-auto custom-scroll">
          {renderContent()}
       </main>

       <BottomBar currentView={view} onNavigate={setView} />
    </div>
  );
};

export default App;