import React from 'react';
import { motion } from 'framer-motion';

// Brand-coloured panels that wipe across the screen when a page changes.
const EASE = [0.76, 0, 0.24, 1];

const PageCurtain = () => (
  <div className="pointer-events-none fixed inset-0 z-[140]" aria-hidden="true">
    <motion.div
      className="absolute inset-0 bg-accent origin-top"
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0 }}
      exit={{ scaleY: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      style={{ originY: 0 }}
    />
    <motion.div
      className="absolute inset-0 bg-black flex items-center justify-center"
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0 }}
      transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
      style={{ originY: 0 }}
    >
      <motion.img
        src="/icon-192.png"
        alt=""
        className="w-14 h-14"
        initial={{ opacity: 1, rotate: 0, scale: 1 }}
        animate={{ opacity: 0, rotate: 90, scale: 0.6 }}
        transition={{ duration: 0.35, ease: 'easeIn' }}
      />
    </motion.div>
  </div>
);

export default PageCurtain;
