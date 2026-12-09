import React from 'react';
import { motion } from 'framer-motion';
import { socials } from '../data/site';
import { WhatsAppIcon } from './SocialIcons';

// Floating WhatsApp chat button (bottom-left on mobile so it doesn't collide with the menu FAB).
const WhatsAppFab = () => (
  <motion.a
    href={socials.whatsapp}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with us on WhatsApp"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay: 1.5, type: 'spring', stiffness: 260, damping: 18 }}
    whileHover={{ scale: 1.08 }}
    whileTap={{ scale: 0.95 }}
    className="fixed z-[95] bottom-[calc(1.5rem+env(safe-area-inset-bottom))] left-5 md:left-auto md:right-8 md:bottom-8 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.45)]"
  >
    <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" aria-hidden="true" />
    <WhatsAppIcon size={28} />
  </motion.a>
);

export default WhatsAppFab;
