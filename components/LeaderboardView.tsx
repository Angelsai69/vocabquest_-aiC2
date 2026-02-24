import React from 'react';
import { PlayerScore } from '../types';
import { Crown, Medal, Home } from 'lucide-react';

interface LeaderboardViewProps {
  scores: PlayerScore[];
  onHome: () => void;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ scores, onHome }) => {
  const sortedScores = [...scores].sort((a, b) => b.score - a.score).slice(0, 25);

  return (
    <div className="w-full max-w-3xl mx-auto p-4 flex flex-col h-[85vh]">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col flex-grow border-4 border-[#f7ab48]">
        <div className="bg-[#f7ab48] p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Crown className="w-8 h-8 text-white" />
            <h2 className="text-2xl font-bold text-white">Global Top 25</h2>
          </div>
          <button onClick={onHome} className="text-white hover:text-yellow-100 transition-colors">
            <Home className="w-6 h-6" />
          </button>
        </div>

        <div className="overflow-y-auto custom-scroll flex-grow p-4">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-400 text-sm uppercase border-b border-gray-200">
                <th className="py-3 pl-4 font-bold">Rank</th>
                <th className="py-3 font-bold">Player</th>
                <th className="py-3 font-bold">Grade</th>
                <th className="py-3 pr-4 text-right font-bold">Score</th>
              </tr>
            </thead>
            <tbody>
              {sortedScores.map((player, index) => (
                <tr key={player.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 pl-4 font-bold text-gray-500">
                    {index === 0 && <Medal className="w-5 h-5 text-yellow-500 inline mr-1" />}
                    {index === 1 && <Medal className="w-5 h-5 text-gray-400 inline mr-1" />}
                    {index === 2 && <Medal className="w-5 h-5 text-orange-400 inline mr-1" />}
                    {index + 1}
                  </td>
                  <td className="py-4 font-bold text-dark flex items-center gap-3">
                     <span className="text-2xl">{player.avatar}</span> {player.name}
                  </td>
                  <td className="py-4 text-gray-500">
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-bold">
                       {player.grade}
                    </span>
                  </td>
                  <td className="py-4 pr-4 text-right font-bold text-secondary text-lg">
                    {player.score} pts
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {sortedScores.length === 0 && (
            <div className="text-center p-8 text-gray-400">
                No scores yet. Be the first!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};