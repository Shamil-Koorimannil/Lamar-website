import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, useScroll, useSpring } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

// Fade/slide-in wrapper for scroll reveals.
export const Reveal = ({ children, delay = 0, y = 40, x = 0, className = '', as = 'div' }) => {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
    >
      {children}
    </Comp>
  );
};

// Headline whose words slide up from a mask when scrolled into view.
// Keeps real spaces between words so search engines and screen readers read it normally.
export const SplitReveal = ({ text, as = 'h2', className = '', delay = 0, stagger = 0.06 }) => {
  const Tag = as;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const words = text.split(' ');
  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className="inline-block"
              initial={{ y: '110%', rotate: 4 }}
              animate={inView ? { y: 0, rotate: 0 } : undefined}
              transition={{ duration: 0.85, delay: delay + i * stagger, ease: EASE }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </React.Fragment>
      ))}
    </Tag>
  );
};

// Image that is uncovered with a clip-path wipe, with a gentle zoom-out, when scrolled into view.
export const ImageReveal = ({ src, alt, className = '', imgClassName = '', delay = 0, direction = 'up' }) => {
  const from = {
    up: 'inset(100% 0% 0% 0%)',
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
  }[direction];
  return (
    <motion.div
      initial={{ clipPath: from }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 1.1, delay, ease: EASE }}
      className={`overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        initial={{ scale: 1.25 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 1.6, delay, ease: EASE }}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </motion.div>
  );
};

// Number that counts up when scrolled into view.
export const CountUp = ({ to, decimals = 0, suffix = '', duration = 2 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
};

// Thin bar at the very top showing how far down the page you are.
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-accent via-sky-400 to-accent origin-left z-[130]"
    />
  );
};

export default Reveal;
