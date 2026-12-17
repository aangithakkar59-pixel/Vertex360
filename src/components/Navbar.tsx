import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Triangle } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: isHomePage ? '#home' : '/' },
    { name: 'Services', href: isHomePage ? '#services' : '/#services' },
    { name: 'Presence', href: isHomePage ? '#presence' : '/#presence' },
    { name: 'Samples', href: '/free-samples' },
    { name: 'About', href: isHomePage ? '#about' : '/#about' },
    { name: 'Contact', href: isHomePage ? '#contact' : '/#contact' },
  ];

  const handleLogoClick = () => {
    setIsMobileMenuOpen(false);
    if (isHomePage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  const handleMobileNavClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    href: string
  ) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (href === '/#contact' || href.startsWith('/')) {
      e.preventDefault();
      navigate(href);
      if (href === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-3 glass' : 'py-4 md:py-6 bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer" onClick={handleLogoClick}>
          <div className="relative">
            <div className="w-9 h-9 sm:w-10 sm:h-10 primary-gradient rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-lg">
              <Triangle className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white/20" />
            </div>
          </div>
          <span className={`text-xl sm:text-2xl font-extrabold tracking-tighter ${isScrolled || !isHomePage ? 'text-secondary' : 'text-secondary'}`}>
            VERTEX<span className="text-accent">360</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            link.href.startsWith('#') ? (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-bold text-secondary/80 hover:text-primary transition-colors relative group uppercase tracking-widest"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ) : (
              <Link
                key={link.name}
                to={link.href}
                className="text-sm font-bold text-secondary/80 hover:text-primary transition-colors relative group uppercase tracking-widest"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            )
          ))}

        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden text-secondary p-2 rounded-lg hover:bg-secondary/5 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-lg border-t border-secondary/10 shadow-lg overflow-hidden"
          >
            <div className="container mx-auto px-4 sm:px-6 py-6 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-base font-bold uppercase tracking-widest text-secondary hover:text-primary border-b border-secondary/10 pb-3 transition-colors"
                  onClick={(e) => handleMobileNavClick(e, link.href)}
                >
                  {link.name}
                </a>
              ))}
              <Button
                type="button"
                onClick={(e) =>
                  handleMobileNavClick(e, isHomePage ? '#contact' : '/#contact')
                }
                className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-5 font-bold mt-2"
              >
                Contact Us
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
