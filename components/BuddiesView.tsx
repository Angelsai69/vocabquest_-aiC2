import React from 'react';
import { UserPlus, MessageCircle, Star } from 'lucide-react';

interface Buddy {
  id: string;
  name: string;
  avatar: string;
  status: string;
  online: boolean;
}

const MOCK_BUDDIES: Buddy[] = [
  { id: '1', name: 'CoolCat', avatar: '🐱', status: 'Learning Grade 3', online: true },
  { id: '2', name: 'BrainyBee', avatar: '🐝', status: 'Mastered Level 5', online: false },
  { id: '3', name: 'TinyTiger', avatar: '🐯', status: 'In a Story', online: true },
  { id: '4', name: 'PandaPal', avatar: '🐼', status: 'Away', online: false },
];

export const BuddiesView: React.FC = () => {
  return (
    <div className="w-full max-w-2xl mx-auto p-4 pb-24">
       <div className="bg-white rounded-3xl shadow-xl border-4 border-secondary overflow-hidden">
          {/* Header */}
          <div className="bg-secondary p-6 flex items-center justify-between">
             <div className="flex items-center gap-3">
               <div className="bg-white/20 p-2 rounded-xl">
                 <UserPlus className="w-8 h-8 text-white" />
               </div>
               <div>
                 <h2 className="text-2xl font-bold text-white leading-none">Buddies</h2>
                 <p className="text-teal-100 text-sm font-semibold">{MOCK_BUDDIES.length} Friends</p>
               </div>
             </div>
             <button className="bg-accent text-dark px-4 py-2 rounded-xl font-bold text-sm shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center gap-2">
                <UserPlus className="w-4 h-4" /> Invite
             </button>
          </div>

          {/* List */}
          <div className="p-4 space-y-3">
             {MOCK_BUDDIES.map((buddy) => (
               <div key={buddy.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors group border border-transparent hover:border-gray-200">
                  <div className="flex items-center gap-4">
                     <div className="relative">
                        <span className="text-4xl bg-white rounded-full w-14 h-14 flex items-center justify-center shadow-sm border border-gray-100">{buddy.avatar}</span>
                        {buddy.online && <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-400 border-2 border-white rounded-full"></div>}
                     </div>
                     <div>
                        <h3 className="font-bold text-dark text-lg">{buddy.name}</h3>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{buddy.status}</p>
                     </div>
                  </div>
                  <button className="w-10 h-10 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:text-secondary hover:border-secondary transition-colors">
                     <MessageCircle className="w-5 h-5" />
                  </button>
               </div>
             ))}
          </div>

          {/* Invite CTA */}
          <div className="p-6 bg-yellow-50 border-t border-yellow-100 text-center">
             <div className="inline-block p-3 bg-white rounded-full shadow-sm mb-3">
               <Star className="w-8 h-8 text-accent fill-current" />
             </div>
             <h3 className="text-lg font-bold text-dark">Learning is better together!</h3>
             <p className="text-gray-500 mb-4 text-sm">Invite your friends to earn 100 Gems.</p>
             <button className="w-full py-3 bg-primary text-white rounded-xl font-bold shadow-md hover:bg-red-500 transition-colors">
               Copy Invite Link
             </button>
          </div>
       </div>
    </div>
  );
};