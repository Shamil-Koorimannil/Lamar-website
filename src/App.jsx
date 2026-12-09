import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import CustomCursor from './components/CustomCursor';
import InitialLoader from './components/InitialLoader';
import WhatsAppFab from './components/WhatsAppFab';
import PageCurtain from './components/PageCurtain';
import { ScrollProgress } from './components/Reveal';
import Home from './pages/Home';

// Inner pages are code-split so the home page ships less JavaScript.
const About = lazy(() => import('./pages/About'));
const Collections = lazy(() => import('./pages/Collections'));
const Showroom = lazy(() => import('./pages/Showroom'));
const Contact = lazy(() => import('./pages/Contact'));
const Terms = lazy(() => import('./pages/Terms'));
const Privacy = lazy(() => import('./pages/Privacy'));
const NotFound = lazy(() => import('./pages/NotFound'));

const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 300);
        return;
      }
    }
    window.scrollTo(0, 0);
    window.__lenis?.scrollTo(0, { immediate: true });
    // Let the new page lay out before GSAP re-measures pinned sections.
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(t);
  }, [pathname, hash]);
  return null;
};

const PageFallback = () => <div className="min-h-screen bg-bg" />;

// The curtain wipe plays on page changes, not on the very first page load.
let firstPage = true;

const PageTransition = ({ children }) => {
  const [showCurtain] = useState(() => !firstPage);
  useEffect(() => {
    firstPage = false;
  }, []);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {showCurtain && <PageCurtain />}
      {children}
    </motion.div>
  );
};

function App() {
  const location = useLocation();
  // The frame-loading intro only makes sense on the home page.
  const [loading, setLoading] = useState(() => location.pathname === '/');

  return (
    <>
      {loading && <InitialLoader onComplete={() => setLoading(false)} />}
      <CustomCursor />
      <ScrollProgress />
      <ScrollManager />
      <Navbar />

      <Suspense fallback={<PageFallback />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/collections" element={<PageTransition><Collections /></PageTransition>} />
            <Route path="/showroom" element={<PageTransition><Showroom /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="/terms" element={<PageTransition><Terms /></PageTransition>} />
            <Route path="/privacy" element={<PageTransition><Privacy /></PageTransition>} />
            <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </Suspense>

      <Footer />
      <WhatsAppFab />
      <CookieBanner />
    </>
  );
}

export default App;
