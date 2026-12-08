import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import lamarHeroImg from '../assets/products/lamar-img-1.webp';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 192;
// Frames needed before the loader lifts; the rest stream in behind the scroll position.
const LANDING_FRAMES = 36;

const reportProgress = (pct) => {
  window.heroFramesProgress = pct;
  window.dispatchEvent(new CustomEvent('hero-frames-progress', { detail: pct }));
};

// AVIF frames (about 30% lighter than the JPEGs at the same visual quality), falling back to JPEG
// if the browser can't decode AVIF. The probe is the real first frame, so it costs no extra request.
let formatPromise = null;
const detectFrameBase = () => {
  if (formatPromise) return formatPromise;
  formatPromise = new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ dir: '/hero/avif', ext: 'avif' });
    img.onerror = () => resolve({ dir: '/hero/jpg', ext: 'jpg' });
    img.src = '/hero/avif/frame-001.avif';
  });
  return formatPromise;
};

const ProductCarouselHero = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Mobile shows a static hero; release the loader as soon as its image is ready.
  useEffect(() => {
    if (!isMobile) return;
    const img = new Image();
    const done = () => reportProgress(100);
    img.onload = done;
    img.onerror = done;
    img.src = lamarHeroImg;
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d', { alpha: false });
    let cancelled = false;

    const images = new Array(FRAME_COUNT);
    const state = {}; // index -> 'loading' | 'loaded' | 'error'
    const sequence = { frame: 0 };
    let lastDrawn = -1;
    let base = null;

    const sizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      lastDrawn = -1;
    };

    // Draw like CSS object-fit: cover so the frame never stretches.
    const drawCover = (img) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      context.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    };

    const render = () => {
      const idx = Math.round(sequence.frame);
      let target = idx;
      if (state[idx] !== 'loaded') {
        // Nearest loaded frame avoids black flashes while streaming.
        let best = -1;
        for (let d = 1; d < FRAME_COUNT; d++) {
          if (state[idx - d] === 'loaded') { best = idx - d; break; }
          if (state[idx + d] === 'loaded') { best = idx + d; break; }
        }
        if (best === -1) return;
        target = best;
      }
      if (target === lastDrawn) return;
      drawCover(images[target]);
      lastDrawn = target;
    };

    const src = (i) => `${base.dir}/frame-${String(i + 1).padStart(3, '0')}.${base.ext}`;

    const load = (i) =>
      new Promise((resolve) => {
        if (i < 0 || i >= FRAME_COUNT || state[i]) return resolve();
        state[i] = 'loading';
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          const finish = () => {
            if (cancelled) return resolve();
            images[i] = img;
            state[i] = 'loaded';
            if (Math.abs(Math.round(sequence.frame) - i) < 3 || lastDrawn === -1) render();
            resolve();
          };
          // Pre-decode off the main thread so scrubbing never stalls.
          (img.decode ? img.decode() : Promise.resolve()).then(finish, finish);
        };
        img.onerror = () => {
          state[i] = 'error';
          resolve();
        };
        img.src = src(i);
      });

    // Background streaming with limited concurrency, in frame order.
    let nextIdx = LANDING_FRAMES;
    const pump = () => {
      if (cancelled) return;
      while (nextIdx < FRAME_COUNT && state[nextIdx]) nextIdx++;
      if (nextIdx >= FRAME_COUNT) return;
      const i = nextIdx++;
      load(i).then(pump);
    };

    sizeCanvas();

    detectFrameBase().then(async (b) => {
      if (cancelled) return;
      base = b;
      let done = 0;
      const landing = [];
      for (let i = 0; i < LANDING_FRAMES; i++) {
        landing.push(
          load(i).then(() => {
            done++;
            reportProgress(Math.min(100, Math.round((done / LANDING_FRAMES) * 100)));
          })
        );
      }
      await Promise.all(landing);
      if (cancelled) return;
      for (let k = 0; k < 4; k++) pump();
    });

    const copyEl = containerRef.current.querySelector('.hero-copy');
    const hintEl = containerRef.current.querySelector('.scroll-indicator');
    const setCopy = (v) => copyEl && gsap.set(copyEl, v);
    const setHint = (v) => hintEl && gsap.set(hintEl, v);

    const ctx = gsap.context(() => {
      gsap.to(sequence, {
        frame: FRAME_COUNT - 1,
        snap: 'frame',
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=3000',
          scrub: 0.5,
          pin: true,
          onUpdate: (self) => {
            // Fade the headline over the first ~500px and the scroll hint over ~150px.
            // Driven from this pinned trigger, since separate triggers on a pinned element get offset by the pin spacer.
            const px = self.progress * 3000;
            const copyT = Math.min(1, px / 500);
            const hintT = Math.min(1, px / 150);
            setCopy({ opacity: 1 - copyT, y: -60 * copyT });
            setHint({ opacity: 1 - hintT, y: 25 * hintT });

            if (!base) return;
            // Prioritise frames just ahead of the scroll direction.
            const cur = Math.round(sequence.frame);
            const dir = self.direction >= 0 ? 1 : -1;
            for (let k = 0; k < 24; k++) load(cur + dir * k);
          },
        },
        onUpdate: render,
      });
    }, containerRef);

    const onResize = () => {
      sizeCanvas();
      render();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelled = true;
      ctx.revert();
      window.removeEventListener('resize', onResize);
    };
  }, [isMobile]);

  if (isMobile) {
    return (
      <section className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center px-6">
        <div className="absolute inset-0 z-0">
          <img
            src={lamarHeroImg}
            alt="Lamar Home Gallery tile and sanitary ware showroom in Perinthalmanna"
            className="w-full h-full object-cover opacity-50"
            fetchpriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90"></div>
        </div>

        <div className="relative z-10 text-center space-y-6 max-w-md">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xs uppercase tracking-[0.25em] font-semibold text-accent"
          >
            Lamar Home Gallery · Perinthalmanna
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl font-syne font-black text-white leading-tight uppercase"
          >
            Premium Tiles &amp; <br />
            <span className="text-accent">Sanitary</span> Ware
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white/70 text-sm sm:text-base leading-relaxed"
          >
            Johnson tiles, designer wash basins, closets, showers, bath tubs and jacuzzis, from budget to luxury, all under one roof.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="pt-4"
          >
            <a
              href="#collections"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-block px-8 py-4 bg-accent text-white font-syne font-bold rounded-full shadow-lg active:scale-95 transition-transform"
            >
              Explore Collections
            </a>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
      <canvas ref={canvasRef} className="absolute inset-0 z-0 w-full h-full" aria-hidden="true"></canvas>

      <div className="hero-copy absolute left-0 right-0 bottom-28 z-10 px-8 lg:px-16 pointer-events-none">
        <div className="max-w-7xl mx-auto">
          <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-3 drop-shadow">
            Lamar Home Gallery · Tirurkad, Perinthalmanna
          </p>
          <h1 className="text-white font-syne font-black uppercase leading-[0.95] text-5xl lg:text-7xl max-w-3xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
            Premium Tiles &amp; Sanitary Ware
          </h1>
        </div>
      </div>

      <div className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 select-none pointer-events-none">
        <span className="text-[10px] tracking-[0.25em] font-syne font-black text-white/60 uppercase">Scroll Down</span>
        <div className="w-[26px] h-[42px] border-2 border-white/30 rounded-full flex justify-center pt-2.5 backdrop-blur-[2px]">
          <motion.div
            animate={{ y: [0, 14, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 bg-accent rounded-full"
          />
        </div>
      </div>
    </section>
  );
};

export default ProductCarouselHero;
