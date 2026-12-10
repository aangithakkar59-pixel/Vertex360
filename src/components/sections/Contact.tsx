import React from 'react';
import { motion } from 'motion/react';
import { Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-secondary text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/5 blur-[120px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="max-w-md">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                Let's Build Your <br />
                <span className="text-primary">Next Project together.</span>
              </h2>
              <p className="text-gray-400 text-lg mb-12">
                Have a project in mind? Reach out to us for a precise estimation 
                and see how we can streamline your tendering process.
              </p>

              <div className="space-y-8">
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-mono uppercase tracking-widest text-gray-500">Email Us</p>
                    <a href="mailto:info@vertex360.in" className="text-xl font-bold hover:text-primary transition-colors">
                      info@vertex360.in
                    </a>
                  </div>
                </div>


              </div>
              

            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-dark p-8 md:p-12 rounded-[2.5rem] border-white/5"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-400 font-mono text-xs uppercase tracking-widest">Full Name</Label>
                  <Input 
                    id="name" 
                    placeholder="John Doe" 
                    className="bg-white/5 border-white/10 focus:border-primary/50 text-white h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-400 font-mono text-xs uppercase tracking-widest">Email Address</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="john@example.com" 
                    className="bg-white/5 border-white/10 focus:border-primary/50 text-white h-12"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="project" className="text-gray-400 font-mono text-xs uppercase tracking-widest">Project Type</Label>
                <Input 
                  id="project" 
                  placeholder="Joinery / Construction / etc." 
                  className="bg-white/5 border-white/10 focus:border-primary/50 text-white h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-gray-400 font-mono text-xs uppercase tracking-widest">Message</Label>
                <textarea 
                  id="message" 
                  rows={4}
                  placeholder="Tell us about your requirements..."
                  className="w-full bg-white/5 border-white/10 rounded-lg p-4 focus:outline-none focus:border-primary/50 text-white transition-colors"
                />
              </div>

              <Button className="w-full bg-primary hover:bg-primary-dark text-white rounded-xl h-14 font-bold text-md group">
                Send Message <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
