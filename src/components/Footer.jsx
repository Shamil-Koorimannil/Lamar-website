import React from 'react';
import { motion } from 'framer-motion';

const Facebook = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;

const Instagram = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;

const Footer = () => {
  return (
    <footer className="bg-bg text-text-light relative overflow-hidden flex flex-col border-t border-white/10">
      {/* Background Floating Clouds */}
      <motion.div 
        animate={{ x: [0, 200, 0] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute top-10 left-10 opacity-10 pointer-events-none z-0 text-accent"
      >
        <svg width="100" height="50" viewBox="0 0 100 50" fill="currentColor">
           <path d="M20 40 Q10 40 10 30 Q10 20 20 20 Q25 10 35 15 Q40 5 55 10 Q70 0 80 15 Q95 15 90 30 Q100 40 80 40 Z"/>
        </svg>
      </motion.div>
      <motion.div 
        animate={{ x: [0, -200, 0] }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-20 opacity-10 pointer-events-none z-0 text-accent"
      >
        <svg width="150" height="75" viewBox="0 0 100 50" fill="currentColor">
           <path d="M20 40 Q10 40 10 30 Q10 20 20 20 Q25 10 35 15 Q40 5 55 10 Q70 0 80 15 Q95 15 90 30 Q100 40 80 40 Z"/>
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto w-full px-4 py-12 flex flex-col items-center gap-8 relative z-10">
        {/* Socials & Links */}
        <div className="w-full flex justify-center space-x-6">
          <a href="#" className="hover:text-accent transition-colors"><Instagram size={24} /></a>
          <a href="#" className="hover:text-accent transition-colors"><Facebook size={24} /></a>
        </div>

        <div className="w-full flex flex-col md:flex-row justify-center items-center gap-6 text-sm text-text-light/60">
           <span>2026 &copy; Lamar Home Gallery</span>
           <div className="flex space-x-6">
             <a href="#" className="hover:text-accent transition-colors">Terms of Use</a>
             <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
