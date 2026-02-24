import React, { useState } from 'react';
import { AVATARS } from '../constants';
import { Edit2, Save, User, MapPin, BookOpen, Check } from 'lucide-react';

interface SettingsViewProps {
  userProfile: { 
    name: string; 
    avatar: string; 
    location: string;
    favoriteBooks: string[];
    activeBookIndex: number;
  };
  onUpdateProfile: (profile: any) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ userProfile, onUpdateProfile }) => {
  const [name, setName] = useState(userProfile.name);
  const [location, setLocation] = useState(userProfile.location || "");
  const [selectedAvatar, setSelectedAvatar] = useState(userProfile.avatar);
  const [books, setBooks] = useState<string[]>(userProfile.favoriteBooks || ["Harry Potter", "Charlotte's Web", "The Hobbit"]);
  const [activeIndex, setActiveIndex] = useState(userProfile.activeBookIndex || 0);
  
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    onUpdateProfile({
      name,
      avatar: selectedAvatar,
      location,
      favoriteBooks: books,
      activeBookIndex: activeIndex
    });
    setIsEditing(false);
  };

  const handleBookChange = (index: number, value: string) => {
    const newBooks = [...books];
    newBooks[index] = value;
    setBooks(newBooks);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 pb-24">
      <div className="bg-white rounded-3xl shadow-xl border-4 border-[#f7ab48] overflow-hidden">
        
        <div className="bg-[#f7ab48] p-6 text-white flex items-center gap-3">
            <User className="w-6 h-6 text-white/90" />
            <h2 className="text-2xl font-bold">Settings</h2>
        </div>

        <div className="p-8 flex flex-col items-center gap-8">
           
           {/* Avatar Section */}
           <div className="text-center w-full">
              <h3 className="text-gray-500 font-bold uppercase text-xs tracking-widest mb-4">Profile Picture</h3>
              <div className="w-32 h-32 bg-yellow-50 rounded-full mx-auto flex items-center justify-center text-7xl shadow-inner border-4 border-white ring-4 ring-yellow-100 mb-6">
                {selectedAvatar}
              </div>
              
              <div className="grid grid-cols-5 gap-2 max-w-sm mx-auto p-4 bg-gray-50 rounded-2xl border border-gray-100">
                 {AVATARS.slice(0, 10).map((av) => (
                    <button 
                      key={av}
                      onClick={() => isEditing && setSelectedAvatar(av)}
                      disabled={!isEditing}
                      className={`text-2xl p-2 rounded-xl transition-all ${selectedAvatar === av ? 'bg-white shadow-md ring-2 ring-primary scale-110' : 'opacity-70'} ${!isEditing && selectedAvatar !== av ? 'opacity-30' : ''}`}
                    >
                      {av}
                    </button>
                 ))}
              </div>
           </div>

           {/* Personal Info */}
           <div className="w-full max-w-sm space-y-4">
              <div>
                <h3 className="text-gray-500 font-bold uppercase text-xs tracking-widest mb-2">Nickname</h3>
                <div className="relative">
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={!isEditing}
                    className={`w-full text-center text-xl font-bold p-3 rounded-2xl border-2 outline-none transition-all ${isEditing ? 'border-[#f7ab48] bg-white shadow-md' : 'border-gray-100 bg-gray-50 text-gray-700'}`}
                  />
                </div>
              </div>

              <div>
                <h3 className="text-gray-500 font-bold uppercase text-xs tracking-widest mb-2 flex items-center justify-center gap-1">
                  <MapPin className="w-3 h-3" /> Location
                </h3>
                <div className="relative">
                  <input 
                    type="text" 
                    value={location}
                    placeholder="Where do you live?"
                    onChange={(e) => setLocation(e.target.value)}
                    disabled={!isEditing}
                    className={`w-full text-center text-lg font-medium p-3 rounded-2xl border-2 outline-none transition-all ${isEditing ? 'border-[#f7ab48] bg-white shadow-md' : 'border-gray-100 bg-gray-50 text-gray-700'}`}
                  />
                </div>
              </div>
           </div>

           {/* Book Inspiration Section */}
           <div className="w-full max-w-sm">
             <div className="flex items-center justify-center gap-2 mb-4">
               <BookOpen className="w-4 h-4 text-accent" />
               <h3 className="text-gray-500 font-bold uppercase text-xs tracking-widest">Story Style Inspiration</h3>
             </div>
             
             <div className="space-y-3 bg-blue-50/50 p-4 rounded-3xl border border-blue-100">
                <p className="text-xs text-center text-gray-500 mb-2">Select a book to influence your stories!</p>
                {books.map((book, idx) => (
                  <div key={idx} className={`flex items-center gap-2 ${!isEditing && activeIndex !== idx ? 'opacity-50' : ''}`}>
                    <button 
                      onClick={() => setActiveIndex(idx)}
                      disabled={!isEditing}
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${activeIndex === idx ? 'bg-primary border-primary text-white' : 'bg-white border-gray-300'}`}
                    >
                      {activeIndex === idx && <Check className="w-3 h-3" />}
                    </button>
                    <input 
                      type="text"
                      value={book}
                      onChange={(e) => handleBookChange(idx, e.target.value)}
                      disabled={!isEditing}
                      placeholder={`Favorite Book #${idx + 1}`}
                      className={`flex-1 p-2 rounded-xl text-sm font-semibold border-2 outline-none ${isEditing ? 'bg-white border-blue-200 focus:border-primary' : 'bg-transparent border-transparent'}`}
                    />
                  </div>
                ))}
             </div>
           </div>

           {/* Actions */}
           <div className="w-full max-w-sm pt-4">
             {isEditing ? (
               <button 
                  onClick={handleSave}
                  className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg shadow-lg hover:bg-red-500 transition-all flex items-center justify-center gap-2"
               >
                 <Save className="w-5 h-5" /> Save Changes
               </button>
             ) : (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="w-full py-4 bg-white text-dark border-2 border-gray-200 rounded-xl font-bold text-lg shadow-sm hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                >
                  <Edit2 className="w-5 h-5" /> Edit Profile
                </button>
             )}
             <div className="text-center text-xs text-gray-400 font-semibold mt-6">
                Version 1.1.0 • VocabQuest
             </div>
           </div>

        </div>
      </div>
    </div>
  );
};