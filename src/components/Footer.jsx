import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { business, navLinks, socials } from '../data/site';
import SocialIcons, { PhoneIcon, WhatsAppIcon } from './SocialIcons';

const Footer = () => {
  const year = new Date().getFullYear();
  const { address } = business;

  return (
    <footer className="bg-bg text-text-light relative overflow-hidden border-t border-white/10">
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        className="absolute -bottom-40 -right-40 w-[32rem] h-[32rem] opacity-[0.04] pointer-events-none"
      >
        <img src="/icon-512.png" alt="" className="w-full h-full" loading="lazy" />
      </motion.div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-16 pb-[calc(8rem+env(safe-area-inset-bottom))] md:pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          <div className="space-y-5">
            <Link to="/" aria-label="Lamar Home Gallery home">
              <img src="/logo-white.webp" alt="Lamar Home Gallery logo" width="200" height="112" className="h-16 w-auto" loading="lazy" />
            </Link>
            <p className="text-sm text-white/60 leading-relaxed">
              Premium tiles, sanitary ware and bath solutions in Perinthalmanna. Luxury designs for modern homes.
            </p>
            <SocialIcons size={20} className="gap-5" linkClassName="text-white/80 hover:text-accent" />
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-accent mb-5">Visit Us</h2>
            <address className="not-italic text-sm text-white/70 leading-relaxed">
              {business.name}
              <br />
              {address.street}
              <br />
              {address.locality}, {address.region} {address.postalCode}
            </address>
            <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 py-2 text-sm font-semibold text-white hover:text-accent transition-colors">
              Get directions →
            </a>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-accent mb-5">Opening Hours</h2>
            <ul className="text-sm text-white/70 space-y-1.5">
              <li className="flex justify-between gap-4"><span>Monday – Saturday</span><span className="text-white">9:00 AM – 7:30 PM</span></li>
              <li className="flex justify-between gap-4"><span>Sunday</span><span className="text-accent font-semibold">Holiday</span></li>
            </ul>
            <div className="mt-4 text-sm">
              <a href={business.phoneHref} className="flex items-center gap-2 py-2 text-white/80 hover:text-accent transition-colors">
                <PhoneIcon size={16} /> {business.phoneDisplay}
              </a>
              <a href={socials.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-2 text-white/80 hover:text-[#25D366] transition-colors">
                <WhatsAppIcon size={16} /> WhatsApp us
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-accent mb-5">Explore</h2>
            <ul className="text-sm space-y-1 grid grid-cols-2 lg:grid-cols-1 gap-x-6">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-block py-1.5 text-white/70 hover:text-white hover:translate-x-1 transition-all">{l.label}</Link>
                </li>
              ))}
              <li><Link to="/terms" className="inline-block py-1.5 text-white/70 hover:text-white hover:translate-x-1 transition-all">Terms &amp; Conditions</Link></li>
              <li><Link to="/privacy" className="inline-block py-1.5 text-white/70 hover:text-white hover:translate-x-1 transition-all">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 md:mt-20 overflow-hidden select-none" aria-hidden="true">
          <div className="flex justify-between font-syne font-black uppercase leading-[0.8] text-[22vw] lg:text-[16rem] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.18)]">
            {'LAMAR'.split('').map((ch, i) => (
              <motion.span
                key={i}
                initial={{ y: '100%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block hover:text-accent hover:[-webkit-text-stroke:1px_transparent] transition-colors duration-500"
              >
                {ch}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <span>© {year} {business.name}. All rights reserved.</span>
          <div className="flex gap-6">
            <Link to="/terms" className="py-2 hover:text-accent transition-colors">Terms &amp; Conditions</Link>
            <Link to="/privacy" className="py-2 hover:text-accent transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
