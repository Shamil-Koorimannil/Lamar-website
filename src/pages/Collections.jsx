import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { breadcrumb } from '../data/seo';
import { Reveal, SplitReveal } from '../components/Reveal';
import { categories, products, heroImages } from '../data/products';
import { whatsappLink, SITE_URL } from '../data/site';
import { WhatsAppIcon } from '../components/SocialIcons';

const ProductCard = ({ prod, index }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cat = categories.find((c) => c.id === prod.category);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.45, delay: (index % 8) * 0.04 }}
      className="group"
    >
      <div
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -8, y: ((e.clientX - r.left) / r.width - 0.5) * 8 });
        }}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        style={{ transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
        className="relative aspect-[4/5] rounded-3xl md:rounded-[2rem] overflow-hidden bg-white border border-black/5 transition-transform duration-200 ease-out shadow-sm group-hover:shadow-[0_24px_48px_rgba(0,0,0,0.12)]"
      >
        <img
          src={prod.image}
          alt={`${prod.name} available at Lamar Home Gallery, Perinthalmanna`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <a
          href={whatsappLink(`Hi Lamar Home Gallery, I'm interested in the "${prod.name}" (${cat?.name}). Can you share details and price?`)}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-2.5 left-2.5 right-2.5 md:bottom-4 md:left-4 md:right-4 flex items-center justify-center gap-1.5 md:gap-2 py-2.5 md:py-3 rounded-full bg-white/95 text-black text-xs md:text-sm font-bold md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100 transition-all duration-300 hover:bg-[#25D366] hover:text-white shadow-lg"
        >
          <WhatsAppIcon size={15} /> Ask for price
        </a>
      </div>
      <p className="mt-3 md:mt-4 text-[11px] md:text-xs uppercase tracking-wider font-semibold text-black/50">{cat?.name}</p>
      <h3 className="font-syne font-bold text-[15px] md:text-lg leading-tight text-black group-hover:text-accent transition-colors">{prod.name}</h3>
    </motion.article>
  );
};

const Collections = () => {
  const [active, setActive] = useState('all');
  const visible = active === 'all' ? products : products.filter((p) => p.category === active);
  const activeCat = categories.find((c) => c.id === active);

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Lamar Home Gallery Collections',
    itemListElement: categories.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      description: c.blurb,
      url: `${SITE_URL}/collections`,
    })),
  };

  return (
    <main>
      <Seo
        title="Collections | Tiles, Wash Basins, Closets, Showers & Jacuzzis"
        path="/collections"
        description="Explore Lamar Home Gallery collections: H & R Johnson tiles, vitrified and porcelain slabs, wash basins, closets, rain showers, bath tubs and jacuzzis in Perinthalmanna, Kerala."
        keywords="tiles collection Perinthalmanna, Johnson tiles, vitrified tiles, wash basin designs, wall hung closet, rain shower, bath tub Kerala, jacuzzi Kerala, sanitary ware Malappuram"
        jsonLd={[breadcrumb([{ name: 'Collections', path: '/collections' }]), itemList]}
      />
      <PageHero
        eyebrow="Our Collections"
        title="Surfaces & Fittings That Last"
        subtitle="Browse the ranges on display at our Perinthalmanna showroom, then ask us for prices and availability on WhatsApp."
        image={heroImages.tiles}
        imageAlt="Premium floor tiles at Lamar Home Gallery"
      />

      <section id="catalogue" className="py-20 md:py-28 bg-bg-light text-black px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="sticky top-20 z-30 -mx-4 md:-mx-8 px-4 md:px-8 py-3 md:py-4 bg-bg-light/90 backdrop-blur-md [mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%-24px),transparent)] md:[mask-image:none]">
            <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Filter collections">
              {[{ id: 'all', name: 'All' }, ...categories].map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={active === c.id}
                  onClick={() => setActive(c.id)}
                  className={`relative whitespace-nowrap px-4 md:px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${active === c.id ? 'text-white' : 'text-black/70 hover:text-black bg-black/[0.04]'}`}
                >
                  {active === c.id && (
                    <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                  <span className="relative">{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-4 md:mt-6 mb-8 md:mb-12 text-base md:text-lg text-black/65 max-w-3xl min-h-[3.5rem]"
            >
              {activeCat ? activeCat.blurb : 'Tiles, sanitary ware, bath fittings and wellness. Everything for your home, under one roof.'}
            </motion.p>
          </AnimatePresence>

          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-8">
            <AnimatePresence mode="popLayout">
              {visible.map((p, i) => (
                <ProductCard key={p.name} prod={p} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-bg text-white px-5 md:px-4">
        <div className="max-w-7xl mx-auto">
          <SplitReveal text="Shop by Category" className="text-[2.1rem] sm:text-4xl md:text-6xl font-syne font-black uppercase mb-10 md:mb-16 leading-none" />
          <div className="divide-y divide-white/10 border-y border-white/10">
            {categories.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.05}>
                <button
                  onClick={() => {
                    setActive(c.id);
                    const el = document.getElementById('catalogue');
                    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20 });
                    else el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full flex items-center justify-between gap-6 py-6 md:py-8 text-left group"
                >
                  <span className="flex items-baseline gap-4 md:gap-6">
                    <span className="text-accent text-sm font-bold">0{i + 1}</span>
                    <span className="text-2xl sm:text-3xl md:text-5xl font-syne font-black uppercase group-hover:translate-x-4 group-hover:text-accent transition-all duration-500">{c.name}</span>
                  </span>
                  <span className="hidden md:block text-white/50 max-w-sm text-sm">{c.blurb}</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Collections;
