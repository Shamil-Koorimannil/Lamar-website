import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { breadcrumb } from '../data/seo';
import { Reveal, SplitReveal } from '../components/Reveal';
import { business, hours, getOpenStatus, socials } from '../data/site';
import { heroImages } from '../data/products';
import { PhoneIcon, WhatsAppIcon } from '../components/SocialIcons';

const zones = [
  { title: 'Porcelain & Slabs', text: 'Large-format porcelain slabs and polished floor layouts, displayed at real scale so you can judge finish and veining.', image: heroImages.setup1, color: '#0a82c3' },
  { title: 'Tiles & Living', text: 'Marble-finish vitrified tiles shown in complete living and dining settings, with H & R Johnson collections in focus.', image: heroImages.setup2, color: '#075a87' },
  { title: 'Kitchen Surfaces', text: 'Hard-wearing, stain-resistant surfaces and sinks shown in a working kitchen layout.', image: heroImages.kitchen, color: '#1f2937' },
  { title: 'Wellness & Bath', text: 'Rain showers, mixers, bath tubs and jacuzzis: the full bathroom experience, under one roof.', image: heroImages.shower, color: '#0b3b57' },
];

// Cards that stack and shrink as you scroll past them.
const StackCard = ({ zone, i, total }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (total - i) * 0.04]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <div ref={ref} className="h-[78svh] md:h-[90vh] sticky top-20 md:top-24 flex items-start justify-center" style={{ paddingTop: i * 16 }}>
      <motion.div
        style={{ scale, backgroundColor: zone.color }}
        className="relative w-full max-w-6xl h-[64svh] min-h-[420px] md:h-[70vh] rounded-3xl md:rounded-[2.5rem] overflow-hidden flex flex-col md:grid md:grid-cols-2 shadow-2xl origin-top"
      >
        <div className="flex-1 p-6 md:p-14 flex flex-col justify-between gap-4 text-white order-2 md:order-1">
          <span className="text-sm font-bold opacity-60">0{i + 1} / 0{total}</span>
          <div>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-syne font-black uppercase mb-3 md:mb-5 leading-none">{zone.title}</h3>
            <p className="text-white/80 text-[15px] md:text-lg leading-relaxed">{zone.text}</p>
          </div>
        </div>
        <div className="relative overflow-hidden order-1 md:order-2 h-[42%] md:h-auto shrink-0">
          <motion.img style={{ scale: imgScale }} src={zone.image} alt={`${zone.title} display at Lamar Home Gallery showroom`} className="w-full h-full object-cover" loading="lazy" decoding="async" />
        </div>
      </motion.div>
    </div>
  );
};

const OpenBadge = () => {
  const [status, setStatus] = useState(() => getOpenStatus());
  useEffect(() => {
    const t = setInterval(() => setStatus(getOpenStatus()), 60000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] md:text-sm font-bold ${status.open ? 'bg-emerald-500/15 text-emerald-600' : 'bg-red-500/10 text-red-600'}`}>
      <span className="relative flex h-2.5 w-2.5">
        {status.open && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />}
        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${status.open ? 'bg-emerald-500' : 'bg-red-500'}`} />
      </span>
      {status.label}
    </span>
  );
};

const Showroom = () => {
  const todayIdx = (new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })).getDay() + 6) % 7;
  const { address } = business;

  return (
    <main>
      <Seo
        title="Visit Our Showroom in Tirurkad, Perinthalmanna"
        path="/showroom"
        description="Visit Lamar Home Gallery at Shop No 234, near Petrol Pump, Tirurkad, Angadipuram, Perinthalmanna, Kerala 679321. Open Monday to Saturday, 9:00 AM to 7:30 PM. Sunday holiday."
        keywords="tile showroom near me, tiles showroom Perinthalmanna, sanitary showroom Angadipuram, Tirurkad tiles shop, Lamar Home Gallery location, Lamar Home Gallery timings"
        jsonLd={breadcrumb([{ name: 'Showroom', path: '/showroom' }])}
      />
      <PageHero
        eyebrow="Visit the Gallery"
        title="Step Inside Our Showroom"
        subtitle="Real-scale displays of tiles, sanitary ware and bath solutions. Come touch, compare and decide with our team beside you."
        image={heroImages.shower}
        imageAlt="Wellness and bath zone at Lamar Home Gallery"
      />

      <section className="bg-bg-light text-black px-4 pt-20 md:pt-24 pb-8 md:pb-12">
        <div className="max-w-6xl mx-auto mb-10 md:mb-16">
          <Reveal y={20}>
            <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4">Showroom Zones</p>
          </Reveal>
          <SplitReveal text="Explore every corner" className="text-[2.1rem] sm:text-4xl md:text-6xl font-syne font-black uppercase leading-none" />
        </div>
        <div className="max-w-6xl mx-auto">
          {zones.map((z, i) => (
            <StackCard key={z.title} zone={z} i={i} total={zones.length} />
          ))}
        </div>
      </section>

      <section className="py-20 md:py-32 bg-bg-light text-black px-5 md:px-4 border-t border-black/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-10">
          <Reveal className="lg:col-span-2 space-y-8">
            <div>
              <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4">Opening Hours</p>
              <h2 className="text-[2.1rem] sm:text-4xl md:text-5xl font-syne font-black uppercase mb-5 md:mb-6 leading-none">Plan your visit</h2>
              <OpenBadge />
            </div>

            <ul className="divide-y divide-black/10 border-y border-black/10">
              {hours.map((h, i) => (
                <li key={h.day} className={`flex justify-between py-3.5 ${i === todayIdx ? 'font-bold text-accent' : 'text-black/75'}`}>
                  <span>{h.day}{i === todayIdx && ' (today)'}</span>
                  <span>{h.open ? '9:00 AM – 7:30 PM' : 'Holiday'}</span>
                </li>
              ))}
            </ul>

            <address className="not-italic text-black/75 leading-relaxed">
              <strong className="text-black">{business.name}</strong>
              <br />
              {address.street}
              <br />
              {address.locality}, {address.region} {address.postalCode}
            </address>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
              <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="col-span-2 sm:col-span-1 text-center px-6 py-3.5 rounded-full bg-black text-white font-bold text-sm hover:bg-accent transition-colors">
                Get Directions
              </a>
              <a href={business.phoneHref} className="inline-flex justify-center items-center gap-2 px-5 py-3.5 rounded-full border border-black/15 font-bold text-sm hover:border-accent hover:text-accent transition-colors">
                <PhoneIcon size={16} /> Call
              </a>
              <a href={socials.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center gap-2 px-5 py-3.5 rounded-full border border-black/15 font-bold text-sm hover:border-[#25D366] hover:text-[#25D366] transition-colors">
                <WhatsAppIcon size={16} /> WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-3">
            <div className="relative h-[340px] md:h-[420px] lg:h-full min-h-[340px] md:min-h-[420px] rounded-3xl md:rounded-[2rem] overflow-hidden border border-black/10 shadow-xl">
              <iframe
                title="Map showing Lamar Home Gallery, Tirurkad, Perinthalmanna"
                src={business.mapsEmbedUrl}
                className="absolute inset-0 w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
};

export default Showroom;
