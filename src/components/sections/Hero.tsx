import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronRight, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-24 sm:pt-24 sm:pb-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-primary mb-4 sm:mb-6">
              Accurate • Efficient • Tender-ready
            </p>
            
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-secondary leading-[1.04] sm:leading-[1] mb-6 sm:mb-8">
              Building the Future <br />
              <span className="text-gradient">with Precision.</span>
            </h1>
            
            <p className="text-base sm:text-xl md:text-2xl font-medium text-slate/80 mb-8 sm:mb-10 leading-relaxed max-w-xl">
              Expert construction and joinery estimation services. Helping contractors streamline tendering and secure high-value contracts with data-driven reliability.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button 
                size="lg" 
                className="w-full sm:w-auto rounded-lg primary-gradient hover:opacity-90 text-white px-6 sm:px-10 h-14 sm:h-16 text-base sm:text-lg font-bold glow-primary border-none"
                onClick={() => {
                  const el = document.getElementById('services');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore Services
              </Button>
              <Link to="/free-samples" className="w-full sm:w-auto block">
                <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-lg border-slate/20 hover:bg-slate/5 px-6 sm:px-10 h-14 sm:h-16 text-base sm:text-lg font-bold group">
                  Free Samples <Gift className="ml-2 w-5 h-5 text-accent animate-bounce" />
                  <span className="ml-3 px-2 py-0.5 bg-accent text-[10px] text-secondary rounded-full uppercase">3 FREE</span>
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero Visual Element - Wireframe Overlay Effect */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ delay: 0.5, duration: 1.5 }}
        className="absolute right-[-10%] top-[20%] w-[60%] aspect-square -z-10 hidden lg:block"
      >
        <div className="relative w-full h-full">
          <div className="absolute inset-0 border-[0.5px] border-primary/20 rotate-12 transform-gpu" />
          <div className="absolute inset-0 border-[0.5px] border-primary/20 -rotate-6 translate-x-10 translate-y-20 transform-gpu" />
          <div className="absolute inset-10 border-[0.5px] border-primary/30 rotate-3 transform-gpu" />
          {/* Glowing nodes on corners */}
          <div className="absolute top-0 left-0 w-2 h-2 bg-accent blur-[2px] rounded-full" />
          <div className="absolute bottom-10 right-20 w-2 h-2 bg-primary blur-[2px] rounded-full" />
        </div>
      </motion.div>

      {/* Bottom Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-foreground font-bold opacity-40">Scroll Down</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-1 h-8 rounded-full bg-gradient-to-b from-primary to-transparent"
        />
      </motion.div>
    </section>
  );
};
