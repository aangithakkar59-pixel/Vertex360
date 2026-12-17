import React from 'react';
import { ArrowUp, Triangle } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface QuickLink {
  label: string;
  to: string;
  sectionId?: string;
}

const QUICK_LINKS: QuickLink[] = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/#services', sectionId: 'services' },
  { label: 'Presence', to: '/#presence', sectionId: 'presence' },
  { label: 'Samples', to: '/free-samples' },
  { label: 'About', to: '/#about', sectionId: 'about' },
  { label: 'Contact', to: '/#contact', sectionId: 'contact' },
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
      scrollToTop();
    }
  };

  const handleQuickLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: QuickLink
  ) => {
    e.preventDefault();

    if (item.to === '/free-samples') {
      navigate('/free-samples');
      scrollToTop();
      return;
    }

    if (isHomePage) {
      if (!item.sectionId) {
        scrollToTop();
        window.history.replaceState(null, '', '/');
        return;
      }

      const el = document.getElementById(item.sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        window.history.replaceState(null, '', `/#${item.sectionId}`);
      }
      return;
    }

    navigate(item.to);
    if (!item.sectionId) {
      scrollToTop();
    }
  };

  return (
    <footer className="bg-secondary py-10 sm:py-12 border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 sm:gap-10 text-center md:text-left">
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

          <div className="flex flex-col items-center space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-[0.3em] text-gray-500 font-bold">
              Quick Links
            </h4>
            <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm font-medium text-gray-300">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    onClick={(e) => handleQuickLinkClick(e, item)}
                    className="hover:text-primary transition-colors relative py-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-end space-y-3">
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group hover:border-primary transition-colors"
            >
              <ArrowUp className="w-6 h-6 text-gray-500 group-hover:text-primary group-hover:-translate-y-1 transition-all" />
            </button>
            <p className="text-xs font-mono text-gray-600 uppercase tracking-widest">Back to top</p>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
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
