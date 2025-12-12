import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import MovieCard from './components/MovieCard';
import Background from './components/Background';
import GeminiModal from './components/GeminiModal';
import MovieDetailModal from './components/MovieDetailModal';
import { MOCK_MOVIES } from './constants';
import { FilterState, Movie } from './types';
import { Sparkles, ArrowDown, Menu } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    genre: "All",
    timeline: "All",
    minRating: 1,
    language: "All",
    actorSearch: ""
  });

  const [visibleCount, setVisibleCount] = useState(9);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Filter Logic
  const filteredMovies = useMemo(() => {
    return MOCK_MOVIES.filter(movie => {
      // Genre Filter
      if (filters.genre !== "All" && !movie.genre.includes(filters.genre)) return false;

      // Timeline Filter
      if (filters.timeline !== "All") {
        const decadeStart = parseInt(filters.timeline.replace('s', ''));
        if (movie.year < decadeStart || movie.year >= decadeStart + 10) return false;
      }

      // Rating Filter
      if (movie.rating < filters.minRating) return false;

      // Language Filter
      if (filters.language !== "All" && movie.language !== filters.language) return false;

      // Actor Search
      if (filters.actorSearch) {
        const searchLower = filters.actorSearch.toLowerCase();
        const hasActor = movie.cast.some(actor => actor.toLowerCase().includes(searchLower));
        if (!hasActor) return false;
      }

      return true;
    });
  }, [filters]);

  const displayedMovies = filteredMovies.slice(0, visibleCount);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(9);
  }, [filters]);

  const handleRandomPick = () => {
    // Pick from currently filtered list if possible, otherwise from all movies
    const sourceList = filteredMovies.length > 0 ? filteredMovies : MOCK_MOVIES;
    const randomIndex = Math.floor(Math.random() * sourceList.length);
    const movie = sourceList[randomIndex];
    setSelectedMovie(movie);
  };

  return (
    <div className="flex min-h-screen font-sans text-white relative">
      <Background />
      
      {/* Sidebar with Mobile Toggle State */}
      <Sidebar 
        filters={filters} 
        setFilters={setFilters} 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)}
        onRandomPick={handleRandomPick}
      />

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 relative flex flex-col w-full">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div className="flex items-center gap-4">
                {/* Mobile Menu Button */}
                <button 
                    onClick={() => setIsSidebarOpen(true)}
                    className="md:hidden p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                >
                    <Menu size={24} />
                </button>

                <div>
                    <h2 className="text-2xl md:text-3xl font-bold">Recommended For You</h2>
                    <p className="text-gray-400 mt-1">Found {filteredMovies.length} movies based on your preferences</p>
                </div>
            </div>

          <button
            onClick={() => setIsAiModalOpen(true)}
            className="group relative px-6 py-3 bg-deep-800 border border-neon-purple rounded-full text-white font-semibold flex items-center gap-2 overflow-hidden hover:shadow-[0_0_20px_rgba(188,19,254,0.5)] transition-all duration-300 w-full md:w-auto justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/20 to-neon-pink/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Sparkles size={18} className="text-neon-purple" />
            <span className="relative z-10">Ask AI Assistant</span>
          </button>
        </div>

        {/* Movie Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {displayedMovies.length > 0 ? (
              displayedMovies.map((movie, index) => (
                <MovieCard 
                    key={movie.id} 
                    movie={movie} 
                    index={index} 
                    onViewDetails={setSelectedMovie}
                />
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full flex flex-col items-center justify-center py-20 text-gray-500"
              >
                <p className="text-xl">No movies found matching these filters.</p>
                <button 
                  onClick={() => setFilters({
                    genre: "All",
                    timeline: "All",
                    minRating: 1,
                    language: "All",
                    actorSearch: ""
                  })}
                  className="mt-4 text-neon-blue hover:underline"
                >
                  Clear Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Load More Button */}
        {visibleCount < filteredMovies.length && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setVisibleCount(prev => prev + 6)}
              className="px-8 py-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-neon-blue transition-all flex items-center gap-2 text-sm font-bold tracking-wide uppercase"
            >
              Load More <ArrowDown size={16} />
            </button>
          </div>
        )}
      </main>

      {/* Modals */}
      <GeminiModal isOpen={isAiModalOpen} onClose={() => setIsAiModalOpen(false)} />
      <MovieDetailModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
    </div>
  );
};

export default App;