import React from 'react';
import { motion } from 'framer-motion';
import lamarSetup2 from '../assets/products/lamar-img-2.webp';

const AboutBrand = () => {
  return (
    <section id="about" className="py-24 bg-bg text-text-light px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-syne font-bold mb-6 text-accent uppercase">About Lamar</h2>
            <p className="text-lg opacity-80 mb-6 leading-relaxed">
              Lamar Home Gallery is a premier destination for luxury building materials, specializing in curated collections of premium vitrified tiles, designer sanitaryware, and modern home decor solutions. We empower homeowners, architects, and designers to create stunning, durable, and sophisticated living spaces.
            </p>
            <p className="text-lg opacity-80 mb-6 leading-relaxed">
              By collaborating with global industry leaders and trusted brands, we ensure that every product we showcase meets the highest standards of structural integrity, finish, and design innovation.
            </p>
          </div>

          <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden border border-white/10 group shadow-2xl">
            <img loading="lazy" decoding="async"
              src={lamarSetup2} 
              alt="Lamar Luxury Concept" 
              className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-xs uppercase font-bold tracking-widest text-accent mb-1 inline-block">Curated Quality</span>
              <p className="text-white font-syne font-bold text-lg">Sophistication in every tile slab design.</p>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h3 className="text-3xl font-syne font-bold mb-4 text-bg-light uppercase">Mission</h3>
            <p className="text-lg opacity-80 leading-relaxed border-l-4 border-accent pl-4">
              To deliver premium quality, aesthetics, and reliability in home surfacing and sanitaryware, matching the evolving lifestyle preferences of our clients with state-of-the-art materials and personalized showroom guidance.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <h3 className="text-3xl font-syne font-bold mb-4 text-bg-light uppercase">Vision</h3>
            <p className="text-lg opacity-80 leading-relaxed border-l-4 border-star pl-4">
              To become the ultimate standard in premium home fittings and tiles, inspiring the creation of elegant spaces through modern designs, durability, and a smooth procurement experience.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <h3 className="text-3xl font-syne font-bold mb-4 text-bg-light uppercase">Our Story</h3>
            <p className="text-lg opacity-80 leading-relaxed border-l-4 border-accent pl-4">
              Lamar Home Gallery was born out of a passion for great design and premium quality. Recognizing that tiles and sanitary fittings define the identity and longevity of any construction, we set out to create a gallery that showcases not just products, but design potential. <br /><br />
              Today, we deal with the most prestigious brands globally (H & R Johnson, Cera, Kerowhite, American Standard, AGL, Parryware, Italex, Italica, Donato, and Rock) to bring a rich variety of finishes, textures, and features under one roof, making design dreams a reality.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutBrand;
