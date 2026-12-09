import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Shared layout for Terms / Privacy: animated header, reading progress bar and a section index.
const LegalLayout = ({ eyebrow, title, updated, sections, intro }) => {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const jump = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: window.innerWidth < 1024 ? -150 : -110 });
    else el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="bg-bg-light text-black">
      <motion.div style={{ scaleX: progress }} className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-[120]" aria-hidden="true" />

      <section className="relative bg-bg text-white pt-32 md:pt-40 pb-14 md:pb-20 px-5 md:px-4 overflow-hidden">
        <div className="absolute -top-40 -left-20 w-[30rem] h-[30rem] rounded-full bg-accent/25 blur-[140px]" aria-hidden="true" />
        <div className="max-w-5xl mx-auto relative">
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4">
            {eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2.4rem,11vw,3.75rem)] md:text-7xl font-syne font-black uppercase leading-[0.95]"
          >
            {title}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-6 text-white/60 text-sm">
            Last updated: {updated}
          </motion.p>
        </div>
      </section>

      <section className="px-5 md:px-4 pb-16 md:py-24 bg-bg-light">
        <nav aria-label="Jump to section" className="lg:hidden sticky top-20 z-20 -mx-5 px-5 py-3 mb-4 bg-bg-light/90 backdrop-blur-md border-b border-black/5">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {sections.map((s, i) => (
              <button
                key={s.id}
                onClick={() => jump(s.id)}
                className="shrink-0 px-4 py-2 rounded-full bg-black/[0.05] text-[13px] font-semibold text-black/70 active:bg-accent active:text-white"
              >
                {String(i + 1).padStart(2, '0')} · {s.title}
              </button>
            ))}
          </div>
        </nav>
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
