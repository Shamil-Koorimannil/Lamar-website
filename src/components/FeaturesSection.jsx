import React from 'react';
import { motion } from 'framer-motion';
import { SplitReveal } from './Reveal';

const FeaturesSection = () => {
  const features = [
    {
      title: "Curated Luxury",
      desc: "We curate only the finest porcelain slabs, vitrified tiles, and designer sanitaryware to match your refined aesthetic tastes.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7"></rect>
          <rect x="14" y="3" width="7" height="7"></rect>
          <rect x="14" y="14" width="7" height="7"></rect>
          <rect x="3" y="14" width="7" height="7"></rect>
        </svg>
      )
    },
    {
      title: "Global Sourcing",
      desc: "We source our products directly from world-renowned brands and manufacturers, ensuring absolute durability and surface finish.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
      )
    },
    {
      title: "Bespoke Curation",
      desc: "Every surface finish and fitting is selected to blend seamlessly together, creating a unified theme for your living spaces.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
          <path d="M12 6v6l4 2"></path>
        </svg>
      )
    },
    {
      title: "Wellness Focus",
      desc: "From smart, warm-water jacuzzis to custom rain shower panels, we bring relaxing wellness elements directly into your bath.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
        </svg>
      )
    }
  ];

  return (
    <section className="relative w-full py-20 md:py-32 bg-bg px-5 md:px-4 overflow-hidden text-text-light">
      
      {/* Background Bubbles */}
      <motion.div
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-10 right-[10%] w-24 h-24 rounded-full bg-bubble blur-md pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 50, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 left-[5%] w-40 h-40 rounded-full bg-bubble blur-lg pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-12 md:mb-20">
          <SplitReveal text="The Lamar Standard" className="text-4xl sm:text-5xl md:text-7xl font-syne font-bold mb-4 uppercase leading-none" />
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-2xl text-text-light/75 max-w-3xl"
          >
            Curating premium building materials and wellness fittings for custom architectural designs.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col p-6 md:p-7 rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden"
            >
              <span className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-accent/0 group-hover:bg-accent/25 blur-3xl transition-colors duration-500" aria-hidden="true" />
              <motion.div
                initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 0.15 + i * 0.1 }}
                className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/30 mb-5 flex items-center justify-center text-accent"
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl md:text-2xl font-syne font-bold mb-3">{feature.title}</h3>
              <p className="text-text-light/75 leading-relaxed text-[15px] md:text-base">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
