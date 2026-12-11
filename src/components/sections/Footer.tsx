import React from 'react';
import { Linkedin, Twitter, ArrowUp, Triangle } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const QUICK_LINKS: { label: string; sectionId: string | null }[] = [
  { label: 'Home', sectionId: null },
  { label: 'Services', sectionId: 'services' },
  { label: 'Presence', sectionId: 'presence' },
  { label: 'About', sectionId: 'about' },
  { label: 'Contact', sectionId: 'contact' },
];

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogoClick = () => {
    if (isHomePage) {
      scrollToTop();
    } else {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleQuickLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string | null
  ) => {
    e.preventDefault();

    if (isHomePage) {
      if (!sectionId) {
        scrollToTop();
        window.history.replaceState(null, '', '/');
        return;
      }

      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        window.history.replaceState(null, '', `/#${sectionId}`);
      }
      return;
    }

    navigate(sectionId ? `/#${sectionId}` : '/');
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-secondary py-12 border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0 text-center md:text-left">
          <div className="space-y-4">
            <div className="flex items-center space-x-3 group justify-center md:justify-start cursor-pointer" onClick={handleLogoClick}>
              <div className="w-8 h-8 primary-gradient rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-lg grayscale group-hover:grayscale-0">
                <Triangle className="w-5 h-5 text-white fill-white/20" />
              </div>
              <span className="text-xl font-bold tracking-tighter text-white">
                VERTEX<span className="text-accent">360</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
              Precision digital estimation for construction and joinery professionals.
            </p>
          </div>

          <div className="flex space-x-12">
            <div className="space-y-4">
               <h4 className="text-xs font-mono uppercase tracking-[0.3em] text-gray-500 font-bold">Quick Links</h4>
               <ul className="space-y-2 text-sm text-gray-400">
                  {QUICK_LINKS.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.sectionId ? `/#${item.sectionId}` : '/'}
                        onClick={(e) => handleQuickLinkClick(e, item.sectionId)}
                        className="hover:text-primary transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
               </ul>
            </div>
            <div className="space-y-4">
               <h4 className="text-xs font-mono uppercase tracking-[0.3em] text-gray-500 font-bold">Social</h4>
               <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center hover:bg-primary/20 hover:border-primary/30 transition-all text-gray-400 hover:text-white">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center hover:bg-primary/20 hover:border-primary/30 transition-all text-gray-400 hover:text-white">
                    <Twitter className="w-4 h-4" />
                  </a>
               </div>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end space-y-4">
            <button 
              onClick={scrollToTop}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group hover:border-primary transition-colors"
            >
              <ArrowUp className="w-6 h-6 text-gray-500 group-hover:text-primary group-hover:-translate-y-1 transition-all" />
            </button>
            <p className="text-xs font-mono text-gray-600 uppercase tracking-widest">Back to top</p>
          </div>
        </div>

        <div className="mt-12 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500 tracking-widest font-mono">
            ALL RIGHTS RESERVED @ <span className="text-primary">VERTEX360.IN</span>
          </p>
          <div className="flex space-x-6 text-[10px] text-gray-600 uppercase tracking-[0.2em] font-bold">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
