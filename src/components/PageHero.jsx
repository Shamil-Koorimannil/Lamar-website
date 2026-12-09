import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Animated hero used by the inner pages: word-by-word headline reveal + parallax background.
const PageHero = ({ eyebrow, title, subtitle, image, imageAlt = '' }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = title.split(' ');

  return (
    <section ref={ref} className="relative h-[85svh] md:h-[85vh] min-h-[520px] w-full overflow-hidden bg-bg flex items-end">
      {image && (
        <motion.div style={{ y, scale }} className="absolute inset-0 z-0 will-change-transform">
          <motion.img
            src={image}
            alt={imageAlt}
            className="w-full h-full object-cover opacity-60"
            fetchPriority="high"
            decoding="async"
            initial={{ scale: 1.3, filter: 'blur(8px)' }}
            animate={{ scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      )}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-bg via-bg/50 to-bg/20" />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -40, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 -right-32 w-[22rem] h-[22rem] md:w-[28rem] md:h-[28rem] rounded-full bg-accent/25 blur-[120px] pointer-events-none"
      />

      <motion.div style={{ opacity: fade }} className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-8 pb-16 md:pb-28">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-accent text-[11px] md:text-sm font-bold uppercase tracking-[0.3em] mb-4 md:mb-5"
          >
            {eyebrow}
          </motion.p>
        )}
        <h1 className="text-[clamp(2.4rem,11vw,3.75rem)] md:text-8xl font-syne font-black uppercase leading-[0.95] tracking-tight text-white max-w-5xl">
          {words.map((w, i) => (
            <React.Fragment key={i}>
              <span className="inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                </motion.span>
              </span>
              {i < words.length - 1 && ' '}
            </React.Fragment>
          ))}
        </h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 + words.length * 0.08 }}
            className="mt-6 md:mt-8 text-base md:text-xl text-white/75 max-w-2xl leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="hidden sm:flex absolute bottom-8 right-6 md:right-10 z-10 flex-col items-center gap-2 text-white/50"
      >
        <span className="text-[11px] uppercase tracking-[0.3em] [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative w-px h-14 bg-white/20 overflow-hidden">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-accent"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent origin-left"
      />
    </section>
  );
};

export default PageHero;
