import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, ShieldCheck, Cpu, Database } from 'lucide-react';
import { countries } from '../constants/countries';
import CountryMap from '../components/CountryMap';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/sections/Footer';

const CountryDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const country = countries.find(c => c.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!country) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Region Not Found</h2>
          <Link to="/" className="text-primary hover:underline">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 blur-[120px] rounded-full -z-10" />

      <Navbar />

      <main className="pt-24 sm:pt-32 pb-16 sm:pb-24">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 sm:mb-16"
          >
            <button 
              onClick={() => navigate(-1)}
              className="group flex items-center space-x-2 text-slate/60 hover:text-primary transition-colors mb-6 sm:mb-8"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-bold uppercase tracking-widest text-xs">Back to Global Network</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4 sm:mb-6 font-mono text-[10px] uppercase tracking-widest text-primary font-bold">
                  Regional Specialization Hub
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-secondary tracking-tighter mb-4 sm:mb-6 leading-tight">
                  {country.name}<br />
                  <span className="text-primary">Operations</span>
                </h1>
                <p className="text-base sm:text-xl text-slate/70 font-medium leading-relaxed max-w-xl">
                  {country.description}
                </p>
              </div>
              
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/10 blur-xl rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative z-10 rounded-3xl sm:rounded-[2.5rem] overflow-hidden border border-white bg-white/40 backdrop-blur-md shadow-2xl aspect-video">
                   <CountryMap countryId={country.id} className="h-full" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Regional Impact Stats */}
          {country.id === 'usa' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="mb-16 sm:mb-24 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
            >
              <div className="relative group overflow-hidden bg-secondary rounded-3xl sm:rounded-[3rem] p-6 sm:p-10 border border-white/10 shadow-2xl">
                <div className="absolute -right-10 -top-10 w-64 h-64 bg-primary/20 blur-[100px] rounded-full" />
                <div className="relative z-10 flex flex-col justify-center h-full">
                  <div className="flex items-center gap-4 mb-4 sm:mb-6">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <Database className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                    </div>
                    <span className="text-[11px] sm:text-xs font-mono text-accent uppercase tracking-[0.25em] sm:tracking-[0.3em] font-bold">Execution Milestone</span>
                  </div>
                  <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white tracking-tighter mb-2">
                    {country.projectCount}
                  </h2>
                  <p className="text-base sm:text-xl text-white/50 font-bold uppercase tracking-widest">
                    High-Value Projects Completed
                  </p>
                  <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/5">
                    <p className="text-sm text-white/40 leading-relaxed max-w-sm italic">
                      Specialized focus on Division 8 and Division 10 sectors across major North American metropolitan hubs.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative group overflow-hidden glass rounded-3xl sm:rounded-[3rem] p-6 sm:p-10 border-white/80 shadow-2xl">
                <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-accent/20 blur-[100px] rounded-full" />
                <div className="relative z-10 flex flex-col justify-center h-full">
                  <div className="flex items-center gap-4 mb-4 sm:mb-6">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                    </div>
                    <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-[0.25em] sm:tracking-[0.3em] font-bold">Market Leadership</span>
                  </div>
                  <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black text-secondary tracking-tighter mb-2">
                    {country.bidAmount}
                  </h2>
                  <p className="text-base sm:text-xl text-secondary/40 font-bold uppercase tracking-widest">
                    Cumulative Bid Volume
                  </p>
                  <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-secondary/5">
                    <p className="text-sm text-secondary/60 leading-relaxed max-w-sm italic">
                      Delivering precision-driven architectural takeoffs that empower multi-million dollar bidding strategies.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Technical Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-24">
            {country.detailedSpecs.map((spec, idx) => (
              <motion.div
                key={spec.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx }}
                className="glass p-6 sm:p-8 rounded-3xl border-white/80 shadow-xl lg:col-span-1"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <Database className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-6">{spec.title}</h3>
                <ul className="space-y-4">
                  {spec.details.map((detail, i) => (
                    <li key={i} className="flex items-start space-x-3 group">
                      <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                      <span className="text-slate/70 font-medium leading-snug group-hover:text-secondary transition-colors italic">{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* Standards & Compliance */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-secondary p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl lg:col-span-1 text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <ShieldCheck className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-6">
                  <Cpu className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-6">Compliance & Standards</h3>
                <div className="space-y-4">
                  {country.technicalStandards.map((std, i) => (
                    <div key={i} className="flex items-center space-x-3 p-3 rounded-xl bg-white/5 border border-white/10">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                      <span className="text-sm font-bold tracking-tight text-white/80">{std}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-10 p-4 rounded-2xl bg-primary/10 border border-primary/20">
                   <p className="text-xs font-mono text-primary leading-relaxed">
                     All estimations for {country.name} undergo multi-layer verification against local building codes and regional architectural preferences.
                   </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Visual Insight / Gallery Section */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8 sm:space-y-12"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
              <div>
                <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] sm:tracking-[0.3em] text-primary mb-2">Visual Insight</p>
                <h4 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tighter text-secondary">
                  {country.expertise}
                </h4>
              </div>
              <div className="max-w-md">
                <p className="text-slate/60 text-sm font-medium leading-relaxed italic">
                  Showcasing our precision-driven approach through selected operational benchmarks and technical manifestations.
                </p>
              </div>
            </div>

            {country.gallery ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {country.gallery.slice(0, 3).map((img, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ y: -10 }}
                    className={`relative rounded-3xl sm:rounded-[2.5rem] overflow-hidden aspect-[4/3] shadow-xl group ${
                      img === '/images/canada-steel-frame-diagram.png' ? 'bg-white p-2' : ''
                    }`}
                  >
                    <img 
                      src={img} 
                      alt={`${country.expertise} ${i + 1}`}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${
                        img === '/images/canada-steel-frame-diagram.png'
                          ? 'object-contain'
                          : 'object-cover'
                      } ${
                        img === '/images/usa-wood-door.jpg' || img === '/images/usa-door-frames.jpg'
                          ? 'object-[center_30%]'
                          : ''
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="relative rounded-[3rem] overflow-hidden group h-[500px] shadow-2xl">
                <img 
                  src={country.image} 
                  alt={country.expertise}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
                <div className="absolute bottom-12 left-12 text-white">
                  <h4 className="text-4xl font-extrabold tracking-tighter">
                    {country.expertise}
                  </h4>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CountryDetail;
