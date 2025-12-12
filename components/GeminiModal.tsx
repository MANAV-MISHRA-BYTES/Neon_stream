import React, { useState } from 'react';
import { X, Sparkles, Send, Loader2 } from 'lucide-react';
import { getGeminiRecommendation } from '../services/geminiService';
import { motion, AnimatePresence } from 'framer-motion';

interface GeminiModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GeminiModal: React.FC<GeminiModalProps> = ({ isOpen, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setResponse('');
    
    // Simulate thinking delay for better UX if API is too fast, but usually Gemini is quick.
    const result = await getGeminiRecommendation(prompt);
    
    setLoading(false);
    setResponse(result);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-lg bg-deep-900 border border-neon-purple rounded-2xl shadow-[0_0_50px_rgba(188,19,254,0.3)] overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-gradient-to-r from-deep-800 to-deep-900">
              <div className="flex items-center gap-2">
                <Sparkles className="text-neon-purple animate-pulse" />
                <h2 className="text-xl font-bold text-white">AI Assistant</h2>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              {!response ? (
                <div className="text-center space-y-4">
                  <p className="text-gray-300">
                    Tell me what you're in the mood for, and I'll find the perfect match from our database or the multiverse.
                  </p>
                  <form onSubmit={handleSubmit} className="relative">
                    <input
                      type="text"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="e.g. A sad sci-fi movie from the 90s..."
                      className="w-full bg-black/30 border border-white/20 rounded-xl px-4 py-3 pr-12 text-white focus:border-neon-purple focus:ring-1 focus:ring-neon-purple focus:outline-none transition-all"
                      autoFocus
                    />
                    <button 
                      type="submit"
                      disabled={loading || !prompt.trim()}
                      className="absolute right-2 top-2 p-1.5 bg-neon-purple text-white rounded-lg hover:bg-neon-pink disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                    </button>
                  </form>
                  <div className="flex gap-2 flex-wrap justify-center text-xs text-gray-500">
                    <span className="px-2 py-1 bg-white/5 rounded-md">Action movies</span>
                    <span className="px-2 py-1 bg-white/5 rounded-md">Something funny</span>
                    <span className="px-2 py-1 bg-white/5 rounded-md">Mind-bending sci-fi</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-neon-purple/20 rounded-full">
                      <Sparkles size={20} className="text-neon-purple" />
                    </div>
                    <div className="bg-white/5 rounded-r-xl rounded-bl-xl p-4 border border-white/10">
                      <p className="text-gray-200 leading-relaxed">{response}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => { setResponse(''); setPrompt(''); }}
                    className="text-sm text-neon-blue hover:underline w-full text-center"
                  >
                    Ask something else
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GeminiModal;