import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 350);
          return 100;
        }
        return prev + Math.floor(Math.random() * 18) + 12;
      });
    }, 90);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08090D] px-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-cyan-400/80 mb-3">
            Initializing Portfolio
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
            MUHAMMED ALIM <span className="text-gradient">MP</span>
          </h1>

          <div className="mt-8 w-56 sm:w-64 h-[2px] bg-white/10 rounded-full overflow-hidden mx-auto">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: 'easeOut', duration: 0.15 }}
            />
          </div>
          <p className="mt-3 font-mono text-xs text-slate-400">
            {Math.min(progress, 100)}%
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
