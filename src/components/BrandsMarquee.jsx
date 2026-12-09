import React from 'react';
import { brands } from '../data/site';

// Two brand rows sliding in opposite directions; pauses on hover.
const Row = ({ items, reverse = false, outline = false }) => (
  <div className="relative w-full overflow-hidden flex items-center">
    <div className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`}>
      {[...items, ...items].map((brand, i) => (
        <div
          key={i}
          className={`px-6 md:px-10 py-3 md:py-4 mx-2 md:mx-3 rounded-2xl flex items-center justify-center min-w-[150px] md:min-w-[200px] transition-all duration-300 ${
            outline ? 'border border-white/10 hover:border-accent' : 'bg-white/5 border border-white/10 hover:border-accent hover:bg-white/10'
          }`}
        >
          <span className={`font-syne font-bold text-base md:text-xl tracking-wider whitespace-nowrap ${outline ? 'text-white/50' : 'text-white/85'}`}>{brand}</span>
        </div>
      ))}
    </div>
  </div>
);

const BrandsMarquee = () => {
  const half = Math.ceil(brands.length / 2);
  return (
    <section className="py-12 md:py-16 bg-black border-y border-white/10 overflow-hidden relative select-none" aria-label="Brands we deal with">
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee-track { display: flex; width: max-content; animation: marquee 30s linear infinite; }
        .marquee-reverse { animation-direction: reverse; animation-duration: 36s; }
        .marquee-track:hover { animation-play-state: paused; }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 mb-6 md:mb-8 text-center">
        <span className="text-xs tracking-[0.25em] font-syne font-black text-accent uppercase">Brands We Deal With</span>
      </div>

      <div className="space-y-3 md:space-y-4 relative">
        <div className="absolute left-0 top-0 bottom-0 w-12 md:w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 md:w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
        <Row items={[...brands.slice(0, half), ...brands.slice(0, half)]} />
        <Row items={[...brands.slice(half), ...brands.slice(half)]} reverse outline />
      </div>
    </section>
  );
};

export default BrandsMarquee;
