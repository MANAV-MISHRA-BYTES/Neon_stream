import React from 'react';
import { Movie } from '../types';
import { Star, PlayCircle, Info } from 'lucide-react';
import { motion } from 'framer-motion';

interface MovieCardProps {
  movie: Movie;
  index: number;
  onViewDetails: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, index, onViewDetails }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative bg-deep-800 rounded-xl overflow-hidden border border-white/5 hover:border-neon-blue/50 hover:shadow-[0_0_30px_rgba(0,243,255,0.15)] transition-all duration-500 ease-out flex flex-col h-full"
    >
      {/* Poster Image with Zoom Effect */}
      <div className="relative h-96 overflow-hidden cursor-pointer" onClick={() => onViewDetails(movie)}>
        <div className="absolute inset-0 bg-gradient-to-t from-deep-900 via-transparent to-transparent z-10 opacity-80" />
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Rating Badge */}
        <div className="absolute top-3 right-3 z-20 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md border border-yellow-500/30">
          <Star size={14} className="text-yellow-400 fill-yellow-400" />
          <span className="text-sm font-bold text-yellow-100">{movie.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 relative z-20 -mt-12 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-neon-blue transition-colors truncate" title={movie.title}>
          {movie.title}
        </h3>
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
          <span className="border border-white/20 px-1.5 py-0.5 rounded">{movie.year}</span>
          <span>{movie.language}</span>
          <span>•</span>
          <span className="truncate max-w-[120px]">{movie.genre.join(', ')}</span>
        </div>

        <p className="text-sm text-gray-400 line-clamp-2 mb-4 h-10">
          {movie.description}
        </p>

        <div className="mb-4">
          <p className="text-xs text-gray-500 font-semibold uppercase mb-1">Starring</p>
          <p className="text-xs text-gray-300 truncate">{movie.cast.join(', ')}</p>
        </div>

        <div className="mt-auto">
            <button 
                onClick={() => onViewDetails(movie)}
                className="w-full bg-white/5 hover:bg-neon-blue hover:text-black text-white font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(0,243,255,0.4)] border border-white/10 group-hover:border-transparent"
            >
                <Info size={18} />
                <span>View Details</span>
            </button>
        </div>
      </div>
    </motion.div>
  );
};

export default MovieCard;