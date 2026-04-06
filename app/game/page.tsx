'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Camera, Timer, LayoutDashboard, BrainCircuit } from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { GAME_IMAGES, shuffleArray } from '@/lib/data';
import { Progress } from '@/components/ui/Progress';
import { ImageCard } from '@/components/game/ImageCard';

export default function GamePage() {
  const router = useRouter();
  const { 
    score, 
    currentQuestionIndex, 
    images, 
    timeLeft, 
    isPlaying, 
    isGameOver, 
    startGame, 
    submitAnswer, 
    nextQuestion,
    tickTimer,
    answers
  } = useGameStore();

  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  // Initialize game
  useEffect(() => {
    const shuffled = shuffleArray(GAME_IMAGES).slice(0, 10);
    startGame(shuffled);
  }, []);

  // Timer tick
  useEffect(() => {
    if (!isPlaying || isGameOver) return;
    const timer = setInterval(() => {
      tickTimer();
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, isGameOver, tickTimer]);

  // Handle Game Over
  useEffect(() => {
    if (isGameOver) {
      router.push('/result');
    }
  }, [isGameOver, router]);

  const handleChoice = (choice: 'ai' | 'real') => {
    if (!isPlaying) return;

    const currentImage = images[currentQuestionIndex];
    const isCorrect = choice === currentImage.type;
    
    setFeedback(isCorrect ? 'correct' : 'wrong');
    setShowFeedback(true);

    submitAnswer({
      imageId: currentImage.id,
      userChoice: choice,
      timeSpent: 10 - timeLeft,
    });

    // Pause briefly then next question
    setTimeout(() => {
      setShowFeedback(false);
      setFeedback(null);
      nextQuestion();
    }, 1500);
  };

  if (!images[currentQuestionIndex]) return null;

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col px-4 py-8 max-w-2xl mx-auto">
      {/* Header Stat Area */}
      <header className="flex justify-between items-end mb-8">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Question</span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black text-primary">{currentQuestionIndex + 1}</span>
            <span className="text-muted-foreground font-medium">/ {images.length}</span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1">
          <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Score</span>
          <span className="text-3xl font-black text-primary tabular-nums">{score}</span>
        </div>
      </header>

      {/* Timer Progress */}
      <div className="mb-8 space-y-2">
        <div className="flex justify-between items-center text-sm font-semibold">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Timer size={16} />
            <span>Time Remaining</span>
          </div>
          <span className={`tabular-nums ${timeLeft <= 3 ? 'text-red-500 animate-pulse' : ''}`}>
            {timeLeft}s
          </span>
        </div>
        <Progress 
          value={timeLeft} 
          max={10} 
          color={timeLeft <= 3 ? 'bg-red-500' : 'bg-primary'} 
          className="h-3"
        />
      </div>

      {/* Main Game Interface */}
      <div className="flex-1 flex flex-col justify-center gap-12">
        <ImageCard 
          image={images[currentQuestionIndex]} 
          showFeedback={showFeedback}
          feedbackType={feedback}
        />

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4 w-full px-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={!isPlaying}
            onClick={() => handleChoice('real')}
            className="group py-6 rounded-3xl border-2 border-border bg-card hover:border-blue-400 hover:bg-blue-400/5 transition-all flex flex-col items-center gap-3 relative overflow-hidden"
          >
             <div className="p-3 rounded-2xl bg-blue-400/10 text-blue-500 group-hover:scale-110 transition-transform">
                <Camera size={28} />
             </div>
             <span className="font-bold text-lg">Real Photo</span>
             <span className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground/60">Natural Lens</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={!isPlaying}
            onClick={() => handleChoice('ai')}
            className="group py-6 rounded-3xl border-2 border-border bg-card hover:border-primary hover:bg-primary/5 transition-all flex flex-col items-center gap-3 relative overflow-hidden"
          >
             <div className="p-3 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                <BrainCircuit size={28} />
             </div>
             <span className="font-bold text-lg">AI Gen</span>
             <span className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground/60">Neural Network</span>
          </motion.button>
        </div>
      </div>

      <footer className="mt-12 text-center">
        <div className="flex justify-center gap-2">
           {images.slice(0, currentQuestionIndex + 1).map((_, i) => (
             <div 
               key={i} 
               className={`w-2 h-2 rounded-full ${
                 answers[i]?.isCorrect ? 'bg-green-500' : answers[i] ? 'bg-red-500' : 'bg-primary'
               }`} 
             />
           ))}
           {images.slice(currentQuestionIndex + 1).map((_, i) => (
             <div key={i + currentQuestionIndex + 1} className="w-2 h-2 rounded-full bg-border" />
           ))}
        </div>
      </footer>
    </main>
  );
}
