import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { breadcrumb } from '../data/seo';
import { Reveal, SplitReveal } from '../components/Reveal';
import { business, socials, whatsappLink, hoursSummary } from '../data/site';
import { heroImages } from '../data/products';
import { InstagramIcon, FacebookIcon, WhatsAppIcon, PhoneIcon } from '../components/SocialIcons';

const faqs = [
  {
    q: 'What are Lamar Home Gallery’s opening hours?',
    a: 'We are open Monday to Saturday from 9:00 AM to 7:30 PM. Sunday is a holiday.',
  },
  {
    q: 'Where is the showroom located?',
    a: 'Shop No 234, near the Petrol Pump, Tirurkad, Angadipuram, Perinthalmanna, Kerala 679321.',
  },
  {
    q: 'Which brands do you stock?',
    a: 'We deal with H & R Johnson, Cera, Kerowhite, American Standard, AGL, Parryware, Italex, Italica, Donato and Rock, across budget, premium and luxury ranges.',
  },
  {
    q: 'Can I get prices on WhatsApp?',
    a: 'Yes. Send us the product name or a photo on WhatsApp at +91 96330 01860 and our team will share prices and availability.',
  },
  {
    q: 'Do you deliver to my site?',
    a: 'Yes, we arrange delivery in and around Perinthalmanna and Malappuram district. Delivery charges and timelines depend on your location and order size. Please ask our team for a quote.',
  },
];

const channels = [
  { label: 'Call us', value: business.phoneDisplay, href: business.phoneHref, Icon: PhoneIcon, hover: 'hover:border-accent', external: false },
  { label: 'WhatsApp', value: 'Chat with our team', href: socials.whatsapp, Icon: WhatsAppIcon, hover: 'hover:border-[#25D366]', external: true },
  { label: 'Instagram', value: '@lamar_home_gallery', href: socials.instagram, Icon: InstagramIcon, hover: 'hover:border-[#E1306C]', external: true },
  { label: 'Facebook', value: 'Lamar Home Gallery', href: socials.facebook, Icon: FacebookIcon, hover: 'hover:border-[#1877F2]', external: true },
];

