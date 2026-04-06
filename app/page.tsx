'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Brain, Camera, ChevronRight, Sparkles } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
            opacity: [0.05, 0.15, 0.05]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-blue-400 blur-[150px]"
        />
      </div>

      <div className="container px-4 mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4">
            <Sparkles size={16} />
            <span className="text-sm font-medium">Test your perception</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground max-w-4xl mx-auto leading-tight">
            Can You Tell <span className="text-primary italic">AI</span> From <span className="underline decoration-blue-400">Reality?</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
            In a world of generative magic, the line between photography and prompt is fading. How sharp is your eye?
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
            <Link href="/game">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-semibold text-lg flex items-center gap-3 shadow-xl transition-all"
              >
                Start Game
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            
            <div className="flex gap-8 mt-8 sm:mt-0 opacity-60">
              <div className="flex flex-col items-center gap-1">
                <Brain className="text-primary" size={24} />
                <span className="text-xs font-semibold uppercase tracking-widest">Neural</span>
              </div>
              <div className="h-10 w-px bg-border hidden sm:block" />
              <div className="flex flex-col items-center gap-1">
                <Camera className="text-blue-400" size={24} />
                <span className="text-xs font-semibold uppercase tracking-widest">Optic</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <footer className="absolute bottom-8 left-0 w-full text-center text-muted-foreground/40 text-sm">
        Built with Next.js & Framer Motion
      </footer>
    </main>
  );
}
