import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/sections/Hero';
import { Services } from '../components/sections/Services';
import { GlobalPresence } from '../components/sections/GlobalPresence';
import { About } from '../components/sections/About';
import { Contact } from '../components/sections/Contact';
import { Footer } from '../components/sections/Footer';

export const Home: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <GlobalPresence />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Home;
