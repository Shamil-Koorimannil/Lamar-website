import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

const NotFound = () => (
  <main className="min-h-screen bg-bg text-white flex items-center justify-center px-4 relative overflow-hidden">
    <Seo title="Page not found" path="/404" noindex />
    <motion.img
      src="/icon-512.png"
      alt=""
      aria-hidden="true"
      animate={{ rotate: 360 }}
      transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      className="absolute w-[40rem] opacity-[0.06]"
    />
    <div className="relative text-center">
      <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-[30vw] md:text-[14rem] font-syne font-black leading-none text-accent">
        404
      </motion.h1>
      <p className="text-xl text-white/70 mb-10">This page has moved or doesn’t exist.</p>
      <Link to="/" className="px-8 py-4 rounded-full bg-accent text-white font-bold hover:bg-white hover:text-black transition-colors">
        Back to Home
      </Link>
    </div>
  </main>
);

export default NotFound;
