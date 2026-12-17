import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Layout, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CountryMap from '../CountryMap';
import { countries } from '../../constants/countries';

interface CardVisualConfig {
  frameClass: string;
  imgClass: string;
  badgeClass: string;
}

const DEFAULT_VISUAL_CONFIG: CardVisualConfig = {
  frameClass: 'aspect-[4/3]',
  imgClass: 'object-cover grayscale-[30%] group-hover/visual:grayscale-0',
  badgeClass: 'bottom-6 left-6 px-5 py-3 gap-3',
};

const CARD_VISUAL_CONFIG: Record<string, CardVisualConfig> = {
  usa: {
    frameClass: 'aspect-video bg-white',
    imgClass: 'object-cover',
    badgeClass: 'top-4 right-4 px-4 py-2.5 gap-2.5',
  },
  australia: {
    frameClass: 'aspect-[3/2] bg-white',
    imgClass: 'object-contain',
    badgeClass: 'bottom-3 left-3 px-3.5 py-2 gap-2',
  },
  uae: {
    frameClass: 'aspect-[3/2] bg-white',
    imgClass: 'object-contain',
    badgeClass: 'top-3 right-3 px-3.5 py-2 gap-2',
  },
};

export const GlobalPresence: React.FC = () => {
  const [activeTab, setActiveTab] = useState(countries[0].id);

  return (
    <section id="presence" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-4">International Expertise</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-secondary mb-6">
            Our <span className="text-gradient">Global Presence</span>
          </h2>
          <p className="text-lg text-slate/70 max-w-2xl leading-relaxed">
            We deliver localized precision across five key global markets, adapting to regional specifications and industry standards.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Tabs Navigation */}
          <div className="lg:col-span-3 flex flex-col space-y-2">
            {countries.map((country) => (
              <button
                key={country.id}
                onClick={() => setActiveTab(country.id)}
                className={`flex items-center justify-between p-5 rounded-xl transition-all duration-300 text-left group ${
                  activeTab === country.id
                    ? 'glass border-primary/20 shadow-md translate-x-1 sm:translate-x-2'
                    : 'hover:bg-primary/5 text-slate/60 border border-transparent'
                }`}
              >
                <div className="space-y-1">
                  <span className={`text-lg font-bold tracking-tight block ${activeTab === country.id ? 'text-secondary' : ''}`}>
                    {country.name}
                  </span>
                  {activeTab === country.id && (
                    <span className="text-[10px] uppercase tracking-widest text-primary font-bold">Acting Hub</span>
                  )}
                </div>
                <Globe className={`w-5 h-5 transition-transform ${activeTab === country.id ? 'text-primary rotate-12' : 'opacity-20 group-hover:opacity-40'}`} />
              </button>
            ))}
          </div>

          {/* Content Display */}
          <div className="lg:col-span-9 min-h-[500px]">
            <AnimatePresence mode="wait">
              {countries.map((country) => {
                if (country.id !== activeTab) return null;
                const visual = CARD_VISUAL_CONFIG[country.id] ?? DEFAULT_VISUAL_CONFIG;
                return (
                <motion.div
                  key={country.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="relative group/card glass p-8 lg:p-10 rounded-[2.5rem] border-white/80 h-full overflow-hidden shadow-2xl shadow-primary/5"
                >
                  {/* Solid & Real Image Background Cover */}
                  <div 
                    className="absolute inset-0 z-0 opacity-80 transition-all duration-1000 group-hover/card:opacity-100 group-hover/card:scale-105 bg-cover bg-center grayscale-[20%] group-hover/card:grayscale-0"
                    style={{ backgroundImage: `url(${country.image})` }}
                  />
                  
                  {/* Technical Map Overlay */}
                  <div className="absolute inset-0 z-10 opacity-30 mix-blend-overlay pointer-events-none">
                    <CountryMap countryId={country.id} />
                  </div>
                  
                  <div className="absolute inset-0 z-20 bg-gradient-to-r from-secondary via-secondary/90 to-secondary/40" />
                  <div className="absolute inset-0 z-20 bg-gradient-to-t from-secondary via-transparent to-transparent" />

                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center relative z-30">
                    <div className="space-y-8">
                      <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 border border-accent/40 backdrop-blur-md">
                          <Layout className="w-4 h-4 text-accent" />
                          <span className="text-xs font-bold uppercase tracking-widest text-accent">Specialization</span>
                        </div>
                        
                        <h3 className="text-3xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight glow-text">
                          {country.expertise}
                        </h3>
                        
                        <p className="text-xl text-white/80 font-medium leading-relaxed">
                          {country.description}
                        </p>
                      </div>

                      <div className="pt-8 border-t border-white/10">
                        <p className="text-sm font-bold text-white/40 uppercase tracking-[0.2em] mb-4">Regional Standards Applied</p>
                        <div className="flex items-center gap-6">
                          <div className="flex gap-8">
                            <div>
                              <p className="text-xl font-bold text-white">{country.projectCount}</p>
                              <p className="text-[10px] text-white/50 font-semibold uppercase tracking-wider">Projects</p>
                            </div>
                            {country.bidAmount && (
                              <div>
                                <p className="text-xl font-bold text-accent">{country.bidAmount}</p>
                                <p className="text-[10px] text-white/50 font-semibold uppercase tracking-wider">Bid Volume</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="pt-4">
                        <Link 
                          to={`/region/${country.id}`}
                          className="inline-flex items-center gap-3 px-8 py-4 bg-accent hover:bg-accent/90 text-secondary font-bold rounded-2xl transition-all duration-300 group/btn shadow-xl shadow-accent/20"
                        >
                          Explore {country.name} Specializations
                          <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>

                    <div className="relative group/visual">
                      {/* Technical Decorative Elements */}
                      <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 blur-[100px] rounded-full animate-pulse" />
                      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/10 blur-[80px] rounded-full" />
                      
                      <motion.div 
                        whileHover={{ scale: 1.02 }}
                        className={`relative z-10 rounded-[2rem] overflow-hidden border border-white/20 shadow-2xl ${visual.frameClass}`}
                      >
                        <img 
                          src={country.image} 
                          alt={`${country.name} - ${country.expertise}`}
                          className={`w-full h-full transition-all duration-700 ${visual.imgClass}`}
                        />
                        
                        {/* Overlay Badge */}
                        <div
                          className={`absolute glass rounded-2xl border-white/40 shadow-lg flex items-center ${visual.badgeClass}`}
                        >
                          <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
                          <span className="text-xs sm:text-sm font-extrabold text-secondary uppercase tracking-widest">{country.name} Standards</span>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

