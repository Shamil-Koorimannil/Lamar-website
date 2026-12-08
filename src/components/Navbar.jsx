import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navLinks, business } from '../data/site';
import SocialIcons, { PhoneIcon } from './SocialIcons';

const logoWhite = '/logo-white.webp';
const logoBlue = '/logo-blue.webp';

const PlusIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const LIGHT = ['bg-bg-light', 'bg-[var(--color-bg-light)]', 'bg-white'];
const DARK = ['bg-bg', 'bg-black', 'bg-accent'];

// Walk up from the section under the navbar to the nearest element that sets a background.
const isLightSection = (el) => {
  for (let n = el; n && n !== document.body; n = n.parentElement) {
    if (n.dataset?.navTheme) return n.dataset.navTheme === 'light';
    if (LIGHT.some((c) => n.classList.contains(c))) return true;
    if (DARK.some((c) => n.classList.contains(c))) return false;
  }
  return false;
};

const Navbar = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isOverLightSection, setIsOverLightSection] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      // On home, stay transparent until the pinned hero animation is over.
      const threshold = isHome ? (window.innerWidth < 768 ? 80 : 3000 + window.innerHeight - 80) : 40;
      setIsScrolled(window.scrollY >= threshold);

      let current = null;
      document.querySelectorAll('main section, footer').forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 80 && rect.bottom >= 20) current = section;
      });
      setIsOverLightSection(Boolean(current && isLightSection(current)));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome, pathname]);


  const textColor = isOverLightSection ? 'text-black' : 'text-white';
  const mobileBg = isOverLightSection ? 'bg-white/95 border-black/10' : 'bg-black/95 border-white/10';

  const linkClass = ({ isActive }) =>
    `relative font-medium text-sm transition-colors hover:text-accent ${textColor} ${isActive ? 'after:absolute after:-bottom-1.5 after:left-0 after:right-0 after:h-0.5 after:bg-accent after:rounded-full' : ''}`;

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`fixed top-0 left-0 w-full z-[100] transition-colors duration-300 ${
          isScrolled ? (isOverLightSection ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-black/80 backdrop-blur-md') : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2" aria-label="Lamar Home Gallery home">
              <img
                src={isOverLightSection ? logoBlue : logoWhite}
                alt="Lamar Home Gallery logo"
                width="160"
                height="90"
                className="h-10 sm:h-12 lg:h-14 w-auto object-contain"
              />
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
                  {l.label}
                </NavLink>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-5">
              <SocialIcons size={18} className="gap-4" linkClassName={`${textColor} hover:text-accent`} />
              <a
                href={business.phoneHref}
                className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-white text-sm font-semibold hover:bg-[var(--color-accent-dark)] transition-colors"
              >
                <PhoneIcon size={14} />
                Call Us
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile FAB navigation */}
      <div className="md:hidden fixed bottom-6 right-6 z-[101]">
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              style={{ originX: 1, originY: 1 }}
              className={`absolute bottom-20 right-0 mb-4 ${mobileBg} backdrop-blur-xl border rounded-3xl p-6 shadow-2xl flex flex-col space-y-5 min-w-[230px]`}
            >
              {navLinks.map((l, i) => (
                <motion.div key={l.to} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) => `text-2xl font-syne font-bold transition-colors ${isActive ? 'text-accent' : isOverLightSection ? 'text-black' : 'text-white'}`}
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
              <div className={`pt-5 border-t ${isOverLightSection ? 'border-black/10' : 'border-white/10'}`}>
                <SocialIcons size={22} className="gap-6" linkClassName={`${isOverLightSection ? 'text-black' : 'text-white'} hover:text-accent`} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setIsMobileMenuOpen((o) => !o)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          className="w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center shadow-xl transform transition-transform active:scale-95 hover:scale-105"
        >
          <motion.div animate={{ rotate: isMobileMenuOpen ? 45 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
            <PlusIcon size={32} />
          </motion.div>
        </button>
      </div>
    </>
  );
};

export default Navbar;
