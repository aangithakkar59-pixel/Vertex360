import React from 'react';
import { motion } from 'motion/react';
import { Layers, Calculator, ClipboardCheck, ArrowUpRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const services = [
  {
    title: "1. Quantity Take-offs",
    description: "Accurate material take-offs aligned with drawings and specifications.",
    icon: Layers,
    color: "bg-blue-600/10",
    textColor: "text-blue-600",
    image: "/images/service-quantity-takeoff.jpg"
  },
  {
    title: "2. Cost Estimation",
    description: "Detailed cost analysis to support competitive and confident bidding.",
    icon: Calculator,
    color: "bg-orange-500/10",
    textColor: "text-orange-500",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "3. Tender Support",
    description: "Scope breakdowns, value engineering, and estimation assistance for tender submissions.",
    icon: ClipboardCheck,
    color: "bg-primary/10",
    textColor: "text-primary",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800"
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-white/30">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-4 md:gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-secondary mb-3 md:mb-4"
            >
              Expert <span className="text-primary">Estimations</span>
            </motion.h2>
            <p className="text-base sm:text-lg text-slate/70">
              Professional-grade precision for modern architectural and construction systems.
            </p>
          </div>
          <div className="h-[1px] flex-grow bg-secondary/10 hidden md:block mb-6 mx-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card className="h-full glass border border-white/80 border-l-[6px] border-l-primary hover:border-accent transition-all duration-500 rounded-2xl overflow-hidden relative shadow-sm">
                {/* Background Image Overlay */}
                <div 
                  className="absolute inset-0 z-0 opacity-[0.06] md:opacity-0 md:group-hover:opacity-10 transition-opacity duration-500 bg-cover bg-center"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
                
                <CardHeader className="pb-4 relative z-10">
                  <div className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center mb-6`}>
                    <service.icon className={`w-6 h-6 ${service.textColor}`} />
                  </div>
                  <CardTitle className="text-xl font-extrabold text-secondary">
                    {service.title.split('. ')[1]}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative z-10">
                  <CardDescription className="text-base text-slate/70 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
