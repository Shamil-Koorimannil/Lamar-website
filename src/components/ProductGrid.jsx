import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SplitReveal } from './Reveal';

// Import Lamar premium products
import washBasin1 from '../assets/products/wash-basin-1.webp';
import washBasin2 from '../assets/products/wash-basin-2.webp';
import bathTub1 from '../assets/products/bath-tub-1.webp';
import bathTub2 from '../assets/products/bath-tub-2.webp';
import closet1 from '../assets/products/closet-1.webp';
import closet2 from '../assets/products/closet-2.webp';
import jacuzzi1 from '../assets/products/jacuzzi-1.webp';
import jacuzzi2 from '../assets/products/jacuzzi-2.webp';
import kitchen from '../assets/products/kitchen.webp';
import shower from '../assets/products/shower-1.webp';
import tiles from '../assets/products/tiles-1.webp';
import setup1 from '../assets/products/lamar-img-1.webp';

const ProductGrid = () => {
  const products = [
    { name: 'Elegant Wash Basin', category: 'Sanitaryware', image: washBasin1, color: '#4a6b82' },
    { name: 'Relaxing Bath Tub', category: 'Sanitaryware', image: bathTub1, color: '#3d528b' },
    { name: 'Premium Closet', category: 'Sanitaryware', image: closet1, color: '#7ba876' },
    { name: 'Luxury Jacuzzi', category: 'Wellness', image: jacuzzi1, color: '#fba074' },
    { name: 'Designer Kitchen Setup', category: 'Home Decor', image: kitchen, color: '#dfb76c' },
    { name: 'Modern Shower Panel', category: 'Sanitaryware', image: shower, color: '#dc5d6e' },
    { name: 'Premium Floor Tiles', category: 'Surfaces', image: tiles, color: '#a6c280' },
    { name: 'Sleek Wash Basin', category: 'Sanitaryware', image: washBasin2, color: '#c387ad' },
    { name: 'Luxury Bath Tub', category: 'Sanitaryware', image: bathTub2, color: '#bd2b45' },
    { name: 'Modern Closet', category: 'Sanitaryware', image: closet2, color: '#97d299' },
    { name: 'Premium Jacuzzi', category: 'Wellness', image: jacuzzi2, color: '#f7c059' },
    { name: 'Luxury Showroom Setup', category: 'Home Setup', image: setup1, color: '#a03b30' }
  ];

  return (
    <section id="collections" className="py-20 md:py-24 bg-bg-light px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 md:mb-16 gap-6">
          <div className="text-center md:text-left">
            <SplitReveal text="Our Premium Collections" className="text-[2rem] leading-[1.05] sm:text-4xl md:text-6xl font-syne font-black text-text-dark mb-3 tracking-tight uppercase" />
            <p className="text-base md:text-lg text-text-dark/70 font-sans tracking-wide">
              From fine vitrified tiles to luxury sanitaryware and wellness fittings.
            </p>
          </div>
        </div>

        {/* Multi-column grid optimized for smaller frames and high visual focus */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-x-4 gap-y-8 md:gap-8">
          {products.map((prod, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40, clipPath: 'inset(20% 0% 0% 0% round 2rem)' }}
              whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 0rem)' }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: (i % 2) * 0.08 + (i % 4 > 1 ? 0.08 : 0), duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center cursor-pointer group relative"
            >
              {/* Image Frame Container - Curved frame with box-fit image and no padding */}
              <div 
                className="w-full aspect-[4/5] rounded-3xl md:rounded-[2rem] flex items-center justify-center relative overflow-hidden transition-all duration-500 mb-3 md:mb-4 p-0 group-hover:-translate-y-1.5 group-hover:shadow-[0_16px_32px_rgba(0,0,0,0.08)] bg-white border border-black/5"
              >
                {/* Product Image - Box fit (object-cover) to fill the curved frame directly */}
                <img loading="lazy" decoding="async"
                  src={prod.image} 
                  alt={prod.name} 
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105 relative z-10" 
                />
              </div>
              
              {/* Product Category */}
              <span className="text-[11px] md:text-xs uppercase tracking-wider font-semibold text-black/50 mb-1">
                {prod.category}
              </span>
              
              {/* Product Title */}
              <h3 className="text-center font-syne font-bold text-text-dark text-[15px] md:text-lg leading-tight px-1 group-hover:text-accent transition-colors duration-300">
                {prod.name}
              </h3>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            to="/collections"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-black text-white font-syne font-bold hover:bg-accent transition-colors duration-300 group"
          >
            View All Collections
            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
