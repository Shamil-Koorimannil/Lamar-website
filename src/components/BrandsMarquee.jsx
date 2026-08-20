import React from 'react';

const BrandsMarquee = () => {
  const brands = [
    'H & R Johnson', 'Cera', 'Kerowhite', 'American Standard', 
    'AGL', 'Parryware', 'Italex', 'Italica', 'Donato', 'Rock'
  ];

  // Double the list to ensure seamless looping
  const marqueeItems = [...brands, ...brands];

  return (
    <section className="py-16 bg-black border-y border-white/10 overflow-hidden relative select-none">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 25s linear infinite;
        }
        .animate-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto px-4 mb-8 text-center">
        <span className="text-[10px] tracking-[0.25em] font-syne font-black text-accent uppercase">
          Brands We Deal With
        </span>
      </div>

      <div className="relative w-full overflow-hidden flex items-center">
        {/* Soft edge fade overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

        <div className="animate-marquee-track">
          {marqueeItems.map((brand, i) => (
            <div 
              key={i} 
              className="px-12 py-5 mx-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center min-w-[200px] hover:border-accent hover:bg-white/10 transition-all duration-300 cursor-pointer"
            >
              <span className="font-syne font-bold text-white text-lg md:text-xl tracking-wider text-center opacity-80 hover:opacity-100 transition-opacity">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsMarquee;
