import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layout, ArrowRight } from 'lucide-react';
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

const DOORS_FRAMES_HARDWARE_VISUAL: CardVisualConfig = {
  frameClass: 'aspect-video bg-white',
  imgClass: 'object-cover',
  badgeClass: 'top-4 right-4 px-4 py-2.5 gap-2.5',
};

const CARD_VISUAL_CONFIG: Record<string, CardVisualConfig> = {
  usa: DOORS_FRAMES_HARDWARE_VISUAL,
  canada: DOORS_FRAMES_HARDWARE_VISUAL,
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
  uk: {
    frameClass: 'aspect-video bg-white',
    imgClass: 'object-cover',
    badgeClass: 'bottom-3 left-3 px-3.5 py-2 gap-2',
  },
};

const CountryFlag: React.FC<{ countryId: string; className?: string }> = ({
  countryId,
  className = '',
}) => {
  switch (countryId) {
    case 'usa':
      return (
        <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
          <rect width="28" height="20" fill="#FFFFFF" />
          {[0, 2, 4, 6, 8, 10, 12].map((i) => (
            <rect
              key={i}
              y={(i * 20) / 13}
              width="28"
              height={20 / 13}
              fill="#B22234"
            />
          ))}
          <rect width="12.5" height={(7 * 20) / 13} fill="#3C3B6E" />
          {[2, 5, 8, 11].map((cx) =>
            [2, 5.2, 8.4].map((cy) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r="0.55"
                fill="#FFFFFF"
              />
            ))
          )}
          {[3.5, 6.5, 9.5].map((cx) =>
            [3.6, 6.8].map((cy) => (
              <circle
                key={`mid-${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r="0.55"
                fill="#FFFFFF"
              />
            ))
          )}
        </svg>
      );
    case 'australia':
      return (
        <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
          <defs>
            <clipPath id="au-uj-clip">
              <rect width="14" height="10" />
            </clipPath>
          </defs>
          <rect width="28" height="20" fill="#012169" />
          <g clipPath="url(#au-uj-clip)">
            <path d="M0,0 L14,10 M14,0 L0,10" stroke="#FFFFFF" strokeWidth="2.2" />
            <path d="M0,0 L14,10 M14,0 L0,10" stroke="#C8102E" strokeWidth="1.1" />
            <path d="M7,0 V10 M0,5 H14" stroke="#FFFFFF" strokeWidth="3.2" />
            <path d="M7,0 V10 M0,5 H14" stroke="#C8102E" strokeWidth="1.8" />
          </g>
          {/* Commonwealth Star & Southern Cross */}
          <circle cx="7" cy="15" r="1.7" fill="#FFFFFF" />
          <circle cx="21" cy="4.2" r="0.95" fill="#FFFFFF" />
          <circle cx="17.8" cy="8.8" r="0.95" fill="#FFFFFF" />
          <circle cx="24.2" cy="7.8" r="0.95" fill="#FFFFFF" />
          <circle cx="21" cy="15.2" r="0.95" fill="#FFFFFF" />
          <circle cx="22.6" cy="11.2" r="0.65" fill="#FFFFFF" />
        </svg>
      );
    case 'uae':
      return (
        <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
          <rect x="7" y="0" width="21" height="6.67" fill="#00732F" />
          <rect x="7" y="6.67" width="21" height="6.67" fill="#FFFFFF" />
          <rect x="7" y="13.33" width="21" height="6.67" fill="#000000" />
          <rect x="0" y="0" width="7" height="20" fill="#CE1126" />
        </svg>
      );
    case 'canada':
      return (
        <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
          <rect width="28" height="20" fill="#FFFFFF" />
          <rect x="0" width="7" height="20" fill="#D80621" />
          <rect x="21" width="7" height="20" fill="#D80621" />
          <path
            d="M14 3.4 L15.1 6.3 L17.3 5.5 L16.3 8.8 L18.6 8.2 L18.1 9.6 L19.6 10.6 L16.8 12.2 L17.2 13.5 L14.4 13.1 L14.4 16.5 L13.6 16.5 L13.6 13.1 L10.8 13.5 L11.2 12.2 L8.4 10.6 L9.9 9.6 L9.4 8.2 L11.7 8.8 L10.7 5.5 L12.9 6.3 Z"
            fill="#D80621"
          />
        </svg>
      );
    case 'uk':
      return (
        <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
          <defs>
            <clipPath id="uk-flag-clip">
              <rect width="28" height="20" />
            </clipPath>
          </defs>
          <g clipPath="url(#uk-flag-clip)">
            <rect width="28" height="20" fill="#012169" />
            <path d="M0,0 L28,20 M28,0 L0,20" stroke="#FFFFFF" strokeWidth="4.2" />
            <path d="M0,0 L28,20 M28,0 L0,20" stroke="#C8102E" strokeWidth="2.1" />
            <path d="M14,0 V20 M0,10 H28" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M14,0 V20 M0,10 H28" stroke="#C8102E" strokeWidth="3.6" />
          </g>
        </svg>
      );
    default:
      return null;
  }
};

export const GlobalPresence: React.FC = () => {
  const [activeTab, setActiveTab] = useState(countries[0].id);

  return (
    <section id="presence" className="py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mb-10 md:mb-16">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-primary mb-3 md:mb-4">International Expertise</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-secondary mb-4 md:mb-6">
            Our <span className="text-gradient">Global Presence</span>
          </h2>
          <p className="text-base sm:text-lg text-slate/70 max-w-2xl leading-relaxed">
            We deliver localized precision across five key global markets, adapting to regional specifications and industry standards.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Tabs Navigation */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
            {countries.map((country) => (
              <button
                key={country.id}
                onClick={() => setActiveTab(country.id)}
                className={`shrink-0 lg:shrink flex items-center justify-between gap-3 px-4 py-3.5 lg:p-5 rounded-xl transition-all duration-300 text-left group ${
                  activeTab === country.id
                    ? 'glass border-primary/20 shadow-md lg:translate-x-2'
                    : 'hover:bg-primary/5 text-slate/60 border border-transparent'
                }`}
              >
                <div className="space-y-0.5 lg:space-y-1">
                  <span className={`text-sm sm:text-base lg:text-lg font-bold tracking-tight block whitespace-nowrap ${activeTab === country.id ? 'text-secondary' : ''}`}>
                    {country.name}
                  </span>
                  {activeTab === country.id && (
                    <span className="hidden lg:block text-[10px] uppercase tracking-widest text-primary font-bold">Acting Hub</span>
                  )}
                </div>
                <div className={`shrink-0 w-7 h-[19px] sm:w-8 sm:h-[22px] rounded-[4px] overflow-hidden ring-1 ring-black/10 shadow-sm transition-all duration-300 ${
                  activeTab === country.id
                    ? 'scale-105 opacity-100'
                    : 'opacity-80 group-hover:opacity-100'
                }`}>
                  <CountryFlag countryId={country.id} className="w-full h-full block" />
                </div>
              </button>
            ))}
          </div>

          {/* Content Display */}
          <div className="lg:col-span-9 min-h-[420px] lg:min-h-[500px]">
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
                  className="relative group/card glass p-5 sm:p-8 lg:p-10 rounded-3xl lg:rounded-[2.5rem] border-white/80 h-full overflow-hidden shadow-2xl shadow-primary/5"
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

                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-12 items-center relative z-30">
                    <div className="space-y-6 sm:space-y-8">
                      <div className="space-y-3 sm:space-y-4">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/20 border border-accent/40 backdrop-blur-md">
                          <Layout className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent" />
                          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-accent">Specialization</span>
                        </div>
                        
                        <h3 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight glow-text">
                          {country.expertise}
                        </h3>
                        
                        <p className="text-base sm:text-xl text-white/80 font-medium leading-relaxed">
                          {country.description}
                        </p>
                      </div>

                      <div className="pt-6 sm:pt-8 border-t border-white/10">
                        <p className="text-xs sm:text-sm font-bold text-white/40 uppercase tracking-[0.2em] mb-3 sm:mb-4">Regional Standards Applied</p>
                        <div className="flex items-center gap-6">
                          <div className="flex gap-8">
                            <div>
                              <p className="text-lg sm:text-xl font-bold text-white">{country.projectCount}</p>
                              <p className="text-[10px] text-white/50 font-semibold uppercase tracking-wider">Projects</p>
                            </div>
                            {country.bidAmount && (
                              <div>
                                <p className="text-lg sm:text-xl font-bold text-accent">{country.bidAmount}</p>
                                <p className="text-[10px] text-white/50 font-semibold uppercase tracking-wider">Bid Volume</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 sm:pt-4">
                        <Link 
                          to={`/region/${country.id}`}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-accent hover:bg-accent/90 text-secondary font-bold text-sm sm:text-base rounded-2xl transition-all duration-300 group/btn shadow-xl shadow-accent/20"
                        >
                          Explore {country.name} Specializations
                          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover/btn:translate-x-1 transition-transform shrink-0" />
                        </Link>
                      </div>
                    </div>

                    <div className="relative group/visual">
                      {/* Technical Decorative Elements */}
                      <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 blur-[100px] rounded-full animate-pulse" />
                      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/10 blur-[80px] rounded-full" />
                      
                      <motion.div 
                        whileHover={{ scale: 1.02 }}
                        className={`relative z-10 rounded-2xl sm:rounded-[2rem] overflow-hidden border border-white/20 shadow-2xl ${visual.frameClass}`}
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

