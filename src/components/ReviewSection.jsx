import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { business, reviews, reviewHighlights, socials } from '../data/site';
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from './SocialIcons';
import { CountUp } from './Reveal';

const GoogleG = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

const ReviewSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextReview = useCallback(() => {
    setDirection(1);
    setCurrentIndex((i) => (i + 1) % reviews.length);
  }, []);

  const prevReview = () => {
    setDirection(-1);
    setCurrentIndex((i) => (i - 1 + reviews.length) % reviews.length);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(nextReview, 7000);
    return () => clearInterval(timer);
  }, [paused, nextReview]);

  const variants = {
    enter: (d) => ({ x: d > 0 ? 300 : -300, opacity: 0, scale: 0.96 }),
    center: { x: 0, opacity: 1, scale: 1, transition: { x: { type: 'spring', stiffness: 260, damping: 30 }, opacity: { duration: 0.4 } } },
    exit: (d) => ({ x: d < 0 ? 300 : -300, opacity: 0, scale: 0.96, transition: { duration: 0.35 } }),
  };

  const review = reviews[currentIndex];

  return (
    <section
      id="reviews"
      className="relative w-full py-20 md:py-32 bg-[var(--color-bg-light)] text-[var(--color-text-dark)] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center overflow-hidden" aria-hidden="true">
        <span className="text-[20vw] font-black leading-none whitespace-nowrap uppercase tracking-tighter">Reviews</span>
      </div>

      <div className="container mx-auto px-5 md:px-6 relative z-10 w-full max-w-5xl">
        <div className="flex flex-col items-center mb-14 text-center">
          <motion.a
            href={business.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex flex-wrap justify-center items-center gap-x-3 gap-y-1 px-5 py-2.5 rounded-full border border-black/10 bg-white shadow-sm mb-8 hover:shadow-md transition-shadow"
          >
            <GoogleG />
            <span className="text-2xl font-black"><CountUp to={business.rating.value} decimals={1} /></span>
            <span className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[var(--color-star)] text-[var(--color-star)]" />
              ))}
            </span>
            <span className="text-sm text-black/60">{business.rating.count}+ Google reviews</span>
          </motion.a>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sm md:text-base font-semibold tracking-widest uppercase text-[var(--color-accent)] mb-2"
          >
            Google Reviews
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[2rem] leading-[1.05] sm:text-4xl md:text-6xl font-black tracking-tight font-syne"
          >
            What Our Customers Say
          </motion.h2>
        </div>

        <div className="relative min-h-[400px] sm:min-h-[340px] md:min-h-[320px] w-full flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.figure
              key={review.id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = Math.abs(offset.x) * velocity.x;
                if (swipe < -8000) nextReview();
                else if (swipe > 8000) prevReview();
              }}
              className="absolute w-full flex flex-col items-center justify-center text-center cursor-grab active:cursor-grabbing"
            >
              <Quote className="w-16 h-16 md:w-24 md:h-24 text-[var(--color-accent)] opacity-15 absolute -top-10 md:-top-14 left-0 md:left-10 rotate-180" aria-hidden="true" />
              <div className="flex gap-1 mb-6" aria-label={`${review.rating} out of 5 stars`}>
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[var(--color-star)] text-[var(--color-star)]" />
                ))}
              </div>
              <blockquote className="text-lg sm:text-xl md:text-3xl font-syne leading-snug font-medium mb-8 max-w-4xl">
                “{review.text}”
              </blockquote>
              <figcaption className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white text-xl font-bold font-syne">
                  {review.name.charAt(0)}
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-lg md:text-xl font-bold">{review.name}</span>
                  <span className="text-sm opacity-60">{review.meta}</span>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="flex justify-center items-center gap-6 md:gap-8 mt-8 md:mt-10">
          <button onClick={prevReview} aria-label="Previous review" className="w-14 h-14 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 group">
            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div className="flex gap-1">
            {reviews.map((r, idx) => (
              <button
                key={r.id}
                aria-label={`Show review ${idx + 1}`}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className="group p-4 -m-2.5 flex items-center"
              >
                <span className={`block h-3 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-[var(--color-accent)] w-8' : 'w-3 bg-black opacity-20 group-hover:opacity-50'}`} />
              </button>
            ))}
          </div>
          <button onClick={nextReview} aria-label="Next review" className="w-14 h-14 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 group">
            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Highlights from the Google review summary */}
        <div className="mt-12 md:mt-16 flex flex-wrap justify-center gap-2 md:gap-3">
          {reviewHighlights.map((h, i) => (
            <motion.span
              key={h}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="px-4 py-2 rounded-full bg-black/[0.04] border border-black/5 text-[13px] md:text-sm text-black/70 text-center"
            >
              “{h}”
            </motion.span>
          ))}
        </div>

        <div className="mt-12 md:mt-14 grid grid-cols-2 sm:flex sm:flex-wrap justify-center items-center gap-3 md:gap-4">
          <a href={business.reviewUrl} target="_blank" rel="noopener noreferrer" className="col-span-2 inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-full bg-black text-white font-semibold text-sm hover:bg-[var(--color-accent)] transition-colors">
            <GoogleG /> Read all reviews on Google
          </a>
          <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center gap-2 px-5 py-3.5 rounded-full border border-black/15 font-semibold text-sm hover:border-[#E1306C] hover:text-[#E1306C] transition-colors">
            <InstagramIcon size={18} /> Instagram
          </a>
          <a href={socials.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center gap-2 px-5 py-3.5 rounded-full border border-black/15 font-semibold text-sm hover:border-[#1877F2] hover:text-[#1877F2] transition-colors">
            <FacebookIcon size={18} /> Facebook
          </a>
          <a href={socials.whatsapp} target="_blank" rel="noopener noreferrer" className="col-span-2 sm:col-span-1 inline-flex justify-center items-center gap-2 px-5 py-3.5 rounded-full border border-black/15 font-semibold text-sm hover:border-[#25D366] hover:text-[#25D366] transition-colors">
            <WhatsAppIcon size={18} /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
