import React, { useEffect, useState } from 'react';
import { Movie } from '../types';
import { X, Star, Calendar, Globe, Film, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getMovieInsights } from '../services/geminiService';

interface MovieDetailModalProps {
  movie: Movie | null;
  onClose: () => void;
}

const MovieDetailModal: React.FC<MovieDetailModalProps> = ({ movie, onClose }) => {
  const [aiInsights, setAiInsights] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    if (movie) {
      setAiInsights('');
      setLoadingAi(true);
      getMovieInsights(movie.title)
        .then(insights => setAiInsights(insights))
        .finally(() => setLoadingAi(false));
    }
  }, [movie]);

  if (!movie) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
        />
        
        <motion.div
          layoutId={`movie-${movie.id}`}
          className="relative w-full max-w-4xl bg-deep-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-[800px]"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 bg-black/50 rounded-full text-white hover:text-neon-blue transition-colors"
          >
            <X size={24} />
          </button>

          {/* Poster Side */}
          <div className="w-full md:w-2/5 h-64 md:h-auto relative">
             <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-deep-900 via-transparent to-transparent z-10" />
            <img 
              src={movie.poster} 
              alt={movie.title} 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details Side */}
          <div className="w-full md:w-3/5 p-8 overflow-y-auto">
            <h2 className="text-4xl font-extrabold text-white mb-2 leading-tight">{movie.title}</h2>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-6">
              <span className="flex items-center gap-1 bg-yellow-500/10 px-2 py-1 rounded text-yellow-400 border border-yellow-500/20">
                <Star size={14} fill="currentColor" /> {movie.rating}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={14} /> {movie.year}
              </span>
              <span className="flex items-center gap-1">
                <Globe size={14} /> {movie.language}
              </span>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-neon-blue font-bold uppercase tracking-wider text-sm mb-2">Synopsis</h3>
                <p className="text-gray-300 leading-relaxed text-lg">{movie.description}</p>
              </div>

              <div>
                <h3 className="text-neon-blue font-bold uppercase tracking-wider text-sm mb-2">Cast</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.cast.map(actor => (
                    <span key={actor} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300">
                      {actor}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-neon-blue font-bold uppercase tracking-wider text-sm mb-2">Genres</h3>
                <div className="flex gap-2">
                  {movie.genre.map(g => (
                    <span key={g} className="text-sm text-gray-400">#{g}</span>
                  ))}
                </div>
              </div>

              {/* AI Insights Section */}
              <div className="bg-gradient-to-br from-neon-purple/10 to-deep-800 rounded-xl p-5 border border-neon-purple/20 relative overflow-hidden">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles size={18} className="text-neon-purple animate-pulse" />
                  <h3 className="font-bold text-neon-purple">Neon AI Insights</h3>
                </div>
                
                {loadingAi ? (
                  <div className="flex items-center gap-2 text-gray-400 py-2">
                    <Loader2 size={16} className="animate-spin" />
                    <span className="text-sm">Fetching real-time data...</span>
                  </div>
                ) : (
                  <div className="prose prose-invert prose-sm">
                    <p className="text-gray-200 text-sm whitespace-pre-line leading-relaxed">
                      {aiInsights || "No additional insights available."}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <button className="flex-1 bg-neon-blue text-deep-900 font-bold py-3 rounded-lg hover:bg-white transition-colors">
                Watch Now
              </button>
              <button className="px-4 py-3 border border-white/20 rounded-lg hover:bg-white/5 transition-colors">
                + Watchlist
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default MovieDetailModal;