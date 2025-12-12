import React from 'react';
import { FilterState } from '../types';
import { GENRES, TIMELINES, LANGUAGES } from '../constants';
import { Search, Star, Film, Calendar, Globe, User, Shuffle, X } from 'lucide-react';

interface SidebarProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  isOpen: boolean;
  onClose: () => void;
  onRandomPick: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ filters, setFilters, isOpen, onClose, onRandomPick }) => {
  
  const handleChange = (key: keyof FilterState, value: string | number) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar Content */}
      <aside className={`
        fixed top-0 left-0 h-full w-80 bg-deep-800/95 backdrop-blur-xl border-r border-white/10 z-40 transform transition-transform duration-300 ease-out shadow-2xl overflow-y-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:static md:h-screen md:sticky md:top-0
      `}>
        <div className="p-6">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Film className="w-8 h-8 text-neon-blue animate-pulse" />
              <h1 className="text-2xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-neon-blue">
                NEON<span className="text-neon-blue">STREAM</span>
              </h1>
            </div>
            <button onClick={onClose} className="md:hidden text-gray-400 hover:text-white">
              <X size={24} />
            </button>
          </div>

          <div className="space-y-8 pb-20 md:pb-0">
            {/* Random Pick Button */}
            <button 
              onClick={() => {
                onRandomPick();
                if(window.innerWidth < 768) onClose();
              }}
              className="w-full bg-gradient-to-r from-neon-purple to-neon-pink text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-neon-pink/50 transition-all flex items-center justify-center gap-2 group"
            >
              <Shuffle size={18} className="group-hover:rotate-180 transition-transform duration-500" />
              Surprise Me
            </button>

            {/* Genre Filter */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                <Film size={16} /> Genre
              </label>
              <div className="flex flex-wrap gap-2">
                {GENRES.map(genre => (
                  <button
                    key={genre}
                    onClick={() => handleChange('genre', genre)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 border ${
                      filters.genre === genre
                        ? 'bg-neon-blue/20 border-neon-blue text-neon-blue shadow-[0_0_10px_rgba(0,243,255,0.3)]'
                        : 'bg-transparent border-white/10 text-gray-400 hover:border-white/30'
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>

            {/* Timeline Filter */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                <Calendar size={16} /> Era
              </label>
              <select
                value={filters.timeline}
                onChange={(e) => handleChange('timeline', e.target.value)}
                className="w-full bg-deep-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-neon-blue focus:shadow-[0_0_10px_rgba(0,243,255,0.2)] transition-all cursor-pointer"
              >
                {TIMELINES.map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
            </div>

            {/* Rating Filter - Fixed Interaction */}
            <div className="space-y-4 bg-white/5 p-4 rounded-xl border border-white/5">
              <div className="flex justify-between items-center">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-300 uppercase tracking-wider">
                  <Star size={16} className="text-yellow-400" /> Min Rating
                </label>
                <span className="text-neon-blue font-bold text-lg">{filters.minRating}</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                step="0.1"
                value={filters.minRating}
                onChange={(e) => handleChange('minRating', parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-neon-blue hover:accent-white transition-all focus:outline-none focus:ring-2 focus:ring-neon-blue/50"
              />
              <div className="flex justify-between text-xs text-gray-500 px-1">
                <span>1.0</span>
                <span>2.0</span>
                <span>3.0</span>
                <span>4.0</span>
                <span>5.0</span>
              </div>
            </div>

            {/* Language Filter */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                <Globe size={16} /> Language
              </label>
              <div className="grid grid-cols-2 gap-2">
                {LANGUAGES.map(lang => (
                  <button
                    key={lang}
                    onClick={() => handleChange('language', lang)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-all text-left truncate ${
                      filters.language === lang
                        ? 'bg-neon-purple/20 border border-neon-purple text-neon-purple'
                        : 'hover:bg-white/5 text-gray-400'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* Actor Search */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                <User size={16} /> Cast Search
              </label>
              <div className="relative group">
                <Search className="absolute left-3 top-3 text-gray-500 group-focus-within:text-neon-blue transition-colors" size={16} />
                <input
                  type="text"
                  placeholder="e.g. Keanu Reeves"
                  value={filters.actorSearch}
                  onChange={(e) => handleChange('actorSearch', e.target.value)}
                  className="w-full bg-deep-900 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue focus:shadow-[0_0_15px_rgba(0,243,255,0.1)] transition-all"
                />
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;