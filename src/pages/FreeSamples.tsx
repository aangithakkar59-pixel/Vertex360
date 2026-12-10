import React from 'react';
import { motion } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/sections/Footer';
import { Mail, CheckCircle, Clock, Shield, Send, ArrowUpRight } from 'lucide-react';
import { countries } from '../constants/countries';

export const FreeSamples: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden">
      <Navbar />

      <main className="pt-32 pb-24 relative z-10">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent font-bold text-xs uppercase tracking-widest mb-6 border border-accent/30"
            >
              Exclusive Offer
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl lg:text-7xl font-extrabold text-secondary tracking-tighter mb-6"
            >
              Get Your <span className="text-primary">Free Samples</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate/70 font-medium leading-relaxed"
            >
              Experience our precision first-hand. We provide <span className="text-secondary font-bold">3 complimentary samples</span> for every new client to demonstrate our regional expertise.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
            {/* Info Section */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="glass p-8 rounded-[2rem] border-white/80 shadow-xl bg-white/40">
                <h3 className="text-2xl font-bold text-secondary mb-8">Service Commitment</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-secondary">24-48 Hours Delivery</h4>
                      <p className="text-slate/60 text-sm leading-relaxed">Fast turnaround based on the complexity of the project details.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-600/10 flex items-center justify-center shrink-0">
                      <Shield className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-secondary">Global Expertise</h4>
                      <p className="text-slate/60 text-sm leading-relaxed">Tailored samples for USA, Canada, UK, Australia, and UAE standards.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-600/10 flex items-center justify-center shrink-0">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-secondary">3 Free Samples per Client</h4>
                      <p className="text-slate/60 text-sm leading-relaxed">Completely free of charge to help you evaluate our technical synergy.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-[2rem] bg-secondary text-white relative overflow-hidden shadow-2xl">
                 <div className="absolute top-0 right-0 p-8 opacity-10">
                   <Mail className="w-32 h-32" />
                 </div>
                 <div className="relative z-10">
                   <h4 className="text-xl font-bold mb-4">Direct Communication</h4>
                   <p className="text-white/70 text-sm leading-relaxed mb-6">
                     Requesting samples triggers an email to our engineering desk at <span className="text-accent font-bold">info@Vertex360.in</span>. You can attach your drawings directly to the email for immediate analysis.
                   </p>
                   <div className="flex items-center gap-2 text-xs font-mono text-accent">
                     <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                     ENGINEERING DESK READY
                   </div>
                 </div>
              </div>
            </motion.div>

            {/* Contact Card Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-2xl border border-slate-100 flex flex-col items-center text-center justify-center space-y-8"
            >
              <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mb-2">
                <Mail className="w-10 h-10" />
              </div>
              
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-secondary tracking-tight">Direct Engineering Request</h2>
                <p className="text-slate/60 max-w-md mx-auto leading-relaxed">
                  To ensure the highest accuracy, we handle sample requests directly via email. Please send your project drawings and specifications to our technical desk.
                </p>
              </div>

              <div className="w-full p-6 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-primary/30 transition-all">
                <p className="text-xs font-bold text-slate/40 uppercase tracking-widest mb-2">Technical Submissions</p>
                <a 
                  href="mailto:info@Vertex360.in" 
                  className="text-2xl md:text-3xl font-black text-secondary hover:text-primary transition-colors flex items-center justify-center gap-3 break-all"
                >
                  info@Vertex360.in
                  <ArrowUpRight className="w-6 h-6 text-primary shrink-0" />
                </a>
              </div>

              <div className="pt-8 border-t border-slate-100 w-full">
                <p className="text-sm font-medium text-slate/50">
                  Typical response time: <span className="text-secondary font-bold">Under 2 hours</span>
                </p>
              </div>

              <a 
                href="mailto:info@Vertex360.in?subject=Free Sample Request&body=Hello Vertex360 Engineering Team,%0D%0A%0D%0AI would like to request free samples for my project.%0D%0A%0D%0ADetails:%0D%0A- Region:%0D%0A- Division:%0D%0A- Message:%0D%0A%0D%0A(Please attach your drawings to this email)"
                className="w-full py-5 rounded-2xl bg-secondary text-white font-bold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 group"
              >
                Draft Request Now
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FreeSamples;
