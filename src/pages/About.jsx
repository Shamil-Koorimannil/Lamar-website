import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { breadcrumb } from '../data/seo';
import { Reveal, CountUp } from '../components/Reveal';
import BrandsMarquee from '../components/BrandsMarquee';
import { business } from '../data/site';
import { heroImages } from '../data/products';

const values = [
  { title: 'Everything Under One Roof', text: 'From budget-friendly options to premium and luxury ranges: tiles, sanitary ware, bath fittings and wellness, all in one showroom.' },
  { title: 'Honest Advice', text: 'Our team explains the real quality difference between products so you can choose with confidence, not pressure.' },
  { title: 'Genuine Pricing', text: 'As a large wholesaler we keep prices fair and transparent, for individual homeowners and contractors alike.' },
  { title: 'On-Time Delivery', text: 'We plan deliveries around your construction schedule so your site never waits on materials.' },
];

const timeline = [
  { k: 'Roots', t: 'A Gulf heritage', d: 'Lamar grew from a network of showrooms in Saudi Arabia, built on trust with leading global tile and sanitary brands.' },
  { k: 'Kerala', t: 'Our first Kerala gallery', d: 'Lamar Home Gallery opened at Tirurkad, Perinthalmanna, bringing the same range and wholesale strength home.' },
  { k: 'Today', t: 'Trusted by local homeowners', d: 'Rated 4.8★ on Google by customers who value our collection, our staff and our service.' },
];

// Horizontal text that slides with scroll.
const ScrollingStatement = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x1 = useTransform(scrollYProgress, [0, 1], ['10%', '-40%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['-40%', '10%']);
  return (
    <section ref={ref} className="py-24 bg-bg overflow-hidden select-none" aria-hidden="true">
      <motion.div style={{ x: x1 }} className="whitespace-nowrap text-[12vw] font-syne font-black uppercase leading-none text-white/90">
        Tiles · Sanitary · Bath · Wellness ·
      </motion.div>
      <motion.div style={{ x: x2 }} className="whitespace-nowrap text-[12vw] font-syne font-black uppercase leading-none text-transparent [-webkit-text-stroke:2px_var(--color-accent)]">
        Luxury Designs for Modern Homes ·
      </motion.div>
    </section>
  );
};

const About = () => (
  <main>
    <Seo
      title="About Us | Tiles & Sanitary Showroom in Perinthalmanna"
      path="/about"
      description="Learn about Lamar Home Gallery, a premium tiles and sanitary ware showroom at Tirurkad, Perinthalmanna with Gulf roots, honest advice, genuine pricing and on-time delivery."
      jsonLd={breadcrumb([{ name: 'About', path: '/about' }])}
    />
    <PageHero
      eyebrow="About Lamar Home Gallery"
      title="Luxury Designs For Modern Homes"
      subtitle="Premium tiles, sanitary ware and bath solutions, curated for Kerala homes from our gallery in Tirurkad, Perinthalmanna."
      image={heroImages.setup2}
      imageAlt="Lamar Home Gallery premium tile display"
    />

    <section className="py-24 md:py-32 bg-bg text-white px-4">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4">Our Story</p>
          <h2 className="text-4xl md:text-6xl font-syne font-black uppercase leading-tight mb-8">
            Not just products. <span className="text-accent">Design potential.</span>
          </h2>
          <div className="space-y-5 text-lg text-white/75 leading-relaxed">
            <p>
              Tiles and sanitary fittings define how a home looks and how long it lasts. Lamar Home Gallery was created so that every family building or renovating
              in and around Perinthalmanna can see, touch and compare the best materials before they buy.
            </p>
            <p>
              With roots in a large showroom network in Saudi Arabia, our Tirurkad gallery is Lamar's first in Kerala. We bring brands like H & R Johnson, Cera,
              Kerowhite, American Standard, Parryware and more together, from budget ranges to premium luxury.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="relative">
          <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden">
            <img src={heroImages.setup1} alt="Living room finished with large-format tiles from Lamar Home Gallery" className="w-full h-full object-cover" loading="lazy" decoding="async" />
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.3 }}
            className="absolute -bottom-8 -left-4 md:-left-10 bg-accent text-white rounded-3xl px-8 py-6 shadow-2xl"
          >
            <div className="text-5xl font-black"><CountUp to={business.rating.value} decimals={1} />★</div>
            <div className="text-sm opacity-90">{business.rating.count}+ Google reviews</div>
          </motion.div>
        </Reveal>
      </div>
    </section>

    <section className="py-20 bg-bg-light text-black px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
        {[
          { n: 10, s: '', l: 'Leading brands' },
          { n: 6, s: '', l: 'Product categories' },
          { n: 4.8, s: '★', l: 'Google rating', d: 1 },
          { n: 6, s: ' days', l: 'Open every week' },
        ].map((st, i) => (
          <Reveal key={st.l} delay={i * 0.1}>
            <div className="text-5xl md:text-6xl font-syne font-black text-accent">
              <CountUp to={st.n} decimals={st.d || 0} suffix={st.s} />
            </div>
            <div className="mt-2 text-sm uppercase tracking-widest text-black/60">{st.l}</div>
          </Reveal>
        ))}
      </div>
    </section>

    <ScrollingStatement />

    <section className="py-24 md:py-32 bg-bg text-white px-4">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <h2 className="text-4xl md:text-6xl font-syne font-black uppercase mb-16">Why Choose Lamar</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                className="h-full p-8 md:p-10 rounded-3xl border border-white/10 bg-white/[0.03] hover:border-accent/60 transition-colors"
              >
                <div className="text-accent font-black text-sm mb-4">0{i + 1}</div>
                <h3 className="text-2xl md:text-3xl font-syne font-bold mb-3">{v.title}</h3>
                <p className="text-white/70 leading-relaxed">{v.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="py-24 md:py-32 bg-bg-light text-black px-4">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <h2 className="text-4xl md:text-6xl font-syne font-black uppercase mb-16 text-center">Our Journey</h2>
        </Reveal>
        <div className="relative border-l-2 border-accent/30 ml-4 space-y-14">
          {timeline.map((t, i) => (
            <Reveal key={t.k} x={-30} y={0} delay={i * 0.1} className="relative pl-10">
              <span className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-accent ring-4 ring-white" />
              <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-2">{t.k}</p>
              <h3 className="text-2xl md:text-3xl font-syne font-bold mb-2">{t.t}</h3>
              <p className="text-black/70 leading-relaxed">{t.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <BrandsMarquee />

    <section className="py-24 bg-accent text-white px-4 text-center">
      <Reveal>
        <h2 className="text-4xl md:text-6xl font-syne font-black uppercase mb-6">Come see it in person</h2>
        <p className="text-lg text-white/85 mb-10">Mon – Sat, 9:00 AM – 7:30 PM · Sunday holiday</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/showroom" className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-black hover:text-white transition-colors">Visit the Showroom</Link>
          <Link to="/collections" className="px-8 py-4 rounded-full border-2 border-white font-bold hover:bg-white hover:text-black transition-colors">Browse Collections</Link>
        </div>
      </Reveal>
    </section>
  </main>
);

export default About;
