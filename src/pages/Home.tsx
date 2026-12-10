import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/sections/Hero';
import { Services } from '../components/sections/Services';
import { GlobalPresence } from '../components/sections/GlobalPresence';
import { About } from '../components/sections/About';
import { Contact } from '../components/sections/Contact';
import { Footer } from '../components/sections/Footer';

export const Home: React.FC = () => {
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
