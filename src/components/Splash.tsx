import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface SplashProps {
  isLoading: boolean;
}

export const Splash: React.FC<SplashProps> = ({ isLoading }) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#08143A] px-4"
        >
          <div className="relative flex flex-col items-center text-center max-w-full">
            {/* Geometric Grid Background for Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute inset-0 -z-10 flex items-center justify-center opacity-20"
            >
              <div className="grid grid-cols-4 gap-4 w-48 h-48 sm:w-64 sm:h-64 border border-cyan-500/30 p-2">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className="border border-cyan-500/10" />
                ))}
              </div>
            </motion.div>

            {/* Logo Text V360 */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex items-center space-x-2 sm:space-x-3"
            >
              <span className="text-4xl sm:text-6xl font-black tracking-tighter text-white">VERTEX</span>
              <span className="text-4xl sm:text-6xl font-black tracking-tighter text-accent">360</span>
            </motion.div>

            {/* Technical Lines / Border Drawing */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.6, duration: 0.8, ease: "easeInOut" }}
              className="h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent mt-4 w-full"
            />

            {/* Subtle Accent Glow Reflected in Text or Accent */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ delay: 1, duration: 1.5, repeat: Infinity }}
              className="absolute -inset-10 bg-accent/10 blur-[100px] rounded-full"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="mt-6 text-xs sm:text-sm font-mono text-accent/60 tracking-[0.2em] sm:tracking-[0.3em] uppercase"
            >
              Accurate • Efficient • Tender-ready
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
