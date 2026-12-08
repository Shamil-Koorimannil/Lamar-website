import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Uses motion values (no React re-render per mouse move) for a smooth cursor.
const CustomCursor = () => {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const s = useMotionValue(1);
  const spring = { stiffness: 500, damping: 28, mass: 0.5 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  const ss = useSpring(s, spring);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    document.body.classList.add('has-custom-cursor');

    const move = (e) => {
      x.set(e.clientX - 10);
      y.set(e.clientY - 10);
    };
    const over = (e) => {
      const t = e.target;
      const interactive = t.closest && t.closest('a, button, input, select, textarea, label, .cursor-pointer');
      s.set(interactive ? 2.5 : 1);
    };

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mouseover', over, { passive: true });
    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
    };
  }, [x, y, s]);

  return <motion.div className="custom-cursor hidden md:block" style={{ x: sx, y: sy, scale: ss }} aria-hidden="true" />;
};

export default CustomCursor;