const Faq = ({ item, open, onToggle, id }) => (
  <div className="border-b border-black/10">
    <button onClick={onToggle} aria-expanded={open} aria-controls={id} className="w-full flex items-center justify-between gap-4 md:gap-6 py-5 md:py-6 text-left">
      <span className="text-base md:text-xl font-semibold">{item.q}</span>
      <motion.span animate={{ rotate: open ? 45 : 0 }} className="text-3xl text-accent leading-none flex-shrink-0">+</motion.span>
    </button>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={id}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <p className="pb-6 text-black/70 leading-relaxed max-w-3xl">{item.a}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const Contact = () => {
  const [form, setForm] = useState({ name: '', phone: '', requirement: '', message: '' });
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const onSubmit = (e) => {
    e.preventDefault();
    const text = [
      'Hi Lamar Home Gallery, I have an enquiry:',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.requirement && `Looking for: ${form.requirement}`,
      form.message && `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(whatsappLink(text), '_blank', 'noopener');
    setSent(true);
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  const input = 'w-full text-base px-5 py-4 bg-white border border-black/10 rounded-2xl focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition text-black';

  return (
    <main>
      <Seo
        title="Contact Us | Call, WhatsApp or Visit"
        path="/contact"
        description={`Contact Lamar Home Gallery, Perinthalmanna. Call or WhatsApp ${business.phoneDisplay}, follow @lamar_home_gallery on Instagram, or visit us Mon–Sat 9 AM–7:30 PM.`}
        keywords="Lamar Home Gallery contact, Lamar Home Gallery phone number, tiles shop phone Perinthalmanna, sanitary shop WhatsApp"
        jsonLd={[breadcrumb([{ name: 'Contact', path: '/contact' }]), faqLd]}
      />
      <PageHero
        eyebrow="Contact"
        title="Let’s Talk About Your Home"
        subtitle={`Call, message or drop by. ${hoursSummary}.`}
        image={heroImages.jacuzzi1}
        imageAlt="Luxury jacuzzi from Lamar Home Gallery"
      />

      <section className="pt-16 pb-12 md:py-24 bg-bg-light text-black px-5 md:px-4">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {channels.map(({ label, value, href, Icon, hover, external }, i) => (
            <Reveal key={label} delay={i * 0.08}>
              <motion.a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                whileHover={{ y: -6 }}
                className={`h-full flex flex-row sm:flex-col items-center sm:items-start gap-4 sm:gap-6 p-5 sm:p-8 rounded-3xl bg-white border border-black/10 ${hover} transition-colors shadow-sm`}
              >
                <span className="w-12 h-12 shrink-0 rounded-2xl bg-accent/10 text-accent flex items-center justify-center"><Icon size={22} /></span>
                <span>
                  <span className="block text-xs uppercase tracking-widest text-black/50 mb-1">{label}</span>
                  <span className="block text-base sm:text-lg font-bold break-words">{value}</span>
                </span>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pb-20 md:pb-24 bg-bg-light text-black px-5 md:px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-6 md:gap-12">
          <Reveal>
            <div className="p-6 sm:p-8 md:p-12 rounded-3xl md:rounded-[2.5rem] bg-black text-white h-full">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-syne font-black uppercase mb-3">Send an enquiry</h2>
              <p className="text-white/60 mb-8">Your message opens in WhatsApp, ready to send to our showroom team.</p>
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-16 text-center space-y-4">
                    <div className="w-16 h-16 mx-auto rounded-full bg-[#25D366] flex items-center justify-center"><WhatsAppIcon size={30} /></div>
                    <h3 className="text-2xl font-bold">Almost there!</h3>
                    <p className="text-white/70">Tap send in WhatsApp and we’ll reply shortly.</p>
                    <button onClick={() => setSent(false)} className="text-accent font-semibold underline">Send another enquiry</button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={onSubmit} className="space-y-4" exit={{ opacity: 0 }}>
                    <label className="sr-only" htmlFor="c-name">Full name</label>
                    <input id="c-name" required className={input} placeholder="Full name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <label className="sr-only" htmlFor="c-phone">Phone number</label>
                    <input id="c-phone" required type="tel" className={input} placeholder="Phone number" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    <label className="sr-only" htmlFor="c-req">What are you looking for?</label>
                    <select id="c-req" className={input} value={form.requirement} onChange={(e) => setForm({ ...form, requirement: e.target.value })}>
                      <option value="">What are you looking for?</option>
                      <option>Floor &amp; wall tiles</option>
                      <option>Wash basins</option>
                      <option>Closets / WC</option>
                      <option>Showers &amp; faucets</option>
                      <option>Bath tubs &amp; jacuzzis</option>
                      <option>Complete home / bathroom</option>
                    </select>
                    <label className="sr-only" htmlFor="c-msg">Message</label>
                    <textarea id="c-msg" rows={4} className={input} placeholder="Tell us about your project (optional)" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                    <button type="submit" className="w-full py-4 rounded-2xl bg-[#25D366] text-white font-bold flex items-center justify-center gap-2 hover:brightness-110 transition">
                      <WhatsAppIcon size={20} /> Send on WhatsApp
                    </button>
                    <p className="text-xs text-white/40">By sending, you agree to our <Link to="/privacy" className="underline">Privacy Policy</Link>.</p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative h-full min-h-[340px] md:min-h-[480px] rounded-3xl md:rounded-[2.5rem] overflow-hidden border border-black/10">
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

      <section className="py-20 md:py-32 bg-bg-light text-black px-5 md:px-4 border-t border-black/5">
        <div className="max-w-4xl mx-auto">
          <SplitReveal text="Frequently Asked" className="text-[2.1rem] sm:text-4xl md:text-6xl font-syne font-black uppercase mb-8 md:mb-12 leading-none" />
          {faqs.map((f, i) => (
            <Faq key={f.q} id={`faq-${i}`} item={f} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default Contact;
