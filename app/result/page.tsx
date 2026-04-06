'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Trophy, RefreshCw, Share2, Award, Sparkles, Brain, Camera, ChevronRight } from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import Link from 'next/link';

export default function ResultPage() {
  const router = useRouter();
  const { score, images, answers, resetGame } = useGameStore();
  const accuracy = Math.round((score / Math.max(images.length, 1)) * 100);

  const handlePlayAgain = () => {
    resetGame();
    router.push('/game');
  };

  const getRank = () => {
    if (accuracy >= 90) return { title: 'Neural Visionary', icon: Sparkles, color: 'text-yellow-500' };
    if (accuracy >= 70) return { title: 'Trained Eye', icon: Award, color: 'text-blue-500' };
    if (accuracy >= 50) return { title: 'Human Sighter', icon: Camera, color: 'text-primary' };
    return { title: 'Needs More Data', icon: Brain, color: 'text-red-500' };
  };

  const rank = getRank();

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full space-y-12 text-center"
      >
        {/* Visual Rank Display */}
        <div className="relative flex flex-col items-center gap-6">
          <motion.div
            initial={{ rotate: -15, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: "spring", damping: 10, delay: 0.3 }}
            className={`p-10 rounded-[3rem] bg-card border-4 border-primary shadow-2xl relative`}
          >
            <Trophy className="w-24 h-24 text-primary" />
            
            <motion.div 
               animate={{ scale: [1, 1.2, 1] }} 
               transition={{ duration: 2, repeat: Infinity }}
               className="absolute -top-3 -right-3"
            >
              <Sparkles className="w-10 h-10 text-yellow-400 fill-yellow-400" />
            </motion.div>
          </motion.div>

          <div>
             <h1 className="text-4xl font-black mb-2 opacity-60">Session Complete!</h1>
             <div className="flex items-center justify-center gap-3">
                <rank.icon className={rank.color} />
                <h2 className={`text-5xl font-bold uppercase tracking-tighter ${rank.color}`}>
                   {rank.title}
                </h2>
             </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl mx-auto">
          <div className="glass-card p-10 rounded-[2.5rem] flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Score</span>
            <span className="text-6xl font-black tabular-nums">{score} / {images.length}</span>
          </div>
          <div className="glass-card p-10 rounded-[2.5rem] flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Accuracy</span>
            <span className="text-6xl font-black tabular-nums">{accuracy}%</span>
          </div>
        </div>

        {/* Actions Area */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center w-full px-4">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handlePlayAgain}
            className="flex-1 py-5 bg-primary text-primary-foreground rounded-2xl font-bold text-xl flex items-center justify-center gap-3 shadow-xl transition-all"
          >
            <RefreshCw size={24} />
            Play Again
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="sm:px-10 py-5 bg-card border-2 border-border rounded-2xl font-bold text-xl flex items-center justify-center gap-3 hover:bg-muted/10 transition-all"
          >
            <Share2 size={24} />
            Share Result
          </motion.button>
        </div>

        {/* Back to Home Link */}
        <div className="pt-8">
           <Link href="/" className="text-muted-foreground hover:text-foreground font-medium flex items-center justify-center gap-2 transition-colors">
              Return Home <ChevronRight size={16} />
           </Link>
        </div>
      </motion.div>
    </main>
  );
}
