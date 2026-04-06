'use client';

import { motion } from 'framer-motion';

interface ProgressProps {
  value: number;
  max: number;
  className?: string;
  color?: string;
}

export const Progress = ({ value, max, className = '', color = 'bg-primary' }: ProgressProps) => {
  const percentage = (value / max) * 100;

  return (
    <div className={`relative h-2 w-full overflow-hidden rounded-full bg-border ${className}`}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`h-full rounded-full ${color}`}
      />
    </div>
  );
};
