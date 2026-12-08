import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Shared layout for Terms / Privacy: animated header, reading progress bar and a section index.
const LegalLayout = ({ eyebrow, title, updated, sections, intro }) => {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const jump = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -110 });
    else el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="bg-bg-light text-black">
      <motion.div style={{ scaleX: progress }} className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-[120]" aria-hidden="true" />

      <section className="relative bg-bg text-white pt-40 pb-20 px-4 overflow-hidden">
        <div className="absolute -top-40 -left-20 w-[30rem] h-[30rem] rounded-full bg-accent/25 blur-[140px]" aria-hidden="true" />
        <div className="max-w-5xl mx-auto relative">
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4">
            {eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-7xl font-syne font-black uppercase leading-[0.95]"
          >
            {title}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-6 text-white/60 text-sm">
            Last updated: {updated}
          </motion.p>
        </div>
      </section>

      <section className="px-4 py-16 md:py-24 bg-bg-light">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-[220px_1fr] gap-12">
          <nav aria-label="On this page" className="hidden lg:block">
            <ol className="sticky top-28 space-y-3 text-sm">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <button onClick={() => jump(s.id)} className="text-left text-black/60 hover:text-accent transition-colors">
                    <span className="text-accent font-bold mr-2">{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <article className="legal max-w-3xl">
            {intro}
            {sections.map((s, i) => (
              <motion.section
                key={s.id}
                id={s.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6 }}
              >
                <h2>
                  <span className="text-accent mr-3">{String(i + 1).padStart(2, '0')}</span>
                  {s.title}
                </h2>
                {s.body}
              </motion.section>
            ))}
          </article>
        </div>
      </section>
    </main>
  );
};

export default LegalLayout;
