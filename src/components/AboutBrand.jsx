import React from 'react';
import { Link } from 'react-router-dom';
import lamarSetup2 from '../assets/products/lamar-img-2.webp';
import { Reveal, SplitReveal, ImageReveal, CountUp } from './Reveal';
import { business } from '../data/site';

const pillars = [
  {
    title: 'Mission',
    border: 'border-accent',
    text: 'To deliver premium quality, aesthetics and reliability in tiles and sanitaryware, matching the lifestyle of our clients with the best materials and personal showroom guidance.',
  },
  {
    title: 'Vision',
    border: 'border-star',
    text: 'To become the standard for premium home fittings and tiles in Kerala, inspiring elegant spaces through modern design, durability and a smooth buying experience.',
  },
  {
    title: 'Our Story',
    border: 'border-accent',
    text: 'Born from a passion for great design, Lamar Home Gallery brings H & R Johnson, Cera, Kerowhite, American Standard, AGL, Parryware, Italex, Italica, Donato and Rock together under one roof in Perinthalmanna.',
  },
];

const stats = [
  { to: business.rating.value, decimals: 1, suffix: '★', label: 'Google rating' },
  { to: 10, suffix: '', label: 'Leading brands' },
  { to: business.rating.count, suffix: '+', label: 'Happy reviews' },
];

const AboutBrand = () => (
  <section id="about" className="py-20 md:py-28 bg-bg text-text-light px-5 md:px-4 overflow-hidden">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      <div className="space-y-8">
        <div>
          <Reveal y={20}>
            <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4">Who we are</p>
          </Reveal>
          <SplitReveal text="About Lamar" className="text-4xl md:text-6xl font-syne font-black mb-6 uppercase leading-none" />
          <Reveal delay={0.1}>
            <p className="text-base md:text-lg text-white/75 mb-5 leading-relaxed">
              Lamar Home Gallery is a premier destination for luxury building materials: premium vitrified tiles, designer sanitaryware and modern bath
              solutions for homeowners, architects and designers.
            </p>
            <p className="text-base md:text-lg text-white/75 leading-relaxed">
              We work with global industry leaders and trusted brands, so every product we showcase meets high standards of finish, strength and design.
            </p>
          </Reveal>
        </div>

        {/* Animated stats */}
        <div className="grid grid-cols-3 gap-3 md:gap-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:p-5 text-center">
              <div className="text-2xl md:text-4xl font-syne font-black text-accent leading-none">
                <CountUp to={s.to} decimals={s.decimals || 0} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-[11px] md:text-xs uppercase tracking-wider text-white/55">{s.label}</div>
            </Reveal>
          ))}
        </div>

        <div className="relative aspect-[16/10] w-full rounded-3xl border border-white/10 shadow-2xl overflow-hidden group">
          <ImageReveal src={lamarSetup2} alt="Marble-finish tiles in a living space by Lamar Home Gallery" className="absolute inset-0" imgClassName="group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-5 left-5 right-5 md:bottom-6 md:left-6 md:right-6">
            <span className="text-[11px] md:text-xs uppercase font-bold tracking-widest text-accent mb-1 inline-block">Curated Quality</span>
            <p className="text-white font-syne font-bold text-base md:text-lg">Sophistication in every tile slab design.</p>
          </div>
        </div>
      </div>

      <div className="space-y-10 md:space-y-12">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1} y={30}>
            <h3 className="text-2xl md:text-3xl font-syne font-bold mb-3 md:mb-4 uppercase">{p.title}</h3>
            <p className={`text-base md:text-lg text-white/75 leading-relaxed border-l-4 ${p.border} pl-4`}>{p.text}</p>
          </Reveal>
        ))}
        <Reveal delay={0.3}>
          <Link to="/about" className="inline-flex items-center gap-3 py-3 font-syne font-bold text-white group">
            <span className="border-b-2 border-accent pb-1">Read our full story</span>
            <span className="w-10 h-10 rounded-full bg-accent flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </div>
  </section>
);

export default AboutBrand;
