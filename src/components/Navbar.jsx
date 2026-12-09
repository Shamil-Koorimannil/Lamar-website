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

  // Freeze page scrolling behind the open mobile menu.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    window.__lenis?.stop();
    document.body.style.overflow = 'hidden';
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const textColor = isOverLightSection ? 'text-black' : 'text-white';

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

      {/* Mobile: full-screen menu opened from the floating button */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            className="md:hidden fixed inset-0 z-[100] bg-black text-white flex flex-col overflow-y-auto"
            initial={{ clipPath: 'circle(0% at calc(100% - 3.5rem) calc(100% - 3.5rem))' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 3.5rem) calc(100% - 3.5rem))' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 3.5rem) calc(100% - 3.5rem))' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-accent/30 blur-[100px] pointer-events-none" aria-hidden="true" />
            <div className="px-6 pt-6">
              <img src={logoWhite} alt="Lamar Home Gallery logo" width="160" height="90" className="h-12 w-auto" />
            </div>
            <nav aria-label="Mobile navigation" className="flex-1 flex flex-col justify-center px-6 py-10">
              {navLinks.map((l, i) => (
                <div key={l.to} className="overflow-hidden border-b border-white/10">
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ delay: 0.2 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <NavLink
                      to={l.to}
                      end={l.to === '/'}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-4 text-4xl font-syne font-black uppercase tracking-tight ${isActive ? 'text-accent' : 'text-white'}`
                      }
                    >
                      {l.label}
                      <span className="text-sm font-bold text-white/30">0{i + 1}</span>
                    </NavLink>
                  </motion.div>
                </div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="px-6 pb-[calc(7rem+env(safe-area-inset-bottom))] space-y-5"
            >
              <a href={business.phoneHref} className="flex items-center gap-3 text-lg font-semibold">
                <PhoneIcon size={18} /> {business.phoneDisplay}
              </a>
              <p className="text-sm text-white/50">Mon – Sat 9:00 AM – 7:30 PM · Sunday holiday</p>
              <SocialIcons size={22} className="gap-6 pl-2" linkClassName="text-white hover:text-accent" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsMobileMenuOpen((o) => !o)}
        aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMobileMenuOpen}
        className="md:hidden fixed right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-[101] w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(10,130,195,0.5)] active:scale-95 transition-transform"
      >
        <motion.div animate={{ rotate: isMobileMenuOpen ? 135 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
          <PlusIcon size={32} />
        </motion.div>
      </button>
    </>
  );
};

export default Navbar;
