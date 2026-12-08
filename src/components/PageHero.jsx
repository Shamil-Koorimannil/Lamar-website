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
    <section ref={ref} className="relative h-[85vh] min-h-[560px] w-full overflow-hidden bg-bg flex items-end">
      {image && (
        <motion.div style={{ y, scale }} className="absolute inset-0 z-0 will-change-transform">
          <img src={image} alt={imageAlt} className="w-full h-full object-cover opacity-60" fetchpriority="high" decoding="async" />
        </motion.div>
      )}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-bg via-bg/50 to-bg/20" />
      <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-accent/20 blur-[120px] pointer-events-none" />

      <motion.div style={{ opacity: fade }} className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-20 md:pb-28">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-accent text-xs md:text-sm font-bold uppercase tracking-[0.3em] mb-5"
          >
            {eyebrow}
          </motion.p>
        )}
        <h1 className="text-5xl sm:text-6xl md:text-8xl font-syne font-black uppercase leading-[0.95] tracking-tight text-white max-w-5xl">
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
            className="mt-8 text-lg md:text-xl text-white/75 max-w-2xl leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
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
