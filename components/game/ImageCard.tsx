'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { GameImage } from '@/types';
import { Sparkles, Camera } from 'lucide-react';

interface ImageCardProps {
  image: GameImage;
  showFeedback?: boolean;
  feedbackType?: 'correct' | 'wrong' | null;
}

export const ImageCard = ({ image, showFeedback, feedbackType }: ImageCardProps) => {
  return (
    <div className="relative w-full aspect-[4/5] max-w-md mx-auto group overflow-hidden rounded-[2.5rem] shadow-2xl border-4 border-white/10 glass-card">
      <AnimatePresence mode="wait">
        <motion.div
          key={image.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={image.imageUrl}
            alt="Is this AI or Real?"
            fill
            className="object-cover"
            priority
            quality={90}
            sizes="(max-width: 768px) 100vw, 448px"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10 pointer-events-none" />

      {/* Feedback Overlays */}
      <AnimatePresence>
        {showFeedback && feedbackType === 'correct' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute inset-0 z-20 flex items-center justify-center bg-green-500/20 backdrop-blur-sm border-4 border-green-500 rounded-[2.25rem]"
          >
            <div className="bg-white/90 dark:bg-zinc-900 border border-green-500/50 p-6 rounded-3xl shadow-2xl flex flex-col items-center gap-4">
              <div className="p-4 bg-green-500/20 rounded-2xl text-green-600">
                {image.type === 'ai' ? <Sparkles size={48} /> : <Camera size={48} />}
              </div>
              <div className="text-center">
                <p className="text-sm font-bold uppercase tracking-widest text-green-600 mb-1">Correct!</p>
                <p className="text-2xl font-bold">This is {image.type === 'ai' ? 'AI' : 'Real'}</p>
              </div>
            </div>
          </motion.div>
        )}

        {showFeedback && feedbackType === 'wrong' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 10 }}
            animate={{ opacity: 1, scale: 1, x: [10, -10, 8, -8, 0] }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute inset-0 z-20 flex items-center justify-center bg-red-500/20 backdrop-blur-sm border-4 border-red-500 rounded-[2.25rem]"
          >
            <div className="bg-white/90 dark:bg-zinc-900 border border-red-500/50 p-6 rounded-3xl shadow-2xl flex flex-col items-center gap-4">
              <div className="p-4 bg-red-500/20 rounded-2xl text-red-600">
                {image.type === 'ai' ? <Sparkles size={48} /> : <Camera size={48} />}
              </div>
              <div className="text-center">
                <p className="text-sm font-bold uppercase tracking-widest text-red-600 mb-1">Wrong!</p>
                <p className="text-2xl font-bold italic">Actually {image.type === 'ai' ? 'AI Generated' : 'Real Image'}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
