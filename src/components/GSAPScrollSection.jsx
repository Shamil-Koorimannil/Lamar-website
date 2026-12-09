import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import slabs from '../assets/products/lamar-img-1.webp';
import bath from '../assets/products/shower-1.webp';
import jacuzzi from '../assets/products/jacuzzi-2.webp';

gsap.registerPlugin(ScrollTrigger);

const panels = [
  {
    title: ['Premium Surfaces,', 'Endless Beauty.'],
    text: 'Discover luxury porcelain slabs, vitrified tiles and marble finishes that bring depth, texture and seamless grandeur to your walls and floors.',
    image: slabs,
    accent: 'text-accent',
  },
  {
    title: ['Luxury Baths,', 'Daily Sanctuary.'],
    text: "Transform your daily routine with water-efficient closets, designer wash basins and multi-function shower systems from the world's finest sanitaryware brands.",
    image: bath,
    accent: 'text-white',
  },
  {
    title: ['Inspired Setups,', 'Bespoke Living.'],
    text: 'From wellness jacuzzis and bath tubs to kitchen surfaces, we coordinate the finest materials to help you build the home you have always imagined.',
    image: jacuzzi,
    accent: 'text-star',
  },
];

// Phones: native swipeable cards with scroll-snap (no pinning, light and smooth).
const MobilePanels = () => {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setActive(Math.round(el.scrollLeft / (el.firstChild.offsetWidth + 16)));
  };

  return (
    <section className="bg-bg text-text-light py-20 overflow-hidden">
      <div className="px-5 mb-8 flex items-end justify-between">
        <h2 className="text-3xl font-syne font-black uppercase leading-none">
          The <span className="text-accent">Lamar</span>
          <br />
          Experience
        </h2>
        <span className="text-xs text-white/50 uppercase tracking-widest">Swipe →</span>
      </div>

      <div
        ref={trackRef}
        onScroll={onScroll}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar px-5 scroll-px-5"
        style={{ WebkitOverflowScrolling: 'touch', overscrollBehaviorX: 'contain' }}
      >
        {panels.map((p, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="snap-start shrink-0 w-[85vw] max-w-sm h-[68svh] min-h-[440px] rounded-[2rem] overflow-hidden relative flex flex-col justify-end p-6"
          >
            <img src={p.image} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" decoding="async" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />
            <div className="relative">
              <span className="text-xs font-bold text-white/50">0{i + 1} / 0{panels.length}</span>
              <h3 className={`mt-2 text-[1.9rem] font-syne font-black uppercase leading-[0.95] ${p.accent}`}>
                {p.title[0]}
                <br />
                {p.title[1]}
              </h3>
              <p className="mt-4 text-[15px] text-white/80 leading-relaxed">{p.text}</p>
            </div>
          </motion.article>
        ))}
        <div className="shrink-0 w-1" aria-hidden="true" />
      </div>

      <div className="mt-6 flex justify-center gap-2" aria-hidden="true">
        {panels.map((_, i) => (
          <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-accent' : 'w-1.5 bg-white/30'}`} />
        ))}
      </div>
    </section>
  );
};

// Desktop: pinned horizontal scroll with parallax images behind each panel.
const DesktopPanels = () => {
  const containerRef = useRef(null);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.panel');
      const tween = gsap.to(items, {
        xPercent: -100 * (items.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (items.length - 1),
          start: 'top top',
          end: () => '+=' + scrollContainerRef.current.offsetWidth,
        },
      });

      // Each panel's image drifts against the scroll direction, and its text rises in.
      items.forEach((panel) => {
        gsap.fromTo(
          panel.querySelector('.panel-img'),
          { xPercent: 12 },
          { xPercent: -12, ease: 'none', scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } }
        );
        gsap.from(panel.querySelectorAll('.panel-line'), {
          yPercent: 110,
          stagger: 0.08,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left 60%' },
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="overflow-hidden bg-bg text-text-light h-screen">
      <div ref={scrollContainerRef} className="flex h-screen w-[300vw]">
        {panels.map((p, i) => (
          <div key={i} className="panel w-screen h-screen relative flex-shrink-0 overflow-hidden flex items-center">
            <div className="absolute inset-y-0 -inset-x-[15%] panel-img">
              <img src={p.image} alt="" className="w-full h-full object-cover opacity-45" loading="lazy" decoding="async" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/20" />
            <div className="relative max-w-7xl mx-auto w-full px-8 lg:px-16">
              <span className="text-sm font-bold text-white/40">0{i + 1} / 0{panels.length}</span>
              <h2 className={`mt-4 text-6xl lg:text-8xl font-syne font-bold uppercase leading-[0.95] ${p.accent}`}>
                {p.title.map((t) => (
                  <span key={t} className="block overflow-hidden">
                    <span className="panel-line block">{t}</span>
                  </span>
                ))}
              </h2>
              <p className="text-xl lg:text-2xl font-sans max-w-2xl text-white/80 mt-8 leading-relaxed">{p.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const GSAPScrollSection = () => {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return isMobile ? <MobilePanels /> : <DesktopPanels />;
};

export default GSAPScrollSection;
